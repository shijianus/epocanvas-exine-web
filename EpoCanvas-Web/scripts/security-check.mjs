/** Build-time renderer/contract boundary gate. Static checks are not a sandbox. */
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import ts from 'typescript';

const root = process.cwd();
const errors = [];
const checks = [];
const fail = (file, rule, detail) => errors.push({ file, rule, detail });
const check = (id, condition, detail) => { checks.push({ id, status: condition ? 'PASS' : 'FAIL', detail }); if (!condition) fail(id, id, detail); };
const readJson = (file) => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const walk = (folder) => fs.existsSync(folder) ? fs.readdirSync(folder, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(folder, e.name)) : [path.join(folder, e.name)]) : [];
const blockedImports = /^(?:node:|fs(?:\/|$)|child_process$|worker_threads$|crypto$|electron$|sqlite|better-sqlite3$|libsodium|@noble\/|@tauri-apps\/plugin-(?:fs|shell|http|opener|clipboard-manager|sql|store|process))/;
const dangerousNames = new Set(['eval', 'Function', 'localStorage', 'sessionStorage', 'indexedDB', 'showOpenFilePicker', 'showSaveFilePicker', 'showDirectoryPicker']);
const privilegedCalls = /(?:\.subtle\.|\.execCommand$|\.writeText$|\.readText$|\.getRandomValues$)/;
const scopedClipboardAdapter = 'adapters/testing/assets-gallery.ts';

