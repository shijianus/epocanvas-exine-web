/**
 * Token-pair contrast verification, NOT a complete WCAG/accessibility audit.
 * Reads literal :root + data-theme overrides in the actual product token file.
 * Fails on unknown required color values rather than assuming their contrast.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const root = process.cwd();
const sourcePath = 'products/web/src/styles/tokens.css';
const outputPath = process.argv[2] ?? 'evidence/v2/design-token-contrast.json';
const source = fs.readFileSync(path.join(root, sourcePath), 'utf8');
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'contracts/ui_catalog.json'), 'utf8'));
const version = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version;
const base = {};
const overrides = { light: {}, dark: {}, contrast: {} };
const errors = [];

// This input is a deliberately bounded token registry, not an arbitrary CSS
// parser. Selectors outside the supported registry grammar are rejected.
const registry = source.replace(/\/\*[\s\S]*?\*\//g, '');
const rules = [...registry.matchAll(/([^{}]+)\{([^{}]*)\}/g)];
if (!rules.length || rules.map(match => match[0]).join('').replace(/\s/g, '') !== registry.replace(/\s/g, '')) {
  throw new Error(`${sourcePath}: unsupported nested or malformed token rules`);
}
for (const [, selectorText, declarations] of rules) {
  const selectors = selectorText.split(',').map(value => value.trim());
  const selector = selectors[0];
  const theme = /^:root\[data-theme=(?:["']?)(light|dark|contrast)(?:["']?)\]$/.exec(selector)?.[1];
  const target = selector === ':root' ? base : theme ? overrides[theme] : undefined;
  const previewTheme = selector === ':root' ? 'light' : theme;
  if (selectors.length > 2 || (selectors.length === 2 && selectors[1] !== `[data-preview-theme=${previewTheme}]`)) throw new Error(`${sourcePath}: preview must share the corresponding product theme registry`);
  if (!target) throw new Error(`${sourcePath}: unsupported token selector ${selector}`);
  for (const declaration of declarations.split(';')) {
    const entry = /^\s*(--[a-z0-9-]+)\s*:\s*(.*?)\s*$/i.exec(declaration);
    if (entry) target[entry[1]] = entry[2];
  }
}
for (const theme of ['dark', 'contrast']) {
  if (!Object.keys(overrides[theme]).length) throw new Error(`Missing ${theme} token overrides`);
}

function color(value, tokens = {}, seen = new Set()) {
  if (typeof value !== 'string') throw new Error('Missing required color token');
  const reference = /^var\((--[a-z0-9-]+)\)$/i.exec(value.trim());
  if (reference) {
    if (seen.has(reference[1])) throw new Error(`Cyclic color reference ${reference[1]}`);
    return color(tokens[reference[1]], tokens, new Set([...seen, reference[1]]));
  }
  const match = /^#([a-f0-9]{3}|[a-f0-9]{6})$/i.exec(value.trim());
  if (!match) throw new Error(`Unsupported required color ${JSON.stringify(value)}; alpha/compositing must be assessed explicitly`);
  return `#${(match[1].length === 3 ? [...match[1]].map(digit => digit + digit).join('') : match[1]).toUpperCase()}`;
}
function luminance(hex) {
  const channels = [1, 3, 5].map(index => parseInt(hex.slice(index, index + 2), 16) / 255)
    .map(channel => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}
function contrast(foreground, background) {
  const values = [luminance(foreground), luminance(background)].sort((a, b) => a - b);
  return (values[1] + 0.05) / (values[0] + 0.05);
}
if (contrast('#000000', '#FFFFFF') !== 21 || contrast('#FFFFFF', '#FFFFFF') !== 1) {
  throw new Error('Contrast formula endpoint sanity check failed');
}

const definitions = [];
for (const foreground of ['text', 'muted']) {
  for (const background of ['canvas', 'surface', 'surface-alt']) {
    definitions.push({ id: `${foreground}/${background}`, foreground: `--${foreground}`, background: `--${background}`, minimum: 4.5, role: 'normal-text' });
  }
}
for (const [name, foreground, background] of [
  ['neutral', 'neutral-fg', 'neutral-bg'], ['pending', 'pending-fg', 'pending-bg'],
  ['warning', 'warning', 'warning-bg'], ['blocked', 'blocked', 'blocked-bg'],
  ['complete', 'complete-fg', 'complete-bg'], ['private', 'complete-fg', 'complete-bg'],
  ['encrypted-channel', 'blue', 'blue-bg'], ['server-readable', 'warning', 'warning-bg'],
]) {
  definitions.push({ id: `semantic-${name}`, foreground: `--${foreground}`, background: `--${background}`, minimum: 4.5, role: 'normal-text' });
}
definitions.push(
  { id: 'outgoing-message/text', foreground: '--own-text', background: '--own-bubble', minimum: 4.5, role: 'normal-text' },
  { id: 'outgoing-message/time', foreground: '--own-muted', background: '--own-bubble', minimum: 4.5, role: 'normal-text' },
  { id: 'primary-button/label', foreground: '--on-accent', background: '--accent', minimum: 4.5, role: 'normal-text' },
  { id: 'accent/surface', foreground: '--accent', background: '--surface', minimum: 4.5, role: 'normal-text' },
  { id: 'strong-border/surface', foreground: '--strong-border', background: '--surface', minimum: 3, role: 'required-control-boundary' },
  { id: 'focus/surface', foreground: '--focus', background: '--surface', minimum: 3, role: 'focus-indicator-color' },
);

const checks = [];
for (const theme of ['light', 'dark', 'contrast']) {
  const tokens = { ...base, ...overrides[theme] };
  for (const definition of definitions) {
    try {
      const foreground = color(tokens[definition.foreground], tokens);
      const background = color(tokens[definition.background], tokens);
      const ratio = contrast(foreground, background);
      checks.push({ theme, ...definition, foreground_value: foreground, background_value: background,
        ratio, ratio_display: `${ratio.toFixed(6)}:1`, status: ratio >= definition.minimum ? 'PASS' : 'FAIL' });
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      errors.push({ theme, id: definition.id, detail });
      checks.push({ theme, ...definition, ratio: null, status: 'ERROR', detail });
    }
  }
}

// Frozen light references are taken from the unchanged catalog, independently
// of the current CSS. The original baseline's --border used decorativeBorder.
const frozen = catalog.tokens;
const baselinePairs = [
  ['text/surface', frozen.colors.text, frozen.colors.surface, 4.5],
  ['muted/surface', frozen.colors.muted, frozen.colors.surface, 4.5],
  ['muted/canvas', frozen.colors.muted, frozen.colors.canvas, 4.5],
  ['accent/surface', frozen.colors.accent, frozen.colors.surface, 4.5],
  ['decorative-border/surface', frozen.colors.decorativeBorder, frozen.colors.surface, null],
  ['strong-border/surface', frozen.colors.border, frozen.colors.surface, 3],
  ['focus/surface', frozen.colors.focus, frozen.colors.surface, 3],
  ['semantic-neutral', frozen.semantic.neutral.fg, frozen.semantic.neutral.bg, 4.5],
  ['semantic-pending', frozen.semantic.pending.fg, frozen.semantic.pending.bg, 4.5],
  ['semantic-warning', frozen.semantic.warning.fg, frozen.semantic.warning.bg, 4.5],
  ['semantic-blocked', frozen.semantic.blocked.fg, frozen.semantic.blocked.bg, 4.5],
  ['semantic-complete', frozen.semantic.complete.fg, frozen.semantic.complete.bg, 4.5],
  ['semantic-encrypted-channel', frozen.semantic['encrypted-channel'].fg, frozen.semantic['encrypted-channel'].bg, 4.5],
].map(([id, fg, bg, minimum]) => {
  const foreground = color(fg), background = color(bg), ratio = contrast(foreground, background);
  return { id, foreground, background, ratio, ratio_display: `${ratio.toFixed(6)}:1`, minimum,
    status: minimum === null ? 'INFORMATIONAL_DECORATION' : ratio >= minimum ? 'PASS' : 'FAIL' };
});
const lightTokens = { ...base, ...overrides.light };
const frozenMatches = Object.entries({
  canvas: '--canvas', surface: '--surface', surfaceAlt: '--surface-alt', text: '--text', muted: '--muted',
  border: '--strong-border', decorativeBorder: '--border', accent: '--accent', focus: '--focus',
}).map(([name, token]) => {
  const actual = color(lightTokens[token], lightTokens), expected = color(frozen.colors[name]);
  return { catalog_token: name, css_token: token, actual, expected, status: actual === expected ? 'PASS' : 'FAIL' };
});

const failed = checks.filter(check => check.status !== 'PASS');
const frozenFailed = frozenMatches.filter(check => check.status !== 'PASS');
const now = new Date();
const report = {
  document: 'Product UI V2 — design token contrast', schema_version: 1, version,
  generated_at: now.toISOString(), user_facing_date: new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now),
  profile: 'DEMO / TEST ONLY', source: sourcePath,
  source_sha256: createHash('sha256').update(source).digest('hex'),
  method: 'WCAG sRGB relative luminance (0.04045 linearization breakpoint); ratio decisions use unrounded numbers.',
  references: [
    'https://www.w3.org/TR/WCAG22/#dfn-relative-luminance',
    'https://www.w3.org/TR/WCAG22/#contrast-minimum',
    'https://www.w3.org/TR/WCAG22/#non-text-contrast',
  ],
  thresholds: { normal_text: 4.5, required_control_boundary: 3, focus_indicator_color: 3 },
  scope: 'Static color-token pairs only, with explicit light/dark/contrast inheritance. This is not a complete WCAG audit or a rendered-page qualification.',
  excludes: [
    'Final computed CSS cascade, actual layout, pixel sampling, opacity, gradients, shadows and image colors',
    'Forced-colors mode, system theme detection and native operating-system rendering',
    'Focus geometry/area, contrast against every adjacent color, target size, keyboard behavior and screen readers',
    'Disabled-control exceptions, human perception/comfort, security authority and native qualification',
  ],
  qualification: { complete_wcag_conformance: 'NOT_CLAIMED', rendered_page_audit: 'NOT_EXECUTED_BY_THIS_SCRIPT', native_platforms: 'NOT_EXECUTED_BY_THIS_SCRIPT' },
  summary: { contrast_pass: checks.length - failed.length, contrast_fail: failed.length, contrast_total: checks.length, frozen_light_pass: frozenMatches.length - frozenFailed.length, frozen_light_fail: frozenFailed.length },
  checks, frozen_light_reference_matches: frozenMatches,
  original_light_baseline_reference: { commit: '89e600987ee5b348aaf6e5606827762dd9628af7', source: 'contracts/ui_catalog.json; original 13 pairs documented in docs/v2/BASELINE_ISSUES.md', note: 'Reference calculation, not an after rendered-page comparison. Decorative border has no automatic text/control threshold.', pairs: baselinePairs },
  errors,
};
fs.mkdirSync(path.dirname(path.join(root, outputPath)), { recursive: true });
fs.writeFileSync(path.join(root, outputPath), `${JSON.stringify(report, null, 2)}\n`);
for (const item of failed) console.error(`${item.theme} ${item.id}: ${item.ratio_display ?? item.detail}; required ${item.minimum}:1`);
for (const item of frozenFailed) console.error(`Frozen light ${item.catalog_token}: expected ${item.expected}, found ${item.actual}`);
console.log(`Design token contrast: ${report.summary.contrast_pass} PASS, ${report.summary.contrast_fail} FAIL. Frozen light: ${report.summary.frozen_light_pass} PASS, ${report.summary.frozen_light_fail} FAIL.`);
console.log(`Evidence: ${outputPath}. Token-only check; complete WCAG/native qualification NOT CLAIMED.`);
if (failed.length || frozenFailed.length) process.exitCode = 1;
