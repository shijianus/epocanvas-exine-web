package product

import (
	"context"
	"fmt"
	"strconv"
	"strings"
	"time"
	"unicode/utf8"
)

// These are application-only equivalents of organization-management.ts.
// They never enter the HTTP test-intent union, ECIPC frames or signed payloads.
type OrganizationChange interface{ changeKind() string }
type SpaceLayoutChange struct {
	GroupID    string   `json:"groupId"`
	SpaceID    string   `json:"spaceId"`
	Name       string   `json:"name"`
	Ordering   int      `json:"ordering"`
	ChannelIDs []string `json:"channelIds"`
}
type MemberInviteChange struct {
	Scope            string `json:"scope"`
	ResourceID       string `json:"resourceId"`
	AccountReference string `json:"accountReference"`
}
type MemberRemoveChange struct {
	Scope      string `json:"scope"`
	ResourceID string `json:"resourceId"`
	MemberID   string `json:"memberId"`
	Reason     string `json:"reason"`
}
type MemberLeaveChange struct {
	Scope      string `json:"scope"`
	ResourceID string `json:"resourceId"`
}
type ChannelDetailsChange struct {
	ChannelID string `json:"channelId"`
	Name      string `json:"name"`
	Topic     string `json:"topic"`
}
type PrivacyProposalChange struct {
	ChannelID string `json:"channelId"`
	Target    string `json:"target"`
	Reason    string `json:"reason"`
}

func (SpaceLayoutChange) changeKind() string     { return "space-layout" }
func (MemberInviteChange) changeKind() string    { return "member-invite" }
func (MemberRemoveChange) changeKind() string    { return "member-remove" }
func (MemberLeaveChange) changeKind() string     { return "member-leave" }
func (ChannelDetailsChange) changeKind() string  { return "channel-details" }
func (PrivacyProposalChange) changeKind() string { return "privacy-proposal" }

type OwnerFence struct {
	AccountEpoch         int `json:"accountEpoch"`
	ContextGeneration    int `json:"contextGeneration"`
	DisclosureGeneration int `json:"disclosureGeneration"`
}
type OrganizationReview struct {
	Status       string   `json:"status"`
	ReviewHandle string   `json:"reviewHandle,omitempty"`
	Summary      []string `json:"summary,omitempty"`
	ExpiresAt    int64    `json:"expiresAt,omitempty"`
	Reason       string   `json:"reason,omitempty"`
}
type OrganizationCommitResult struct {
	Status          string `json:"status"`
	Summary         string `json:"summary,omitempty"`
	OperationHandle string `json:"operationHandle,omitempty"`
	Reason          string `json:"reason,omitempty"`
}
type OrganizationManagementPort interface {
	Review(context.Context, OrganizationChange, OwnerFence) (OrganizationReview, error)
	// A prepared review is an immutable one-operation/idempotency binding.
	// Confirm may create at most one operation for that exact review handle.
	Confirm(context.Context, string, OwnerFence) (OrganizationCommitResult, error)
	// Accept the original review handle after a lost Confirm response, or its
	// returned operation handle. Resolve existing state; never create/reconfirm.
	Reconcile(context.Context, string, OwnerFence) (OrganizationCommitResult, error)
	Cancel(context.Context, string) error
}
type managementSession struct {
	fence       OwnerFence
	principal   Principal
	review      OrganizationReview
	operationID string
}

