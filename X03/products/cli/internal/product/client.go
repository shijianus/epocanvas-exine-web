package product

import (
	"bufio"
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net"
	"net/http"
	"net/url"
	"strings"
	"time"
)

const maxResponse = 4 * 1024 * 1024

type Error struct {
	Code    string `json:"code"`
	Message string `json:"message"`
	Exit    int    `json:"-"`
}

func (e *Error) Error() string                  { return e.Code + ": " + e.Message }
func Fail(code, message string, exit int) error { return &Error{code, message, exit} }

// Client intentionally supports only the isolated loopback TEST bridge. A TCP
// endpoint is never promoted to ECIPC/1 or a qualified production transport.
type Client struct {
	Endpoint  string
	Fixture   string
	HTTP      *http.Client
	id, token string
	retired   bool
	Current   Envelope
}

func ValidateEndpoint(endpoint string) error {
	u, err := url.Parse(endpoint)
	if err != nil || u.Scheme != "http" || u.User != nil || u.RawQuery != "" || u.Fragment != "" || (u.Path != "" && u.Path != "/") {
		return Fail("TEST_ENDPOINT_INVALID", "Use http://127.0.0.1:PORT or http://[::1]:PORT. Only the isolated local TEST bridge is supported.", 2)
	}
	ip := net.ParseIP(u.Hostname())
	if ip == nil || !ip.IsLoopback() || u.Port() == "" {
		return Fail("TEST_ENDPOINT_NOT_LOOPBACK", "The test runtime must bind to a literal loopback IP with an explicit port.", 3)
	}
	return nil
}
func NewClient(endpoint, fixture string, timeout time.Duration) (*Client, error) {
	if err := ValidateEndpoint(endpoint); err != nil {
		return nil, err
	}
	if fixture != "standard" && fixture != "empty" && fixture != "community" {
		return nil, Fail("FIXTURE_INVALID", "Choose community, standard or empty.", 2)
	}
	transport := http.DefaultTransport.(*http.Transport).Clone()
	transport.Proxy = nil // Never send even test session tokens through ambient proxies.
	return &Client{Endpoint: strings.TrimRight(endpoint, "/"), Fixture: fixture, HTTP: &http.Client{Timeout: timeout, Transport: transport, CheckRedirect: func(_ *http.Request, _ []*http.Request) error { return errors.New("redirects are refused") }}}, nil
}
func (c *Client) Connected() bool { return c.id != "" && c.token != "" }
func (c *Client) request(ctx context.Context, method, path string, body any, out any) error {
	var input io.Reader
	if body != nil {
		b, e := json.Marshal(body)
		if e != nil {
			return e
		}
		input = bytes.NewReader(b)
	}
	r, e := http.NewRequestWithContext(ctx, method, c.Endpoint+path, input)
	if e != nil {
		return e
	}
	if body != nil {
		r.Header.Set("Content-Type", "application/json")
	}
	r.Header.Set("Accept", "application/json")
	if c.token != "" {
		r.Header.Set("Authorization", "Bearer "+c.token)
	}
	if method == "POST" && strings.HasSuffix(path, "/intents") && c.Current.Snapshot.Generation > 0 {
		r.Header.Set("X-EpoCanvas-Test-Generation", fmt.Sprint(c.Current.Snapshot.Generation))
		// Selection-sensitive actions use the snapshot actually reviewed by this
		// native process. This is a TEST bridge header, never an ECIPC extension.
		if intent, ok := body.(Intent); ok && (intent.Type == "send-message" || intent.Type == "save-draft" || intent.Type == "compose" || intent.Type == "owner" && intent.Action != nil && intent.Action.Type == "consent-confirm") {
			r.Header.Set("X-EpoCanvas-Test-Conversation", c.Current.Snapshot.Selected)
		}
	}
	resp, e := c.HTTP.Do(r)
	if e != nil {
		return Fail("RUNTIME_UNAVAILABLE", "Cannot reach the isolated test runtime. Start it locally and check the configured port.", 4)
	}
	defer resp.Body.Close()
	b, e := io.ReadAll(io.LimitReader(resp.Body, maxResponse+1))
	if e != nil {
		return Fail("RESPONSE_READ_FAILED", "The test runtime response was interrupted.", 4)
	}
	if len(b) > maxResponse {
		return Fail("RESPONSE_LIMIT", "Test response exceeded the bounded 4 MiB limit.", 4)
	}
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		var payload struct {
			Error struct{ Code, Message string }
		}
		if json.Unmarshal(b, &payload) != nil || payload.Error.Code == "" {
			return Fail("RUNTIME_REJECTED", fmt.Sprintf("Test runtime HTTP %d.", resp.StatusCode), 4)
		}
		if resp.StatusCode == 401 || resp.StatusCode == 403 {
			c.id = ""
			c.token = ""
			c.Current = Envelope{}
			c.retired = true
		}
		return Fail(CleanTerminal(payload.Error.Code), CleanTerminal(payload.Error.Message), 4)
	}
	if out == nil || resp.StatusCode == 204 {
		return nil
	}
	if e = json.Unmarshal(b, out); e != nil {
		return Fail("RESPONSE_INVALID", "The test runtime did not return the expected JSON projection.", 4)
	}
	return nil
}
func (c *Client) Connect(ctx context.Context) error {
	if c.Connected() {
		return c.Refresh(ctx)
	}
	var health struct{ Qualification, Profile string }
	if e := c.request(ctx, "GET", "/v1/health", nil, &health); e != nil {
		return e
	}
	if health.Qualification != Qualification || health.Profile != "synthetic" {
		return Fail("BACKEND_QUALIFICATION_MISMATCH", "This build accepts only SYNTHETIC-BACKEND-ONLY, profile synthetic. Production fallback is forbidden.", 3)
	}
	var result SessionEnvelope
	if e := c.request(ctx, "POST", "/v1/sessions", map[string]string{"profile": "synthetic", "fixture": c.Fixture}, &result); e != nil {
		return e
	}
	if result.Qualification != Qualification || result.Owner.Mode != "synthetic-owner" || result.SessionID == "" || result.SessionToken == "" {
		return Fail("SESSION_INVALID", "The test runtime did not establish a qualified synthetic session.", 4)
	}
	if strings.ContainsAny(result.SessionID, "/?#\\") {
		return Fail("SESSION_INVALID", "Invalid test session identifier.", 4)
	}
	c.id = result.SessionID
	c.token = result.SessionToken
	c.Current = result.Envelope
	c.retired = false
	return nil
}
func (c *Client) accept(e Envelope) error {
	if e.Qualification != Qualification || e.Owner.Mode != "synthetic-owner" {
		c.id = ""
		c.token = ""
		c.Current = Envelope{}
		c.retired = true
		return Fail("BACKEND_QUALIFICATION_MISMATCH", "Runtime qualification changed; local projection cleared.", 3)
	}
	if e.Revision < c.Current.Revision || e.Snapshot.Generation < c.Current.Snapshot.Generation {
		return Fail("STALE_PROJECTION", "An older application response was discarded. Recheck the current context; no previous account data was restored.", 4)
	}
	c.Current = e
	return nil
}
func (c *Client) DispatchOrganization(ctx context.Context, action OrganizationAction) error {
	if !c.Connected() {
		if e := c.Refresh(ctx); e != nil {
			return e
		}
	}
	body := struct {
		Type   string             `json:"type"`
		Action OrganizationAction `json:"action"`
	}{Type: "organization", Action: action}
	var result Envelope
	if e := c.request(ctx, "POST", "/v1/sessions/"+url.PathEscape(c.id)+"/intents", body, &result); e != nil {
		return e
	}
	return c.accept(result)
}
func (c *Client) Refresh(ctx context.Context) error {
	if !c.Connected() {
		if c.retired {
			return Fail("SESSION_RECONNECT_REQUIRED", "The previous test session was closed or lost. Use connect explicitly; the original operation is never replayed into a new session.", 4)
		}
		return c.Connect(ctx)
	}
	var result Envelope
	if e := c.request(ctx, "GET", "/v1/sessions/"+url.PathEscape(c.id), nil, &result); e != nil {
		return e
	}
	return c.accept(result)
}
func (c *Client) Dispatch(ctx context.Context, intent Intent) error {
	if !c.Connected() {
		if c.retired {
			return Fail("SESSION_RECONNECT_REQUIRED", "Connect explicitly before a new test intent. No original operation is replayed.", 4)
		}
		if e := c.Connect(ctx); e != nil {
			return e
		}
	}
	var result Envelope
	if e := c.request(ctx, "POST", "/v1/sessions/"+url.PathEscape(c.id)+"/intents", intent, &result); e != nil {
		return e
	}
	return c.accept(result)
}
func (c *Client) Close(ctx context.Context) error {
	if !c.Connected() {
		c.retired = true
		return nil
	}
	e := c.request(ctx, "DELETE", "/v1/sessions/"+url.PathEscape(c.id), nil, nil)
	c.id = ""
	c.token = ""
	c.Current = Envelope{}
	c.retired = true
	return e
}
func (c *Client) Watch(ctx context.Context, count int, onSnapshot func(Envelope) error) error {
	if !c.Connected() {
		if e := c.Connect(ctx); e != nil {
			return e
		}
	}
	req, e := http.NewRequestWithContext(ctx, "GET", c.Endpoint+"/v1/sessions/"+url.PathEscape(c.id)+"/events", nil)
	if e != nil {
		return e
	}
	req.Header.Set("Authorization", "Bearer "+c.token)
	req.Header.Set("Accept", "text/event-stream")
	h := *c.HTTP
	h.Timeout = 0
	resp, e := h.Do(req)
	if e != nil {
		if ctx.Err() != nil {
			return ctx.Err()
		}
		return Fail("EVENTS_UNAVAILABLE", "Cannot open the bounded test event stream.", 4)
	}
	defer resp.Body.Close()
	if resp.StatusCode != 200 {
		return Fail("EVENTS_REJECTED", fmt.Sprintf("Test event stream HTTP %d.", resp.StatusCode), 4)
	}
	scanner := bufio.NewScanner(resp.Body)
	scanner.Buffer(make([]byte, 4096), maxResponse)
	seen := 0
	for scanner.Scan() {
		line := scanner.Text()
		if !strings.HasPrefix(line, "data:") {
			continue
		}
		var v Envelope
		if json.Unmarshal([]byte(strings.TrimSpace(strings.TrimPrefix(line, "data:"))), &v) != nil {
			return Fail("EVENT_INVALID", "Invalid bounded snapshot event.", 4)
		}
		if e = c.accept(v); e != nil {
			return e
		}
		if e = onSnapshot(v); e != nil {
			return e
		}
		seen++
		if count > 0 && seen >= count {
			return nil
		}
	}
	if ctx.Err() != nil {
		return ctx.Err()
	}
	if scanner.Err() != nil {
		return Fail("EVENTS_INTERRUPTED", "Event stream ended or exceeded its bounded frame size.", 4)
	}
	return nil
}
