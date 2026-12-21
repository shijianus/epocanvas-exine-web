package product

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"runtime"
	"strconv"
	"strings"
	"time"
)

var Version = "2.2.0"
var Commit = "development"
var BuildID = "eccp-v8-product-2.2.0+development"
var SourceFingerprint = "unrecorded-direct-build"

type App struct {
	Client          *Client
	Out             io.Writer
	JSON            bool
	Interactive     bool
	SSH             bool
	consentReviewed *ConsentDisclosure
	ManagementOwner OrganizationManagementPort
	management      *managementSession
}
type Output struct {
	Command       string `json:"command"`
	Qualification string `json:"qualification"`
	Data          any    `json:"data"`
}

func (a *App) emit(command string, data any, lines ...string) error {
	if a.JSON {
		return json.NewEncoder(a.Out).Encode(Output{command, Qualification, data})
	}
	notified := false
	for _, line := range lines {
		clean := CleanTerminal(line)
		if line != clean && !notified {
			if _, e := fmt.Fprintln(a.Out, SanitizedNotice); e != nil {
				return e
			}
			notified = true
		}
		if _, e := fmt.Fprintln(a.Out, clean); e != nil {
			return e
		}
	}
	return nil
}
func (a *App) requireInteractive() error {
	if a.JSON || !a.Interactive || a.SSH {
		return Fail("CLI_METADATA_ONLY", "Plaintext display and secret-like flows are refused in JSON, redirected, SSH or unqualified terminal mode. Use metadata commands; no plaintext was emitted.", 3)
	}
	return nil
}
func (a *App) connected(ctx context.Context) error { return a.Client.Refresh(ctx) }
func (a *App) owner(ctx context.Context, action OwnerAction) error {
	if e := a.connected(ctx); e != nil {
		return e
	}
	if action.Type == "consent-confirm" {
		d := a.Client.Current.Owner.Consent.Disclosure
		if a.consentReviewed == nil || d == nil || *a.consentReviewed != *d || !a.consentContextMatches(d) {
			a.consentReviewed = nil
			return Fail("CONSENT_REVIEW_REQUIRED", "Review chat consent for the current account, device, Channel and privacy epoch before explicitly accepting.", 3)
		}
	}
	last := 0
	if events := a.Client.Current.Owner.Events; len(events) > 0 {
		last = events[len(events)-1].ID
	}
	if e := a.Client.Dispatch(ctx, Intent{Type: "owner", Action: &action}); e != nil {
		return e
	}
	for _, event := range a.Client.Current.Owner.Events {
		if event.ID > last && event.State == "failed" {
			return Fail("OWNER_ACTION_REFUSED", CleanTerminal(event.Detail), 5)
		}
	}
	return nil
}
func (a *App) status() error {
	e := a.Client.Current
	f := e.Owner.Faults
	data := map[string]any{"release": f.Release, "tls": f.TLS, "session": e.Owner.Session.Status, "rollback": map[string]any{"policy": f.Policy, "uv": f.UV, "locked": f.Locked, "nativeRollbackProof": "unqualified"}, "layer0": "synthetic owner projection; not a native attestation", "ssr": f.SSR, "crl": f.CRL, "offline": f.Offline, "nextRequestId": e.Snapshot.NextRequestID, "outstanding": e.Snapshot.Outstanding, "revision": e.Revision, "build": e.Build}
	return a.emit("security status", data, "EpoCanvas · DEMO / TEST ONLY · SYNTHETIC-BACKEND-ONLY", "Release   "+f.Release, "TLS       "+f.TLS+" (synthetic transport fact)", "Session   "+e.Owner.Session.Status, "Rollback  policy="+f.Policy+fmt.Sprintf(" · UV=%t · native qualification=UNQUALIFIED", f.UV), "Layer 0   Separate synthetic owner fact; no combined security score.", "SSR       "+f.SSR+" · a durability policy, not a content-confidentiality mode.", "ECIPC/1   next request_id="+e.Snapshot.NextRequestID+fmt.Sprintf(" · outstanding=%d", e.Snapshot.Outstanding))
}
func (a *App) selectConversation(ctx context.Context, id string) error {
	if e := a.connected(ctx); e != nil {
		return e
	}
	rows := a.Client.Current.Snapshot.Conversations
	if n, e := strconv.Atoi(id); e == nil && n > 0 && n <= len(rows) {
		id = rows[n-1].ID
	}
	found := false
	for _, c := range rows {
		if c.ID == id || strings.EqualFold(c.Name, id) {
			id = c.ID
			found = true
			break
		}
	}
	if !found {
		return Fail("CONVERSATION_NOT_FOUND", "Use chat list to select an authorized conversation identifier.", 2)
	}
	return a.Client.Dispatch(ctx, Intent{Type: "select-conversation", ID: id})
}
func confirmed(args []string) bool {
	for _, x := range args {
		if x == "--confirm" {
			return true
		}
	}
	return false
}
func positionals(args []string) []string {
	var out []string
	for _, x := range args {
		if !strings.HasPrefix(x, "--") {
			out = append(out, x)
		}
	}
	return out
}
func messageText(args []string) (string, error) {
	if len(args) == 2 && args[0] == "--text" {
		return args[1], nil
	}
	if len(args) == 1 && !strings.HasPrefix(args[0], "--") {
		return args[0], nil
	}
	return "", Fail("TEXT_ARGUMENT_REQUIRED", "Use --text \"your TEST message\". Quote multiline text; never provide credentials or recovery material.", 2)
}
func denyCredentialArgs(args []string) error {
	for _, arg := range args {
		key := strings.ToLower(strings.SplitN(arg, "=", 2)[0])
		switch key {
		case "--password", "--totp", "--rk", "--recovery-key", "--secret", "--token", "--private-key", "--seed":
			return Fail("SECRET_INGRESS_REFUSED", "Real secrets are never accepted in argv, environment, command history, JSON or frontend prompts. A qualified protected Core must own credential input.", 3)
		}
	}
	return nil
}