func localField(value, label string, limit int, empty bool) error {
	if !utf8.ValidString(value) || len(value) > limit || !empty && strings.TrimSpace(value) == "" {
		return Fail("MANAGEMENT_INPUT_INVALID", fmt.Sprintf("%s must be valid UTF-8, %sno more than %d bytes. This is a local form limit, not a protocol change.", label, map[bool]string{true: "", false: "nonempty and "}[empty], limit), 2)
	}
	if CleanTerminal(value) != value {
		return Fail("MANAGEMENT_INPUT_INVALID", label+" contains unsupported terminal controls. No normalized value was submitted.", 2)
	}
	return nil
}
func managementOptions(args []string, expected ...string) (map[string]string, error) {
	allowed := map[string]bool{}
	for _, name := range expected {
		allowed["--"+name] = true
	}
	values := map[string]string{}
	for i := 0; i < len(args); i += 2 {
		if i+1 >= len(args) || !allowed[args[i]] {
			return nil, Fail("USAGE", "Use the exact named fields in help group, help space or help channel. No arbitrary JSON or extra field is accepted.", 2)
		}
		if _, exists := values[args[i][2:]]; exists {
			return nil, Fail("USAGE", "Repeated management fields are ambiguous and were not accepted.", 2)
		}
		values[args[i][2:]] = args[i+1]
	}
	for _, name := range expected {
		if _, exists := values[name]; !exists {
			return nil, Fail("USAGE", "Required field missing: --"+name+". See contextual help.", 2)
		}
	}
	return values, nil
}
func (a *App) reviewOrganization(ctx context.Context, change OrganizationChange, summary ...string) error {
	if a.management != nil && a.managementContextCurrent() {
		if a.management.operationID != "" || a.management.review.Status != "prepared" {
			return Fail("MANAGEMENT_UNCERTAIN", "Resolve the original operation with management reconcile before preparing another change. Its handle cannot be replaced by a new proposal.", 3)
		}
		return Fail("MANAGEMENT_REVIEW_PENDING", "Review the current prepared change or explicitly cancel it before preparing another proposal.", 3)
	}
	a.management = nil
	if a.ManagementOwner == nil {
		if err := a.emit(change.changeKind()+" review", map[string]any{"status": "unavailable", "kind": change.changeKind(), "proposal": change}, append(summary, "This is a local proposal. No membership, metadata or confidentiality change has occurred.")...); err != nil {
			return err
		}
		return Fail("OWNER_BINDING_UNAVAILABLE", "The organization management Owner is not connected. No HTTP or ECIPC method was invented. The proposal cannot be prepared or confirmed in this build.", 3)
	}
	o, err := a.organization()
	if err != nil {
		return err
	}
	fence := a.Client.Current.Owner.Fence
	if fence.AccountEpoch < 1 || fence.ContextGeneration < 1 || fence.DisclosureGeneration < 1 {
		return Fail("OWNER_CONTEXT_UNAVAILABLE", "A current Owner fence is required before preparing the proposal.", 3)
	}
	review, err := a.ManagementOwner.Review(ctx, change, fence)
	if err != nil {
		return err
	}
	// Recheck before displaying either successful or failed review details.
	if err = a.connected(ctx); err != nil {
		return err
	}
	current, err := a.organization()
	if err != nil || a.Client.Current.Owner.Fence != fence || current.Principal.AccountID != o.Principal.AccountID || current.Principal.DeviceID != o.Principal.DeviceID {
		return Fail("OWNER_CONTEXT_RETIRED", "The account, device or disclosure context changed during review. Reopen the current proposal.", 3)
	}
	if review.Status != "prepared" {
		switch review.Status {
		case "unavailable":
			return Fail("OWNER_BINDING_UNAVAILABLE", review.Reason, 3)
		case "denied", "revoked", "failed":
			return Fail("OWNER_ACTION_REFUSED", review.Reason, 5)
		}
		return Fail("OWNER_REVIEW_INVALID", "The Owner did not return a recognized review state.", 4)
	}
	if localField(review.ReviewHandle, "Review handle", 256, false) != nil || review.ExpiresAt <= time.Now().UnixMilli() {
		return Fail("OWNER_REVIEW_INVALID", "The Owner review is missing, invalid or expired. Reopen the proposal; no change was confirmed.", 4)
	}
	a.management = &managementSession{fence: fence, principal: o.Principal, review: review}
	lines := append([]string{"Owner review · no change committed"}, review.Summary...)
	lines = append(lines, "Review the exact scope and consequences, then management confirm --confirm; management cancel leaves the object unchanged.")
	return a.emit("management review", review, lines...)
}

