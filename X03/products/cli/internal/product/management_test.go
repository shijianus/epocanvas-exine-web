package product

import (
	"context"
	"errors"
	"strings"
	"testing"
	"time"
)

type managementTestOwner struct {
	reviews, confirms, reconciles, cancels int
	onReview                               func()
	onConfirm                              func()
	commitError                            error
	commitResult                           *OrganizationCommitResult
	reconcileError                         error
	expectedReconcile, lastReconcile       string
	changes                                []OrganizationChange
}

func (m *managementTestOwner) Review(_ context.Context, change OrganizationChange, _ OwnerFence) (OrganizationReview, error) {
	m.reviews++
	m.changes = append(m.changes, change)
	if m.onReview != nil {
		m.onReview()
	}
	return OrganizationReview{Status: "prepared", ReviewHandle: "opaque-review", ExpiresAt: time.Now().Add(time.Minute).UnixMilli(), Summary: []string{"PRIVATE_CURRENT_OWNER_REVIEW"}}, nil
}
func (m *managementTestOwner) Confirm(_ context.Context, _ string, _ OwnerFence) (OrganizationCommitResult, error) {
	m.confirms++
	if m.onConfirm != nil {
		m.onConfirm()
	}
	if m.commitError != nil {
		return OrganizationCommitResult{}, m.commitError
	}
	if m.commitResult != nil {
		return *m.commitResult, nil
	}
	return OrganizationCommitResult{Status: "uncertain", OperationHandle: "original-operation", Reason: "Original response needs reconciliation"}, nil
}
func (m *managementTestOwner) Reconcile(_ context.Context, handle string, _ OwnerFence) (OrganizationCommitResult, error) {
	m.reconciles++
	m.lastReconcile = handle
	expected := m.expectedReconcile
	if expected == "" {
		expected = "original-operation"
	}
	if handle != expected {
		return OrganizationCommitResult{}, errors.New("incorrect operation")
	}
	if m.reconcileError != nil {
		return OrganizationCommitResult{}, m.reconcileError
	}
	return OrganizationCommitResult{Status: "confirmed", Summary: "Owner confirmed original scoped change"}, nil
}
func (m *managementTestOwner) Cancel(_ context.Context, _ string) error {
	m.cancels++
	return nil
}
func managementBackend(t *testing.T) *testBackend {
	b := orgBackend(t)
	b.env.Owner.Fence = OwnerFence{AccountEpoch: 1, ContextGeneration: 1, DisclosureGeneration: 1}
	group := &b.env.Snapshot.Organization.Groups[0]
	group.Membership = "joined"
	group.Permissions = grant("group", group.ID, "metadata", "read", "viewMembers", "manageMembers", "managePolicy")
	group.Members = []Member{{ID: "member", Name: "Current member"}}
	channel := &b.env.Snapshot.Organization.Channels[1]
	channel.Membership = "joined"
	channel.Permissions = grant("channel", channel.ID, "metadata", "read", "viewMembers", "manageMembers", "managePolicy")
	return b
}
func TestManagementProposalsRemainUnavailableWithoutOwner(t *testing.T) {
	cases := [][]string{
		{"group", "invite", "group", "--account", "new-account"},
		{"group", "remove", "group", "--member", "member", "--reason", "Membership ended"},
		{"group", "leave", "group"},
		{"channel", "invite", "independent", "--account", "new-account"},
		{"channel", "remove", "independent", "--member", "p", "--reason", "Membership ended"},
		{"channel", "leave", "independent"},
		{"space", "edit", "space", "--name", "新計畫", "--order", "2", "--channels", "publicly-visible,independent"},
		{"channel", "edit", "independent", "--name", "Planning", "--topic", "This week"},
		{"channel", "privacy", "independent", "--target", "semi-public", "--reason", "Published policy proposal"},
	}
	for _, command := range cases {
		t.Run(strings.Join(command[:2], "-"), func(t *testing.T) {
			b := managementBackend(t)
			a, out := newApp(t, b)
			err := a.Execute(context.Background(), command)
			var failure *Error
			if !errors.As(err, &failure) || failure.Code != "OWNER_BINDING_UNAVAILABLE" || failure.Exit != 3 {
				t.Fatalf("wrong unavailable result: %v", err)
			}
			if len(b.intents) != 0 || !strings.Contains(out.String(), "local proposal") {
				t.Fatalf("unbound mutation or missing proposal: %s", out)
			}
		})
	}
}
func TestManagementScopesAndFieldsFailClosed(t *testing.T) {
	cases := [][]string{
		{"channel", "invite", "publicly-visible", "--account", "person"},
		{"channel", "privacy", "publicly-visible", "--target", "semi-public", "--reason", "Group role is insufficient"},
		{"group", "remove", "group", "--member", "undisclosed", "--reason", "No target authority"},
		{"space", "edit", "space", "--name", "Planning", "--order", "1", "--channels", "hidden"},
		{"space", "edit", "space", "--name", "Planning", "--order", "1", "--channels", "independent,independent"},
		{"space", "edit", "space", "--name", "Planning", "--order", "-1", "--channels", "independent"},
		{"channel", "privacy", "independent", "--target", "sovereign", "--reason", "Wrong object"},
		{"channel", "edit", "independent", "--name", "A", "--name", "B", "--topic", "ambiguous"},
		{"group", "invite", "group", "--account", "person", "--password", "SECRET"},
		{"group", "invite", "group", "--account", "person\x1b]52;c;abc\a"},
	}
	for _, command := range cases {
		b := managementBackend(t)
		a, _ := newApp(t, b)
		owner := &managementTestOwner{}
		a.ManagementOwner = owner
		if a.Execute(context.Background(), command) == nil || owner.reviews != 0 || len(b.intents) != 0 {
			t.Fatalf("invalid proposal reached Owner: %v", command[:2])
		}
	}
}
func TestManagementReviewUncertainAndOriginalReconcile(t *testing.T) {
	b := managementBackend(t)
	a, out := newApp(t, b)
	owner := &managementTestOwner{}
	a.ManagementOwner = owner
	if err := a.Execute(context.Background(), []string{"group", "invite", "group", "--account", "new-account"}); err != nil {
		t.Fatal(err)
	}
	if _, ok := owner.changes[0].(MemberInviteChange); !ok {
		t.Fatal("proposal lost its strong application type")
	}
	if err := a.Execute(context.Background(), []string{"management", "confirm", "--confirm"}); err != nil {
		t.Fatal(err)
	}
	for _, command := range [][]string{{"management", "confirm", "--confirm"}, {"management", "cancel"}} {
		if a.Execute(context.Background(), command) == nil {
			t.Fatal("uncertain operation allowed repeat/cancel-as-undo")
		}
	}
	if owner.confirms != 1 || owner.cancels != 0 {
		t.Fatal("unknown result repeated or pretended undone")
	}
	if err := a.Execute(context.Background(), []string{"management", "reconcile"}); err != nil {
		t.Fatal(err)
	}
	if owner.reconciles != 1 || a.management != nil || !strings.Contains(out.String(), "Owner confirmed original scoped change") {
		t.Fatal("original operation not resolved")
	}
}
func TestManagementLostCommitResultNeverEnablesRetry(t *testing.T) {
	b := managementBackend(t)
	a, _ := newApp(t, b)
	owner := &managementTestOwner{commitError: errors.New("transport interrupted"), expectedReconcile: "opaque-review"}
	a.ManagementOwner = owner
	if err := a.Execute(context.Background(), []string{"group", "invite", "group", "--account", "new-account"}); err != nil {
		t.Fatal(err)
	}
	for i := 0; i < 2; i++ {
		if a.Execute(context.Background(), []string{"management", "confirm", "--confirm"}) == nil {
			t.Fatal("lost result became confirmed")
		}
	}
	if owner.confirms != 1 {
		t.Fatal("lost result allowed a fresh commit")
	}
	if a.management == nil || a.management.operationID != "opaque-review" {
		t.Fatal("lost response discarded the immutable original review handle")
	}
	owner.reconcileError = errors.New("original operation status temporarily unavailable")
	if a.Execute(context.Background(), []string{"management", "reconcile"}) == nil || a.management == nil || a.management.operationID != "opaque-review" || owner.lastReconcile != "opaque-review" {
		t.Fatal("failed reconciliation discarded or replaced the original handle")
	}
	owner.reconcileError = nil
	if err := a.Execute(context.Background(), []string{"management", "reconcile"}); err != nil {
		t.Fatal(err)
	}
	if a.management != nil || owner.confirms != 1 || owner.reconciles != 2 || owner.lastReconcile != "opaque-review" {
		t.Fatal("lost-confirm resolution created a new operation")
	}
}