func (a *App) Execute(ctx context.Context, args []string) error {
	if len(args) == 0 {
		return a.Help()
	}
	if args[0] == "epocanvas" {
		args = args[1:]
		if len(args) == 0 {
			return a.Help()
		}
	}
	if args[0] == "epocanvas-recovery" {
		args = append([]string{"recovery"}, args[1:]...)
	}
	if e := denyCredentialArgs(args); e != nil {
		return e
	}
	knownFlags := map[string]bool{"--json": true, "--help": true, "--version": true, "--text": true, "--confirm": true, "--legacy": true, "--inspect": true, "--count": true, "--account": true, "--member": true, "--reason": true, "--name": true, "--order": true, "--channels": true, "--topic": true, "--target": true}
	valueFlags := map[string]bool{"--text": true, "--account": true, "--member": true, "--reason": true, "--name": true, "--order": true, "--channels": true, "--topic": true, "--target": true}
	for i, arg := range args {
		if i > 0 && valueFlags[args[i-1]] {
			continue
		}
		if strings.HasPrefix(arg, "--") && !knownFlags[arg] {
			return Fail("UNKNOWN_OPTION", "Unknown command option. Run help; no additional privilege or arbitrary path was admitted.", 2)
		}
	}
	previousJSON := a.JSON
	if len(args) > 0 && args[len(args)-1] == "--json" {
		a.JSON = true
		args = args[:len(args)-1]
	}
	defer func() { a.JSON = previousJSON }()
	if len(args) == 0 {
		return a.Help()
	}
	if args[0] == "help" || args[0] == "--help" || args[0] == "-h" {
		if len(args) == 2 {
			return a.HelpTopic(args[1])
		}
		if len(args) > 2 {
			return Fail("USAGE", "help [COMMAND]", 2)
		}
		return a.Help()
	}
	if len(args) > 1 && args[len(args)-1] == "--help" {
		return a.HelpTopic(args[0])
	}
	if args[0] == "version" || args[0] == "--version" {
		return a.emit("version", map[string]string{"version": Version, "commit": Commit, "buildId": BuildID, "sourceFingerprint": SourceFingerprint, "os": runtime.GOOS, "arch": runtime.GOARCH, "go": runtime.Version(), "profile": "test", "production": "BLOCKED"}, fmt.Sprintf("EpoCanvas CLI %s · %s/%s · %s", Version, runtime.GOOS, runtime.GOARCH, BuildID), "Source SHA-256: "+SourceFingerprint, "DEMO / TEST ONLY · native process · production Core/Owner qualification BLOCKED")
	}
	if args[0] == "completion" {
		if len(args) != 2 {
			return Fail("USAGE", "completion bash | zsh | powershell", 2)
		}
		return a.completion(args[1])
	}
	if args[0] == "demo" {
		return a.demo(args[1:])
	}
	if args[0] == "config" {
		if len(args) == 1 || args[1] == "show" {
			return a.emit("config show", map[string]string{"endpoint": a.Client.Endpoint, "fixture": a.Client.Fixture, "profile": "synthetic", "persistence": "session and history: memory only"}, "Connection: "+a.Client.Endpoint, "Isolated data environment: "+a.Client.Fixture, "Session tokens and command history are held in memory; nothing is written to disk.", "Configure at launch: --endpoint http://127.0.0.1:47831 --fixture community")
		}
		return Fail("USAGE", "Config is explicit process configuration: use --endpoint, --fixture and --profile synthetic at launch. No persistent credential file is created.", 2)
	}
	if args[0] == "disconnect" {
		if e := a.Client.Close(ctx); e != nil {
			return e
		}
		return a.emit("disconnect", map[string]bool{"connected": false}, "Test session closed; local projection and session token cleared.")
	}
	if args[0] == "connect" {
		if len(args) > 1 {
			return Fail("USAGE", "Set the loopback TEST endpoint with the global --endpoint option.", 2)
		}
		if e := a.Client.Connect(ctx); e != nil {
			return e
		}
		return a.emit("connect", map[string]any{"connected": true, "build": a.Client.Current.Build, "revision": a.Client.Current.Revision}, "Connected to the isolated synthetic application service.", "Real product commands execute the shared framed ECIPC client and synthetic Owner. Production integration is not asserted.")
	}
	if e := a.connected(ctx); e != nil {
		return e
	}
	switch args[0] {
	case "status", "diagnose":
		return a.status()
	case "security":
		if len(args) == 2 && args[1] == "status" {
			return a.status()
		}
		if len(args) == 2 && args[1] == "trust" {
			return a.trust()
		}
		return Fail("USAGE", "security status | trust [--json]", 2)
	case "account":
		return a.account(ctx, args[1:])
	case "device":
		return a.device(ctx, args[1:])
	case "chat", "conversation":
		return a.chat(ctx, args[1:], false)
	case "group":
		return a.group(ctx, args[1:])
	case "space":
		return a.space(ctx, args[1:])
	case "channel":
		return a.channel(ctx, args[1:])
	case "contact":
		return a.contact(ctx, args[1:])
	case "permissions":
		if len(args) < 2 || len(args) > 3 {
			return Fail("USAGE", "permissions group|channel [ID]", 2)
		}
		if args[1] == "group" {
			return a.group(ctx, append([]string{"permissions"}, args[2:]...))
		}
		if args[1] == "channel" {
			return a.channel(ctx, append([]string{"permissions"}, args[2:]...))
		}
		return Fail("USAGE", "permissions group|channel [ID]", 2)
	case "management":
		return a.managementCommand(ctx, args[1:])
	case "message":
		return a.message(ctx, args[1:])
	case "draft":
		return a.draft(ctx, args[1:])
	case "operation":
		return a.operation(ctx, args[1:])
	case "backup":
		return a.backup(ctx, args[1:])
	case "migrate":
		return a.migrate(ctx, args[1:])
	case "recovery":
		if len(args) == 2 && args[1] == "verify" {
			if e := a.requireInteractive(); e != nil {
				return e
			}
			if e := a.owner(ctx, OwnerAction{Type: "backup-verify"}); e != nil {
				return e
			}
			return a.emit("recovery verify", a.Client.Current.Owner.Backup, "Synthetic backup inspection started. No recovery key or filesystem archive was accepted.", "This is the existing backup Owner workflow, not a qualified native recovery verifier.")
		}
		return Fail("USAGE", "recovery verify (interactive TEST only)", 2)
	case "attachment":
		return a.attachment(ctx, args[1:])
	case "events":
		return a.events(ctx, args[1:])
	}
	return Fail("UNKNOWN_COMMAND", "Unknown product command. Run help; no shell command was executed.", 2)
}
func (a *App) account(ctx context.Context, args []string) error {
	if len(args) != 1 {
		return Fail("USAGE", "account login | lock | unlock | logout | recover | status", 2)
	}
	if args[0] == "status" {
		return a.emit("account status", a.Client.Current.Owner.Session, "Account session: "+a.Client.Current.Owner.Session.Status)
	}
	if args[0] == "identity" {
		o, err := a.organization()
		if err != nil {
			return err
		}
		p := o.Principal
		return a.emit("account identity", p, "Account: "+p.DisplayName+" · "+p.AccountID, "Device: "+p.DeviceName+" · "+p.DeviceID, "Current device and maturity are separate facts. Use device list.")
	}
	actions := map[string]string{"login": "session-existing", "lock": "session-lock", "unlock": "session-unlock", "logout": "session-logout", "recover": "session-recover"}
	act, ok := actions[args[0]]
	if !ok {
		return Fail("UNSUPPORTED_ACCOUNT_ACTION", "This account operation has no admitted CLI path.", 2)
	}
	if args[0] == "login" || args[0] == "unlock" || args[0] == "recover" {
		if e := a.requireInteractive(); e != nil {
			return e
		}
	}
	if e := a.owner(ctx, OwnerAction{Type: act}); e != nil {
		return e
	}
	return a.emit("account "+args[0], a.Client.Current.Owner.Session, "Synthetic account owner returned: "+a.Client.Current.Owner.Session.Status, "No real credentials were read. Core-owned native credential UI remains BLOCKED.")
}
func (a *App) device(ctx context.Context, args []string) error {
	if len(args) > 0 && (args[0] == "show" || args[0] == "current") {
		if args[0] == "show" && len(args) != 2 || args[0] == "current" && len(args) != 1 {
			return Fail("USAGE", "device show ID | current", 2)
		}
		for _, d := range a.Client.Current.Owner.Devices {
			if args[0] == "current" && !d.Current || args[0] == "show" && d.ID != args[1] {
				continue
			}
			return a.emit("device show", d, "Device: "+d.Name+" · "+d.ID, fmt.Sprintf("Current: %t · scope: %s · observation estimate: %d days", d.Current, d.Status, d.DaysRemaining), "Wipe: "+d.Wipe, "High-risk actions require their own current authority, maturity and fresh factors. This record is not a universal grant.")
		}
		return Fail("DEVICE_NOT_FOUND", "The device is not available in the current Owner projection.", 5)
	}
	if len(args) == 0 || args[0] == "list" {
		lines := []string{"Devices · synthetic Owner projection"}
		for _, d := range a.Client.Current.Owner.Devices {
			lines = append(lines, fmt.Sprintf("%s  %s  %s  observation=%d days  wipe=%s", d.ID, d.Name, d.Status, d.DaysRemaining, d.Wipe))
		}
		return a.emit("device list", a.Client.Current.Owner.Devices, lines...)
	}
	if args[0] == "pair" {
		if len(args) != 2 {
			return Fail("USAGE", "device pair start | compare | import | finish | reconcile | status", 2)
		}
		if args[1] == "status" {
			p := a.Client.Current.Owner.Pairing
			return a.emit("device pair status", p, fmt.Sprintf("Pairing: %s · %ds remaining · original result available=%t", p.Stage, p.Remaining, p.OriginalResultAvailable))
		}
		if e := a.requireInteractive(); e != nil {
			return e
		}
		acts := map[string]string{"start": "pair-begin", "compare": "pair-compare", "import": "pair-import", "finish": "pair-finish", "reconcile": "pair-reconcile"}
		act, ok := acts[args[1]]
		if !ok {
			return Fail("USAGE", "Unknown pairing action.", 2)
		}
		if e := a.owner(ctx, OwnerAction{Type: act}); e != nil {
			return e
		}
		return a.emit("device pair "+args[1], a.Client.Current.Owner.Pairing, "Synthetic pairing stage: "+a.Client.Current.Owner.Pairing.Stage, "SAS/OOB here is synthetic. A production comparison or device qualification is not asserted.")
	}
	if args[0] == "revoke" || args[0] == "wipe" {
		p := positionals(args)
		if len(p) != 2 {
			return Fail("CONFIRMATION_REQUIRED", "Use device revoke|wipe DEVICE_ID --confirm. Wipe is a request; physical erasure is never asserted.", 3)
		}
		known := false
		for _, d := range a.Client.Current.Owner.Devices {
			if d.ID == p[1] {
				known = true
			}
		}
		if !known {
			return Fail("DEVICE_NOT_FOUND", "Use device list for an actual Owner-projected device.", 2)
		}
		if !confirmed(args) {
			for _, d := range a.Client.Current.Owner.Devices {
				if d.ID == p[1] {
					consequence := "Revocation removes future messaging authority; already acquired content may remain. A wipe request is separate."
					if p[0] == "wipe" {
						consequence = "Request remote clearing. Acknowledgment cannot prove physical erasure."
					}
					return Fail("CONFIRMATION_REQUIRED", fmt.Sprintf("Review target: %s (%s), current=%t. %s To confirm exactly this action: device %s %s --confirm", CleanTerminal(d.Name), CleanTerminal(d.ID), d.Current, consequence, p[0], CleanTerminal(p[1])), 3)
				}
			}
		}
		if e := a.owner(ctx, OwnerAction{Type: "device-" + p[0], ID: p[1]}); e != nil {
			return e
		}
		return a.emit("device "+p[0], a.Client.Current.Owner.Devices, "Synthetic device owner updated. Inspect device list for the actual status; wipe_requested and wipe_outcome_unknown do not mean physically erased.")
	}
	return Fail("USAGE", "device list | pair ACTION | revoke ID --confirm | wipe ID --confirm", 2)
}
func (a *App) chat(ctx context.Context, args []string, spaces bool) error {
	if len(args) == 0 {
		args = []string{"list"}
	}
	s := a.Client.Current.Snapshot
	if args[0] == "pin" || args[0] == "mute" || args[0] == "archive" {
		return a.preference(ctx, args)
	}
	switch args[0] {
	case "list", "search":
		query := ""
		if args[0] == "search" {
			if len(args) != 2 {
				return Fail("USAGE", "chat search \"conversation name\"", 2)
			}
			query = strings.ToLower(args[1])
		}
		rows := []Conversation{}
		lines := []string{"Conversations · authorized synthetic index"}
		for _, c := range s.Conversations {
			if spaces && c.Kind == "sovereign" {
				continue
			}
			if query != "" && !strings.Contains(strings.ToLower(c.Name+" "+c.ID), query) {
				continue
			}
			rows = append(rows, c)
			selected := " "
			if c.ID == s.Selected {
				selected = ">"
			}
			lines = append(lines, fmt.Sprintf("%s %s  %s  [%s]  unread=%d  draft=%s", selected, c.ID, c.Name, c.Kind, c.Unread, c.DraftStatus))
		}
		if len(rows) == 0 {
			lines = append(lines, "No matching authorized conversations. Try chat list or reset the test fixture by reconnecting.")
		}
		return a.emit("chat "+args[0], rows, lines...)
	case "select":
		if len(args) != 2 {
			return Fail("USAGE", "chat select CONVERSATION_ID", 2)
		}
		if e := a.selectConversation(ctx, args[1]); e != nil {
			return e
		}
		id := a.Client.Current.Snapshot.Selected
		lines := []string{"Selected: " + id}
		for _, c := range a.Client.Current.Snapshot.Conversations {
			if c.ID == id && c.Kind == "semi-public" {
				lines = append(lines, "SERVER-READABLE: the server can read messages. Run chat consent to review the disclosure; sending stays gated until the exact Owner ACK.")
			}
		}
		return a.emit("chat select", map[string]string{"selected": id}, lines...)
	case "read":
		if len(args) > 2 {
			return Fail("USAGE", "chat read [CONVERSATION_ID]", 2)
		}
		if e := a.requireInteractive(); e != nil {
			return e
		}
		if len(args) == 2 {
			if e := a.selectConversation(ctx, args[1]); e != nil {
				return e
			}
		}
		s = a.Client.Current.Snapshot
		rows := []Message{}
		lines := []string{CaptureLimit, "Messages · " + s.Selected + " · TEST ONLY"}
		for _, m := range s.Messages {
			if m.Conversation == s.Selected {
				rows = append(rows, m)
				if m.Quote != nil {
					lines = append(lines, "  Reply to "+m.Quote.Author+": "+m.Quote.Text)
				}
				lines = append(lines, m.ID+"  "+m.Time+"  "+m.Author+": "+m.Text)
				if m.State != "" {
					lines = append(lines, "  "+m.State+" · source admission is not recipient delivery or read")
				}
			}
		}
		if len(rows) == 0 {
			lines = append(lines, "No released messages in this context.")
		}
		return a.emit("chat read", nil, lines...)
	case "consent":
		if len(args) > 1 && args[1] == "accept" {
			if !confirmed(args) {
				return Fail("CONFIRMATION_REQUIRED", "Read chat consent, then use chat consent accept --confirm. Consent is device/channel/epoch-specific.", 3)
			}
			if e := a.requireInteractive(); e != nil {
				return e
			}
			if e := a.owner(ctx, OwnerAction{Type: "consent-confirm"}); e != nil {
				return e
			}
			if !a.Client.Current.Owner.Consent.Acknowledged {
				return Fail("CONSENT_NOT_ACKNOWLEDGED", "The Owner has not acknowledged this exact disclosure. Sending remains blocked.", 5)
			}
			return a.emit("chat consent accept", a.Client.Current.Owner.Consent, "Synthetic Owner ACK received for this exact channel context.")
		}
		if len(args) > 1 && args[1] == "decline" {
			if e := a.owner(ctx, OwnerAction{Type: "consent-cancel"}); e != nil {
				return e
			}
			return a.emit("chat consent decline", a.Client.Current.Owner.Consent, "Participation remains read-only.")
		}
		var selected Conversation
		for _, c := range s.Conversations {
			if c.ID == s.Selected {
				selected = c
			}
		}
		if selected.Kind != "semi-public" {
			return Fail("CONSENT_NOT_APPLICABLE", "Select the server-readable channel before reviewing its disclosure.", 2)
		}
		if e := a.owner(ctx, OwnerAction{Type: "consent-request", Channel: selected.ID}); e != nil {
			return e
		}
		return a.showConsent()
	}
	return Fail("USAGE", "chat list | search QUERY | select ID | read [ID] | consent [accept --confirm|decline]", 2)
}
func (a *App) message(ctx context.Context, args []string) error {
	if len(args) == 0 {
		return Fail("USAGE", "message send --text TEXT | message read", 2)
	}
	if args[0] == "read" {
		return a.chat(ctx, append([]string{"read"}, args[1:]...), false)
	}
	if args[0] != "send" && args[0] != "reply" {
		return Fail("UNSUPPORTED_MESSAGE_ACTION", "Use message send, reply or read. Other message mutations have no admitted Owner binding.", 2)
	}
	if e := a.requireInteractive(); e != nil {
		return e
	}
	textArgs := args[1:]
	var quote *Quote
	if args[0] == "reply" {
		if len(args) < 3 {
			return Fail("USAGE", "message reply MESSAGE_ID --text TEXT", 2)
		}
		for _, m := range a.Client.Current.Snapshot.Messages {
			if m.ID == args[1] && m.Conversation == a.Client.Current.Snapshot.Selected {
				quote = &Quote{ID: m.ID, Author: m.Author, Text: m.Text}
				break
			}
		}
		if quote == nil {
			return Fail("QUOTE_UNAVAILABLE", "The original message is not available in this conversation's current disclosure. No cached quote was used.", 5)
		}
		textArgs = args[2:]
	}
	text, e := messageText(textArgs)
	if e != nil {
		return e
	}
	if e = ValidateDraft(text); e != nil {
		return e
	}
	before := len(a.Client.Current.Snapshot.Messages)
	if e = a.Client.Dispatch(ctx, Intent{Type: "send-message", Text: &text, Quote: quote}); e != nil {
		return e
	}
	s := a.Client.Current.Snapshot
	if len(s.Messages) <= before {
		return Fail("SEND_NOT_ADMITTED", "No new message operation was admitted. Check security status and channel consent; the draft was not silently retried.", 5)
	}
	m := s.Messages[len(s.Messages)-1]
	return a.emit("message send", map[string]any{"id": m.ID, "operationId": m.OperationID, "operationHandle": m.OperationHandle, "state": m.State, "nextRequestId": s.NextRequestID}, "Message operation: "+m.ID+" · "+m.State, "This result does not assert peer delivery or read. If uncertain, use operation status "+m.ID+"; do not resend.")
}
func (a *App) draft(ctx context.Context, args []string) error {
	if len(args) == 0 {
		return Fail("USAGE", "draft save --text TEXT | draft list", 2)
	}
	if args[0] == "list" {
		rows := []map[string]any{}
		lines := []string{"Saved drafts · neutral / not sent"}
		for _, d := range a.Client.Current.Snapshot.Drafts {
			rows = append(rows, map[string]any{"handle": d.Handle, "revision": d.Revision, "conversation": d.Conversation, "utf8Bytes": len(d.Text)})
			lines = append(lines, fmt.Sprintf("%s  revision=%s  conversation=%s  UTF-8 bytes=%d", d.Handle, d.Revision, d.Conversation, len(d.Text)))
		}
		return a.emit("draft list", rows, lines...)
	}
	if args[0] == "show" && len(args) == 1 {
		if e := a.requireInteractive(); e != nil {
			return e
		}
		for _, d := range a.Client.Current.Snapshot.Drafts {
			if d.Conversation == a.Client.Current.Snapshot.Selected {
				return a.emit("draft show", nil, "Saved draft · not sent · revision "+d.Revision, d.Text)
			}
		}
		return a.emit("draft show", nil, "No acknowledged saved draft in this conversation.")
	}
	if args[0] != "save" {
		return Fail("USAGE", "draft save --text TEXT | draft list", 2)
	}
	if e := a.requireInteractive(); e != nil {
		return e
	}
	text, e := messageText(args[1:])
	if e != nil {
		return e
	}
	if e = ValidateDraft(text); e != nil {
		return e
	}
	if e = a.Client.Dispatch(ctx, Intent{Type: "save-draft", Text: &text}); e != nil {
		return e
	}
	s := a.Client.Current.Snapshot
	var saved *Draft
	for i := range s.Drafts {
		d := &s.Drafts[i]
		if d.Conversation == s.Selected && d.Text == text {
			saved = d
			break
		}
	}
	if saved == nil {
		return Fail("DRAFT_NOT_SAVED", "The Owner did not acknowledge this draft revision. Check session/policy restrictions.", 5)
	}
	return a.emit("draft save", map[string]any{"handle": saved.Handle, "revision": saved.Revision, "utf8Bytes": len(text), "state": "send.draft-saved"}, "Draft saved · neutral · not sent. Revision "+saved.Revision)
}
func (a *App) operation(ctx context.Context, args []string) error {
	if len(args) > 0 && args[0] == "cancel" {
		return Fail("OWNER_BINDING_UNAVAILABLE", "Cancellation is not exposed by this application bridge. The original operation may still commit; use operation status to reconcile it.", 3)
	}
	if len(args) == 0 || args[0] != "status" || len(args) > 2 {
		return Fail("USAGE", "operation status [MESSAGE_ID]. Cancellation is not exposed by this application bridge.", 2)
	}
	if len(args) == 2 {
		known := false
		for _, m := range a.Client.Current.Snapshot.Messages {
			if m.ID == args[1] && m.OperationHandle != "" {
				known = true
			}
		}
		if !known {
			return Fail("OPERATION_NOT_FOUND", "Select a message id with an existing owner operation; no new send was attempted.", 2)
		}
		if e := a.Client.Dispatch(ctx, Intent{Type: "reconcile", ID: args[1]}); e != nil {
			return e
		}
	}
	rows := []map[string]string{}
	lines := []string{"Original message operations · never re-encrypt or retry-all"}
	for _, m := range a.Client.Current.Snapshot.Messages {
		if m.OperationHandle != "" {
			rows = append(rows, map[string]string{"id": m.ID, "operationHandle": m.OperationHandle, "state": m.State})
			lines = append(lines, m.ID+"  "+m.State)
		}
	}
	return a.emit("operation status", rows, lines...)
}
func (a *App) backup(ctx context.Context, args []string) error {
	if len(args) == 0 || args[0] == "status" {
		b := a.Client.Current.Owner.Backup
		return a.emit("backup status", b, fmt.Sprintf("Backup: %s · %d%% · SHBF=%s · MIHR=%s", b.Stage, b.Progress, b.SHBF, b.MIHR))
	}
	acts := map[string]string{"verify": "backup-verify", "restore": "backup-restore", "confirm-restore": "backup-confirm-restore", "shbf": "shbf-check"}
	act, ok := acts[args[0]]
	if !ok {
		return Fail("USAGE", "backup status | verify | restore | confirm-restore --confirm | shbf", 2)
	}
	if args[0] == "confirm-restore" && !confirmed(args) {
		return Fail("CONFIRMATION_REQUIRED", "backup confirm-restore --confirm requires a previously verified backup and restore review.", 3)
	}
	if e := a.owner(ctx, OwnerAction{Type: act}); e != nil {
		return e
	}
	b := a.Client.Current.Owner.Backup
	return a.emit("backup "+args[0], b, fmt.Sprintf("Synthetic backup Owner: %s · %d%%. No real archive or recovery key accessed.", b.Stage, b.Progress))
}
func (a *App) migrate(ctx context.Context, args []string) error {
	if len(args) == 0 || args[0] == "status" {
		m := a.Client.Current.Owner.Migration
		return a.emit("migrate status", m, fmt.Sprintf("Migration step %d · %s · history=%d%% · old Outbox=%s", m.Step, m.Status, m.ImportProgress, m.Outbox), "Unknown old Outbox is reconciled only. There is no retry-all or automatic resend.")
	}
	acts := map[string]string{"--inspect": "migration-inspect", "inspect": "migration-inspect", "new-device": "migration-new-device", "reconcile": "migration-reconcile", "cutover": "migration-cutover"}
	act, ok := acts[args[0]]
	if !ok {
		return Fail("USAGE", "migrate --inspect | new-device | cutover add|replace --confirm | reconcile | status", 2)
	}
	if args[0] == "cutover" {
		if !confirmed(args) || len(args) < 3 || (args[1] != "add" && args[1] != "replace") {
			return Fail("CONFIRMATION_REQUIRED", "migrate cutover add|replace --confirm; no old Outbox resend is performed.", 3)
		}
		if e := a.owner(ctx, OwnerAction{Type: "migration-choice", Choice: args[1]}); e != nil {
			return e
		}
	}
	if e := a.owner(ctx, OwnerAction{Type: act}); e != nil {
		return e
	}
	return a.migrate(ctx, []string{"status"})
}
func (a *App) attachment(ctx context.Context, args []string) error {
	if len(args) == 0 || args[0] == "status" {
		v := a.Client.Current.Owner.Attachment
		v.PreviewText = nil
		return a.emit("attachment status", v, fmt.Sprintf("Attachment: %s · %d%% · read receipts=%d", v.Stage, v.Progress, v.ReadReceiptCount))
	}
	if args[0] == "source" {
		s := a.Client.Current.Owner.Source
		return a.emit("attachment source", s, "SourceReceiptV1 · five independent synthetic axes", "Binding: "+s.Binding, "Signature: "+s.Signature, "Signer: "+s.Signer, "History: "+s.History, "Auxiliary: "+s.Auxiliary, "Verdict: "+s.Verdict)
	}
	acts := map[string]string{"fetch": "attachment-fetch", "pause": "attachment-pause", "resume": "attachment-resume", "cancel": "attachment-cancel", "preview": "attachment-preview", "close": "attachment-close-preview", "reject-unsupported": "attachment-unsupported", "export": "export-begin", "confirm-export": "export-confirm", "cancel-export": "export-cancel"}
	act, ok := acts[args[0]]
	if !ok {
		return Fail("USAGE", "attachment status | fetch | pause | resume | cancel | preview | close | source | export [--legacy] | confirm-export --confirm | cancel-export | reject-unsupported", 2)
	}
	if args[0] == "preview" || args[0] == "export" || args[0] == "confirm-export" {
		if e := a.requireInteractive(); e != nil {
			return e
		}
	}
	if args[0] == "confirm-export" && !confirmed(args) {
		return Fail("CONFIRMATION_REQUIRED", "Review the explicit export warning, then use attachment confirm-export --confirm. Historical DASW requires a separate PV-012 identity-disclosure confirmation.", 3)
	}
	action := OwnerAction{Type: act}
	if args[0] == "export" {
		legacy := false
		for _, v := range args {
			if v == "--legacy" {
				legacy = true
			}
		}
		action.Legacy = &legacy
	}
	if e := a.owner(ctx, action); e != nil {
		return e
	}
	o := a.Client.Current.Owner
	lines := []string{"Synthetic attachment stage: " + o.Attachment.Stage, "Export stage: " + o.Export.Stage, "No host viewer or OS file opener is invoked. No actual plaintext file is written by this CLI test binding."}
	if args[0] == "preview" && o.Attachment.PreviewOpen && o.Attachment.PreviewText != nil {
		lines = append(lines, "Verified local text · isolated preview", *o.Attachment.PreviewText)
	}
	if o.Export.Stage == "warning" {
		lines = append(lines, "Explicit export lets plaintext leave the protected owner. Verify the destination using a qualified Owner. This test service has no real destination authority.")
	}
	if o.Export.Stage == "identity-disclosure" {
		lines = append(lines, "The embedded signature contains account and device identifiers that the recipient can extract; they will not be silently removed.", "內嵌簽章含有帳號與設備識別資訊，接收者可以提取，且不會被靜默刪除。", "Confirm again only after understanding this identity disclosure.")
	}
	o.Attachment.PreviewText = nil
	return a.emit("attachment "+args[0], map[string]any{"attachment": o.Attachment, "export": o.Export}, lines...)
}
func (a *App) events(ctx context.Context, args []string) error {
	count := 0
	if len(args) > 0 {
		if len(args) != 2 || args[0] != "--count" {
			return Fail("USAGE", "events [--count 1..1000]", 2)
		}
		v, e := strconv.Atoi(args[1])
		if e != nil || v < 1 || v > 1000 {
			return Fail("USAGE", "Event count must be 1..1000.", 2)
		}
		count = v
	}
	return a.Client.Watch(ctx, count, func(e Envelope) error {
		return a.emit("event", map[string]any{"revision": e.Revision, "selected": e.Snapshot.Selected, "messages": len(e.Snapshot.Messages), "pending": len(e.Snapshot.PendingSends), "session": e.Owner.Session.Status, "nextRequestId": e.Snapshot.NextRequestID}, fmt.Sprintf("revision=%d · session=%s · messages=%d · pending=%d · request_id=%s", e.Revision, e.Owner.Session.Status, len(e.Snapshot.Messages), len(e.Snapshot.PendingSends), e.Snapshot.NextRequestID))
	})
}
func (a *App) demo(args []string) error {
	if len(args) != 1 {
		return Fail("USAGE", "demo osc52 | osc8 | secret-policy", 2)
	}
	if args[0] == "secret-policy" {
		return a.emit("demo secret-policy", map[string]string{"secretInput": "REFUSED", "reason": "No qualified protected Core TTY owner is connected"}, "Secret input is disabled. No frontend no-echo password imitation is provided.", "r29 requires the protected Core to own the qualified local /dev/tty prompt, echo restoration, foreground process group and session checks. SSH remains ineligible.")
	}
	samples := map[string]string{"osc52": "before\x1b]52;c;c2VjcmV0\x07after", "osc8": "\x1b]8;;https://invalid.example/\x1b\\visible label\x1b]8;;\x1b\\"}
	s, ok := samples[args[0]]
	if !ok {
		return Fail("USAGE", "demo osc52 | osc8 | secret-policy", 2)
	}
	clean := CleanTerminal(s)
	return a.emit("demo "+args[0], map[string]string{"sanitized": clean}, SanitizedNotice, "Rendered text: "+clean)
}
func (a *App) Help() error {
	return a.emit("help", map[string]any{"commands": Commands, "qualification": Qualification, "exitCodes": map[string]int{"ok": 0, "usage": 2, "boundary": 3, "runtime": 4, "ownerRefused": 5, "cancelled": 130}}, HelpText)
}

