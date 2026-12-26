import { lab, sessionRoom } from './lab';
import { append, waiting } from './timeline';
import {
  computePosition,
  autoUpdate,
  offset,
  flip,
  shift,
  size,
} from '@floating-ui/dom';
import React, { useState, useRef, useLayoutEffect, useEffect } from 'react';
import theme from './Themes.json';
import { id } from './port';
import {
  localClockTime,
  localDateTime,
  localDayKey,
} from '../../../shared/presentation/local-time';
const icons = import.meta.glob('./icons/*.svg', {
  eager: true,
  query: '?raw',
  import: 'default',
});
export const u = {
  history: [],
  scroll: {},
  out: [],
  fold: {},
  last: {},
  stage: 'home',
  mobile: 'list',
  tag: '',
  query: '',
  scope: '',
  queues: new Map(),
  overDraft: new Map(),
  source: '',
  kind: '',
  day: '',
  page: 1,
};
export let client, s, p, x, me, render;
export function init(c, update) {
  client = c;
  render = update;
  sync();
  u.current ??= s.list[0]?.id;
  sync();
}
export function sync() {
  s = client.snapshot();
  p = s.prefs;
  if (
    u.stage === 'settings' &&
    u.editor?.key === sheetKey() &&
    u.editor.type === 'prefer'
  )
    p = { ...p, ...u.editor.diff };
  x = get(u.current);
  for (const k of u.queues.keys()) if (!get(k)?.canWrite) u.queues.delete(k);
  for (const k of u.overDraft.keys())
    if (!get(k)?.canWrite) u.overDraft.delete(k);
  u.drop = u.queues.get(u.current);
  me = { id: s.me, kind: 'chat', ...p.profile };
  if (!me.name)
    me.name = client.owner.getSnapshot().session.account.split(' · ')[0];
}
export const get = (k) => s.list.find((a) => a.id === k);
export const who = (k) =>
  k === s.me
    ? me
    : get(k) ||
      get(u.current)?.memberCards?.find((member) => member.id === k) ||
      { name: k, kind: 'chat' };
export const L = (v) =>
  typeof v === 'string'
    ? (v.split('|')[p?.lang === 'en' ? 1 : 0] ?? v.split('|')[0])
    : v;

export const sheetKey = () =>
  'epo:sheet:' +
  JSON.stringify([s.testCase, s.me, s.device, u.scopeKey, u.section]);
export function readSheet(key = sheetKey()) {
  try {
    return s.coverEditing
      ? JSON.parse(localStorage.getItem(key))
      : u.sheets?.get(key);
  } catch {
    return null;
  }
}
export function stash(doc) {
  try {
    if (!s.coverEditing) {
      (u.sheets ??= new Map()).set(doc.key, doc);
      return true;
    }
    if (Object.keys(doc.diff).length)
      localStorage.setItem(doc.key, JSON.stringify(doc));
    else localStorage.removeItem(doc.key);
    return true;
  } catch {
    toast('無法保留草稿，請檢查本機空間|Could not keep draft');
    return false;
  }
}
// Retire only the affected account, device and resource, including legacy versioned keys.
export function retireSheets(before, ids) {
  const prefix = 'epo:sheet:';
  const keys = [...(u.sheets?.keys() || [])];
  try {
    keys.push(...Object.keys(localStorage));
  } catch {}
  for (const k of keys) {
    if (!k.startsWith(prefix)) continue;
    try {
      const [scene, me, device, scope] = JSON.parse(
        k.slice(prefix.length, k.lastIndexOf(']') + 1),
      );
      if (
        scene !== before.testCase ||
        me !== before.me ||
        device !== before.device ||
        !ids.has(scope)
      )
        continue;
      u.sheets?.delete(k);
      localStorage.removeItem(k);
    } catch {}
  }
}
export function matchesSheet(edit) {
  if (!edit) return false;
  const { failed, busy, ...stored } = edit;
  const current = readSheet(edit.key);
  if (failed) return false;
  return Object.keys(edit.diff).length
    ? JSON.stringify(stored) === JSON.stringify(current)
    : !current || !Object.keys(current.diff).length;
}
export function stage(diff, base = s.prefs) {
  const current = u.editor;
  if (!current || current.key !== sheetKey() || current.busy) return;
  if (!matchesSheet(current))
    return toast('草稿已變更，請重新開啟|Draft changed. Reopen settings');
  const { failed, ...fields } = current;
  const edit = {
    ...fields,
    diff: { ...current.diff },
    before: { ...current.before },
  };
  for (const [k, v] of Object.entries(diff)) {
    if (!(k in edit.before))
      edit.before[k] = JSON.stringify(base[k]) ?? 'undefined';
    if (JSON.stringify(v) === edit.before[k]) {
      delete edit.before[k];
      delete edit.diff[k];
    } else edit.diff[k] = v;
  }
  edit.failed = !stash(edit);
  set({ editor: edit });
}
export const pref = async (diff) => {
  if (u.stage === 'settings' && u.editor?.type === 'prefer') {
    stage(diff);
    return;
  }
  return submit('prefer', { diff }).catch(error);
};

