package product

import (
	"context"
	"fmt"
	"strings"
)

// Shared organization Owner projections, not ECIPC/1 fields or UI-local grants.
type PermissionScope struct {
	Kind string `json:"kind"`
	ID   string `json:"id"`
}
type PermissionDecision struct {
	Allowed bool            `json:"allowed"`
	Reason  string          `json:"reason"`
	Scope   PermissionScope `json:"scope"`
}
type Permissions map[string]PermissionDecision
type Principal struct {
	AccountID   string `json:"accountId"`
	DisplayName string `json:"displayName"`
	DeviceID    string `json:"deviceId"`
	DeviceName  string `json:"deviceName"`
}
type Member struct {
	ID   string `json:"id"`
	Name string `json:"name"`
	Role string `json:"role"`
}
type Group struct {
	ID          string      `json:"id"`
	Name        string      `json:"name"`
	Description string      `json:"description"`
	Membership  string      `json:"membership"`
	Role        string      `json:"role"`
	Permissions Permissions `json:"effectivePermissions"`
	Members     []Member    `json:"members,omitempty"`
}
type Space struct {
	ID          string   `json:"id"`
	GroupID     string   `json:"groupId"`
	Name        string   `json:"name"`
	Description string   `json:"description"`
	Authority   string   `json:"authority"`
	ChannelIDs  []string `json:"channelIds,omitempty"`
}
type Channel struct {
	ID          string      `json:"id"`
	GroupID     *string     `json:"groupId"`
	SpaceID     *string     `json:"spaceId"`
	Name        string      `json:"name"`
	Description string      `json:"description"`
	Kind        string      `json:"kind"`
	Membership  string      `json:"membership"`
	Role        string      `json:"role"`
	Permissions Permissions `json:"effectivePermissions"`
	Members     []Member    `json:"members,omitempty"`
}
type Contact struct {
	ID             string             `json:"id"`
	Name           string             `json:"name"`
	ConversationID string             `json:"conversationId,omitempty"`
	CanStart       PermissionDecision `json:"canStart"`
}
type Organization struct {
	Authority      string    `json:"authority"`
	Revision       int       `json:"revision"`
	CurrentGroupID *string   `json:"currentGroupId"`
	CurrentSpaceID *string   `json:"currentSpaceId"`
	Principal      Principal `json:"principal"`
	Groups         []Group   `json:"groups"`
	Spaces         []Space   `json:"spaces"`
	Channels       []Channel `json:"channels"`
	Contacts       []Contact `json:"contacts"`
}
type OrganizationAction struct {
	Type           string  `json:"type"`
	GroupID        string  `json:"groupId,omitempty"`
	SpaceID        *string `json:"spaceId,omitempty"`
	ContactID      string  `json:"contactId,omitempty"`
	ConversationID string  `json:"conversationId,omitempty"`
	Preference     string  `json:"preference,omitempty"`
	Value          *bool   `json:"value,omitempty"`
}

func (a *App) organization() (*Organization, error) {
	o := a.Client.Current.Snapshot.Organization
	if o == nil || o.Authority != "synthetic-unverified" {
		return nil, Fail("ORGANIZATION_UNAVAILABLE", "The current Owner has not supplied an authorized organization view. No role or membership was inferred.", 4)
	}
	return o, nil
}
func admitted(p Permissions, key, kind, id string) bool {
	d, ok := p[key]
	return ok && d.Allowed && d.Scope.Kind == kind && d.Scope.ID == id
}
func (a *App) groupByID(id string) (Group, error) {
	o, err := a.organization()
	if err != nil {
		return Group{}, err
	}
	if id == "" && o.CurrentGroupID != nil {
		id = *o.CurrentGroupID
	}
	for _, g := range o.Groups {
		if (g.ID == id || strings.EqualFold(g.Name, id)) && admitted(g.Permissions, "metadata", "group", g.ID) {
			return g, nil
		}
	}
	return Group{}, Fail("GROUP_UNAVAILABLE", "This Group is unavailable in the current account context. Use group list for authorized choices.", 5)
}
func (a *App) channelByID(id string) (Channel, error) {
	o, err := a.organization()
	if err != nil {
		return Channel{}, err
	}
	if id == "" {
		id = a.Client.Current.Snapshot.Selected
	}
	for _, c := range o.Channels {
		if (c.ID == id || strings.EqualFold(c.Name, id)) && admitted(c.Permissions, "metadata", "channel", c.ID) {
			return c, nil
		}
	}
	return Channel{}, Fail("CHANNEL_UNAVAILABLE", "This Channel is unavailable in the current account context. Use channel list for authorized choices.", 5)
}
func permissionLines(p Permissions, kind, id string) []string {
	labels := map[string]string{"metadata": "Discover", "read": "Read", "send": "Send", "viewMembers": "View members", "manageMembers": "Manage members", "managePolicy": "Manage policy"}
	lines := []string{}
	for _, name := range []string{"metadata", "read", "send", "viewMembers", "manageMembers", "managePolicy"} {
		d, ok := p[name]
		if !ok || d.Scope.Kind != kind || d.Scope.ID != id {
			lines = append(lines, labels[name]+": unavailable")
			continue
		}
		verdict := "not allowed"
		if d.Allowed {
			verdict = "allowed"
		}
		line := fmt.Sprintf("%-15s %s", labels[name]+":", verdict)
		if d.Reason != "" {
			line += " · " + d.Reason
		}
		lines = append(lines, line)
	}
	return lines
}
func (a *App) members(command, kind, id string, p Permissions, members []Member) error {
	if !admitted(p, "viewMembers", kind, id) {
		return Fail("MEMBERS_UNAVAILABLE", "The Owner does not permit this member list for the current account. Organization roles do not grant Channel access.", 5)
	}
	if members == nil {
		return Fail("MEMBERS_UNAVAILABLE", "The current Owner has not supplied this member list. Its absence is not proof that the object has no members.", 4)
	}
	lines := []string{"Members · " + id}
	for _, m := range members {
		lines = append(lines, fmt.Sprintf("%s  %s  %s", m.ID, m.Name, m.Role))
	}
	if len(members) == 0 {
		lines = append(lines, "The authorized member list is empty.")
	}
	return a.emit(command, members, lines...)
}