var Commands = []string{"help", "version", "status", "config show", "connect", "disconnect", "security status", "account status", "account identity", "account login", "account lock", "account unlock", "account logout", "account recover", "device list", "device current", "device show", "device pair start", "device pair compare", "device pair import", "device pair finish", "device pair reconcile", "device pair status", "device revoke", "device wipe", "chat list", "chat search", "chat select", "chat read", "chat consent", "chat consent accept --confirm", "chat consent decline", "group list", "group select", "group show", "group members", "group permissions", "group invite", "group remove", "group leave", "space edit", "channel invite", "channel remove", "channel leave", "channel edit", "channel privacy", "management status", "management confirm --confirm", "management cancel", "management reconcile", "space list", "space select", "channel list", "channel select", "channel show", "channel members", "channel permissions", "contact list", "contact open", "permissions group", "permissions channel", "chat pin", "chat mute", "chat archive", "security trust", "message reply", "draft show", "message send --text", "message read", "draft save --text", "draft list", "operation status", "backup status", "backup verify", "backup restore", "backup confirm-restore --confirm", "backup shbf", "migrate --inspect", "migrate new-device", "migrate cutover", "migrate reconcile", "migrate status", "recovery verify", "attachment status", "attachment fetch", "attachment pause", "attachment resume", "attachment cancel", "attachment preview", "attachment close", "attachment source", "attachment export", "attachment confirm-export --confirm", "attachment cancel-export", "events", "completion bash", "completion zsh", "completion powershell", "history", "clear", "exit"}