func (a *App) membershipProposal(ctx context.Context, scope string, args []string) error {
	if len(args) < 2 {
		return Fail("USAGE", scope+" invite ID --account REF | remove ID --member ID --reason TEXT | leave ID", 2)
	}
	action, id := args[0], args[1]
	var name, membership string
	var permissions Permissions
	var members []Member
	if scope == "group" {
		g, err := a.groupByID(id)
		if err != nil {
			return err
		}
		id, name, membership, permissions, members = g.ID, g.Name, g.Membership, g.Permissions, g.Members
	} else {
		c, err := a.channelByID(id)
		if err != nil {
			return err
		}
		id, name, membership, permissions, members = c.ID, c.Name, c.Membership, c.Permissions, c.Members
	}
	if action == "leave" {
		if len(args) != 2 {
			return Fail("USAGE", scope+" leave ID. Review first; confirmation is a separate step.", 2)
		}
		if membership != "joined" {
			return Fail("MEMBERSHIP_UNAVAILABLE", "The current Owner does not project an active membership in this object.", 5)
		}
		return a.reviewOrganization(ctx, MemberLeaveChange{Scope: scope, ResourceID: id}, "Leave "+scope+": "+name+" ("+id+")", "Leaving this object cannot grant, revoke or imply membership in another independent object.")
	}
	if !admitted(permissions, "manageMembers", scope, id) {
		return Fail("MANAGEMENT_DENIED", "The current object-scoped permission does not allow member management. A Group role cannot authorize a Channel action.", 5)
	}
	if action == "invite" {
		values, err := managementOptions(args[2:], "account")
		if err != nil {
			return err
		}
		if err = localField(values["account"], "Account reference", 256, false); err != nil {
			return err
		}
		return a.reviewOrganization(ctx, MemberInviteChange{Scope: scope, ResourceID: id, AccountReference: values["account"]}, "Invite to "+scope+": "+name+" ("+id+")", "Account reference: "+values["account"], "An invitation is not an accepted independent membership or a Channel key grant.")
	}
	if action == "remove" {
		values, err := managementOptions(args[2:], "member", "reason")
		if err != nil {
			return err
		}
		if err = localField(values["member"], "Member reference", 256, false); err != nil {
			return err
		}
		if err = localField(values["reason"], "Removal reason", 2048, false); err != nil {
			return err
		}
		visible := false
		for _, m := range members {
			visible = visible || m.ID == values["member"]
		}
		if !admitted(permissions, "viewMembers", scope, id) || !visible {
			return Fail("MEMBER_UNAVAILABLE", "This target is unavailable in the current authorized member list. No membership was inferred.", 5)
		}
		return a.reviewOrganization(ctx, MemberRemoveChange{Scope: scope, ResourceID: id, MemberID: values["member"], Reason: values["reason"]}, "Remove from "+scope+": "+name+" ("+id+")", "Member: "+values["member"], "Reason: "+values["reason"], "Already acquired content and independent memberships follow their own Owners.")
	}
	return Fail("USAGE", scope+" invite | remove | leave; use contextual help.", 2)
}

func (a *App) spaceProposal(ctx context.Context, args []string) error {
	if len(args) < 2 || args[0] != "edit" {
		return Fail("USAGE", "space edit ID --name TEXT --order NUMBER --channels ID,ID", 2)
	}
	values, err := managementOptions(args[2:], "name", "order", "channels")
	if err != nil {
		return err
	}
	if err = localField(values["name"], "Space name", 256, false); err != nil {
		return err
	}
	order, err := strconv.Atoi(values["order"])
	if err != nil || order < 0 || order > 1000000 {
		return Fail("MANAGEMENT_INPUT_INVALID", "Use a whole display order from 0 through 1000000. This local editing limit grants no authority.", 2)
	}
	o, err := a.organization()
	if err != nil {
		return err
	}
	for _, space := range o.Spaces {
		if space.ID != args[1] {
			continue
		}
		group, err := a.groupByID(space.GroupID)
		if err != nil {
			return err
		}
		if !admitted(group.Permissions, "managePolicy", "group", group.ID) {
			return Fail("MANAGEMENT_DENIED", "The current Group projection does not allow this organization layout proposal.", 5)
		}
		ids := []string{}
		if values["channels"] != "" {
			seen := map[string]bool{}
			for _, id := range strings.Split(values["channels"], ",") {
				c, err := a.channelByID(id)
				if err != nil || c.GroupID == nil || *c.GroupID != group.ID || seen[c.ID] {
					return Fail("CHANNEL_REFERENCE_UNAVAILABLE", "Every reference must be a distinct currently discoverable Channel in this Group. Hidden or unrelated Channels were not included.", 5)
				}
				seen[c.ID] = true
				ids = append(ids, c.ID)
			}
		}
		if len(ids) > 256 {
			return Fail("MANAGEMENT_INPUT_INVALID", "The local layout editor accepts at most 256 displayed references per proposal.", 2)
		}
		return a.reviewOrganization(ctx, SpaceLayoutChange{GroupID: group.ID, SpaceID: space.ID, Name: values["name"], Ordering: order, ChannelIDs: ids}, "Space: "+space.Name+" ("+space.ID+")", "Proposed name: "+values["name"], "Proposed order: "+values["order"], "Channel references: "+strings.Join(ids, ", "), "Display references create no Channel membership, inherited permission or key sharing.")
	}
	return Fail("SPACE_UNAVAILABLE", "This Space is unavailable in the current authorized Group context.", 5)
}

