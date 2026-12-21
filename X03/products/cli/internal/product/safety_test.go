package product

import (
	"strings"
	"testing"
)

func TestTerminalSequences(t *testing.T) {
	cases := []struct{ name, input, want string }{
		{"OSC52", "before\x1b]52;c;c2VjcmV0\aafter", "beforeafter"},
		{"OSC8", "\x1b]8;;https://evil.invalid\x1b\\label\x1b]8;;\x1b\\", "label"},
		{"CSI", "a\x1b[31mb\x1b[0m", "ab"},
		{"DCS", "a\x1bPmalicious\x1b\\b", "ab"},
		{"C1OSC", "a\u009d52;c;bad\u009cb", "ab"},
		{"unfinishedOSC", "before\x1b]52;c;bad", "before"},
		{"bidi", "hello\u202eevil\u202c", "helloevil"},
		{"CJK", "你好\n世界\t🙂", "你好\n世界\t🙂"},
	}
	for _, c := range cases {
		t.Run(c.name, func(t *testing.T) {
			if got := CleanTerminal(c.input); got != c.want {
				t.Fatalf("got %q want %q", got, c.want)
			}
		})
	}
}
func TestDraftStrictUTF8AndByteLimit(t *testing.T) {
	if e := ValidateDraft(strings.Repeat("a", 8192)); e != nil {
		t.Fatal(e)
	}
	for _, s := range []string{strings.Repeat("a", 8193), strings.Repeat("界", 2731), string([]byte{0xff, 0xfe}), "\t \n"} {
		if e := ValidateDraft(s); e == nil {
			t.Fatal("bad draft accepted")
		}
	}
}
func TestParserNotShell(t *testing.T) {
	a, e := SplitCommand("message send --text \"你好\\nsecond line\"")
	if e != nil || len(a) != 4 || a[3] != "你好\nsecond line" {
		t.Fatalf("bad parse %#v %v", a, e)
	}
	for _, s := range []string{"status | cat", "status > file", "status `id`", "message send \"unterminated"} {
		if _, e := SplitCommand(s); e == nil {
			t.Fatalf("accepted %q", s)
		}
	}
	a, e = SplitCommand("message send --text '$(ordinary text)'")
	if e != nil || a[3] != "$(ordinary text)" {
		t.Fatal("quoted text must not interpolate")
	}
}
func TestHistoryExcludesSensitiveContent(t *testing.T) {
	for _, s := range []string{"message send --text hello", "draft save hello", "chat search Maya", "account login", "device revoke demo --confirm", "config endpoint private"} {
		a, _ := SplitCommand(s)
		if SafeHistory(a) {
			t.Fatal(s)
		}
	}
	for _, s := range []string{"help", "version", "security status", "chat list", "draft list"} {
		a, _ := SplitCommand(s)
		if !SafeHistory(a) {
			t.Fatal(s)
		}
	}
}
func TestCredentialsRefused(t *testing.T) {
	for _, s := range []string{"--password=real", "--totp", "--rk", "--recovery-key=x", "--token=x"} {
		if denyCredentialArgs([]string{"account", "login", s}) == nil {
			t.Fatal(s)
		}
	}
}
func TestLoopbackEndpointOnly(t *testing.T) {
	for _, s := range []string{"http://127.0.0.1:47831", "http://[::1]:47831"} {
		if e := ValidateEndpoint(s); e != nil {
			t.Fatal(e)
		}
	}
	for _, s := range []string{"https://example.org:443", "http://localhost:47831", "http://127.0.0.1:47831/path", "http://user:password@127.0.0.1:47831", "http://127.0.0.1:47831?token=x", "http://0.0.0.0:47831"} {
		if ValidateEndpoint(s) == nil {
			t.Fatal(s)
		}
	}
}
