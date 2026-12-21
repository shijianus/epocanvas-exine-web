package product

import "strings"

type CommandHelp struct {
	Name     string   `json:"name"`
	Purpose  string   `json:"purpose"`
	Usage    []string `json:"usage"`
	Boundary string   `json:"boundary"`
}

var commandHelp = []CommandHelp{
	{"terminal", "Terminal output and recording limits", []string{"clear   Clear the view only.", "history List safe command history."}, CaptureLimit},
	{"account", "Inspect the active identity and manage its session.", []string{"account identity", "account status", "account login|lock|unlock|logout|recover"}, "Credential entry belongs to the qualified protected Core. This isolated build accepts no real credentials."},
	{"chat", "Find and read an authorized conversation.", []string{"chat list", "chat search \"name\"", "chat select ID", "chat read [ID]", "chat pin|mute|archive on|off [ID]", "chat consent", "chat consent accept --confirm", "chat consent decline"}, "Opening a conversation does not produce a peer read receipt. Text is available only in the interactive view."},
	{"group", "Navigate independent organizations and review governance.", []string{"group list", "group select ID", "group show [ID]", "group permissions [ID]", "group members [ID]", "group invite ID --account REF", "group remove ID --member ID --reason TEXT", "group leave ID"}, "A Group has no message composer. Group administration never grants Channel membership. Management proposals validate locally but remain unavailable until their separate Owner is bound."},
	{"space", "Navigate and propose changes to organizational references.", []string{"space list [GROUP_ID]", "space select SPACE_ID", "space edit ID --name TEXT --order NUMBER --channels ID,ID"}, "A Space conveys no Channel authority; its visible hierarchy is not permission inheritance. Editing prepares an application proposal, not a wire mutation."},
	{"channel", "Read a Channel's own membership and effective authority.", []string{"channel list [GROUP_ID]", "channel select ID", "channel show [ID]", "channel permissions [ID]", "channel members [ID]", "channel invite ID --account REF", "channel remove ID --member ID --reason TEXT", "channel leave ID", "channel edit ID --name TEXT --topic TEXT", "channel privacy ID --target group-e2ee|semi-public --reason TEXT"}, "Read, post and management decisions come from the Channel Owner. Proposals confer no authority or mode change. No management wire method is invented."},
	{"management", "Review, explicitly confirm, cancel or reconcile a scoped organization proposal.", []string{"management status", "management confirm --confirm", "management cancel", "management reconcile"}, "The optional application Owner is unbound in this build. Future prepared reviews remain account/device/fence-bound and expire; unknown outcomes cannot be confirmed again."},
	{"permissions", "Explain object-scoped effective permissions.", []string{"permissions group [ID]", "permissions channel [ID]"}, "These are current projection facts, not a new grant. The Owner rechecks every actual operation."},
	{"contact", "Open an existing authorized private relationship.", []string{"contact list", "contact open CONTACT_ID"}, "Shared Group membership does not create a private relationship. Arbitrary identity invitation is unavailable until its Owner is bound."},
	{"message", "Send, quote or read through the existing message Owner.", []string{"message send --text \"new text\"", "message reply MESSAGE_ID --text \"new text\"", "message read [CONVERSATION_ID]"}, "Only interactive ordinary text is accepted. Quotes stay outside the new text buffer. Source admission, target delivery and read are separate outcomes."},
	{"draft", "Save and inspect ordinary composition.", []string{"draft save --text \"new text\"", "draft list", "draft show"}, "A saved draft is not sent. The 8,192 UTF-8 byte/scalar bound is enforced without truncation. Draft bodies never enter metadata JSON."},
	{"operation", "Inspect or reconcile the exact original send.", []string{"operation status [MESSAGE_ID]"}, "A timeout cannot authorize fresh encryption. Cancellation exists only when the specific Owner binding exposes it; this bridge does not."},
	{"device", "Inspect a device and explicitly scoped device actions.", []string{"device list", "device current", "device show ID", "device pair start|compare|import|finish|reconcile|status", "device revoke ID [--confirm]", "device wipe ID [--confirm]"}, "Review the target first. Current does not mean mature. Revocation and wipe are different; wipe acknowledgment cannot prove physical erasure."},
	{"security", "Inspect independent security facts.", []string{"security status", "security trust"}, "CLI status expands Release/TLS/Session/Rollback. Trust details keep release, TLS, Layer-0 and device/rollback separate. There is no combined secure flag."},
	{"backup", "Verify backup state and use the current recovery Owner.", []string{"backup status", "backup verify", "backup restore", "backup confirm-restore --confirm", "backup shbf"}, "Byte transfer is not verified backup or atomic restoration. Synthetic service outcomes do not qualify a real archive."},
	{"migrate", "Inspect migration and explicitly choose cutover.", []string{"migrate --inspect", "migrate status", "migrate new-device", "migrate cutover add|replace --confirm", "migrate reconcile"}, "Inspection is read-only. Unknown historical Outbox outcomes are reconciled, never automatically resent."},
	{"recovery", "Inspect the existing supported recovery workflow.", []string{"recovery verify"}, "No raw recovery material enters this frontend. A missing qualified secret/UV adapter stays unavailable."},
	{"attachment", "Inspect a controlled attachment and its separate export.", []string{"attachment status", "attachment fetch|pause|resume|cancel", "attachment preview|close", "attachment source", "attachment export [--legacy]", "attachment confirm-export --confirm", "attachment cancel-export"}, "No arbitrary filesystem path or host viewer is accepted. Preview, download and export do not create read receipts. JSON excludes preview text."},
	{"events", "Observe actual application snapshots.", []string{"events [--count 1..1000]"}, "The stream emits redacted metadata. Ctrl+C cancels observation; no business effect is repeated."},
	{"config", "Inspect explicit process configuration.", []string{"config show", "epocanvas --endpoint http://127.0.0.1:47831", "epocanvas --fixture community|standard|empty", "epocanvas --profile synthetic"}, "Only literal loopback TEST routing is admitted. Runtime settings cannot enable production or alter immutable environment."},
	{"completion", "Generate shell completion for metadata command names.", []string{"completion bash|zsh|powershell"}, "The generated completion runs no application operation and reads no secret."},
}

