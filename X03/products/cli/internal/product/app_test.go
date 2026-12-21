package product

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync"
	"testing"
	"time"
)

// This HTTP fixture verifies only CLI command/transport boundaries. The real
// shared ECIPC application-service integration is exercised separately.
type testBackend struct {
	server        *httptest.Server
	env           Envelope
	intents       []Intent
	mu            sync.Mutex
	qualification string
}

func newBackend(t *testing.T) *testBackend {
	b := &testBackend{qualification: Qualification, env: Envelope{Qualification: Qualification, Revision: 1, Build: Build{Version: "test"}, Owner: Owner{Mode: "synthetic-owner", Session: OwnerSession{Status: "unlocked"}, Faults: Faults{Release: "test-only", TLS: "valid", Policy: "current", SSR: "standard", UV: true}, Devices: []Device{{ID: "d1", Name: "Test device", Status: "observation", Wipe: "none"}}}, Snapshot: Snapshot{Ready: true, Connection: "ready", Selected: "one", NextRequestID: "2", Conversations: []Conversation{{ID: "one", Name: "Authorized name", Kind: "sovereign"}}, Messages: []Message{{ID: "m1", Conversation: "one", Author: "Test", Text: "PRIVATE_TEST_BODY"}}}}}
	b.server = httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		b.mu.Lock()
		defer b.mu.Unlock()
		w.Header().Set("Content-Type", "application/json")
		if r.URL.Path == "/v1/health" {
			json.NewEncoder(w).Encode(map[string]string{"profile": "synthetic", "qualification": b.qualification})
			return
		}
		if r.URL.Path == "/v1/sessions" && r.Method == "POST" {
			json.NewEncoder(w).Encode(SessionEnvelope{Envelope: b.env, SessionID: "test-id", SessionToken: "memory-only-token"})
			return
		}
		if r.Header.Get("Authorization") != "Bearer memory-only-token" {
			w.WriteHeader(401)
			fmt.Fprint(w, `{"error":{"code":"UNAUTHORIZED","message":"Denied"}}`)
			return
		}
		if r.Method == "DELETE" {
			w.WriteHeader(204)
			return
		}
		if strings.HasSuffix(r.URL.Path, "/events") {
			w.Header().Set("Content-Type", "text/event-stream")
			data, _ := json.Marshal(b.env)
			fmt.Fprintf(w, "event: snapshot\ndata: %s\n\n", data)
			return
		}
		if r.Method == "POST" {
			var intent Intent
			if json.NewDecoder(r.Body).Decode(&intent) != nil {
				w.WriteHeader(400)
				return
			}
			b.intents = append(b.intents, intent)
			b.env.Revision++
			b.env.Snapshot.NextRequestID = "5"
			switch intent.Type {
			case "send-message":
				b.env.Snapshot.Messages = append(b.env.Snapshot.Messages, Message{ID: "new-message", Conversation: "one", Text: *intent.Text, State: "send.source-admitted", OperationHandle: "original-op"})
			case "save-draft":
				b.env.Snapshot.Drafts = []Draft{{Handle: "draft-h", Revision: "1", Conversation: "one", Text: *intent.Text}}
			case "owner":
				if intent.Action.Type == "session-lock" {
					b.env.Owner.Session.Status = "locked"
					b.env.Snapshot.Messages = nil
				}
				if intent.Action.Type == "device-wipe" {
					b.env.Owner.Devices[0].Wipe = "wipe_requested"
				}
			}
		}
		json.NewEncoder(w).Encode(b.env)
	}))
	t.Cleanup(b.server.Close)
	return b
}
func newApp(t *testing.T, b *testBackend) (*App, *bytes.Buffer) {
	c, e := NewClient(b.server.URL, "standard", time.Second)
	if e != nil {
		t.Fatal(e)
	}
	out := &bytes.Buffer{}
	return &App{Client: c, Out: out, Interactive: true}, out
}
func TestTypedIntentAndActualResponse(t *testing.T) {
	b := newBackend(t)
	a, out := newApp(t, b)
	if e := a.Execute(context.Background(), []string{"message", "send", "--text", "hello"}); e != nil {
		t.Fatal(e)
	}
	if len(b.intents) != 1 || b.intents[0].Type != "send-message" || *b.intents[0].Text != "hello" {
		t.Fatalf("bad intents %#v", b.intents)
	}
	if !strings.Contains(out.String(), "new-message") || !strings.Contains(out.String(), "send.source-admitted") {
		t.Fatal(out.String())
	}
	if strings.Contains(out.String(), "delivered successfully") {
		t.Fatal("false delivery")
	}
}
func TestJSONPipeSSHRefusePlaintext(t *testing.T) {
	for _, mode := range []string{"json", "pipe", "ssh"} {
		t.Run(mode, func(t *testing.T) {
			b := newBackend(t)
			a, out := newApp(t, b)
			switch mode {
			case "json":
				a.JSON = true
			case "pipe":
				a.Interactive = false
			case "ssh":
				a.SSH = true
			}
			for _, args := range [][]string{{"message", "send", "--text", "PRIVATE_TEST_BODY"}, {"draft", "save", "--text", "PRIVATE_TEST_BODY"}, {"chat", "read"}, {"account", "login"}, {"recovery", "verify"}} {
				if a.Execute(context.Background(), args) == nil {
					t.Fatalf("accepted %#v", args)
				}
			}
			if len(b.intents) != 0 {
				t.Fatal("refused action reached owner")
			}
			if strings.Contains(out.String(), "PRIVATE_TEST_BODY") {
				t.Fatal("plaintext leaked")
			}
		})
	}
}
func TestMetadataJSONOmitsBodiesTokens(t *testing.T) {
	b := newBackend(t)
	a, out := newApp(t, b)
	a.JSON = true
	for _, args := range [][]string{{"chat", "list"}, {"draft", "list"}, {"security", "status"}, {"operation", "status"}} {
		if e := a.Execute(context.Background(), args); e != nil {
			t.Fatal(e)
		}
	}
	if strings.Contains(out.String(), "PRIVATE_TEST_BODY") || strings.Contains(out.String(), "memory-only-token") {
		t.Fatal("private content leaked")
	}
	dec := json.NewDecoder(out)
	for i := 0; i < 4; i++ {
		var v Output
		if e := dec.Decode(&v); e != nil {
			t.Fatal(e)
		}
		if v.Qualification != Qualification {
			t.Fatal(v)
		}
	}
}
func TestBackendQualificationEnforced(t *testing.T) {
	b := newBackend(t)
	b.qualification = "REAL-INTEGRATION-VERIFIED"
	a, _ := newApp(t, b)
	if a.Client.Connect(context.Background()) == nil || a.Client.Connected() {
		t.Fatal("non-synthetic backend admitted")
	}
}
func TestOversizeRefusalPreservesSession(t *testing.T) {
	b := newBackend(t)
	a, _ := newApp(t, b)
	if a.Execute(context.Background(), []string{"draft", "save", "--text", strings.Repeat("界", 2731)}) == nil {
		t.Fatal("oversize accepted")
	}
	if !a.Client.Connected() {
		t.Fatal("ordinary content error killed session")
	}
	if e := a.Execute(context.Background(), []string{"draft", "save", "--text", "valid"}); e != nil {
		t.Fatal(e)
	}
	if len(b.intents) != 1 {
		t.Fatal("oversize reached owner")
	}
}
func TestDeviceWipeRequiresConfirmation(t *testing.T) {
	b := newBackend(t)
	a, out := newApp(t, b)
	if a.Execute(context.Background(), []string{"device", "wipe", "d1"}) == nil {
		t.Fatal("unconfirmed admitted")
	}
	if e := a.Execute(context.Background(), []string{"device", "wipe", "d1", "--confirm"}); e != nil {
		t.Fatal(e)
	}
	if a.Client.Current.Owner.Devices[0].Wipe != "wipe_requested" {
		t.Fatal("not actual owner state")
	}
	if strings.Contains(out.String(), "device erased") {
		t.Fatal("erasure fabricated")
	}
}
func TestLockClearsPlaintextProjection(t *testing.T) {
	b := newBackend(t)
	a, _ := newApp(t, b)
	if e := a.Execute(context.Background(), []string{"account", "lock"}); e != nil {
		t.Fatal(e)
	}
	if len(a.Client.Current.Snapshot.Messages) != 0 || a.Client.Current.Owner.Session.Status != "locked" {
		t.Fatal("lock not reflected")
	}
}
func TestSSEActualServerSnapshot(t *testing.T) {
	b := newBackend(t)
	a, out := newApp(t, b)
	a.JSON = true
	ctx, cancel := context.WithTimeout(context.Background(), time.Second)
	defer cancel()
	if e := a.Execute(ctx, []string{"events", "--count", "1"}); e != nil {
		t.Fatal(e)
	}
	if !strings.Contains(out.String(), `"revision":1`) {
		t.Fatal(out.String())
	}
	if strings.Contains(out.String(), "PRIVATE_TEST_BODY") {
		t.Fatal("event leaked body")
	}
}
func TestRedirectNeverForwardsToken(t *testing.T) {
	targetCalls := 0
	target := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) { targetCalls++ }))
	defer target.Close()
	source := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) { http.Redirect(w, r, target.URL, 302) }))
	defer source.Close()
	c, e := NewClient(source.URL, "standard", time.Second)
	if e != nil {
		t.Fatal(e)
	}
	if c.Connect(context.Background()) == nil || targetCalls != 0 {
		t.Fatal("redirect accepted")
	}
}