export function channelKey(a) {
  return (
    (s.testCase || 'standard') +
    ':' +
    (a?.kind === 'chat' ? [s.me, a.id].sort().join('/') : a?.id)
  );
}
export function record(event, value = '', a = get(u.call?.id), callId, session) {
  if (!s.coverEditing || !a) return;
  try {
    const parent = channelKey(a),
      currentSession = session ?? (u.call?.id === a.id ? u.call.session : lab.parent === parent ? lab.session : ''),
      room = sessionRoom(parent, currentSession || '');
    append(room, s.me, event, String(value), callId).catch(() =>
      toast(
        lab.actor && waiting(room)
          ? '記錄待補送，暫停匯出|Reports pending. Export paused'
          : '記錄未寫入，請檢查完整性與空間|History unavailable. Check integrity and storage',
      ),
    );
  } catch {
    toast('無法寫入操作記錄|Cannot write history');
  }
}
export const submit = (
  type,
  data = {},
  resource = u.current,
  version,
  op = id(),
  signal,
) => {
  const originClient = client;
  const a = get(resource),
    actor = s.me,
    callId = a && (lab.room === channelKey(a) || lab.parent === channelKey(a)) ? lab.callId : '';
  const trace = (state) => {
    // The lab server emits the actual invitation or join only after admission.
    if (lab.actor && type === 'call' && state === 'ok') return;
    if (lab.actor && type === 'channelAction' && ['meet', 'events'].includes(resource) && state === 'ok') return;
    if (
      actor === s.me &&
      a &&
      type !== 'prefer' &&
      type !== 'profile' &&
      type !== 'report'
    )
      record(
        type === 'call' && data.action === 'reject'
          ? 'reject'
          : type === 'channelAction'
            ? data.action
          : type === 'end'
            ? 'poll-closed'
            : {
                join: 'resource-join',
                leave: 'resource-leave',
                accept: 'consent',
              }[type] || type,
        state,
        a,
        callId,
      );
  };
  return client
    .submit(
      { actor: s.me, device: s.device, type, data, resource, version, op },
      signal,
    )
    .then(
      (result) => {
        trace('ok');
        return result;
      },
      async (e) => {
        if (e.message === 'uncertain') {
          if (type === 'member' && client === originClient) {
            toast('結果不明，正在核對原操作|Checking original operation');
            const result = await originClient
              .reconcile(op)
              .catch(() => 'unknown');
            if (
              originClient !== client ||
              actor !== s.me ||
              !get(resource)?.admin
            )
              throw Error('lost');
            if (result === 'accepted') {
              trace('ok');
              toast(
                '已核對原操作 · 本機已接納|Original operation accepted locally',
              );
              return resource;
            }
          }
          trace('');
          throw e;
        }
        trace('failed');
        throw e;
      },
    );
};
export const time = (n) =>
  localDayKey(n) === localDayKey(Date.now())
    ? localClockTime(n)
    : new Date(n).toLocaleDateString('en-US', {
        month: '2-digit',
        day: '2-digit',
        ...(new Date(n).getFullYear() !== new Date().getFullYear()
          ? { year: 'numeric' }
          : {}),
      });
export const stamp = (n) => localDateTime(n, p.lang || 'zh-Hant');
export const status = (a) =>
  a.status === 'online'
    ? L('線上|Online')
    : a.status
      ? L('最近上線 |Last seen ') + a.status
      : '';