func (a *App) group(ctx context.Context, args []string) error {
	if len(args) == 0 {
		args = []string{"list"}
	}
	if args[0] == "invite" || args[0] == "remove" || args[0] == "leave" {
		return a.membershipProposal(ctx, "group", args)
	}
	o, err := a.organization()
	if err != nil {
		return err
	}
	if args[0] == "list" {
		if len(args) != 1 {
			return Fail("USAGE", "group list", 2)
		}
		rows := []Group{}
		lines := []string{"Groups · independent organizations"}
		for _, g := range o.Groups {
			if !admitted(g.Permissions, "metadata", "group", g.ID) {
				continue
			}
			rows = append(rows, Group{ID: g.ID, Name: g.Name, Description: g.Description, Membership: g.Membership, Role: g.Role, Permissions: g.Permissions})
			selected := " "
			if o.CurrentGroupID != nil && *o.CurrentGroupID == g.ID {
				selected = ">"
			}
			lines = append(lines, fmt.Sprintf("%s %s  %s  %s", selected, g.ID, g.Name, g.Role))
		}
		if len(rows) == 0 {
			lines = append(lines, "No Groups are available for this account.")
		}
		return a.emit("group list", rows, lines...)
	}
	if len(args) > 2 {
		return Fail("USAGE", "group show|select|members|permissions [ID]", 2)
	}
	id := ""
	if len(args) == 2 {
		id = args[1]
	}
	g, err := a.groupByID(id)
	if err != nil {
		return err
	}
	switch args[0] {
	case "select":
		if !admitted(g.Permissions, "read", "group", g.ID) {
			return Fail("GROUP_DENIED", "This account cannot enter the Group overview.", 5)
		}
		if err = a.Client.DispatchOrganization(ctx, OrganizationAction{Type: "select-group", GroupID: g.ID}); err != nil {
			return err
		}
		current, err := a.organization()
		if err != nil || current.CurrentGroupID == nil || *current.CurrentGroupID != g.ID || a.Client.Current.Snapshot.Selected != "" {
			return Fail("GROUP_SELECTION_UNCONFIRMED", "The Owner did not confirm this Group context. No message destination was inferred.", 5)
		}
		return a.group(ctx, []string{"show", g.ID})
	case "show":
		lines := []string{g.Name, g.Description, "Role: " + g.Role + " · " + g.Membership, "Group governance has no message timeline. Channels authorize members independently."}
		lines = append(lines, permissionLines(g.Permissions, "group", g.ID)...)
		view := g
		view.Members = nil
		return a.emit("group show", view, lines...)
	case "permissions":
		return a.emit("group permissions", g.Permissions, permissionLines(g.Permissions, "group", g.ID)...)
	case "members":
		return a.members("group members", "group", g.ID, g.Permissions, g.Members)
	case "manage", "join", "leave":
		return Fail("OWNER_BINDING_UNAVAILABLE", "Group membership/management mutation is not bound to an executable Owner in this build. No change was made.", 3)
	}
	return Fail("USAGE", "group list | select ID | show [ID] | members [ID] | permissions [ID]", 2)
}

