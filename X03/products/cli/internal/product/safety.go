package product

import (
	"strings"
	"unicode"
	"unicode/utf8"
)

// CleanTerminal removes complete OSC (including OSC 52 and OSC 8), CSI, DCS,
// APC/PM/SOS sequences and C0/C1/bidi controls from untrusted displayed text.
// It never emits a server-supplied control sequence to the terminal.
func CleanTerminal(s string) string {
	r := []rune(s)
	var b strings.Builder
	for i := 0; i < len(r); i++ {
		c := r[i]
		if c == 0x1b {
			if i+1 >= len(r) {
				break
			}
			i++
			kind := r[i]
			if kind == ']' || kind == 'P' || kind == '_' || kind == '^' || kind == 'X' {
				for i+1 < len(r) {
					i++
					if r[i] == 7 || r[i] == 0x9c {
						break
					}
					if r[i] == 0x1b && i+1 < len(r) && r[i+1] == '\\' {
						i++
						break
					}
				}
				continue
			}
			if kind == '[' {
				for i+1 < len(r) {
					i++
					if r[i] >= 0x40 && r[i] <= 0x7e {
						break
					}
				}
				continue
			}
			continue
		}
		if c == 0x9d || c == 0x90 || c == 0x9f || c == 0x9e || c == 0x98 {
			for i+1 < len(r) {
				i++
				if r[i] == 7 || r[i] == 0x9c {
					break
				}
				if r[i] == 0x1b && i+1 < len(r) && r[i+1] == '\\' {
					i++
					break
				}
			}
			continue
		}
		if c == 0x9b {
			for i+1 < len(r) {
				i++
				if r[i] >= 0x40 && r[i] <= 0x7e {
					break
				}
			}
			continue
		}
		if c == '\n' || c == '\t' {
			b.WriteRune(c)
			continue
		}
		if unicode.IsControl(c) || c >= 0x202a && c <= 0x202e || c >= 0x2066 && c <= 0x2069 || c == 0x200e || c == 0x200f {
			continue
		}
		b.WriteRune(c)
	}
	return b.String()
}

func ValidateDraft(s string) error {
	if !utf8.ValidString(s) {
		return Fail("V25_IPC_LIMIT", "Draft is not strict UTF-8; no send was attempted.", 2)
	}
	if len(s) > 8192 || utf8.RuneCountInString(s) > 8192 {
		return Fail("V25_IPC_LIMIT", "Draft exceeds 8,192 UTF-8 bytes or Unicode scalar values. It was not truncated and the session remains open.", 2)
	}
	if strings.TrimSpace(s) == "" {
		return Fail("DRAFT_EMPTY", "Enter a message before sending or saving.", 2)
	}
	return nil
}

// SplitCommand is a small argv lexer, not a shell. Substitutions, pipes, redirects
// and executable expansion are never interpreted.
func SplitCommand(s string) ([]string, error) {
	var args []string
	var b strings.Builder
	var quote rune
	active, escape := false, false
	for _, r := range s {
		if escape {
			switch r {
			case 'n':
				b.WriteRune('\n')
			case 't':
				b.WriteRune('\t')
			default:
				b.WriteRune(r)
			}
			active = true
			escape = false
			continue
		}
		if r == '\\' && quote != '\'' {
			escape = true
			continue
		}
		if quote != 0 {
			if r == quote {
				quote = 0
			} else {
				b.WriteRune(r)
			}
			active = true
			continue
		}
		if r == '\'' || r == '"' {
			quote = r
			active = true
			continue
		}
		if unicode.IsSpace(r) {
			if active {
				args = append(args, b.String())
				b.Reset()
				active = false
			}
			continue
		}
		if r == '|' || r == '>' || r == '<' || r == '`' {
			return nil, Fail("SHELL_SYNTAX_REFUSED", "This is the EpoCanvas command parser. Shell pipelines, redirection and command substitution are not supported.", 2)
		}
		b.WriteRune(r)
		active = true
	}
	if quote != 0 || escape {
		return nil, Fail("INCOMPLETE_COMMAND", "Unclosed quote or trailing escape.", 2)
	}
	if active {
		args = append(args, b.String())
	}
	return args, nil
}

// SafeHistory deliberately excludes message bodies, search text, credentials,
// endpoints and user supplied identifiers. It is held in memory only.
func SafeHistory(args []string) bool {
	if len(args) == 0 {
		return false
	}
	allowed := map[string]bool{"help": true, "version": true, "status": true, "security status": true, "chat list": true, "device list": true, "draft list": true, "operation status": true, "config show": true, "attachment status": true, "backup status": true}
	return allowed[strings.Join(args, " ")]
}
