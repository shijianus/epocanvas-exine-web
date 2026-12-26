import { describe, expect, it, vi } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

// Exercise the function used by the real rebuild editor without starting an
// Owner or a DOM. Browser layout and physical IME qualification are separate.
const ui = vi.hoisted(() => ({
  resource: { id: 'maya', name: 'Maya Chen', kind: 'chat', canWrite: true, messages: [] as { id: string; text: string; sender: string; time: number; type: string }[], semi: false },
  prefs: {} as Record<string, unknown>,
  state: { edit: null, edited: '', overDraft: new Map(), out: [], drop: null, reply: null, menu: null, modal: null, toast: null, stage: 'home', queues: new Map(), selected: null as string[] | null },
}));
vi.mock('../products/web/rebuild/ui', async () => {
  const { createElement: h } = await import('react');
  return {
    x: ui.resource, p: ui.prefs, u: ui.state,
    s: { me: 'alex', online: true },
    client: { owner: { getSnapshot: () => ({ faults: {} }) } },
    L: (value: string) => value.split('|')[0],
    who: (id: string) => ({ name: id === 'alex' ? 'Alex Lin' : 'Maya Chen' }),
    stamp: (value: number) => String(value),
    Avatar: () => h('span', { className: 'avatar' }),
    B: ({ l, c }: { l: string; c?: string }) => h('button', { 'aria-label': l.split('|')[0], className: c }),
    I: () => h('i'),
  };
});
vi.mock('../products/web/rebuild/mail', () => ({ MailBar: () => null, useLetters: () => [] }));

vi.mock('../products/web/rebuild/controls', () => ({ hasGlyph: () => false }));
vi.mock('../products/web/rebuild/selection', () => ({ Selection: () => null }));
// @ts-expect-error The rebuilt Web source is authored as JSX, without declarations.
import { Composer, Flow, composerKeyAction } from '../products/web/rebuild/messages.jsx';

const enter = { key: 'Enter', ctrlKey: false, metaKey: false, shiftKey: false, altKey: false, repeat: false, keyCode: 13 };

describe('R2 composer shortcuts in compact and fullscreen editing', () => {
  it('sends ordinary Enter by default and treats Ctrl/Command Enter as a newline', () => {
    expect(composerKeyAction(enter)).toBe('send');
    expect(composerKeyAction({ ...enter, ctrlKey: true })).toBe('newline');
    expect(composerKeyAction({ ...enter, metaKey: true })).toBe('newline');
    expect(composerKeyAction({ ...enter, shiftKey: true })).toBe('newline');
    expect(composerKeyAction({ ...enter, altKey: true })).toBe('newline');
  });

  it('reverses only the configured send combination when Enter inserts a line', () => {
    expect(composerKeyAction(enter, true)).toBe('newline');
    expect(composerKeyAction({ ...enter, ctrlKey: true }, true)).toBe('send');
    expect(composerKeyAction({ ...enter, metaKey: true }, true)).toBe('send');
    expect(composerKeyAction({ ...enter, shiftKey: true, ctrlKey: true }, true)).toBe('newline');
    expect(composerKeyAction({ ...enter, altKey: true, metaKey: true }, true)).toBe('newline');
  });

  it.each([false, true])('lets IME confirmation remain native in preference %s', preference => {
    expect(composerKeyAction({ ...enter, isComposing: true }, preference)).toBe('native');
    expect(composerKeyAction({ ...enter, nativeEvent: { isComposing: true } }, preference)).toBe('native');
    expect(composerKeyAction({ ...enter, keyCode: 229 }, preference)).toBe('native');
    expect(composerKeyAction({ ...enter, key: 'Process' }, preference)).toBe('native');
  });

  it('suppresses a held send key and the post-composition Enter cycle', () => {
    expect(composerKeyAction({ ...enter, repeat: true })).toBe('ignore');
    expect(composerKeyAction({ ...enter, ctrlKey: true, repeat: true }, true)).toBe('ignore');
    expect(composerKeyAction(enter, false, true)).toBe('ignore');
    expect(composerKeyAction({ ...enter, ctrlKey: true }, true, true)).toBe('ignore');
    expect(composerKeyAction({ ...enter, key: 'ArrowLeft' }, false, true)).toBe('native');
  });

  it('retains short drafts without an expansion control until overflow is measured', () => {
    ui.prefs['draft:maya'] = '既有草稿\n第二行';
    const html = renderToStaticMarkup(createElement(Composer));
    expect(html).toContain('composer composerBounded');
    expect(html).not.toContain('aria-label="放大編輯"');
    expect(html).toContain('aria-label="訊息草稿"');
    expect(html).toContain('既有草稿\n第二行');
    expect(html).not.toContain('<dialog');
    delete ui.prefs['draft:maya'];
  });

  it('removes the editable surface when the current resource is read-only', () => {
    ui.resource.canWrite = false;
    try {
      const html = renderToStaticMarkup(createElement(Composer));
      expect(html).toContain('目前僅能閱讀');
      expect(html).not.toContain('<textarea');
      expect(html).not.toContain('放大編輯');
    } finally {
      ui.resource.canWrite = true;
    }
  });

  it('makes each message a separately checked row and keeps dates outside selection', () => {
    ui.resource.messages = [
      { id: 'message-maya', text: '入站訊息', sender: 'maya', time: 1_795_536_000_000, type: 'text' },
      { id: 'message-alex', text: '自己的訊息', sender: 'alex', time: 1_795_536_060_000, type: 'text' },
    ];
    ui.state.selected = ['message-alex'];
    try {
      const html = renderToStaticMarkup(createElement(Flow));
      expect(html).toContain('data-selecting="true"');
      expect(html.match(/role="checkbox"/g)).toHaveLength(2);
      expect(html.match(/aria-checked="true"/g)).toHaveLength(1);
      expect(html.match(/aria-checked="false"/g)).toHaveLength(1);
      expect(html).toContain('class="msg mine"');
      expect(html.match(/class="selectionMark"/g)).toHaveLength(2);
      expect(html.match(/class="messageContent" inert=""/g)).toHaveLength(2);
      expect(html).toMatch(/class="date"[^>]*>[^<]+<\/h2>/);
    } finally {
      ui.state.selected = null;
      ui.resource.messages = [];
    }
  });
});

describe('R2.1226 long-form preview', () => {
  it('renders the presentation subset without activating remote content', async () => {
    const { Reading } = await import('../products/web/rebuild/reading.jsx');
    const html = renderToStaticMarkup(createElement(Reading, {text:'# 題目\n**字重**\n[外站](https://example.org)\n<img src=x onerror=alert(1)>'}));
    expect(html).toContain('<strong>字重</strong>');
    expect(html).toContain('&lt;img');
    expect(html).not.toMatch(/<img|<script|href=/);
  });
  it('leaves plain lines and blank lines visible', async () => {
    const { Reading } = await import('../products/web/rebuild/reading.jsx');
    const html = renderToStaticMarkup(createElement(Reading, {text:'原文\n\n第三行'}));
    expect(html).toMatch(/原文.*第三行/);
    expect(html).toContain('\u00a0');
  });
});