func TestUnknownPathOptionCannotReachOwner(t *testing.T) {
	b := newBackend(t)
	a, _ := newApp(t, b)
	if a.Execute(context.Background(), []string{"attachment", "export", "--path", "/arbitrary"}) == nil {
		t.Fatal("unadmitted path option accepted")
	}
	if len(b.intents) != 0 {
		t.Fatal("unadmitted option reached Owner")
	}
}

func TestExpiredSessionRequiresExplicitReconnect(t *testing.T) {
	b := newBackend(t)
	a, _ := newApp(t, b)
	if e := a.Client.Connect(context.Background()); e != nil {
		t.Fatal(e)
	}
	a.Client.token = "expired-test-token"
	if a.Client.Refresh(context.Background()) == nil {
		t.Fatal("expired token accepted")
	}
	if a.Client.Connected() || len(a.Client.Current.Snapshot.Messages) != 0 {
		t.Fatal("expired authority retained disclosure")
	}
	if e := a.Client.Refresh(context.Background()); e == nil || !strings.Contains(e.Error(), "SESSION_RECONNECT_REQUIRED") {
		t.Fatalf("implicit reconnect was not refused: %v", e)
	}
	if e := a.Client.Connect(context.Background()); e != nil {
		t.Fatal(e)
	}
}