func TestManagementPendingReviewCannotBeReplaced(t *testing.T) {
	b := managementBackend(t)
	a, _ := newApp(t, b)
	owner := &managementTestOwner{}
	a.ManagementOwner = owner
	proposal := []string{"group", "invite", "group", "--account", "new-account"}
	if err := a.Execute(context.Background(), proposal); err != nil {
		t.Fatal(err)
	}
	for _, uncertain := range []bool{false, true} {
		if uncertain {
			if err := a.Execute(context.Background(), []string{"management", "confirm", "--confirm"}); err != nil {
				t.Fatal(err)
			}
		}
		before := a.management
		if a.Execute(context.Background(), []string{"channel", "edit", "independent", "--name", "Replacement", "--topic", "Do not replace original operation"}) == nil || a.management != before || owner.reviews != 1 {
			t.Fatal("a new proposal replaced the prepared or uncertain original operation")
		}
	}
	if err := a.Execute(context.Background(), []string{"management", "reconcile"}); err != nil {
		t.Fatal(err)
	}
	if err := a.Execute(context.Background(), proposal); err != nil || owner.reviews != 2 {
		t.Fatal("resolved operation did not permit a later independent proposal")
	}
}

func TestManagementInvalidOutcomeRetainsOriginalReviewHandle(t *testing.T) {
	for _, result := range []OrganizationCommitResult{{Status: "unknown-result"}, {Status: "uncertain"}} {
		t.Run(result.Status, func(t *testing.T) {
			b := managementBackend(t)
			a, _ := newApp(t, b)
			owner := &managementTestOwner{commitResult: &result, expectedReconcile: "opaque-review"}
			a.ManagementOwner = owner
			if err := a.Execute(context.Background(), []string{"group", "leave", "group"}); err != nil {
				t.Fatal(err)
			}
			if a.Execute(context.Background(), []string{"management", "confirm", "--confirm"}) == nil || a.management == nil || a.management.operationID != "opaque-review" {
				t.Fatal("unusable Owner outcome lost original reconciliation identity")
			}
			if err := a.Execute(context.Background(), []string{"management", "reconcile"}); err != nil || owner.confirms != 1 || owner.lastReconcile != "opaque-review" {
				t.Fatal("invalid outcome required a new commit instead of original resolution")
			}
		})
	}
}
func TestManagementRetiredReviewCannotDisplayOrCommit(t *testing.T) {
	for _, changeDuringReview := range []bool{true, false} {
		b := managementBackend(t)
		a, out := newApp(t, b)
		retire := func() {
			b.mu.Lock()
			defer b.mu.Unlock()
			b.env.Owner.Fence.AccountEpoch++
			b.env.Snapshot.Organization.Principal.AccountID = "another-account"
			b.env.Revision++
		}
		owner := &managementTestOwner{}
		a.ManagementOwner = owner
		if changeDuringReview {
			owner.onReview = retire
		}
		err := a.Execute(context.Background(), []string{"group", "invite", "group", "--account", "new-account"})
		if changeDuringReview {
			if err == nil || strings.Contains(out.String(), "PRIVATE_CURRENT_OWNER_REVIEW") {
				t.Fatal("old-account prepared review displayed")
			}
		} else {
			if err != nil {
				t.Fatal(err)
			}
			out.Reset()
			retire()
			if a.Execute(context.Background(), []string{"management", "status"}) == nil || strings.Contains(out.String(), "PRIVATE_CURRENT_OWNER_REVIEW") {
				t.Fatal("retired review status disclosed")
			}
		}
		if owner.confirms != 0 || a.management != nil {
			t.Fatal("retired review remained actionable")
		}
	}
}
func TestManagementMetadataCannotConfirmPreparedMutation(t *testing.T) {
	b := managementBackend(t)
	a, _ := newApp(t, b)
	owner := &managementTestOwner{}
	a.ManagementOwner = owner
	if err := a.Execute(context.Background(), []string{"group", "invite", "group", "--account", "new-account"}); err != nil {
		t.Fatal(err)
	}
	a.JSON = true
	if a.Execute(context.Background(), []string{"management", "confirm", "--confirm"}) == nil || owner.confirms != 0 {
		t.Fatal("metadata JSON accepted destructive confirmation")
	}
}

