# R2.1224b composer and selection browser acceptance

These are execution instructions for the actual Web UI. This document is not a
passing result. The release audit records the exact build and observed outcomes.
The automated keyboard/render checks are in `composer-shortcuts-r2.test.ts`;
they do not qualify a physical operating-system IME.

Use a fresh authorized isolated Alex account and the Maya conversation. Repeat
the layout cases at the normal review size and a narrow Web viewport, then
check a second theme and enlarged text. Use public test files only.

| Case | Actual interaction | Required observed result |
|---|---|---|
| C01 | Enter 25 short lines in the draft; continue beyond the visible area. Delete all but one line, then clear it. | The entire compact composing block stays at or below one-third of the visible viewport. The text scrolls vertically inside its editor; deleting lines immediately shrinks it. Clearing returns to one line. No horizontal scrollbar appears. |
| C02 | Enter text, press Ctrl+Enter, enter another line, then press Enter. Repeat using Command+Enter on a supported keyboard and Shift+Enter. | Default plain Enter submits once. Ctrl/Command+Enter and Shift+Enter insert one newline. The sent text retains its intended line break and the cleared draft has no stale height. |
| C03 | Stage a small text test file, type a caption, press Ctrl+Enter and type a second line; press Enter. | The shortcut does not change because an attachment is pending. One queued attachment has the caption, and the attachment tray and draft clear after submission. The displayed outcome remains the real source result. |
| C04 | Select a few characters in a multiline draft; click the top-right expansion control. Replace the selection, open/close Emoji, then Escape. | The editor fills the viewport and retains selection, text and cursor. Emoji remains operable in the native dialog. Escape returns to the same conversation with the updated draft, and sends nothing. The environment label stays visible. |
| C05 | Reply to an existing message, stage a public test file and expand. Open the staged file preview, close it, collapse and expand again. | The same reply and attachment context survive. The file preview opens above the editor and returns to it. There is one editable draft, without an extra copied buffer. |
| C06 | Save a scoped input preference with Enter inserting a newline. Return to that conversation and use Enter and Ctrl/Command+Enter. Restore inheritance and repeat. | The scoped setting affects actual behavior: Enter adds a line, Ctrl/Command+Enter submits. Restoring inheritance follows the global setting. Settings preview/draft state alone must not alter live shortcuts. |
| C07 | Begin composing with a Chinese IME; use Enter to confirm a candidate, then deliberately send after composition ends. Hold the send key. | Candidate confirmation never sends. The deliberate send produces one operation. Held key repeat does not duplicate it. Record this as physical IME evidence only if an actual OS IME was used. |
| C08 | Enter selection mode from a message's More menu. Select adjacent messages from two authors and an own message by clicking their row backgrounds. Toggle another with Space and Enter. | A full-width row fill, left accent rail and left-side checkbox identify every selected message. Own-message alignment remains on the right, while all checkboxes remain on the left. The count and each row's `aria-checked` agree. Dates never become selected. |
| C09 | While selecting, click an image, a reply quote and a reaction within a message; cancel selection and repeat the normal action. | In selection mode the row toggles; no preview, navigation or reaction action occurs. Normal actions work again after cancelling. Keyboard focus highlights the row in selection mode. |
| C10 | While a long draft is expanded, revoke its write access from another authorized account. Then change account/resource and reopen a conversation with another retained draft. | The expanded editor retires on lost write access. No old-account draft or stale height appears in the new scope; late completion cannot clear the new account's editor. Opening the fullscreen editor must not mark obscured timeline messages as read. |

The current full-screen editor consumes Escape itself. Global search shortcuts
must remain suspended until it is collapsed. A validation/send failure keeps
the text in place; successful submission collapses and clears the sent buffer.