const CaptureLimit = `Terminal capture prevention is unavailable.
The terminal, OS or administrator may record visible text.
ANSI clearing is not erasure. Never enter real secrets here.`
const SanitizedNotice = "Unsafe terminal controls were removed. Plain text does not prove authenticity."

const HelpText = `EpoCanvas CLI · DEMO / TEST ONLY
Native terminal product · shared application-service test binding

Start: epocanvas --endpoint http://127.0.0.1:47831
Batch metadata: epocanvas --batch --json < commands.txt
One command: epocanvas --json security status

help [COMMAND] · version · status · config show · connect · disconnect
chat list | search "name" | select ID | read [ID]
chat consent | consent accept --confirm | consent decline
group list | select ID | show [ID] | members [ID] | permissions [ID]
space list [GROUP_ID] | select SPACE_ID
space edit ID --name TEXT --order NUMBER --channels ID,ID
channel list [GROUP_ID] | select ID | show [ID] | members [ID] | permissions [ID]
group/channel invite ID --account REF | remove ID --member ID --reason TEXT | leave ID
channel edit ID --name TEXT --topic TEXT | privacy ID --target MODE --reason TEXT
management status | confirm --confirm | cancel | reconcile (Owner binding unavailable)
contact list | open CONTACT_ID
permissions group|channel [ID]
chat pin|mute|archive on|off [ID]
message reply MESSAGE_ID --text "new text"
message send --text "ordinary TEST message" | read
draft save --text "new text" | list | show
operation status [MESSAGE_ID] (reconcile original operation; never resend)
security status | trust · account identity | status | login | lock | unlock | logout | recover
device list | current | show ID | pair start/compare/import/finish/reconcile/status
device revoke ID --confirm | wipe ID --confirm
backup status | verify | restore | confirm-restore --confirm | shbf
migrate --inspect | new-device | cutover add|replace --confirm | reconcile | status
recovery verify (synthetic backup owner; not a native recovery verifier)
attachment status | fetch | pause | resume | cancel | preview | close | source
attachment export [--legacy] | confirm-export --confirm | cancel-export
events [--count N] (actual test-runtime events; Ctrl+C cancels)
completion bash|zsh|powershell

help terminal  ·  display, capture and clearing limits
REPL: Tab completion · Up/Down safe history · Ctrl+U clear line · Ctrl+L clear
Ctrl+C cancel line/operation · Ctrl+D/exit quit · history lists metadata commands
Quoted \n produces multiline ordinary text. No shell execution or interpolation.
Messages, drafts, search text, identifiers and credentials are excluded from history.
--json, redirected I/O and SSH are metadata-only: plaintext/secret flows fail closed.
Session data/token and history are memory-only; exit closes the test session.
Production Core/Owner integration and native secret prompts remain BLOCKED.
Exit: 0 OK · 2 usage · 3 boundary · 4 runtime · 5 owner refused · 130 cancelled.`