// Web semantic aliases. Keep the imported foundation and safety tokens intact.
const surfaces = {
  Sound: {
    paper: 'FFFFFF',
    sidebar: 'F4F6F6',
    rail: 'E9EDED',
    ink: '19282E',
    sub: '47585F',
    faint: '53676F',
    line: 'D3DDDE',
    accent: '006B68',
    sel: 'CFEAE5',
    hover: 'E4ECEC',
    in: 'EFF2F3',
    out: 'D6EFE7',
    inverse: 'FFFFFF',
    field: 'F3F6F6',
    live: '007452',
    stage: '183436',
  },
  Dusk: {
    paper: '1F2427',
    sidebar: '171C1F',
    rail: '252D31',
    ink: 'EEF3F3',
    sub: 'BCCBCF',
    faint: 'A7B7BB',
    line: '414E53',
    accent: '78DED0',
    sel: '164B48',
    hover: '303B40',
    in: '2B3439',
    out: '164642',
    inverse: '0B302E',
    field: '282F33',
    live: '68D6A3',
    stage: '111A1E',
  },
};
export function colors(name) {
  const c =
    name === 'System'
      ? matchMedia('(prefers-color-scheme:dark)').matches
        ? 'Dusk'
        : 'Sound'
      : name || 'Sound';
  return Object.fromEntries(
    theme.words.map((k, i) => [
      '--' + k,
      '#' + (surfaces[c]?.[k] || theme.palette[c][i]),
    ]),
  );
}
export function I({ n, z = 20 }) {
  const suffix = React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const svg = icons['./icons/' + n + '.svg'];
  return (
    <i
      aria-hidden="true"
      style={{ width: z, height: z }}
      dangerouslySetInnerHTML={{
        __html:
          svg?.replaceAll('tube', 'tube' + suffix) ||
          icons['./icons/circle-dot.svg'],
      }}
    />
  );
}
export function B({ n, l, on, z, c = '', ...rest }) {
  return (
    <button
      type="button"
      className={'icon ' + (n === 'x' ? 'closeTarget ' : '') + c}
      title={L(l)}
      aria-label={L(l)}
      onClick={on}
      {...rest}
    >
      <I n={n} z={z} />
    </button>
  );
}
export function Avatar({ a, size = 44, hidePresence = false }) {
  const src = a?.icon,
    photo = a?.photo;
  return (
    <span
      className={'avatar ' + (a?.kind || '')}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.4,
        backgroundColor:
          { studio: '#7b598d', room: '#687456', weekend: '#be6945' }[src] ||
          '#155671',
        ...(photo != null && !src
          ? {
              backgroundImage: 'url(' + s.portraits + ')',
              backgroundPosition:
                (photo % 3) * 50 + '% ' + Math.floor(photo / 3) * 50 + '%',
            }
          : {}),
      }}
    >
      {src ? (
        src.startsWith('data:image/') ? (
          <img src={src} />
        ) : (
          <I n={src} z={size * 0.68} />
        )
      ) : photo == null ? (
        a?.name?.slice(0, 1)
      ) : null}
      {!hidePresence && a?.status === 'online' && <em />}
    </span>
  );
}
export function Row({
  l,
  n,
  on,
  sub,
  end,
  active,
  expanded,
  children,
  danger = false,
  disabled,
}) {
  const El = on ? 'button' : 'div';
  return (
    <El
      type={on ? 'button' : undefined}
      aria-expanded={expanded}
      className={
        'row ' + (active ? 'selected ' : '') + (danger ? 'danger' : '')
      }
      onClick={on}
      disabled={disabled}
    >
      {n && <I n={n} />}
      <span className="flex">
        {L(l)}
        {sub && <small>{L(sub)}</small>}
      </span>
      {children || (end && <small>{L(end)}</small>)}
      {on && !children && <I n="chevron-right" z={16} />}
    </El>
  );
}
export function Toggle({ l, on, v, sub, disabled }) {
  return (
    <Row l={l} sub={sub}>
      <button
        type="button"
        className="toggle"
        role="switch"
        disabled={disabled}
        aria-label={L(l)}
        aria-checked={!!v}
        onClick={() => on(!v)}
      >
        <span />
      </button>
    </Row>
  );
}
export function Select({ l, v, opts, on }) {
  return (
    <Row l={l}>
      <select aria-label={L(l)} value={v} onChange={(e) => on(e.target.value)}>
        {Object.entries(opts).map(([k, a]) => (
          <option key={k} value={k}>
            {L(a)}
          </option>
        ))}
      </select>
    </Row>
  );
}
export function stageFiles(files, r) {
  const list = Array.from(files);
  if (
    !list.length ||
    x?.id !== r ||
    !x.canWrite ||
    u.edit ||
    x.kind === 'group' ||
    u.stage !== 'home'
  )
    return;
  set({ drop: { r, files: [...(u.queues.get(r)?.files || []), ...list] } });
}
// Only keep navigation descriptors when replacing an entire view.
// A detached element may contain private history and must not be retained.
const routes = new Map();
let retiredFocus = false;
export function resetFocus() {
  routes.clear();
  retiredFocus = true;
}
export function useRetiredFocus() {
  useLayoutEffect(() => {
    if (!retiredFocus) return;
    retiredFocus = false;
    restoreFocus();
  });
}
function restoreFocus(origin) {
  requestAnimationFrame(() => {
    if (document.querySelector('dialog[open],.popup')) return;
    const candidates = [
      ...document.querySelectorAll(
        'button:enabled, .find input, main h2[tabindex]',
      ),
    ].filter((el) => el.getClientRects().length);
    const target =
      candidates.find(
        (el) =>
          origin &&
          (origin.title
            ? el.title === origin.title
            : origin.line && el.matches('main header .line.flex')),
      ) ||
      candidates.find((el) =>
        el.matches(
          '.welcome .primary, main header .line.flex, .settings .selected, .thread.selected',
        ),
      ) ||
      candidates[0];
    target?.focus({ preventScroll: true });
  });
}
export function set(obj) {
  for (const key of ['stage', 'profile']) {
    if (!(key in obj)) continue;
    const entering = key === 'stage' ? obj.stage === 'settings' : !!obj.profile;
    const inside = key === 'stage' ? u.stage === 'settings' : !!u.profile;
    if (entering === inside) continue;
    if (entering) {
      const origin = u.menu?.returnTo || document.activeElement;
      routes.set(key, {
        title: origin?.title,
        line: origin?.matches('main header .line.flex'),
      });
      requestAnimationFrame(() => {
        if (u.menu || u.modal || u.inline) return;
        const buttons = [
          ...document.querySelectorAll(
            'aside.settings .selected,main header button',
          ),
        ];
        buttons
          .find((el) => el.getClientRects().length)
          ?.focus({ preventScroll: true });
      });
    } else {
      restoreFocus(routes.get(key));
      routes.delete(key);
    }
  }

  if ('drop' in obj) {
    if (obj.drop) u.queues.set(obj.drop.r, obj.drop);
    else u.queues.delete(u.current);
  }
  if (
    ['stage', 'scopeKey', 'section'].some((k) => k in obj && obj[k] !== u[k])
  ) {
    u.editor = null;
    u.inline = null;
  }
  Object.assign(u, obj);
  if(u.menu?.job && (!u.out.includes(u.menu.job) || u.menu.job.state!==u.menu.jobState)) u.menu=null;
  render();
}
export const close = () =>
  set({
    inline: null,
    modal: null,
    menu: null,
    viewing: null,
    viewSource: null,
  });
