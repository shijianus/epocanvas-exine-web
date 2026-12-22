import { readFileSync as read } from 'node:fs';
import assert from 'node:assert/strict';
console.log(read('CONSTITUTION.md', 'utf8'));
const src = (p) => read('products/web/rebuild/' + p, 'utf8');
const nav = src('navigation.jsx'),
  chat = src('messages.jsx'),
  controls = src('controls.jsx');
assert.equal(nav.match(/<Scope\s*\/>/g)?.length, 2);
assert(!nav.includes('className="arch"'));
for (const marker of ['dayRail', 'thread archiveItem', 'choices fine'])
  assert(nav.includes(marker));
for (const marker of [
  'PendingFiles',
  'toggleMessage',
  'Selection',
  'Reactions',
  'isComposing',
  'u.drop',
])
  assert(chat.includes(marker));
assert(!chat.includes('className="context"'));
for (const marker of ['OverlayScrollbars', 'contextual', '@emoji-mart/data'])
  assert(controls.includes(marker));
assert(src('refine.css').includes('prefers-reduced-motion'));
assert(src('main.jsx').includes('TEST ONLY'));
assert(src('settings.jsx').includes('管理標籤'));
assert(src('governance.jsx').match(/完整權限模式/g)?.length === 1);
assert(!nav.includes('className="line calendars"'));
assert(!nav.includes('if (!u.search) search()'));
assert(
  !nav.slice(nav.indexOf('export function Sidebar')).includes('n="arrow-left"'),
);
assert(!chat.includes('upload(e.target.files'));
assert(
  chat.includes('stageFiles(e.target.files') &&
    chat.includes('stageFiles(e.clipboardData.files'),
);
assert(!src('refine.css').includes('[data-scroller]:hover .os-epo'));
assert(src('ui.jsx').includes('m.reserved') && controls.includes('reserved'));
console.log(
  'Static guard passed. Browser and publication checks are separate.',
);
const profiles = src('profiles.jsx');
for (const marker of ['portrait(a, guest)', 'canSee(m, s.me)', 'v.members.includes(s.me)', 'folioColumns', 'a.semi', 'a.policy.protect', 'Members a={a}', 'Spaces a={a}'])
  assert(profiles.includes(marker), marker);
assert(src('profiles.css').includes('prefers-reduced-motion'));
assert(src('main.jsx').includes("group ? settings(a.id, 'info') : profile(a.id)"));
assert(!src('profiles.css').includes('estuary.svg'));
for (const marker of ['<Cover', 'useFilter', 'openLink', 'Find a member', 'canSee(m, s.me)']) assert(profiles.includes(marker),marker);
for (const marker of ['canChange', 'createImageBitmap', 'cover:', 'guest', 'restore default']) assert(src('covers.jsx').includes(marker),marker);
for(const marker of ['publishCover','coverFields','ProfileCover','publishable']) assert(src('isolated.ts').includes(marker),marker);
assert(src('settings.jsx').includes('ProfileCover'));
assert(src('messages.jsx').includes('mediaSteps'));
assert(src('ui.jsx').includes('new DOMRect(e.clientX, e.clientY'));
assert(!src('refine.css').includes('50% 75%, 0 100%'));
assert(chat.includes('hidePresence={own}'));
assert(src('motion.jsx').includes('IntersectionObserver'));
assert(src('interaction.css').includes('prefers-reduced-motion'));
assert(src('governance.jsx').includes('data-grant'));

// This preflight cannot replace the source review and interactive audit.
const review = read('R2-1222a.md', 'utf8');
for (const marker of ['primer.style/', 'github.com/figma/sds/blob/', 'primitives/Switch/switch.css', 'primitives/Input/input.css', 'FormControl.tsx', 'Walkthrough.mp4', '驗收與重現']) {
  assert(review.includes(marker), marker);
}
assert(src('settings.jsx').includes('readReceipts'));
assert(chat.includes('markViewed'));
assert(!/<button\b[^<>]*\bon=\{/.test(src('governance.jsx')), 'Native permission controls must use onClick');

const audit = read('R2-1222b.md', 'utf8');
for (const marker of ['ActionList/Item.tsx', 'primitives/Checkbox/checkbox.css', 'primitives/Select/select.css', 'verified.json', 'Walkthrough.mp4']) {
  assert(audit.includes(marker), marker);
}
assert(src('governance.jsx').includes('settingsFilter'));