func TestManagementCommitResultCannotRefillRetiredContext(t *testing.T) {
	b := managementBackend(t)
	a, out := newApp(t, b)
	owner := &managementTestOwner{onConfirm: func() {
		b.mu.Lock()
		defer b.mu.Unlock()
		b.env.Owner.Fence.DisclosureGeneration++
		b.env.Owner.Session.Status = "locked"
		b.env.Revision++
	}}
	a.ManagementOwner = owner
	if err := a.Execute(context.Background(), []string{"group", "invite", "group", "--account", "new-account"}); err != nil {
		t.Fatal(err)
	}
	out.Reset()
	if a.Execute(context.Background(), []string{"management", "confirm", "--confirm"}) == nil || out.Len() != 0 || a.management != nil {
		t.Fatal("retired commit result remained visible or actionable")
	}
	if owner.confirms != 1 {
		t.Fatal("wrong original operation count")
	}
}

func TestManagementPreparedReviewCancellation(t *testing.T) {
	b := managementBackend(t)
	a, out := newApp(t, b)
	owner := &managementTestOwner{}
	a.ManagementOwner = owner
	if err := a.Execute(context.Background(), []string{"group", "invite", "group", "--account", "new-account"}); err != nil {
		t.Fatal(err)
	}
	if err := a.Execute(context.Background(), []string{"management", "cancel"}); err != nil {
		t.Fatal(err)
	}
	if owner.cancels != 1 || owner.confirms != 0 || a.management != nil || !strings.Contains(out.String(), "Owner review cancelled") {
		t.Fatal("review cancellation did not preserve the commit boundary")
	}
}

func TestManagementExpiredReviewCannotConfirm(t *testing.T) {
	b := managementBackend(t)
	a, _ := newApp(t, b)
	owner := &managementTestOwner{}
	a.ManagementOwner = owner
	if err := a.Execute(context.Background(), []string{"group", "invite", "group", "--account", "new-account"}); err != nil {
		t.Fatal(err)
	}
	a.management.review.ExpiresAt = time.Now().Add(-time.Second).UnixMilli()
	if a.Execute(context.Background(), []string{"management", "confirm", "--confirm"}) == nil || owner.confirms != 0 || a.management != nil {
		t.Fatal("expired review remained actionable")
	}
}