func (a *App) space(ctx context.Context, args []string) error {
	if len(args) == 0 {
		args = []string{"list"}
	}
	if args[0] == "edit" {
		return a.spaceProposal(ctx, args)
	}
	o, err := a.organization()
	if err != nil {
		return err
	}
	if args[0] == "list" {
		if len(args) > 2 {
			return Fail("USAGE", "space list [GROUP_ID]", 2)
		}
		id := ""
		if len(args) == 2 {
			g, e := a.groupByID(args[1])
			if e != nil {
				return e
			}
			id = g.ID
		} else if o.CurrentGroupID != nil {
			id = *o.CurrentGroupID
		}
		rows := []Space{}
		lines := []string{"Spaces · navigation only; no inherited permissions"}
		for _, s := range o.Spaces {
			if id != "" && s.GroupID != id {
				continue
			}
			if _, e := a.groupByID(s.GroupID); e != nil {
				continue
			}
			rows = append(rows, s)
			lines = append(lines, s.ID+"  "+s.Name+"  Group: "+s.GroupID)
		}
		if len(rows) == 0 {
			lines = append(lines, "No Spaces are available in this context.")
		}
		return a.emit("space list", rows, lines...)
	}
	if args[0] == "select" && len(args) == 2 {
		for _, s := range o.Spaces {
			if s.ID != args[1] {
				continue
			}
			if _, e := a.groupByID(s.GroupID); e != nil {
				return e
			}
			id := s.ID
			if err = a.Client.DispatchOrganization(ctx, OrganizationAction{Type: "select-space", GroupID: s.GroupID, SpaceID: &id}); err != nil {
				return err
			}
			current, err := a.organization()
			if err != nil || current.CurrentGroupID == nil || *current.CurrentGroupID != s.GroupID || current.CurrentSpaceID == nil || *current.CurrentSpaceID != id {
				return Fail("SPACE_SELECTION_UNCONFIRMED", "The Owner did not confirm this Space. No Channel authority was inferred.", 5)
			}
			return a.emit("space select", s, "Space: "+s.Name, "Channel access remains independently authorized. Use channel list.")
		}
		return Fail("SPACE_UNAVAILABLE", "This Space is unavailable in the current account context.", 5)
	}
	return Fail("USAGE", "space list [GROUP_ID] | select SPACE_ID", 2)
}

func (a *App) channel(ctx context.Context, args []string) error {
	if len(args) == 0 {
		args = []string{"list"}
	}
	if args[0] == "invite" || args[0] == "remove" || args[0] == "leave" {
		return a.membershipProposal(ctx, "channel", args)
	}
	if args[0] == "edit" || args[0] == "privacy" {
		return a.channelProposal(ctx, args)
	}
	o, err := a.organization()
	if err != nil {
		return err
	}
	if args[0] == "list" {
		if len(args) > 2 {
			return Fail("USAGE", "channel list [GROUP_ID]", 2)
		}
		group := ""
		if len(args) == 2 {
			g, e := a.groupByID(args[1])
			if e != nil {
				return e
			}
			group = g.ID
		} else if o.CurrentGroupID != nil {
			group = *o.CurrentGroupID
		}
		rows := []Channel{}
		lines := []string{"Channels · independently authorized"}
		for _, c := range o.Channels {
			if !admitted(c.Permissions, "metadata", "channel", c.ID) {
				continue
			}
			if group != "" && (c.GroupID == nil || *c.GroupID != group) {
				continue
			}
			if len(args) == 1 && o.CurrentSpaceID != nil && !spaceReferences(o, *o.CurrentSpaceID, c) {
				continue
			}
			view := c
			view.Members = nil
			rows = append(rows, view)
			lines = append(lines, fmt.Sprintf("%s  %s  [%s]  %s", c.ID, c.Name, c.Kind, c.Role))
		}
		if len(rows) == 0 {
			lines = append(lines, "No Channels are available in this context.")
		}
		return a.emit("channel list", rows, lines...)
	}
	if len(args) > 2 {
		return Fail("USAGE", "channel show|select|members|permissions [ID]", 2)
	}
	id := ""
	if len(args) == 2 {
		id = args[1]
	}
	c, err := a.channelByID(id)
	if err != nil {
		return err
	}
	switch args[0] {
	case "select":
		if !admitted(c.Permissions, "read", "channel", c.ID) {
			return Fail("CHANNEL_READ_DENIED", "This account can discover the Channel but cannot read it.", 5)
		}
		if err = a.selectConversation(ctx, c.ID); err != nil {
			return err
		}
		return a.channel(ctx, []string{"show", c.ID})
	case "show":
		mode := "Encrypted channel · E2EE"
		if c.Kind == "semi-public" {
			mode = "Server-readable channel · the disclosed servers can read new messages"
		}
		lines := []string{c.Name, c.Description, mode, "Role: " + c.Role + " · " + c.Membership}
		lines = append(lines, permissionLines(c.Permissions, "channel", c.ID)...)
		view := c
		view.Members = nil
		return a.emit("channel show", view, lines...)
	case "permissions":
		return a.emit("channel permissions", c.Permissions, permissionLines(c.Permissions, "channel", c.ID)...)
	case "members":
		return a.members("channel members", "channel", c.ID, c.Permissions, c.Members)
	case "manage", "join", "leave", "history-policy":
		return Fail("OWNER_BINDING_UNAVAILABLE", "This Channel change has no executable Owner binding in this build. Its current permission does not create a protocol method.", 3)
	}
	return Fail("USAGE", "channel list [GROUP_ID] | select ID | show [ID] | members [ID] | permissions [ID]", 2)
}