func (a *App) completion(shell string) error {
	var script string
	switch shell {
	case "bash":
		script = "_epocanvas() { COMPREPLY=( $(compgen -W 'help version status config connect disconnect security account device chat group space channel contact permissions management message draft operation backup migrate recovery attachment events completion' -- \"${COMP_WORDS[COMP_CWORD]}\") ); }; complete -F _epocanvas epocanvas"
	case "zsh":
		script = "#compdef epocanvas\n_arguments '1:command:(help version status config connect disconnect security account device chat group space channel contact permissions management message draft operation backup migrate recovery attachment events completion)'"
	case "powershell":
		script = "Register-ArgumentCompleter -Native -CommandName epocanvas -ScriptBlock { param($wordToComplete, $commandAst, $cursorPosition) 'help','version','status','config','connect','disconnect','security','account','device','chat','group','space','channel','contact','permissions','management','message','draft','operation','backup','migrate','recovery','attachment','events','completion' | Where-Object { $_ -like \"$wordToComplete*\" } | ForEach-Object { [System.Management.Automation.CompletionResult]::new($_, $_, 'ParameterValue', $_) } }"
	default:
		return Fail("USAGE", "completion bash | zsh | powershell", 2)
	}
	return a.emit("completion", map[string]string{"shell": shell, "script": script}, script)
}

// Keep a bounded deadline for all ordinary actions; event streams use caller
// cancellation and never turn the HTTP test bridge into a Core transport.
func ActionContext(parent context.Context) (context.Context, context.CancelFunc) {
	return context.WithTimeout(parent, 15*time.Second)
}
