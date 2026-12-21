package product

import (
	"context"
	"encoding/json"
	"strings"
	"testing"
)

func grant(kind, id string, allowed ...string) Permissions {
	p := Permissions{}
	for _, name := range []string{"metadata", "read", "send", "viewMembers", "manageMembers", "managePolicy"} {
		yes := false
		for _, a := range allowed {
			if a == name {
				yes = true
			}
		}
		p[name] = PermissionDecision{Allowed: yes, Reason: "Exact object authority", Scope: PermissionScope{Kind: kind, ID: id}}
	}
	return p
}
func orgBackend(t *testing.T) *testBackend {
	b := newBackend(t)
	g := "group"
	s := "space"
	b.env.Snapshot.Organization = &Organization{Authority: "synthetic-unverified", Revision: 1, CurrentGroupID: &g, Principal: Principal{AccountID: "alex", DeviceID: "device"},
		Groups: []Group{{ID: g, Name: "Local organization", Role: "Group administrator", Permissions: grant("group", g, "metadata", "read", "manageMembers", "managePolicy")}},
		Spaces: []Space{{ID: s, GroupID: g, Name: "Main Space", ChannelIDs: []string{"publicly-visible", "independent"}}},
		Channels: []Channel{
			{ID: "publicly-visible", GroupID: &g, SpaceID: &s, Name: "Read-only Channel", Role: "Read-only member", Permissions: grant("channel", "publicly-visible", "metadata", "read")},
			{ID: "independent", GroupID: &g, Name: "Referenced Channel", Role: "Channel administrator", Permissions: grant("channel", "independent", "metadata", "read", "viewMembers", "manageMembers"), Members: []Member{{ID: "p", Name: "Permitted person"}}},
			{ID: "not-joined", GroupID: &g, Name: "Directory entry", Role: "Not a Channel member", Permissions: grant("channel", "not-joined", "metadata")},
			{ID: "hidden", GroupID: &g, Name: "SECRET_CHANNEL_NAME", Permissions: grant("channel", "hidden"), Members: []Member{{Name: "SECRET_MEMBER_NAME"}}},
		},
	}
	return b
}

func TestGroupRoleCannotGrantChannelReadOrMembers(t *testing.T) {
	b := orgBackend(t)
	a, out := newApp(t, b)
	for _, args := range [][]string{{"channel", "select", "not-joined"}, {"channel", "members", "publicly-visible"}, {"channel", "show", "hidden"}, {"channel", "members", "hidden"}} {
		if a.Execute(context.Background(), args) == nil {
			t.Fatalf("unauthorized command accepted: %v", args)
		}
	}
	if len(b.intents) != 0 {
		t.Fatal("displayed role reached a mutation path")
	}
	if strings.Contains(out.String(), "SECRET_") {
		t.Fatal("hidden metadata disclosed")
	}
}
func TestDirectoryJSONOmitsUnauthorizedObjectsAndMembers(t *testing.T) {
	b := orgBackend(t)
	a, out := newApp(t, b)
	a.JSON = true
	if err := a.Execute(context.Background(), []string{"channel", "list"}); err != nil {
		t.Fatal(err)
	}
	if strings.Contains(out.String(), "SECRET_") || strings.Contains(out.String(), "Permitted person") {
		t.Fatal("directory leaked member lists or hidden metadata")
	}
	var got struct {
		Data []Channel `json:"data"`
	}
	if err := json.Unmarshal(out.Bytes(), &got); err != nil {
		t.Fatal(err)
	}
	if len(got.Data) != 3 {
		t.Fatalf("unexpected directory: %s", out)
	}
}
func TestSameChannelReferenceInAnotherSpaceDoesNotDuplicateAuthority(t *testing.T) {
	b := orgBackend(t)
	s := "space"
	b.env.Snapshot.Organization.CurrentSpaceID = &s
	a, out := newApp(t, b)
	a.JSON = true
	if err := a.Execute(context.Background(), []string{"channel", "list"}); err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(out.String(), "Referenced Channel") {
		t.Fatal("authorized repeated Space reference lost")
	}
	if strings.Contains(out.String(), "Directory entry") {
		t.Fatal("Space filter ignored explicit references")
	}
}
func TestWrongPermissionScopeIsNotAnEffectiveGrant(t *testing.T) {
	b := orgBackend(t)
	b.env.Snapshot.Organization.Channels[0].Permissions["read"] = PermissionDecision{Allowed: true, Scope: PermissionScope{Kind: "group", ID: "group"}}
	a, _ := newApp(t, b)
	if a.Execute(context.Background(), []string{"channel", "select", "publicly-visible"}) == nil {
		t.Fatal("Group read grant substituted for Channel read")
	}
}

