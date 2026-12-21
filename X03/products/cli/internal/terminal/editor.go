// Package terminal provides an ordinary-text REPL editor. It never asks for or
// reads authentication/recovery secrets and is not a protected Core TTY owner.
package terminal

import (
	"bufio"
	"errors"
	"fmt"
	"io"
	"os"
	"strings"

	"epocanvas/products/cli/internal/product"
	"golang.org/x/term"
)

var ErrInterrupt = errors.New("input cancelled")

type Editor struct {
	In      *os.File
	Out     *os.File
	History []string
	reader  *bufio.Reader
}

func New(in, out *os.File) *Editor { return &Editor{In: in, Out: out, reader: bufio.NewReader(in)} }
func (e *Editor) Remember(line string) {
	args, err := product.SplitCommand(line)
	if err != nil || !product.SafeHistory(args) {
		return
	}
	if len(e.History) > 0 && e.History[len(e.History)-1] == line {
		return
	}
	e.History = append(e.History, line)
	if len(e.History) > 100 {
		e.History = append([]string(nil), e.History[len(e.History)-100:]...)
	}
}
func runeWidth(r rune) int {
	if r >= 0x1100 && (r <= 0x115f || r >= 0x2e80 && r <= 0xa4cf || r >= 0xac00 && r <= 0xd7a3 || r >= 0xf900 && r <= 0xfaff || r >= 0xfe10 && r <= 0xfe6f || r >= 0xff00 && r <= 0xff60 || r >= 0x1f300) {
		return 2
	}
	return 1
}
func width(rs []rune) int {
	n := 0
	for _, r := range rs {
		n += runeWidth(r)
	}
	return n
}
func (e *Editor) render(prompt string, line []rune, cursor int) {
	w, _, err := term.GetSize(int(e.Out.Fd()))
	if err != nil || w < 20 {
		w = 80
	}
	available := w - width([]rune(prompt)) - 2
	start := 0
	for start < cursor && width(line[start:cursor]) >= available {
		start++
	}
	end := start
	for end < len(line) && width(line[start:end+1]) < available {
		end++
	}
	fmt.Fprint(e.Out, "\r\x1b[2K", prompt, string(line[start:end]))
	back := width(line[cursor:end])
	if back > 0 {
		fmt.Fprintf(e.Out, "\x1b[%dD", back)
	}
}
func CompletionCandidates(prefix string) []string {
	var candidates []string
	for _, c := range product.Commands {
		if strings.HasPrefix(c, prefix) {
			candidates = append(candidates, c)
		}
	}
	return candidates
}
func commonPrefix(values []string) string {
	if len(values) == 0 {
		return ""
	}
	r := []rune(values[0])
	for _, s := range values[1:] {
		other := []rune(s)
		n := 0
		for n < len(r) && n < len(other) && r[n] == other[n] {
			n++
		}
		r = r[:n]
	}
	return string(r)
}
func (e *Editor) escape() (string, error) {
	r, _, err := e.reader.ReadRune()
	if err != nil {
		return "", err
	}
	if r != '[' && r != 'O' {
		return "", nil
	}
	var b strings.Builder
	for i := 0; i < 10; i++ {
		r, _, err = e.reader.ReadRune()
		if err != nil {
			return "", err
		}
		b.WriteRune(r)
		if r >= 0x40 && r <= 0x7e {
			break
		}
	}
	return b.String(), nil
}
func (e *Editor) paste() (string, error) {
	var b strings.Builder
	end := "\x1b[201~"
	for b.Len() < 65536 {
		r, _, err := e.reader.ReadRune()
		if err != nil {
			return "", err
		}
		b.WriteRune(r)
		if strings.HasSuffix(b.String(), end) {
			s := strings.TrimSuffix(b.String(), end)
			s = strings.ReplaceAll(strings.ReplaceAll(s, "\r\n", "\n"), "\r", "\n")
			return strings.ReplaceAll(product.CleanTerminal(s), "\n", "\\n"), nil
		}
	}
	return "", product.Fail("PASTE_LIMIT", "Pasted text exceeded the 64 KiB editor limit.", 2)
}
func (e *Editor) ReadLine(prompt string) (string, error) {
	old, err := term.MakeRaw(int(e.In.Fd()))
	if err != nil {
		return "", err
	}
	defer term.Restore(int(e.In.Fd()), old)
	fmt.Fprint(e.Out, "\x1b[?2004h")
	defer fmt.Fprint(e.Out, "\x1b[?2004l")
	line := []rune{}
	cursor := 0
	historyIndex := len(e.History)
	saved := ""
	e.render(prompt, line, cursor)
	insert := func(text string) {
		r := []rune(text)
		if len(line)+len(r) > 32768 {
			return
		}
		tail := append([]rune(nil), line[cursor:]...)
		line = append(append(line[:cursor], r...), tail...)
		cursor += len(r)
	}
	for {
		r, _, readErr := e.reader.ReadRune()
		if readErr != nil {
			return "", readErr
		}
		switch r {
		case '\r', '\n':
			fmt.Fprint(e.Out, "\r\n")
			return string(line), nil
		case 3:
			fmt.Fprint(e.Out, "^C\r\n")
			return "", ErrInterrupt
		case 4:
			if len(line) == 0 {
				fmt.Fprint(e.Out, "\r\n")
				return "", io.EOF
			}
			if cursor < len(line) {
				line = append(line[:cursor], line[cursor+1:]...)
			}
		case 1:
			cursor = 0
		case 5:
			cursor = len(line)
		case 21:
			line = append([]rune(nil), line[cursor:]...)
			cursor = 0
		case 11:
			line = line[:cursor]
		case 12:
			fmt.Fprint(e.Out, "\x1b[2J\x1b[H")
		case 8, 127:
			if cursor > 0 {
				line = append(line[:cursor-1], line[cursor:]...)
				cursor--
			}
		case '\t':
			if cursor == len(line) {
				candidates := CompletionCandidates(string(line))
				if len(candidates) == 1 {
					line = []rune(candidates[0] + " ")
					cursor = len(line)
				} else if len(candidates) > 1 {
					prefix := commonPrefix(candidates)
					if len([]rune(prefix)) > len(line) {
						line = []rune(prefix)
						cursor = len(line)
					} else {
						fmt.Fprint(e.Out, "\r\n", strings.Join(candidates, "\r\n"), "\r\n")
					}
				}
			}
		case 27:
			key, x := e.escape()
			if x != nil {
				return "", x
			}
			switch key {
			case "A":
				if historyIndex > 0 {
					if historyIndex == len(e.History) {
						saved = string(line)
					}
					historyIndex--
					line = []rune(e.History[historyIndex])
					cursor = len(line)
				}
			case "B":
				if historyIndex < len(e.History) {
					historyIndex++
					if historyIndex == len(e.History) {
						line = []rune(saved)
					} else {
						line = []rune(e.History[historyIndex])
					}
					cursor = len(line)
				}
			case "C":
				if cursor < len(line) {
					cursor++
				}
			case "D":
				if cursor > 0 {
					cursor--
				}
			case "H", "1~", "7~":
				cursor = 0
			case "F", "4~", "8~":
				cursor = len(line)
			case "3~":
				if cursor < len(line) {
					line = append(line[:cursor], line[cursor+1:]...)
				}
			case "200~":
				text, x := e.paste()
				if x != nil {
					return "", x
				}
				insert(text)
			}
		default:
			if r >= 32 && r != 0x7f && !(r >= 0x80 && r <= 0x9f) {
				insert(string(r))
			}
		}
		e.render(prompt, line, cursor)
	}
}
