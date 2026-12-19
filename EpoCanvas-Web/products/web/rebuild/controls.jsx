import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import {
  L,
  u,
  p,
  x,
  s,
  set,
  menu,
  settings,
  search,
  back,
  profile,
  toast,
  I,
  dialog,
  Row,
  go,
} from './ui';
import data from '@emoji-mart/data';
import { OverlayScrollbars } from 'overlayscrollbars';
import 'overlayscrollbars/overlayscrollbars.css';

// An explicit viewport keeps the same scrolling DOM node across React updates.
export function SurfaceEffects() {
  useLayoutEffect(() => {
    const map = new Map(),
      timers = new Map();
    function fade(e) {
      const host = e.target.closest?.('[data-scroller]');
      if (!host) {
        const el = e.target.closest?.('.scroll,dialog article,.popup');
        if (el && e.type === 'pointerout' && !el.contains(e.relatedTarget)) {
          el.dataset.peek = 'thin';
          clearTimeout(timers.get(el));
          timers.set(
            el,
            setTimeout(
              () => {
                delete el.dataset.peek;
                timers.delete(el);
              },
              Number(p.fade) || 5000,
            ),
          );
        }
        return;
      }
      if (e.type === 'pointerout' && host.contains(e.relatedTarget)) return;
      if (e.type === 'scroll' && !host.matches(':hover')) return;
      host.dataset.peek = 'thin';
      clearTimeout(timers.get(host));
      timers.set(
        host,
        setTimeout(
          () => {
            delete host.dataset.peek;
            timers.delete(host);
          },
          Number(p.fade) || 5000,
        ),
      );
    }
    document.addEventListener('pointerout', fade, true);
    document.addEventListener('scroll', fade, true);
    let dragging;
    function release() {
      if (dragging) delete dragging.dataset.dragging;
      dragging = null;
    }
    function down(e) {
      const thumb = e.target.closest('.os-scrollbar-handle');
      if (thumb) {
        dragging = thumb;
        thumb.dataset.dragging = 'true';
      }
    }
    document.addEventListener('pointerdown', down, true);
    document.addEventListener('pointerup', release, true);
    document.addEventListener('pointercancel', release, true);
    window.addEventListener('blur', release);
    const update = () => {
      for (const [el, os] of map)
        if (!el.isConnected) {
          os.destroy();
          map.delete(el);
        }
      document.querySelectorAll('[data-scroller]').forEach((host) => {
        const el = host.firstElementChild;
        if (!el || map.has(el)) return;
        const os = OverlayScrollbars(
          { target: host, elements: { viewport: el } },
          {
            overflow: { x: 'hidden', y: 'scroll' },
            scrollbars: {
              theme: 'os-epo',
              autoHide: p.fade === 'always' ? 'never' : 'leave',
              autoHideDelay: Number(p.fade) || 5000,
              clickScroll: 'instant',
              dragScroll: true,
            },
          },
        );
        map.set(el, os);
      });
    };
    const ob = new MutationObserver(update);
    ob.observe(document.querySelector('.app'), {
      subtree: true,
      childList: true,
    });
    update();
    return () => {
      document.removeEventListener('pointerout', fade, true);
      document.removeEventListener('scroll', fade, true);
      for (const [el, t] of timers) {
        clearTimeout(t);
        delete el.dataset.peek;
      }
      ob.disconnect();
      document.removeEventListener('pointerdown', down, true);
      document.removeEventListener('pointerup', release, true);
      document.removeEventListener('pointercancel', release, true);
      window.removeEventListener('blur', release);
      for (const os of map.values()) os.destroy();
    };
  }, [p.fade]);
  useEffect(() => {
    function wheel(e) {
      const line = e.target.closest('.fine,.tags,.emTabs');
      if (
        !line ||
        e.ctrlKey ||
        line.scrollWidth <= line.clientWidth ||
        Math.abs(e.deltaX) >= Math.abs(e.deltaY)
      )
        return;
      e.preventDefault();
      line.scrollLeft += e.deltaY * (e.deltaMode ? 24 : 1);
    }
    document.addEventListener('wheel', wheel, { passive: false });
    return () => document.removeEventListener('wheel', wheel);
  }, []);
  return null;
}
const names = [
  '笑臉|Smileys',
  '人物|People',
  '動物|Nature',
  '飲食|Food',
  '活動|Activity',
  '旅行|Travel',
  '物品|Objects',
  '符號|Symbols',
  '旗幟|Flags',
];
function Palette({ pick }) {
  const [q, query] = useState(''),
    [cat, select] = useState(0);
  const labels = [
    '笑臉開心表情哭愛心',
    '手人讚',
    '自然動物花',
    '食物飲料',
    '球運動',
    '旅行車',
    '物品',
    '符號心',
    '國旗',
  ];
  const list = q
    ? Object.values(data.emojis).filter(
        (v) =>
          v.skins[0].native === q ||
          [v.name, v.id, ...v.keywords]
            .join(' ')
            .toLowerCase()
            .includes(q.toLowerCase()) ||
          data.categories.some(
            (c, i) => labels[i]?.includes(q) && c.emojis.includes(v.id),
          ),
      )
    : data.categories[cat].emojis.map((id) => data.emojis[id]);
  return (
    <div className="palette">
      <div className="emTabs line">
        {data.categories.map((a, i) => (
          <button
            key={a.id}
            type="button"
            aria-pressed={!q && i === cat}
            title={L(names[i])}
            onClick={(e) => {
              select(i);
              query('');
              e.currentTarget.scrollIntoView({
                block: 'nearest',
                inline: 'nearest',
              });
            }}
          >
            {data.emojis[a.emojis[0]].skins[0].native}
          </button>
        ))}
      </div>
      <input
        placeholder={L('搜尋表情或輸入 emoji|Find emoji')}
        value={q}
        onChange={(e) => query(e.target.value)}
      />
      <div key={cat + q} className="emGrid scroll">
        {list.map((v) => (
          <button
            type="button"
            key={v.id}
            title={v.name}
            aria-label={v.name}
            onClick={() => pick(v.skins[0].native)}
          >
            <span
              aria-hidden="true"
              className={
                'glyph ' +
                (/heart|love|kiss/.test(v.id)
                  ? 'pulse'
                  : /wave|clap|thumb/.test(v.id)
                    ? 'wave'
                    : /laugh|joy|grin/.test(v.id)
                      ? 'giggle'
                      : 'bounce')
              }
            >
              {v.skins[0].native}
            </span>
          </button>
        ))}
        {!list.length && <small>{L('找不到表情|No match')}</small>}
      </div>
    </div>
  );
}
export function emoji(e, on, anchor) {
  const a = anchor || e.currentTarget.getBoundingClientRect();
  set({
    menu: {
      a,
      origin: anchor ? u.menu?.reserved : undefined,
      items: [],
      panel: (
        <Palette
          pick={(v) => {
            set({ menu: null });
            on(v);
          }}
        />
      ),
    },
  });
}
export function Reactions({ on, a }) {
  const more = (e) => emoji(e, on, a);
  return (
    <div className="reactions">
      {['❤️', '👍', '😂', '😮', '👏'].map((v) => (
        <button
          type="button"
          key={v}
          onClick={() => {
            set({ menu: null });
            on(v);
          }}
        >
          <span className="glyph bounce">{v}</span>
        </button>
      ))}
      <button
        type="button"
        aria-label={L('更多表情|More emoji')}
        onClick={more}
      >
        <I n="chevron-down" z={15} />
      </button>
    </div>
  );
}
export function contextual(e) {
  if (e.defaultPrevented) return;
  e.preventDefault();
  const t = e.target,
    a = new DOMRect(e.clientX, e.clientY, 1, 1),
    modal = t.closest('dialog');
  if (u.menu) {
    set({ menu: null });
    return;
  }
  const field = t.closest(
    'textarea,input:not([type=checkbox]):not([type=radio])',
  );
  const editable =
    field && field.selectionStart != null && !field.readOnly && !field.disabled;
  const selection = editable
    ? field.value.slice(field.selectionStart, field.selectionEnd)
    : getSelection()?.toString();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(selection);
    } catch {
      toast('無法存取剪貼簿|Clipboard unavailable');
    }
  };
  const replace = (val) => {
    if (!field.isConnected) return;
    field.focus();
    field.setRangeText(val, field.selectionStart, field.selectionEnd, 'end');
    field.dispatchEvent(new Event('input', { bubbles: true }));
  };
  const protectedContent =
    x?.policy.protect && t.closest('.flow,.page,.folioProfile');
  const options = [
    selection && !protectedContent && ['copy', '複製|Copy', copy],
    editable &&
      selection && [
        'trash-2',
        '刪除選取文字|Remove selection',
        () => replace(''),
      ],
    editable && [
      'file-text',
      '貼上|Paste',
      async () => {
        try {
          replace(await navigator.clipboard.readText());
        } catch {
          toast('請使用 Ctrl / ⌘ + V|Use Ctrl / ⌘ + V');
        }
      },
    ],
    editable && [
      'check-square',
      '全選|Select all',
      () => {
        field.focus();
        field.select();
      },
    ],
    !editable &&
      !modal &&
      !t.closest('.popup') &&
      t.closest(
        'button:not(:disabled):not(.red):not(.danger):not(.primary)',
      ) && [
        'circle-dot',
        t.closest('button').getAttribute('aria-label') ||
          t.closest('button').innerText.trim().split('\n')[0].slice(0, 30) ||
          '開啟|Open',
        () => t.closest('button').click(),
      ],
    modal && ['x', '關閉|Close', () => u.modal?.back()],
    !modal &&
      !editable &&
      u.stage === 'settings' && ['arrow-left', '返回|Back', back],
    !modal &&
      !editable &&
      !t.closest('button') &&
      u.stage !== 'settings' && [
        'search',
        '搜尋|Search',
        () => search(!!t.closest('main') && !u.profile),
      ],
    !modal &&
      !editable &&
      !t.closest('button') &&
      u.stage !== 'settings' && [
        'settings',
        '個人設定|Personal settings',
        () => settings(),
      ],
    !modal &&
      !editable &&
      !t.closest('button') &&
      u.stage !== 'settings' && [
        'user-round',
        '我的主頁|My profile',
        () => profile(s.me),
      ],
  ];
  if (options.some(Boolean)) menu(e, options, a);
}