func spaceReferences(o *Organization, spaceID string, c Channel) bool {
	for _, s := range o.Spaces {
		if s.ID != spaceID {
			continue
		}
		if s.ChannelIDs != nil {
			for _, id := range s.ChannelIDs {
				if id == c.ID {
					return true
				}
			}
			return false
		}
	}
	return c.SpaceID != nil && *c.SpaceID == spaceID
}

func (a *App) contact(ctx context.Context, args []string) error {
	if len(args) == 0 {
		args = []string{"list"}
	}
	o, err := a.organization()
	if err != nil {
		return err
	}
	if args[0] == "list" && len(args) == 1 {
		lines := []string{"Contacts · authorized private relationships"}
		for _, c := range o.Contacts {
			lines = append(lines, c.ID+"  "+c.Name)
		}
		if len(o.Contacts) == 0 {
			lines = append(lines, "No contacts are available.")
		}
		return a.emit("contact list", o.Contacts, lines...)
	}
	if args[0] == "open" && len(args) == 2 {
		for _, c := range o.Contacts {
			if c.ID != args[1] {
				continue
			}
			if !c.CanStart.Allowed || c.ConversationID == "" || c.CanStart.Scope.Kind != "sovereign" || c.CanStart.Scope.ID != c.ConversationID {
				return Fail("CONTACT_UNAVAILABLE", c.CanStart.Reason, 5)
			}
			if err = a.Client.DispatchOrganization(ctx, OrganizationAction{Type: "open-contact", ContactID: c.ID}); err != nil {
				return err
			}
			if a.Client.Current.Snapshot.Selected != c.ConversationID {
				return Fail("CONVERSATION_SELECTION_UNCONFIRMED", "The Owner did not confirm the authorized private relationship. No new relationship was inferred.", 5)
			}
			return a.emit("contact open", map[string]string{"selected": a.Client.Current.Snapshot.Selected}, "Conversation opened: "+c.Name)
		}
		return Fail("CONTACT_UNAVAILABLE", "This contact is unavailable in the current account context.", 5)
	}
	return Fail("USAGE", "contact list | open CONTACT_ID", 2)
}

func (a *App) preference(ctx context.Context, args []string) error {
	if len(args) < 2 || len(args) > 3 {
		return Fail("USAGE", "chat pin|mute|archive on|off [CONVERSATION_ID]", 2)
	}
	prefs := map[string]string{"pin": "pinned", "mute": "muted", "archive": "archived"}
	name, ok := prefs[args[0]]
	if !ok || (args[1] != "on" && args[1] != "off") {
		return Fail("USAGE", "chat pin|mute|archive on|off [CONVERSATION_ID]", 2)
	}
	id := a.Client.Current.Snapshot.Selected
	if len(args) == 3 {
		id = args[2]
	}
	for _, c := range a.Client.Current.Snapshot.Conversations {
		if c.ID != id {
			continue
		}
		value := args[1] == "on"
		if err := a.Client.DispatchOrganization(ctx, OrganizationAction{Type: "conversation-preference", ConversationID: id, Preference: name, Value: &value}); err != nil {
			return err
		}
		for _, updated := range a.Client.Current.Snapshot.Conversations {
			if updated.ID == id {
				actual := map[string]bool{"pinned": updated.Pinned, "muted": updated.Muted, "archived": updated.Archived}[name]
				if actual != value {
					return Fail("PREFERENCE_UNCONFIRMED", "The current projection does not acknowledge the requested preference. Its original state is retained.", 5)
				}
				return a.emit("chat "+args[0], updated, fmt.Sprintf("%s · %s=%t", updated.Name, name, actual))
			}
		}
		return Fail("CONVERSATION_UNAVAILABLE", "The conversation is no longer available.", 5)
	}
	return Fail("CONVERSATION_UNAVAILABLE", "Select an authorized conversation first.", 5)
}
