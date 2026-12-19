# EpoCanvas frontend collaboration rules

Read `PRODUCT.md`, `DESIGN.md`, the applicable platform report and frozen version27/r29 contracts before changing product behavior. Apply the saved `epocanvas-product-design` skill and its requirements references. User instructions remain authoritative over this workflow.

- Keep changes on an independent `dot/*` branch. Preserve the existing Site baseline, previous archives and native tests. Do not edit V7.4 repositories or rewrite shared history.
- Products own real native/Web UI. Shared application ports own semantic contracts. Test adapters own synthetic data and fault controls. Site owns publication, downloads and transport to actual processes.
- Never add an ECIPC method/frame, infer Channel permission from a Group, expose undisclosed metadata, fake a result or silently promote a release gate.
- A missing backend is not a reason to omit a form, error/return path or typed application seam. It is a reason for the operation to remain explicitly unavailable at that seam.
- Preserve original token/asset hashes, complete bilingual risk disclosure, four trust axes, secret boundaries and immediate content retirement.
- Exercise changed user tasks and relevant negative cases. Reuse existing tests. Do not weaken assertions to get a pass. Browser resizing is not native proof; offscreen Qt is not a full desktop qualification.
- Record accessed sources, actual commands/results, source and runtime identity, target platform and unexecuted gates. Do not combine counts from incompatible builds into one result.
- Freeze authored source before identity-bound builds. Package exact checked artifacts, validate every ZIP/member checksum and keep SDK caches/credentials out of downloads. Separate source commit from delivery-only commit.
- Use the authorized existing Site workflow for publication; remote native/terminal sessions require an authorized isolated process host. Do not expose the development host.

Run the relevant subset of `npm run check`, `npm run check:design`, native tasks and release integrity verification. Final publication must use the current evidence, not old success labels copied into a new manifest.
