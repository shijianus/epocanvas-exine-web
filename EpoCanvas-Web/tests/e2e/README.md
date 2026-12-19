# Product 2.1 browser regression sources

The ordinary task cases run the actual `/web/` product with the community test authority: twelve private conversations, four disclosed Groups for Alex, locally grouped Spaces and separately authorized Channels. Group navigation and private-chat navigation are distinct. Test IDs retain their earlier V2 labels so the continuity of each acceptance assertion can be tracked.

Cases that require fault injection, protocol inspection, the catalog or asset reference explicitly start at `/demo/`. This is the Site-owned controller rendering the same product App and calling its test services. Helpers never add diagnostic controls to `/web/`, never inject adapter internals, and never silently navigate to a fresh test session midway through a task. `openScenarios`, `closeScenarios`, `openProtocol` and `selectRunnerView` operate the external controls. There is no ordinary product Lab destination.

The previous quote, IME, source-admission, uncertainty, UTF-8 limit, consent, lock, TLS recovery, modal/keyboard, theme/language and reflow assertions are retained. Fixture-specific names, counts, message IDs and ordinary copy were updated to the actual community model; they are not assertions against fabricated UI state. Original UI V2 sources remain under `legacy/v2-acceptance/browser`. Retired browser-platform/JavaScript-terminal cases do not qualify native products; native widget and actual CLI/PTY suites have their own evidence.

## Local execution

From the repository root in PowerShell 5.1 or another supported shell:

```powershell
npm ci
npm run build
npm run test:e2e
```

Install the project's pinned Playwright browser runtime if the local host does not already have it, using the applicable Playwright installation instructions. Tests run against the built Site so production CSP and asset paths are included.

## Qualification of this revision

The helpers and cases were **authored and TypeScript-checked**, not browser-executed in this managed session. `npm run typecheck` completed successfully after the migration. Direct CUA browser interactions and viewport measurements are recorded separately by the runtime owner. Do not convert this source update into a Playwright PASS claim or reuse historical Playwright results as current evidence. Browser-synthetic IME events do not qualify a physical operating-system input method.