const rendererFiles=['products/web/src','products/web/runtime','shared/core-ports','shared/view-model','shared/ecipc-client','shared/generated','adapters/testing'].flatMap(folder=>walk(path.join(root,folder))).filter(f=>/\.[cm]?[tj]sx?$/.test(f));
check('RENDERER_SCAN_NOT_EMPTY',rendererFiles.length>=30,`${rendererFiles.length} renderer/shared sources checked after extraction`);
for (const full of rendererFiles) {
  const relative = path.relative(root, full).replaceAll(path.sep, '/');
  const source = ts.createSourceFile(full, fs.readFileSync(full, 'utf8'), ts.ScriptTarget.Latest, true, full.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const feature = relative.startsWith('products/web/src/features/') || relative.startsWith('shared/view-model/');
  function visit(node) {
    if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) {
      const specifier = node.moduleSpecifier.text;
      if (blockedImports.test(specifier)) fail(relative, 'NO_PRIVILEGED_RENDERER_IMPORT', specifier);
      if (feature && /(?:^|\/)(?:adapters|ecipc-client|bootstrap)(?:\/|$)|@tauri-apps/.test(specifier)) fail(relative, 'FEATURE_DEPENDENCY_DIRECTION', specifier);
    }
    if (ts.isCallExpression(node) || ts.isNewExpression(node)) {
      const expression = node.expression.getText(source);
      if (dangerousNames.has(expression) || expression === 'eval' || expression.endsWith('.eval')) fail(relative, 'NO_DYNAMIC_EXECUTION_OR_STORAGE', expression);
      if (privilegedCalls.test(expression) && !(relative === scopedClipboardAdapter && expression === 'navigator.clipboard.writeText')) fail(relative, 'NO_RENDERER_CRYPTO_OR_CLIPBOARD', expression);
      if (feature && /^(?:fetch|WebSocket|XMLHttpRequest|EventSource|window\.open|console\.(?:log|debug|info|warn|error))$/.test(expression)) fail(relative, 'FEATURE_NO_EXTERNAL_EFFECTS', expression);
      if (expression === 'require' || node.expression.kind === ts.SyntaxKind.ImportKeyword) {
        const first = node.arguments?.[0];
        if (!first || !ts.isStringLiteral(first)) fail(relative, 'NO_COMPUTED_MODULE_LOADING', expression);
        else if (blockedImports.test(first.text)) fail(relative, 'NO_PRIVILEGED_RENDERER_IMPORT', first.text);
      }
    }
    if (ts.isIdentifier(node) && dangerousNames.has(node.text) && !ts.isPropertySignature(node) && !ts.isPropertyAssignment(node.parent)) fail(relative, 'NO_STORAGE_OR_DYNAMIC_EXECUTION', node.text);
    if (ts.isJsxAttribute(node) && node.name.getText(source) === 'dangerouslySetInnerHTML') fail(relative, 'NO_RAW_HTML_RENDERER', 'dangerouslySetInnerHTML');
    ts.forEachChild(node, visit);
  }
  visit(source);
}
const schema = readJson('contracts/ecipc1.schema.json');
const catalog = readJson('contracts/ui_catalog.json');
const registry = readJson('contracts/error_registry.json');
check('FROZEN_METHOD_COUNT', schema.$defs.request.properties.method.enum.length === 16, 'Closed r29 method union');
check('FROZEN_FRAME_COUNT', schema.oneOf.length === 9, 'Closed r29 frame union');
check('STATE_COUNT', catalog.states.length === 47, '47 catalog states');
check('WINDOWS_STATE_COUNT', catalog.states.filter(s => s.platforms.includes('windows')).length === 44, '44 Windows-applicable states');
check('CENTRAL_ERROR_COUNT', registry.length === 128, '128 central errors');
const expected = {
  'contracts/ecipc1.schema.json': '98e9efa5ef066be6e39af30e58f633c8fa1c9da581e138914be6b44f36672910',
  'contracts/ui_catalog.json': '339833bfb4ac07e98c376f06fd07f70789bd69e42f4291bdd9db1f9f5fff08fb',
  'contracts/error_registry.json': '0b15ba10586c2672e8eaf9c696c7ba7fd2dc28882626b9ba1cc11b8ea59b164b',
  'contracts/source-receipt-v1.schema.json': '6d9eeea223378090d94d98f01c9fc8895e1f01b0152bf8bc95702365c9283434',
};
for (const [file, digest] of Object.entries(expected)) check(`HASH:${file}`, createHash('sha256').update(fs.readFileSync(path.join(root, file))).digest('hex') === digest, 'Immutable uploaded source bytes');
const icons = Object.fromEntries(catalog.states.map(s => [s.id, s]));
for (const [id, icon, semantic] of [['service.standard', 'settings', 'neutral'], ['send.draft-saved', 'conversation', 'neutral'], ['send.source-admitted', 'sent', 'pending'], ['send.uncertain', 'alert', 'warning']]) {
  check(`SEMANTIC:${id}`, icons[id]?.icon === icon && icons[id]?.semantic === semantic, `${icon} / ${semantic}`);
}
const config = readJson('legacy/tauri-v2/tauri.conf.json');
check('LOCAL_BUNDLED_RESOURCES', config.build.frontendDist === '../dist' && !config.build.devUrl && config.app.withGlobalTauri === false, 'Bundled renderer with no remote dev URL');
check('CSP_NO_DYNAMIC_SCRIPT', !/unsafe-(?:eval|inline)|https?:\/\/(?!ipc\.localhost)/.test(config.app.security.csp), 'No remote script source or unsafe eval/inline');
check('CSP_REMOTE_DISABLED', config.app.security.csp.includes("default-src 'none'") && config.app.security.csp.includes("object-src 'none'") && config.app.security.csp.includes("frame-src 'none'"), 'Closed default, objects and frames');
const capability = readJson('legacy/tauri-v2/capabilities/main-readonly-status.json');
check('EXACT_NATIVE_CAPABILITY', JSON.stringify(capability.windows) === '["main"]' && !capability.remote && capability.permissions.every(p => ['allow-native-demo-status', 'core:event:allow-listen', 'core:event:allow-unlisten'].includes(p)), 'Only main window nonsecret status and native-lock observations');
const assets = readJson('public/assets/asset-manifest.json');
check('ORIGINAL_ASSET_COUNT', assets.entries.filter(a => a.origin === 'V27 original').length === 34, '24 generic + 9 brand/reserved + geometry');
for (const asset of assets.entries) {
  const file = path.join(root, 'public', asset.path.replace(/^\//, ''));
  check(`ASSET:${asset.id}`, fs.existsSync(file) && createHash('sha256').update(fs.readFileSync(file)).digest('hex') === asset.sha256, 'Asset hash matches manifest');
}
const report = { profile: 'DEMO / TEST ONLY', scope: 'Current Web/shared boundaries, frozen sources/assets; historical Tauri config checks are not current Desktop qualification', created_at: new Date().toISOString(), checks, errors, pass: checks.filter(c => c.status === 'PASS').length, fail: errors.length, native_status: 'NOT_EXECUTED' };
fs.mkdirSync(path.join(root, 'evidence'), { recursive: true });
fs.writeFileSync(path.join(root, 'evidence/security-check.json'), JSON.stringify(report, null, 2) + '\n');
if (errors.length) { console.error(JSON.stringify(errors, null, 2)); process.exitCode = 1; }
else console.log(`Security/config/source check: ${report.pass} PASS, 0 FAIL. Windows native status: NOT_EXECUTED.`);