func TestGroupGrantCannotStartPrivateRelationship(t *testing.T) {
	b := orgBackend(t)
	b.env.Snapshot.Organization.Contacts = []Contact{{ID: "person", Name: "Known person", ConversationID: "private", CanStart: PermissionDecision{Allowed: true, Scope: PermissionScope{Kind: "group", ID: "group"}}}}
	a, _ := newApp(t, b)
	if a.Execute(context.Background(), []string{"contact", "open", "person"}) == nil || len(b.intents) != 0 {
		t.Fatal("unrelated grant started a private relationship")
	}
}
func TestStaleProjectionDoesNotRestoreOldAccountData(t *testing.T) {
	b := newBackend(t)
	a, _ := newApp(t, b)
	if err := a.Client.Connect(context.Background()); err != nil {
		t.Fatal(err)
	}
	a.Client.Current.Revision = 10
	a.Client.Current.Snapshot.Generation = 4
	a.Client.Current.Snapshot.Messages = nil
	old := b.env
	old.Revision = 9
	old.Snapshot.Generation = 3
	if a.Client.accept(old) == nil {
		t.Fatal("stale response accepted")
	}
	if len(a.Client.Current.Snapshot.Messages) != 0 || a.Client.Current.Revision != 10 {
		t.Fatal("old plaintext repainted")
	}
}
func TestPlaintextPreviewNeverEntersMetadataJSON(t *testing.T) {
	b := newBackend(t)
	body := "PRIVATE_ATTACHMENT_BODY"
	b.env.Owner.Attachment.PreviewText = &body
	b.env.Owner.Attachment.PreviewOpen = true
	a, out := newApp(t, b)
	a.JSON = true
	if err := a.Execute(context.Background(), []string{"attachment", "status"}); err != nil {
		t.Fatal(err)
	}
	if strings.Contains(out.String(), body) {
		t.Fatal("preview body leaked in metadata output")
	}
}
func TestReplyBindsAuthorizedOriginalAndSeparateNewText(t *testing.T) {
	b := newBackend(t)
	a, _ := newApp(t, b)
	if err := a.Execute(context.Background(), []string{"message", "reply", "m1", "--text", "new words"}); err != nil {
		t.Fatal(err)
	}
	if len(b.intents) != 1 || b.intents[0].Quote == nil || b.intents[0].Quote.ID != "m1" || *b.intents[0].Text != "new words" {
		t.Fatal("quote merged into editable text or missing")
	}
	if a.Execute(context.Background(), []string{"message", "reply", "unknown", "--text", "new words"}) == nil {
		t.Fatal("unavailable quote accepted")
	}
}
func TestConsentScopeChangeRequiresFreshInteractiveReview(t *testing.T) {
	b := orgBackend(t)
	b.env.Snapshot.Selected = "publicly-visible"
	b.env.Snapshot.Conversations = []Conversation{{ID: "publicly-visible", Kind: "semi-public"}}
	b.env.Owner.Consent.Disclosure = &ConsentDisclosure{Authority: "synthetic-unverified", AccountID: "alex", DeviceID: "device", RoomID: "publicly-visible", EffectivePrivacyEpoch: "1", PostureEventID: "event1", Operator: "Named server", RecipientScope: "Current members", Reason: "admin_policy", Revision: "group-semipublic-risk-v2"}
	a, out := newApp(t, b)
	if err := a.Execute(context.Background(), []string{"chat", "consent"}); err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(out.String(), consentChinese) || !strings.Contains(out.String(), consentEnglish) {
		t.Fatal("full bilingual notice absent")
	}
	b.env.Owner.Consent.Disclosure.EffectivePrivacyEpoch = "2"
	before := len(b.intents)
	if a.Execute(context.Background(), []string{"chat", "consent", "accept", "--confirm"}) == nil {
		t.Fatal("old review authorized new scope")
	}
	if len(b.intents) != before {
		t.Fatal("invalid consent reached Owner")
	}
}
func TestContextualHelpDoesNotRequireBackend(t *testing.T) {
	b := newBackend(t)
	a, out := newApp(t, b)
	b.server.Close()
	if err := a.Execute(context.Background(), []string{"group", "--help"}); err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(out.String(), "group members") {
		t.Fatal("missing actionable help")
	}
}
func TestUnboundManagementReturnsNoSyntheticSuccess(t *testing.T) {
	b := orgBackend(t)
	a, _ := newApp(t, b)
	err := a.Execute(context.Background(), []string{"group", "manage", "group"})
	if err == nil || !strings.Contains(err.Error(), "OWNER_BINDING_UNAVAILABLE") {
		t.Fatal(err)
	}
	if len(b.intents) != 0 {
		t.Fatal("invented management RPC")
	}
}
