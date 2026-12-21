package product

import "fmt"

const consentEnglish = "This group has changed from multi-party end-to-end encryption to unlisted semi-public operation because of group size or published administrator policy. It is not publicly searchable and remains invitation/approval-only. The server manages encryption and routing and can read new message content. The signed transition reason is displayed as member_cap_exceeded or admin_policy. Do you knowingly accept continued participation?"
const consentChinese = "因群成員規模或已公佈的管理員政策，本群已轉為【不可被公開搜尋的半公開模式】。外部使用者仍無法透過公開搜尋找到本群；未獲邀請或批准者不得加入。但伺服器將接管新訊息的加密與路由管理，可存取轉換後的訊息內容。畫面同時顯示已簽轉換事件的確切原因（member_cap_exceeded 或 admin_policy）。你是否知情並接受在此模式下繼續參與？"

func (a *App) showConsent() error {
	c := a.Client.Current.Owner.Consent
	d := c.Disclosure
	a.consentReviewed = nil
	if d == nil || d.Authority != "synthetic-unverified" || d.RoomID != a.Client.Current.Snapshot.Selected || d.Revision != "group-semipublic-risk-v2" || d.AccountID == "" || d.DeviceID == "" || d.EffectivePrivacyEpoch == "" || d.PostureEventID == "" || d.Operator == "" || d.RecipientScope == "" || (d.Reason != "member_cap_exceeded" && d.Reason != "admin_policy") {
		return Fail("CONSENT_DISCLOSURE_UNAVAILABLE", "The current Owner has not supplied the complete account/device/Channel/epoch/operator disclosure. Acceptance remains unavailable.", 3)
	}
	if !a.consentContextMatches(d) {
		return Fail("CONSENT_CONTEXT_CHANGED", "The consent disclosure no longer belongs to the current account and device. Reopen it after current context is available.", 3)
	}
	lines := []string{
		"SERVER-READABLE · unlisted semi-public channel",
		"🔓⚠️ 半公開大群（不可搜尋 · 伺服器可協管路由）",
		consentEnglish, consentChinese,
		"Channel: " + d.RoomID + " · privacy epoch: " + d.EffectivePrivacyEpoch,
		"Account: " + d.AccountID + " · device: " + d.DeviceID,
		"Disclosed server operator: " + d.Operator,
		"Recipients: " + d.RecipientScope,
		fmt.Sprintf("Reason: %s · event: %s · disclosure: %s", d.Reason, d.PostureEventID, d.Revision),
		"These are isolated synthetic facts. No real Device Identity signature or production durable ACK is claimed.",
		"我已知情並接受，繼續參與: chat consent accept --confirm",
		"Continue reading only / 保持唯讀: chat consent decline",
		"Acceptance applies only to this account/device/Channel/epoch/event and requires the Owner acknowledgment before sending.",
	}
	if err := a.emit("chat consent", c, lines...); err != nil {
		return err
	}
	// A metadata JSON result is not an interactive review/consent ceremony.
	if a.Interactive && !a.JSON && !a.SSH {
		copy := *d
		a.consentReviewed = &copy
	}
	return nil
}

func (a *App) consentContextMatches(d *ConsentDisclosure) bool {
	if d == nil || d.RoomID != a.Client.Current.Snapshot.Selected || a.Client.Current.Owner.Session.Status != "unlocked" {
		return false
	}
	if o := a.Client.Current.Snapshot.Organization; o != nil {
		return o.Authority == "synthetic-unverified" && d.AccountID == o.Principal.AccountID && d.DeviceID == o.Principal.DeviceID
	}
	// Older isolated data environments publish their identity via the same
	// Owner session/device projection. Never infer it from labels or UI state.
	if d.AccountID != a.Client.Current.Owner.Session.Account {
		return false
	}
	for _, device := range a.Client.Current.Owner.Devices {
		if device.Current && device.ID == d.DeviceID {
			return true
		}
	}
	return false
}
