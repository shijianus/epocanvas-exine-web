package product

import (
	"bytes"
	"strings"
	"testing"
)

func TestTerminalDisclosureAndInertRows(t *testing.T) {
	var b bytes.Buffer
	a := App{Out: &b, Interactive: true}
	if err := a.emit("chat read", nil, "測試\x1b]52;c;DROP\a尾", "\u009d8;;DROP\u009c標籤", "\x1b[H純文字", "\x1b]unterminated"); err != nil {
		t.Fatal(err)
	}
	if got, want := b.String(), SanitizedNotice+"\n測試尾\n標籤\n純文字\n\n"; got != want {
		t.Fatalf("got %q, want %q", got, want)
	}
	b.Reset()
	if err := a.HelpTopic("terminal"); err != nil || !strings.Contains(b.String(), CaptureLimit) {
		t.Fatal("capture limits missing", err)
	}
	b.Reset()
	if err := a.emit("chat read", nil, "Hello 世界"); err != nil || b.String() != "Hello 世界\n" {
		t.Fatal("clean message changed", err)
	}
}
