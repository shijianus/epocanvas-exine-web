# Live finding: consistent local message time

Date: 2026-12-14, Asia/Taipei. This is a focused correction found while operating the published product after the structural quality remediation. It does not replace or reset the original product scope.

## Observed failure and preserved baseline

On actual Site version 8, in a browser reporting Asia/Taipei, a real isolated Chinese multiline send produced canonical `sentAt=2026-12-13T22:11:15.504Z`. The message showed `06:11`, but the date separator showed December 13 instead of local December 14. Returning to the conversation reprojected a server-formatted `22:11`. Message details appended a literal UTC suffix even when the displayed time came from the device clock. This was an observed UI defect, not a failed cryptographic or transport operation.

The actual Site 8 screenshots, accessibility snapshots, task record, public HTTP verification and publication receipt remain under `verification/product/quality/publication/`. The receipt explicitly records this finding as open in that version. Its frozen source was `a364646b263d788a3fcaa2d987dda3bdfe55c062`; its complete ZIP SHA-256 was `fcb1da18e16273bcbd2f74110f3450ba5fde6581e4020cee84f3f1fd26e75865`. Existing build/verification metadata is retained under `verification/product/quality/time-consistency/site8-baseline/`, and original Git/Site history remains intact.

## Cause and actual product changes

The Web timeline grouped by a UTC ISO date, formatted date labels in UTC and drew a separately formatted `time` string. The test service's initial send and later organization projection formatted that string in different time zones. Qt, Compose and SwiftUI already grouped by local date but still drew service-formatted time strings. They therefore shared the same underlying mismatch when the service and device used different time zones.

All GUI consumers now derive the conversation list clock, message clock, day separator and detail time from the existing canonical `activityAt` or `sentAt` timestamp in the device time zone. Details identify the actual offset at that instant, including daylight-saving transitions. Android/iOS decode the already-existing conversation activity field. No ECIPC method, frame, Owner timestamp, deadline, ordering, permission or cryptographic result changes.

The pure TS presentation helper is shared with the Web renderer. Qt uses native Python datetime; Compose uses java.time; SwiftUI uses Foundation. These are genuine platform implementations. A missing canonical field can retain its legacy label without inventing a date or offset. Explicit null, non-number, non-finite and unrepresentable dates do not inherit a plausible old time. Zero conversation activity retains its existing empty-history meaning; a message at epoch zero remains a valid instant.

## Verification boundaries

New deterministic cases cover the actual reported instant in Taipei, Los Angeles and UTC; local midnight within one UTC date; UTC midnight within one local date; daylight-saving spring gaps and repeated fall times; invalid/missing timestamps; and exact canonical timestamp preservation through an isolated Owner send and conversation reselection.

The Web renderer regression checks actual rendered day text, accessible message time, canonical `<time datetime>` and an invalid timestamp without crashing the conversation. Native Qt verification operates the real list, message bubble, native context menu and details using a UTC service and an Asia/Taipei process. Android JVM verification exercises the native formatter/decoding boundary. Swift syntax/project checks are separate from an unexecuted Xcode build or XCTest run.

Exact commands, test cohorts, source fingerprints and final browser observations belong to `verification/product/quality/time-consistency/`, the native time-correction records and the final publication receipt. A result obtained on a prior working tree or build is not relabeled as execution of a later binary. Production eligibility, Android native execution, iOS builds and the previously documented full-product gaps remain unchanged.
