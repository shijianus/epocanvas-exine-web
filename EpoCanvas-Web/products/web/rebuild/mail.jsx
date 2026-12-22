import React, {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { lab, request } from './lab';
import {
  client,
  s,
  x,
  u,
  channelKey,
  L,
  stamp,
  who,
  toast,
  record,
} from './ui';

// Remains independent of call transport, preferences and the integration adapter.
const listeners = new Set();
let version = 0;
const observe = (f) => {
  listeners.add(f);
  return () => listeners.delete(f);
};
function publish() {
  version++;
  listeners.forEach((f) => f());
}
function useMail() {
  useSyncExternalStore(observe, () => version);
}
const store = {
  mode: 'local',
  session: '',
  trouble: false,
  rows: new Map(),
  checking: false,
  busy: false,
  uncertain: new Map(),
};
const local = '本機演練|Local practice',
  remote = '同源隔離服務|Same-origin lab';
function valid() {
  return (
    lab.actor &&
    lab.actor === s.me &&
    client.owner.getSnapshot().session.status === 'unlocked' &&
    location.hostname === '127.0.0.1' &&
    import.meta.env.MODE === 'isolated'
  );
}
export function activeMail(a) {
  return (
    store.mode === 'remote' &&
    a?.kind === 'chat' &&
    channelKey(a) === 'standard:alex/maya'
  );
}
function permitted(room) {
  return (
    valid() &&
    store.session &&
    s.online &&
    s.list.some((a) => activeMail(a) && channelKey(a) === room && a.canWrite)
  );
}
async function exchange(action, room, id, fields = {}) {
  const session = store.session;
  if (!permitted(room)) throw Error('blocked');
  const v = await request({ op: 'mail', session, action, room, id, ...fields });
  if (
    !permitted(room) ||
    store.session !== session ||
    v.room !== room ||
    v.actor !== s.me ||
    (id && v.id !== id)
  )
    throw Error('changed');
  return v;
}
function currentRoom() {
  return activeMail(x) ? channelKey(x) : null;
}
export function retireMail() {
  store.session = '';
  store.rows.clear();
  store.uncertain.clear();
  store.trouble = store.mode === 'remote';
  publish();
}
export function Connection() {
  useMail();
  const [choice, pick] = useState(store.mode),
    [review, show] = useState(false),
    [busy, working] = useState(false),
    [error, fail] = useState('');
  const trigger = useRef(null),
    cancelButton = useRef(null);
  function cancel() {
    if (busy) return;
    show(false);
    fail('');
    requestAnimationFrame(() => trigger.current?.focus());
  }
  useEffect(() => {
    if (review) cancelButton.current?.focus();
  }, [review]);
  async function apply() {
    working(true);
    fail('');
    try {
      if (choice === 'remote') {
        if (!valid()) throw Error();
        const reply = await request({ op: 'mail', action: 'connect' });
        if (
          !valid() ||
          reply.actor !== s.me ||
          reply.mode !== 'isolated' ||
          !reply.session
        )
          throw Error();
        store.session = reply.session;
      } else {
        if (store.session)
          await request({
            op: 'mail',
            action: 'disconnect',
            session: store.session,
          });
        store.session = '';
      }
      store.mode = choice;
      store.trouble = false;
      store.rows.clear();
      publish();
      show(false);
      requestAnimationFrame(() => trigger.current?.focus());
      toast(
        choice === 'remote'
          ? '已連接同源隔離服務|Lab connected'
          : '已切回本機演練|Local practice active',
      );
    } catch (err) {
      fail(
        err.message === 'lab 403'
          ? '帳號沒有傳輸權限或工作階段已失效。未切換連線。|Access denied or session expired. No change made.'
          : '連線未確認，設定未切換。請重新檢查隔離服務。|Connection unconfirmed. Check the lab and try again.',
      );
    } finally {
      working(false);
    }
  }
  if (import.meta.env.MODE !== 'isolated') return null;
  return (
    <section
      className="mailSettings"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && review) {
          e.stopPropagation();
          e.preventDefault();
          cancel();
        }
      }}
    >
      <h4>{L('私聊文字傳輸|Direct text transport')}</h4>
      <p role="status">
        {L('目前使用|Current')} ·{' '}
        {L(
          store.mode === 'local'
            ? local
            : store.trouble
              ? '同源中斷 · 暫停傳送|Lab disconnected · paused'
              : remote,
        )}
      </p>
      <div className="choiceLine">
        <select
          disabled={busy}
          aria-label={L('選擇連線|Connection mode')}
          value={choice}
          onChange={(e) => {
            pick(e.target.value);
            show(false);
            fail('');
          }}
        >
          <option value="local">{L(local)}</option>
          <option value="remote">{L(remote)}</option>
        </select>
        <button
          className="action"
          ref={trigger}
          disabled={busy || review}
          onClick={() => show(true)}
        >
          {L('檢查並重連|Review connection')}
        </button>
      </div>
      {review && (
        <div className="netReview">
          <strong>{L(choice === 'remote' ? remote : local)}</strong>
          <p>
            {L(
              choice === 'remote'
                ? '只傳輸 Alex 與 Maya 之間新送出的純文字。隔離服務會在本機保存測試文字與回執。草稿、其他對話與通話不移轉。|Only new Alex–Maya plain text is shared. The lab stores test text and receipts locally. Drafts, other chats and calls stay here.'
                : '停止同步並隱藏隔離訊息，伺服器保留原記錄。草稿和通話不變。|Stop sync and hide lab text. Stored records, drafts and calls remain.',
            )}
          </p>
          {choice === 'remote' && !lab.actor && (
            <p className="danger">
              {L(
                '需要以本機隔離服務的一次性入口登入。|Sign in through the lab’s single-use link.',
              )}
            </p>
          )}
          <div className="choiceLine">
            <button disabled={busy} ref={cancelButton} onClick={cancel}>
              {L('取消|Cancel')}
            </button>
            <button
              className="primary"
              disabled={busy || (choice === 'remote' && !lab.actor)}
              onClick={apply}
            >
              {L('確認重連|Reconnect')}
            </button>
          </div>
        </div>
      )}
      {error && (
        <p role="alert" className="danger">
          {L(error)}
        </p>
      )}
    </section>
  );
}
export function Relay() {
  useMail();
  const room = store.session ? 'standard:alex/maya' : null;
  const shareRead =
    s.prefs.readReceipts === true &&
    !s.prefs['block:' + (s.me === 'alex' ? 'maya' : 'alex')];
  useEffect(() => {
    if (!room || !store.session || !permitted(room)) return;
    let stopped = false,
      timer;
    async function poll() {
      try {
        const { rows } = await exchange('list', room, undefined, { shareRead });
        if (stopped) return;
        if (
          !Array.isArray(rows) ||
          rows.some(
            (m) => m.room !== room || ![m.sender, m.target].includes(s.me),
          )
        )
          throw Error();
        const changed =
          JSON.stringify(rows) !== JSON.stringify(store.rows.get(room));
        const was = store.trouble;
        store.trouble = false;
        if (changed) store.rows.set(room, rows);
        if (was || changed) publish();
        // Only acknowledge after acceptance by this authenticated receiving client.
        // Opening a thread or changing focus never produces a read receipt.
        for (const m of rows) {
          if (stopped) return;
          if (m.target === s.me && m.admitted && !m.delivered && m.proof)
            await exchange('receive', room, m.id, { proof: m.proof });
        }
      } catch {
        if (!stopped && !store.trouble) {
          store.trouble = true;
          publish();
        }
      }
      if (!stopped) timer = setTimeout(poll, store.trouble ? 1500 : 480);
    }
    poll();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [room, store.session, x?.canWrite, s.online, shareRead]);
  return null;
}
export async function sendMail(text) {
  const room = currentRoom(),
    a = x;
  if (
    !room ||
    !permitted(room) ||
    store.busy ||
    store.trouble ||
    store.rows.get(room)?.some((m) => m.sender === s.me && !m.admitted)
  ) {
    toast(
      '暫停傳送，請核對連線或原操作|Paused. Check connection or original operation',
    );
    return false;
  }
  if (new TextEncoder().encode(text).length > 8192) {
    toast('隔離服務單則上限為 8192 位元組|Lab message limit is 8192 bytes');
    return false;
  }
  // A lost HTTP response must not turn a retry into a second operation.
  const prior = store.uncertain.get(room);
  const id =
    prior?.text === text ? prior.id : crypto.randomUUID().replaceAll('-', '');
  store.uncertain.set(room, { id, text });
  store.busy = true;
  publish();
  try {
    await exchange('send', room, id, { text });
    store.uncertain.delete(room);
    record('send', 'ok', a);
    return true;
  } catch {
    if (permitted(room)) record('send', '', a);
    toast(
      '結果未確認，請重連並核對原訊息，勿重送|Unconfirmed. Reconnect and check before sending again.',
    );
    return false;
  } finally {
    store.busy = false;
    publish();
  }
}
export function MailBar() {
  useMail();
  if (!activeMail(x)) return null;
  const paused = store.trouble || !store.session;
  return (
    <small role="status" className={'mailBar ' + (paused ? 'danger' : '')}>
      {L(
        paused
          ? '同源服務中斷 · 請到「連線」重連|Lab interrupted · reconnect in settings'
          : store.busy
            ? '正在送交隔離服務|Submitting to lab'
            : '同源隔離服務 · 僅同步純文字|Same-origin lab · plain text only',
      )}
    </small>
  );
}
function privateKey(m) {
  return 'epo:opened:' + s.me + ':' + m.id;
}
const opened = new Set();
function wasOpened(m) {
  try {
    return opened.has(privateKey(m)) || !!localStorage.getItem(privateKey(m));
  } catch {
    return opened.has(privateKey(m));
  }
}
export function useInbox() {
  useMail();
  if (!store.session || store.trouble) return s.list;
  return s.list.map((a) => {
    if (!activeMail(a) || !permitted(channelKey(a))) return a;
    const pending = (store.rows.get(channelKey(a)) || []).filter(
      (m) => m.target === s.me && !wasOpened(m),
    );
    return { ...a, unread: a.unread + pending.length };
  });
}
export function useLetters() {
  useMail();
  const room = currentRoom();
  if (!room || !permitted(room)) return [];
  const rows = store.rows.get(room) || [];
  return !store.trouble && s.prefs.readReceipts === true
    ? rows
    : rows.map(({ seen, canConfirm, ...rest }) => rest);
}
export function Letter({ m }) {
  const own = m.sender === s.me,
    waiting = !m.admitted;
  const [busy, work] = useState(false);
  const [canCheck, enableCheck] = useState(false);
  const ref = useRef();
  useEffect(() => {
    const node = ref.current;
    if (!node || own || wasOpened(m)) return;
    const check = () => {
      if (
        document.hidden ||
        !document.hasFocus() ||
        u.modal ||
        wasOpened(m) ||
        !node.isConnected ||
        !node.clientHeight
      )
        return;
      const rect = node.getBoundingClientRect(),
        pane = node.closest('.flow')?.getBoundingClientRect();
      if (!pane || rect.bottom <= pane.top || rect.top >= pane.bottom) return;
      opened.add(privateKey(m));
      try {
        localStorage.setItem(privateKey(m), '1');
      } catch {}
      publish();
    };
    const observer = new IntersectionObserver(check);
    observer.observe(node);
    window.addEventListener('focus', check);
    return () => {
      window.removeEventListener('focus', check);
      observer.disconnect();
    };
  }, [m.id, own]);

  useEffect(() => {
    if (!waiting || !own) return;
    const delay = Math.max(0, 30000 - (Date.now() - m.queued));
    const timer = setTimeout(() => enableCheck(true), delay);
    return () => clearTimeout(timer);
  }, [waiting, own, m.queued]);
  const state = waiting
    ? 'send.witness-pending'
    : m.seen
      ? 'read'
      : m.delivered
        ? 'delivered'
        : 'send.source-admitted';
  async function act(action) {
    work(true);
    try {
      const v = await exchange(
        action,
        m.room,
        m.id,
        action === 'read' ? { proof: m.proof, explicit: true } : {},
      );
      toast(
        action === 'read'
          ? '已送出閱讀回執|Read receipt confirmed'
          : v.admitted
            ? '來源已接納|Source accepted'
            : '仍在等待獨立見證|Still waiting for witness',
      );
    } catch {
      toast('未能核對，請檢查連線|Unconfirmed. Check connection.');
    } finally {
      work(false);
    }
  }
  return (
    <div
      ref={ref}
      className={'letter ' + (own ? 'outgoing' : '')}
      data-state={state}
    >
      <div>
        <span>{m.text}</span>
        <details
          onToggle={(e) => {
            if (e.currentTarget.open)
              e.currentTarget.parentElement.scrollIntoView({
                block: 'nearest',
              });
          }}
        >
          <summary>
            {L(
              waiting
                ? '等待獨立見證|Waiting for witness'
                : m.seen
                  ? own
                    ? '已讀 · 對方主動確認|Explicit read receipt'
                    : '已送出閱讀回執|Read receipt sent'
                  : m.delivered
                    ? '已送達接收端|Delivered to client'
                    : '來源已接納 · 等待送達|Source accepted · awaiting delivery',
            )}
          </summary>
          <div>
            {who(m.sender).name} → {who(m.target).name}
          </div>
          {[
            [m.queued, '原操作|Queued'],
            [m.checkpoint, '獨立見證|Witness'],
            [m.admitted, '來源接納|Source'],
            [m.delivered, '接收端送達|Delivered'],
            [m.seen, '主動確認閱讀|Read receipt'],
          ].map(([value, name]) => (
            <div key={name}>
              {L(name)} · {value ? stamp(value) : L('未確認|Not confirmed')}
            </div>
          ))}
          <code>{m.id}</code>
        </details>
        {waiting && own && canCheck && (
          <button disabled={busy} onClick={() => act('check')}>
            {L('核對原操作|Check original operation')}
          </button>
        )}
        {!own && m.canConfirm && m.delivered && !m.seen && (
          <button disabled={busy} onClick={() => act('read')}>
            {L('向對方確認已讀|Send read receipt')}
          </button>
        )}
      </div>
    </div>
  );
}