func (a *App) channelProposal(ctx context.Context, args []string) error {
	if len(args) < 2 {
		return Fail("USAGE", "channel edit ID --name TEXT --topic TEXT | privacy ID --target group-e2ee|semi-public --reason TEXT", 2)
	}
	channel, err := a.channelByID(args[1])
	if err != nil {
		return err
	}
	if !admitted(channel.Permissions, "managePolicy", "channel", channel.ID) {
		return Fail("MANAGEMENT_DENIED", "This Channel's current policy permission does not allow the proposal. Group administration is not sufficient.", 5)
	}
	if args[0] == "edit" {
		values, err := managementOptions(args[2:], "name", "topic")
		if err != nil {
			return err
		}
		if err = localField(values["name"], "Channel name", 256, false); err != nil {
			return err
		}
		if err = localField(values["topic"], "Channel topic", 2048, true); err != nil {
			return err
		}
		return a.reviewOrganization(ctx, ChannelDetailsChange{ChannelID: channel.ID, Name: values["name"], Topic: values["topic"]}, "Channel: "+channel.Name+" ("+channel.ID+")", "Proposed name: "+values["name"], "Proposed topic: "+values["topic"])
	}
	if args[0] == "privacy" {
		values, err := managementOptions(args[2:], "target", "reason")
		if err != nil {
			return err
		}
		if values["target"] != "group-e2ee" && values["target"] != "semi-public" {
			return Fail("MANAGEMENT_INPUT_INVALID", "The proposed Channel mode must be group-e2ee or semi-public. A Sovereign relationship cannot be selected as a Channel mode.", 2)
		}
		if err = localField(values["reason"], "Proposal reason", 2048, false); err != nil {
			return err
		}
		return a.reviewOrganization(ctx, PrivacyProposalChange{ChannelID: channel.ID, Target: values["target"], Reason: values["reason"]}, "Channel: "+channel.Name+" ("+channel.ID+")", "Current mode: "+channel.Kind+" · proposed mode: "+values["target"], "Reason: "+values["reason"], "A proposal changes no posture or historical confidentiality. A signed Owner transition and every affected device's exact risk-consent scope remain separate requirements.")
	}
	return Fail("USAGE", "channel edit | privacy; use help channel.", 2)
}

