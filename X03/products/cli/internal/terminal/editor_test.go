package terminal

import "testing"

func TestCompletion(t *testing.T) {
	got := CompletionCandidates("device pair ")
	if len(got) < 5 {
		t.Fatal(got)
	}
	for _, s := range got {
		if len(s) < 12 || s[:12] != "device pair " {
			t.Fatal(s)
		}
	}
}
func TestSafeMemoryHistory(t *testing.T) {
	e := &Editor{}
	e.Remember("message send --text secret")
	e.Remember("draft save --text secret")
	e.Remember("chat search private")
	e.Remember("status")
	e.Remember("status")
	if len(e.History) != 1 || e.History[0] != "status" {
		t.Fatal(e.History)
	}
}
func TestCJKWidth(t *testing.T) {
	if width([]rune("A中文")) != 5 {
		t.Fatal("CJK width")
	}
}