func (a *App) HelpTopic(topic string) error {
	aliases := map[string]string{"conversation": "chat", "status": "security", "diagnose": "security"}
	if v, ok := aliases[topic]; ok {
		topic = v
	}
	for _, h := range commandHelp {
		if h.Name != topic {
			continue
		}
		lines := []string{"EpoCanvas · " + h.Name, h.Purpose, ""}
		for _, usage := range h.Usage {
			lines = append(lines, "  "+usage)
		}
		lines = append(lines, "", h.Boundary, "Exit: 0 completed · 2 usage · 3 unavailable/boundary · 4 runtime · 5 Owner refusal · 130 cancelled")
		return a.emit("help "+topic, h, lines...)
	}
	return Fail("HELP_TOPIC_UNKNOWN", "No command group named "+CleanTerminal(topic)+". Use help for available command groups.", 2)
}

func (a *App) trust() error {
	e := a.Client.Current
	device := []Device{}
	for _, d := range e.Owner.Devices {
		if d.Current {
			device = append(device, d)
		}
	}
	data := map[string]any{
		"client_release":      map[string]any{"result": e.Owner.Faults.Release, "source": "isolated Owner projection", "build": e.Build},
		"transport_tls":       map[string]string{"result": e.Owner.Faults.TLS, "source": "isolated Owner projection; loopback HTTP is not verified production TLS"},
		"layer0_server_trust": map[string]string{"crl": e.Owner.Faults.CRL, "source": "isolated Owner projection", "nativeEvidence": "unavailable"},
		"device_and_rollback": map[string]any{"currentDevices": device, "policy": e.Owner.Faults.Policy, "nativeRollbackProof": "unavailable", "uv": e.Owner.Faults.UV},
		"session":             e.Owner.Session.Status,
		"observedRevision":    e.Revision,
	}
	return a.emit("security trust", data,
		"Client release  "+e.Owner.Faults.Release+" · "+e.Build.BuildID,
		"Transport TLS   "+e.Owner.Faults.TLS+" · isolated fact; local HTTP does not prove production TLS",
		"Layer-0         CRL="+e.Owner.Faults.CRL+" · independent server-trust fact",
		"Device/rollback policy="+e.Owner.Faults.Policy+" · native rollback proof unavailable",
		"Session         "+e.Owner.Session.Status,
		"These facts are independently scoped. None establishes a generally secure system.")
}

func allCommandNames() string {
	names := []string{"help", "version", "status", "connect", "disconnect"}
	for _, h := range commandHelp {
		names = append(names, h.Name)
	}
	return strings.Join(names, " ")
}