func (a *App) managementCommand(ctx context.Context, args []string) error {
	if len(args) == 0 {
		args = []string{"status"}
	}
	if a.management != nil && !a.managementContextCurrent() {
		a.management = nil
		return Fail("OWNER_CONTEXT_RETIRED", "The original review belongs to a retired account/device/disclosure context. No action was replayed.", 3)
	}
	if args[0] == "status" && len(args) == 1 {
		if a.management == nil {
			return a.emit("management status", map[string]string{"status": "idle"}, "No current Owner-prepared organization change.")
		}
		return a.emit("management status", map[string]any{"review": a.management.review, "operationHandle": a.management.operationID}, "Review state: "+a.management.review.Status, "An uncertain operation is reconciled, never submitted again.")
	}
	if a.ManagementOwner == nil {
		return Fail("OWNER_BINDING_UNAVAILABLE", "The organization management Owner is not connected. There is no prepared mutation to confirm, cancel or reconcile.", 3)
	}
	if a.management == nil {
		return Fail("MANAGEMENT_REVIEW_REQUIRED", "Prepare and review a scoped Group, Space or Channel proposal first.", 3)
	}
	state := a.management
	if args[0] == "cancel" && len(args) == 1 {
		if state.operationID != "" || state.review.Status != "prepared" {
			return Fail("MANAGEMENT_UNCERTAIN", "The original commit is uncertain. Reconcile it; cancelling a local review cannot undo an unknown outcome.", 3)
		}
		if err := a.ManagementOwner.Cancel(ctx, state.review.ReviewHandle); err != nil {
			return err
		}
		a.management = nil
		return a.emit("management cancel", map[string]string{"status": "cancelled"}, "Owner review cancelled. No commit was requested.")
	}
	var result OrganizationCommitResult
	var err error
	if args[0] == "confirm" && len(args) == 2 && args[1] == "--confirm" {
		if err = a.requireInteractive(); err != nil {
			return err
		}
		if state.operationID != "" || state.review.Status != "prepared" {
			return Fail("MANAGEMENT_UNCERTAIN", "Reconcile the original operation. Another confirmation would create an unsafe repeat.", 3)
		}
		if state.review.ExpiresAt <= time.Now().UnixMilli() {
			a.management = nil
			return Fail("MANAGEMENT_REVIEW_EXPIRED", "The Owner review expired. Prepare and review the current scope again.", 3)
		}
		state.review.Status = "committing"
		// The immutable prepared handle remains a valid reconciliation handle
		// even if the transport loses the Confirm response before an operation
		// handle can be returned. Store it before crossing the Owner boundary.
		state.operationID = state.review.ReviewHandle
		result, err = a.ManagementOwner.Confirm(ctx, state.review.ReviewHandle, state.fence)
	} else if args[0] == "reconcile" && len(args) == 1 && state.operationID != "" {
		result, err = a.ManagementOwner.Reconcile(ctx, state.operationID, state.fence)
	} else {
		return Fail("USAGE", "management status | confirm --confirm | cancel | reconcile", 2)
	}
	if err != nil {
		state.review.Status = "uncertain"
		return Fail("MANAGEMENT_OUTCOME_UNCERTAIN", "The original Owner operation did not return a usable outcome. Confirmation is blocked; resolve the original operation through its Owner. No commit is repeated.", 4)
	}
	if err = a.connected(ctx); err != nil {
		return err
	}
	if !a.managementContextCurrent() {
		a.management = nil
		return Fail("OWNER_CONTEXT_RETIRED", "The original result belongs to a retired context and was not displayed. The Owner retains its actual operation; no new commit was attempted.", 3)
	}
	switch result.Status {
	case "confirmed":
		a.management = nil
		return a.emit("management result", result, result.Summary)
	case "uncertain":
		state.review.Status = "uncertain"
		if localField(result.OperationHandle, "Original operation handle", 256, false) != nil {
			return Fail("OWNER_RESULT_INVALID", "An uncertain result requires the original opaque operation handle.", 4)
		}
		state.operationID = result.OperationHandle
		return a.emit("management result", result, "Outcome unconfirmed: "+result.Reason, "Use management reconcile for this original operation; do not repeat confirmation.")
	case "unavailable":
		a.management = nil
		return Fail("OWNER_BINDING_UNAVAILABLE", result.Reason, 3)
	case "denied", "revoked", "failed":
		a.management = nil
		return Fail("OWNER_ACTION_REFUSED", result.Reason, 5)
	}
	state.review.Status = "uncertain"
	return Fail("OWNER_RESULT_INVALID", "The Owner returned an unsupported result. No success or safe retry is claimed; the original operation requires Owner reconciliation.", 4)
}

func (a *App) managementContextCurrent() bool {
	state := a.management
	o := a.Client.Current.Snapshot.Organization
	return state != nil && o != nil && o.Authority == "synthetic-unverified" && a.Client.Current.Owner.Session.Status == "unlocked" && a.Client.Current.Owner.Fence == state.fence && o.Principal.AccountID == state.principal.AccountID && o.Principal.DeviceID == state.principal.DeviceID
}
