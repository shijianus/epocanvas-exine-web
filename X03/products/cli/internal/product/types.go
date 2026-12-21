// Package product is the native CLI application layer. It consumes the bounded
// TEST application bridge, never command strings or a host shell.
package product

import "encoding/json"

const Qualification = "SYNTHETIC-BACKEND-ONLY"

type Build struct {
	Version string `json:"version"`
	BuildID string `json:"buildId"`
	Commit  string `json:"commit"`
	OS      string `json:"os"`
}
type Conversation struct {
	ID          string  `json:"id"`
	Name        string  `json:"name"`
	Kind        string  `json:"kind"`
	Unread      int     `json:"unread"`
	DraftStatus string  `json:"draftStatus,omitempty"`
	GroupID     *string `json:"groupId,omitempty"`
	SpaceID     *string `json:"spaceId,omitempty"`
	Pinned      bool    `json:"pinned,omitempty"`
	Archived    bool    `json:"archived,omitempty"`
	Muted       bool    `json:"muted,omitempty"`
}
type Quote struct {
	ID     string `json:"id"`
	Author string `json:"author"`
	Text   string `json:"text"`
}
type Message struct {
	ID              string `json:"id"`
	Conversation    string `json:"conversation"`
	Author          string `json:"author"`
	Text            string `json:"text"`
	State           string `json:"state,omitempty"`
	Own             bool   `json:"own"`
	OperationID     string `json:"operationId,omitempty"`
	OperationHandle string `json:"operationHandle,omitempty"`
	Time            string `json:"time"`
	SentAt          int64  `json:"sentAt,omitempty"`
	Quote           *Quote `json:"quote,omitempty"`
}
type Draft struct {
	Handle       string `json:"handle"`
	Revision     string `json:"revision"`
	Conversation string `json:"conversation"`
	Text         string `json:"text"`
}
type Snapshot struct {
	Ready         bool           `json:"ready"`
	Connection    string         `json:"connection"`
	NextRequestID string         `json:"nextRequestId"`
	Outstanding   int            `json:"outstanding"`
	Selected      string         `json:"selected"`
	Conversations []Conversation `json:"conversations"`
	Messages      []Message      `json:"messages"`
	Drafts        []Draft        `json:"drafts"`
	PendingSends  []string       `json:"pendingSends"`
	Notice        string         `json:"notice"`
	LastOperation *string        `json:"lastOperation"`
	Generation    int            `json:"generation"`
	Organization  *Organization  `json:"organization,omitempty"`
}
type Faults struct {
	TLS     string `json:"tls"`
	CRL     string `json:"crl"`
	Release string `json:"release"`
	Policy  string `json:"policy"`
	SSR     string `json:"ssr"`
	Backlog bool   `json:"backlog"`
	UV      bool   `json:"uv"`
	Locked  bool   `json:"locked"`
	Offline bool   `json:"offline"`
}
type OwnerSession struct {
	Status            string `json:"status"`
	Login             string `json:"login"`
	Account           string `json:"account"`
	CredentialPurpose string `json:"credentialPurpose"`
}
type Device struct {
	ID            string `json:"id"`
	Name          string `json:"name"`
	Kind          string `json:"kind"`
	Current       bool   `json:"current"`
	Status        string `json:"status"`
	DaysRemaining int    `json:"daysRemaining"`
	Wipe          string `json:"wipe"`
}
type OwnerEvent struct {
	ID     int    `json:"id"`
	Intent string `json:"intent"`
	State  string `json:"state"`
	Detail string `json:"detail"`
}
type Pairing struct {
	Stage                   string `json:"stage"`
	Remaining               int    `json:"remaining"`
	Compared                bool   `json:"compared"`
	Imported                bool   `json:"imported"`
	OriginalResultAvailable bool   `json:"originalResultAvailable"`
}
type Migration struct {
	Step           int    `json:"step"`
	Choice         string `json:"choice"`
	Status         string `json:"status"`
	ImportProgress int    `json:"importProgress"`
	Outbox         string `json:"outbox"`
}
type Attachment struct {
	Stage            string  `json:"stage"`
	Progress         int     `json:"progress"`
	PreviewOpen      bool    `json:"previewOpen"`
	ReadReceiptCount int     `json:"readReceiptCount"`
	Format           string  `json:"format"`
	PreviewText      *string `json:"previewText,omitempty"`
}
type SourceProof struct {
	Binding       string  `json:"binding"`
	Signature     string  `json:"signature"`
	Signer        string  `json:"signer"`
	History       string  `json:"history"`
	Auxiliary     string  `json:"auxiliary"`
	Verdict       string  `json:"verdict"`
	FailureReason *string `json:"failureReason"`
}
type Export struct {
	Stage  string `json:"stage"`
	Legacy bool   `json:"legacy"`
}
type Backup struct {
	Stage    string `json:"stage"`
	Progress int    `json:"progress"`
	SHBF     string `json:"shbf"`
	MIHR     string `json:"mihr"`
}
type Consent struct {
	Requested    bool               `json:"requested"`
	Accepted     bool               `json:"accepted"`
	Acknowledged bool               `json:"acknowledged"`
	Channel      *string            `json:"channel"`
	Disclosure   *ConsentDisclosure `json:"disclosure,omitempty"`
}
type ConsentDisclosure struct {
	Authority             string `json:"authority"`
	AccountID             string `json:"accountId"`
	DeviceID              string `json:"deviceId"`
	RoomID                string `json:"roomId"`
	EffectivePrivacyEpoch string `json:"effectivePrivacyEpoch"`
	PostureEventID        string `json:"postureEventId"`
	Operator              string `json:"operator"`
	RecipientScope        string `json:"recipientScope"`
	Reason                string `json:"reason"`
	Revision              string `json:"revision"`
}
type Owner struct {
	Mode       string       `json:"mode"`
	Fence      OwnerFence   `json:"fence"`
	Faults     Faults       `json:"faults"`
	Session    OwnerSession `json:"session"`
	Devices    []Device     `json:"devices"`
	Pairing    Pairing      `json:"pairing"`
	Migration  Migration    `json:"migration"`
	Attachment Attachment   `json:"attachment"`
	Source     SourceProof  `json:"source"`
	Export     Export       `json:"export"`
	Backup     Backup       `json:"backup"`
	Consent    Consent      `json:"consent"`
	Events     []OwnerEvent `json:"events"`
	Notice     string       `json:"notice"`
}
type Envelope struct {
	Snapshot      Snapshot `json:"snapshot"`
	Owner         Owner    `json:"owner"`
	Revision      int      `json:"revision"`
	Build         Build    `json:"build"`
	Qualification string   `json:"qualification"`
}
type SessionEnvelope struct {
	Envelope
	SessionID    string          `json:"sessionId"`
	SessionToken string          `json:"sessionToken"`
	ExpiresAt    json.RawMessage `json:"expiresAt"`
}
type Intent struct {
	Type         string       `json:"type"`
	ID           string       `json:"id,omitempty"`
	Conversation string       `json:"conversation,omitempty"`
	Text         *string      `json:"text,omitempty"`
	Action       *OwnerAction `json:"action,omitempty"`
	Value        *bool        `json:"value,omitempty"`
	Quote        *Quote       `json:"quote,omitempty"`
}

// OwnerAction is a local test-service projection, NOT an ECIPC frame or method.
type OwnerAction struct {
	Type    string `json:"type"`
	ID      string `json:"id,omitempty"`
	Channel string `json:"channel,omitempty"`
	Choice  string `json:"choice,omitempty"`
	Legacy  *bool  `json:"legacy,omitempty"`
}