export function toast(msg) {
  clearTimeout(u.timer);
  set({ toast: L(msg) });
  u.timer = setTimeout(() => set({ toast: null }), 2900);
}
export function error(e) {
  toast(
    {
      offline: '離線中，連線後重試|Offline. Try again when connected',
      hierarchy: '不能更改同級、本人或最後管理員|Protected member or role',
      denied: '沒有執行此操作的權限|Permission denied',
      failed: '未儲存，請重試|Not saved. Try again',
      quota: '儲存空間不足或檔案太大|Storage full or file too large',
      expired: '內容已失效|Expired',
      partialIcon: '文字已儲存，圖示未更新|Details saved without icon',
      partial:
        '角色已儲存，但權限未複製，請重新檢視|Role saved without copied permissions. Review required',
      uncertain:
        '結果未確認，請核對操作記錄，勿重複執行|Unconfirmed. Check the log before taking any action',
      conflict: '資料已變更，請重新檢視|Data changed. Review again',
      'admin-view-required': '未儲存：必須保留管理員的頻道檢視權限|Not saved: keep the administrator’s channel view permission',
      lost: '權限已變更|Access changed',
      blocked: '這項內容不符合發言規則|Blocked by policy',
      cooldown: '仍在慢速模式冷卻期間|Slow mode is active',
    }[e.message] || '操作未完成，請重試|Could not finish. Try again',
  );
}
// Explicit placement for permission groups and member names, independent of translations.
export function showInline(title, body) {
  if (u.stage !== 'settings' || u.modal) return dialog(title, body);
  set({ inline: { title, body, red: false, back: close }, menu: null });
}
export function dialog(title, body, ok, action, red = false, back = close) {
  if (
    u.stage === 'settings' &&
    !red &&
    !u.modal &&
    [
      '變更內容',
      '角色設定',
      '建立邀請碼',
      '攔截字詞',
      '移動頻道引用',
      '指令',
      '新增規則',
      '建立邀請',
      '檢查變更',
      '版本衝突',
      '私人備註',
      '新增頻道',
      '變更個人頭像',
      '管理標籤',
      '編輯標籤',
      'Webhook',
      '選擇對話',
      '還原外觀',
      '還原個人偏好？',
      '聯絡人',
      '檢舉',
      'Lucide',
    ].includes(title.split('|')[0])
  ) {
    set({ inline: { title, body, ok, action, red, back }, menu: null });
    return;
  }
  set({ modal: { title, body, ok, action, red, back }, menu: null });
}
export function ask(title, body, action, ok = '確認|Confirm', red = false) {
  dialog(title, <p>{L(body)}</p>, ok, action, red);
}
export const input = (l, name, value = '', props = {}) => (
  <label className="field">
    {L(l)}
    <input
      required
      maxLength={90}
      name={name}
      defaultValue={value}
      {...props}
    />
  </label>
);
export function menu(e, items, rect) {
  e.preventDefault();
  const pointer =
    e.type === 'contextmenu' &&
    (e.clientX || e.clientY || e.nativeEvent?.button === 2);
  const a = pointer
    ? new DOMRect(e.clientX, e.clientY, 0, 0)
    : rect || e.currentTarget.getBoundingClientRect();
  set({
    menu: {
      a,
      returnTo: u.menu?.returnTo || e.currentTarget,
      trigger: !pointer && !rect ? e.currentTarget : null,
      keyboard: e.type === 'keydown' || (e.type === 'click' && e.detail === 0),
      items: items.filter(Boolean),
    },
  });
}
export function Pop({ m }) {
  const ref = useRef();
  const [branch, showBranch] = useState(null);
  const leaveTimer = useRef();
  const keepBranch = () => clearTimeout(leaveTimer.current);
  const closeBranch = () => { keepBranch(); leaveTimer.current = setTimeout(() => showBranch(null), 240); };
  useEffect(() => { showBranch(null); return keepBranch; }, [m]);
  useLayoutEffect(() => {
    const el = ref.current,
      prev = m.returnTo || document.activeElement;
    const anchor = m.trigger || { getBoundingClientRect: () => m.a };
    let active = true;
    const clean = autoUpdate(anchor, el, () => {
      // Reserve both states at the first placement. Keep the top/left corner when expanding.
      if (m.head || m.origin) {
        const r = m.a,
          gap = 6,
          width = Math.min(296, innerWidth - gap * 2),
          height = Math.min(
            innerHeight - 2 * gap,
            Math.max(350, el.scrollHeight + 2),
          );
        const clamp = (n, max) => Math.max(gap, Math.min(max - gap, n));
        const x = r.left + r.width / 2,
          y = r.top + r.height / 2;
        const pos = m.origin || {
          left: x + width + gap + 3 <= innerWidth ? x + 3 : x - width - 3,
          top:
            y + height + gap + 3 <= innerHeight
              ? y + 3
              : y - el.offsetHeight - 3,
        };
        const start = {
          left: clamp(pos.left, innerWidth - width),
          top: clamp(pos.top, innerHeight - height),
        };
        el.style.transformOrigin =
          x - start.left + 'px ' + (y - start.top) + 'px';
        // When the menu opens upward a short palette must still reach the
        // pointer. Extend the scrollable grid instead of moving the anchor.
        if (m.origin) {
          const extent = Math.min(
            innerHeight - start.top - gap,
            Math.ceil(y - start.top - 3),
          );
          const grid = el.querySelector('.emGrid');
          if (grid) {
            const chrome = el.offsetHeight - grid.offsetHeight;
            grid.style.minHeight = Math.max(0, extent - chrome) + 'px';
          }
        }
        m.reserved = start;
        Object.assign(el.style, {
          left: start.left + 'px',
          top: start.top + 'px',
          maxHeight: innerHeight - start.top - gap + 'px',
          visibility: 'visible',
        });
        return;
      }
      computePosition(anchor, el, {
        strategy: 'fixed',
        placement: m.panel ? 'top-end' : 'bottom-start',
        middleware: [
          offset(3),
          flip({ padding: 8, fallbackAxisSideDirection: 'start' }),
          shift({ padding: 8, crossAxis: true }),
          size({
            padding: 8,
            apply({ availableHeight }) {
              if (active)
                el.style.maxHeight =
                  Math.min(innerHeight - 16, Math.max(112, availableHeight)) +
                  'px';
            },
          }),
        ],
      }).then(({ x, y }) => {
        if (active)
          Object.assign(el.style, {
            left: x + 'px',
            top: y + 'px',
            visibility: 'visible',
          });
      });
    });
    const id = requestAnimationFrame(() =>
      (!m.panel && !m.keyboard
        ? el
        : el.querySelector(m.panel ? 'input' : '[role=menuitem]')
      )?.focus({ preventScroll: true }),
    );
    return () => {
      active = false;
      cancelAnimationFrame(id);
      clean();
      if (prev?.isConnected && !prev.matches('.find input'))
        prev.focus?.({ preventScroll: true });
    };
  }, [m]);
  return (
    <div
      className="veil clear"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) set({ menu: null });
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        set({ menu: null });
      }}
    >
      <div
        className={'popup' + (m.panel ? ' palettePanel' : '')}
        style={{ visibility: 'hidden' }}
        ref={ref}
        tabIndex={-1}
        role={m.panel ? 'dialog' : 'menu'}
        data-pointer={m.keyboard ? 'false' : 'true'}
        onPointerMove={(e) => (e.currentTarget.dataset.pointer = 'true')}
        onPointerEnter={keepBranch}
        onPointerLeave={closeBranch}
        onKeyDown={(e) => {
          if (e.key === 'Escape' || e.key === 'Tab') {
            e.preventDefault();
            e.stopPropagation();
            set({ menu: null });
            return;
          }
          e.currentTarget.dataset.pointer = 'false';
          if (m.panel) return;
          if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
            e.preventDefault();
            showBranch(null);
            const items = Array.from(
              e.currentTarget.querySelectorAll('button:not(:disabled)'),
            );
            items[
              (items.indexOf(e.target) +
                (e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1) +
                items.length) %
                items.length
            ]?.focus();
          }
        }}
      >
        {m.head}
        {m.panel}
        {m.items.map(([n, l, on, d, children], i) => d === 'separator' ? <hr key={i} className="menuDivider" /> : (
          <button
            type="button"
            role="menuitem"
            className={d ? 'danger' : ''}
            key={i}
            aria-haspopup={children ? 'menu' : undefined}
            aria-expanded={children ? branch?.index === i : undefined}
            onPointerEnter={(e) => {
              keepBranch();
              showBranch(children ? { trigger: e.currentTarget, items: children, index: i, label: L(l) } : null);
            }}
            onKeyDown={(e) => {
              if (children && e.key === 'ArrowRight') {
                e.preventDefault(); e.stopPropagation();
                showBranch({ trigger:e.currentTarget,items:children,index:i,label:L(l),keyboard:true });
              }
            }}
            onClick={(e) => {
              if (children) {
                // Pointer entry may already have opened this branch before click.
                // Keep it open so the first mouse/touch activation never cancels itself.
                keepBranch();
                showBranch({trigger:e.currentTarget,items:children,index:i,label:L(l),keyboard:e.detail===0});
                return;
              }
              const rect = e.currentTarget.getBoundingClientRect();
              set({ menu: null });
              on?.(e, rect);
            }}
          >
            <I n={n} z={18} />
            <span className="menuLabel">{L(l)}</span>
            {children && <I n="chevron-right" z={15} />}
          </button>
        ))}
      </div>
      {branch && <MenuBranch branch={branch} onEnter={keepBranch} onLeave={closeBranch} close={() => {
        const trigger=branch.trigger; showBranch(null); trigger?.focus({preventScroll:true});
      }} />}
    </div>
  );
}
function MenuBranch({branch,onEnter,onLeave,close}) {
  const ref=useRef();
  useLayoutEffect(()=>{
    const el=ref.current;
    let mounted=true, focused=false;
    const dispose=autoUpdate(branch.trigger,el,()=>computePosition(branch.trigger,el,{
      strategy:'fixed',placement:'right-start',middleware:[offset(5),flip({padding:8}),shift({padding:8}),size({padding:8,apply({availableHeight,availableWidth}){
        el.style.maxHeight=Math.max(100,availableHeight)+'px'; el.style.maxWidth=Math.min(252,availableWidth)+'px';
      }})]
    }).then(({x,y})=>{
      if(!mounted) return;
      Object.assign(el.style,{left:x+'px',top:y+'px',visibility:'visible'});
      if(branch.keyboard && !focused) {
        focused=true;
        el.querySelector('button')?.focus({preventScroll:true});
      }
    }));
    return ()=>{mounted=false;dispose();};
  },[branch]);
  return <div ref={ref} className="popup menuBranch" role="menu" aria-label={branch.label} style={{visibility:'hidden'}} onPointerEnter={onEnter} onPointerLeave={onLeave}
    onKeyDown={e=>{
      if(['Escape','ArrowLeft'].includes(e.key)){e.preventDefault();e.stopPropagation();close();}
      else if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){
        e.preventDefault();const items=[...e.currentTarget.querySelectorAll('button')];
        const i=items.indexOf(document.activeElement),n=e.key==='Home'?0:e.key==='End'?items.length-1:(i+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;items[n]?.focus();
      }else if(e.key==='Tab'){e.preventDefault();set({menu:null});}
    }}>
    <div className="menuCaption">{branch.label}</div>
    {branch.items.filter(Boolean).map(([n,l,on,d],i)=>d==='separator'?<hr className="menuDivider" key={i}/>:<button type="button" role="menuitem" key={i} className={d?'danger':''} onClick={e=>{set({menu:null});on?.(e);}}><I n={n} z={18}/><span className="menuLabel">{L(l)}</span></button>)}
  </div>;
}
export function Modal({ m, inline = false }) {
  const Panel = inline ? 'section' : 'dialog';
  const ref = useRef(),
    [busy, busySet] = useState(false);
  useLayoutEffect(() => {
    const el = ref.current,
      opener = document.activeElement;
    if (inline)
      el.scrollIntoView({
        block: el.offsetHeight > innerHeight * 0.72 ? 'start' : 'nearest',
      });
    else el.showModal();
    el.querySelector(
      inline
        ? 'article input:enabled,article select:enabled,article textarea:enabled,article button:enabled'
        : 'input',
    )?.focus();
    if(inline && !el.contains(document.activeElement))
      el.querySelector('header button')?.focus({preventScroll:true})
    busySet(false);
    return () => {
      el.close?.();
      if (inline)
        requestAnimationFrame(() => {
          if (u.inline || u.modal || u.menu || u.stage !== 'settings') return;
          if (opener?.isConnected && opener.getClientRects().length)
            opener.focus();
          else restoreFocus();
        });
    };
  }, [m]);
  return (
    <Panel
      className={inline ? 'inlineForm' : undefined}
      ref={ref}
      onKeyDownCapture={(e) => {
        if (u.menu && e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          set({ menu: null });
        }
      }}
      onCancel={(e) => {
        e.preventDefault();
        if (u.menu) set({ menu: null });
        else if (!busy) m.back();
      }}
      data-danger={!!m.red}
      aria-label={L(m.title)}
    >
      {u.menu && <Pop m={u.menu} />}
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (!m.action || busy) return;
          busySet(true);
          try {
            let ans = await m.action(
              Object.fromEntries(new FormData(e.currentTarget)),
              e.currentTarget,
            );
            if (ans !== false && (inline ? u.inline : u.modal) === m) close();
          } catch (e) {
            error(e);
          } finally {
            busySet(false);
          }
        }}
      >
        <header>
          <h3 className="flex">
            {m.red && <I n="circle-alert" z={19} />}
            {L(m.title)}
          </h3>
          <B n="x" l="關閉|Close" on={m.back} disabled={busy} />
        </header>
        <article>
          {m.body}
          {u.toast && <small role="alert">{u.toast}</small>}
        </article>
        {m.action && (
          <footer>
            <button type="button" onClick={m.back} disabled={busy}>
              {L('取消|Cancel')}
            </button>
            <button className={m.red ? 'red' : 'primary'} disabled={busy}>
              {busy ? '…' : L(m.ok)}
            </button>
          </footer>
        )}
      </form>
    </Panel>
  );
}
export function go(k, anchor, via = false) {
  const a = get(k);
  if (!a) return toast('無法開啟|Unavailable');
  (u.visits ??= new Map()).set(k, Date.now());
  if (via)
    u.history.push({
      current: u.current,
      directory: u.directory,
      focusSpace: u.focusSpace,
      refPath: u.refPath,
      search: u.search,
      listScope: u.listScope,
      restoreScope: u.restoreScope,
      mobile: u.mobile,
      profile: u.profile,
      folioFilters: u.folioFilters,
      profileOffsets: u.profileOffsets,
      profileStack: u.profileStack,
      profileFrom: u.profileFrom,
      anchor: u.anchor,
      offset: document.querySelector('.flow')?.scrollTop ?? u.scroll[u.current],
    });
  else u.history = [];
  if (a.group) u.last[a.group] = k;
  if ((a.group || a.kind === 'group') && u.listScope) {
    u.restoreScope = u.listScope;
    u.listScope = '';
  }

  set({
    current: k,
    refPath: null,
    directory: undefined,
    focusSpace: null,
    selected: null,
    anchor,
    profile: null,
    profileStack: [],
    search: false,
    modal: null,
    menu: null,
    mobile: 'body',
    stage: 'home',
    reply: null,
    edit: null,
  });
  if (anchor) requestAnimationFrame(() => jump(anchor));
}
export function jump(k) {
  const el = document.getElementById(k);
  if (!el) return;
  el.scrollIntoView({ block: 'center' });
  el.classList.remove('hit');
  void el.offsetWidth;
  el.classList.add('hit');
}
export function back() {
  if (u.modal) return u.modal.back();
  if (u.menu) return set({ menu: null });
  if (u.selected) return set({ selected: null });
  if (u.guard) return u.guard();
  if (u.stage === 'settings') return set({ stage: 'home', mobile: u.prior });
  if (u.profile) {
    const stack = (u.profileStack || []).filter((k) => k === s.me || get(k));
    const prev = stack.pop();
    return set({
      profile: prev || null,
      profileStack: stack,
      mobile: prev ? 'body' : u.profileFrom || 'body',
    });
  }
  if (u.search) return clearQuery();
  const v = u.history.pop();
  if (v && get(v.current)) {
    u.scroll[v.current] = v.offset;
    (u.bottom ??= {})[v.current] = false;
    set(v);
    requestAnimationFrame(() => {
      const el = document.querySelector('.flow');
      if (el && v.offset != null) el.scrollTop = v.offset;
    });
    return;
  }
  if (x?.group && u.mobile === 'body' && innerWidth <= 760)
    return set({ mobile: 'nav' });
  if (u.restoreScope) {
    u.listScope = u.restoreScope;
    u.restoreScope = '';
  }
  set({ mobile: 'list', current: get(u.beforeGroup)?.id || s.list[0]?.id });
}
export function clearQuery() {
  set({
    search: false,
    query: '',
    scope: '',
    kind: '',
    source: '',
    day: '',
    page: 1,
    mobile: u.searchFrom || 'body',
  });
}
export function search(local = false) {
  requestAnimationFrame(() => document.querySelector('.find input')?.focus());
  set({
    search: true,
    query: '',
    kind: '',
    scope: local ? '' : u.listScope || '',
    day: '',
    source: local ? x.id : '',
    page: 1,
    searchFrom: u.mobile,
    mobile: 'list',
    resultsAt: 0,
  });
}
export function settings(k = 'self', section) {
  set({
    prior: u.mobile,
    stage: 'settings',
    scopeKey: k,
    section: section || 'info',
    mobile: section ? 'body' : 'nav',
    modal: null,
    menu: null,
  });
}
export function profile(k) {
  if (k !== s.me && !get(k))
    return dialog(
      '個人資料|Profile',
      <p>{L('此成員沒有公開資料。|This member has no visible profile.')}</p>,
    );
  if (!u.profile) {
    u.profileOffsets = {};
    u.folioFilters = {};
  } else if (u.profile !== k && u.profileOffsets) delete u.profileOffsets[k];
  set({
    profileFrom: u.profile ? u.profileFrom : u.mobile,
    profileStack:
      u.profile && u.profile !== k
        ? [...(u.profileStack || []), u.profile]
        : u.profileStack || [],
    profile: k,
    modal: null,
    menu: null,
    mobile: 'body',
  });
}
export const up = (a, b) => {
  const c = [...a];
  [c[b - 1], c[b]] = [c[b], c[b - 1]];
  return c;
};
