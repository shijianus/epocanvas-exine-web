import { channelKind } from './channel-model';
import { Letter, useLetters, activeMail, sendMail, MailBar } from './mail';
import React, { useRef, useState, useLayoutEffect, useEffect } from 'react';
import {
  u,
  x,
  client,
  stageFiles,
  me,
  s,
  p,
  set,
  submit,
  pref,
  who,
  get,
  go,
  profile,
  menu,
  close,
  dialog,
  input,
  ask,
  toast,
  error,
  jump,
  time,
  stamp,
  L,
  I,
  B,
  Avatar,
  Row,
  Pop,
} from './ui';
import './composer-refined.css';
import { assertDraft } from '../../../shared/ecipc-client/codec';
import { id, canSee } from './port';
import {
  localDayKey,
  localClockTime,
} from '../../../shared/presentation/local-time';
import { emoji, Reactions, MotionEmoji, hasGlyph } from './controls';
import { Selection, PendingFiles, toggleMessage } from './selection';
// Shared by compact/fullscreen editors. Attachment state must not change a
// user's configured shortcut, and IME confirmation belongs to the browser.
export function composerKeyAction(event, enterNewline = false, settling = false) {
  if (event.key !== 'Enter' || event.isComposing || event.nativeEvent?.isComposing || event.keyCode === 229) return 'native';
  if (event.repeat || settling) return 'ignore';
  const modifier = event.ctrlKey || event.metaKey;
  return !event.shiftKey && !event.altKey && (enterNewline ? modifier : !modifier)
    ? 'send'
    : 'newline';
}
function send(data, r = x.id) {
  const job = { data, r, op: id(), state: 'pending' };
  u.out.push(job);
  run(job);
}
async function run(o) {
  const c = (o.ctrl = new AbortController());
  o.state = 'pending';
  const timer = setTimeout(() => {
    if (!c.signal.aborted && u.out.includes(o) && o.state === 'pending') {
      o.state = 'uncertain';
      set({});
    }
  }, 30000);
  set({});
  try {
    await submit('send', o.data, o.r, undefined, o.op, c.signal);
    u.out = u.out.filter((a) => a !== o);
    set({});
    if (x?.id === o.r) requestAnimationFrame(bottom);
  } catch (e) {
    if (c.signal.aborted) return;
    o.state = e.message === 'uncertain' ? 'uncertain' : 'failed';
    o.reason = e.message;
    if (o.state === 'failed') error(e);
    set({});
  } finally {
    clearTimeout(timer);
  }
}
function bottom() {
  const el = document.querySelector('.flow');
  if (el) el.scrollTop = el.scrollHeight;
}
export function media(m, origin, sequence = []) {
  const index = sequence.indexOf(m.id);
  function step(offset) {
    const a = get(origin),
      target = a?.messages.find(
        (v) => v.id === sequence[index + offset] && canSee(v, s.me) && v.url,
      );
    if (!target || a.semi || a.policy.protect) {
      close();
      toast('無法檢視此項目|Item unavailable');
      return;
    }
    media(target, origin, sequence);
  }
  u.viewing = m.id;
  u.viewSource = typeof origin === 'string' ? { id: origin, url: m.url } : null;
  const show =
    m.type === 'photo' || m.type === 'gif' ? (
      <img src={m.url} style={{ width: '100%', borderRadius: 9 }} />
    ) : m.type === 'movie' ? (
      <video controls src={m.url} width="100%" />
    ) : ['audio', 'music'].includes(m.type) ? (
      <audio controls src={m.url} />
    ) : (
      <I n="file-archive" z={44} />
    );
  dialog(
    '檔案詳細資料|File details',
    <>
      {index >= 0 && sequence.length > 1 && (
        <div className="mediaSteps">
          <B
            n="chevron-left"
            l="上一項|Previous"
            disabled={!index}
            on={() => step(-1)}
          />
          <span>
            {index + 1} / {sequence.length}
          </span>
          <B
            n="chevron-right"
            l="下一項|Next"
            disabled={index === sequence.length - 1}
            on={() => step(1)}
          />
        </div>
      )}
      <div key={m.id}>{show}</div>
      <h4>{m.text}</h4>
      {m.caption && <p>{m.caption}</p>}
      <p>
        {m.bytes ? Math.ceil(m.bytes / 1024) + ' KB · ' : ''}
        {stamp(m.time)}
      </p>
      <p>
        {L(
          '下載的副本不會隨訊息撤回。請先確認來源。|Downloaded copies cannot be recalled. Check the source first.',
        )}
      </p>
      {m.url && (
        <a className="action" href={m.url} download={m.text}>
          {L('下載|Download')}
        </a>
      )}
      <Row
        n="message-square"
        l="返回原訊息|Go to message"
        on={() => {
          close();
          if (typeof origin === 'string') go(origin, m.id, true);
          else jump(m.id);
        }}
      />
    </>,
  );
}
function activity(type) {
  const poll = type === 'poll';
  dialog(
    poll ? '新增投票|Create poll' : '發起接龍|Start a list',
    <>
      {input('主題|Topic', 'text')}
      {poll && (
        <>
          {input('選項 1|Choice 1', 'a')}
          {input('選項 2|Choice 2', 'b')}
          {input('選項 3|Choice 3', 'c', '', { required: false })}
        </>
      )}
    </>,
    '發佈|Post',
    (d) => {
      const options = [d.a, d.b, d.c].filter(Boolean);
      if (new Set(options).size !== options.length) {
        toast('選項不能重複|Duplicate choice');
        return false;
      }
      send({ type, text: d.text, options, votes: {} });
    },
  );
}
function Vote({ m }) {
  const vote = (option) =>
    submit('vote', { id: m.id, option }).then(close).catch(error);
  return (
    <div style={{ width: 'min(280px,55vw)' }}>
      <small>{L(m.type === 'poll' ? '投票|Poll' : '接龍|List')}</small>
      <b>{m.text}</b>
      {m.options?.map((a) => (
        <Row
          key={a}
          l={a}
          active={m.votes?.[s.me] === a}
          on={m.closed ? null : () => vote(a)}
          end={String(
            Object.values(m.votes || {}).filter((v) => v === a).length,
          )}
        />
      ))}
      {m.type === 'relay' && (
        <>
          {Object.entries(m.votes || {}).map(([k, v]) => (
            <p key={k}>
              {who(k).name} · {v}
            </p>
          ))}
          {!m.closed && (
            <button
              className="action"
              onClick={() =>
                dialog(
                  '參與接龍|Join',
                  input('內容|Entry', 'item'),
                  '加入|Join',
                  (d) => vote(d.item),
                )
              }
            >
              {L('參與|Join')}
            </button>
          )}
        </>
      )}
      {m.closed
        ? L('已截止|Closed')
        : m.sender === s.me && (
            <button
              className="action"
              onClick={() =>
                ask(
                  '截止|Close',
                  '結束後不再接受新回應。|No more responses will be accepted.',
                  () => submit('end', { id: m.id }),
                )
              }
            >
              {L('截止|Close')}
            </button>
          )}
    </div>
  );
}
function ReceiptNote({ room, id }) {
  const read = React.useSyncExternalStore(
    client.subscribe,
    () => !!get(room)?.messages.find((item) => item.id === id)?.readByPeer,
  );
  return (
    <p>
      {L(
        read
          ? '已讀|Read'
          : '未取得對方送達或閱讀記錄。|No delivery or read receipt available.',
      )}
    </p>
  );
}
function Message({ m, prev }) {
  const own = m.sender === s.me,
    author = who(m.sender),
    mine = own ? 'mine' : '',
    sameDay = prev && localDayKey(m.time) === localDayKey(prev.time),
    chain = sameDay && prev.sender === m.sender && m.time - prev.time < 300000;
  const q = x.messages.find((a) => a.id === m.reply),
    multi = x.kind !== 'chat';
  const act = (type, data = {}) =>
    submit(type, { id: m.id, ...data }).catch(error);
  const respond = (emoji) => act('react', { emoji }),
    react = (e) => emoji(e, respond),
    reply = () => {
      set({ reply: m.id, edit: null });
      document.querySelector('.compose textarea')?.focus();
    };
  const more = (e) => {
    const box = document
      .getElementById(m.id)
      ?.querySelector('.bubble')
      ?.getBoundingClientRect();
    if (!box) return;
    const text = m.type === 'text' || m.type === 'link';
    menu(
      e,
      [
        ['check-square', '多選|Select messages', () => toggleMessage(m.id)],
        x.canWrite && ['reply', '回覆|Reply', reply],
        own &&
          text &&
          x.canWrite && [
            'pencil',
            '編輯|Edit',
            () => set({ edit: m.id, edited: m.text, reply: null }),
          ],
        m.url && ['file', '檔案詳細資料|File details', () => media(m)],
        !x.policy.protect && [
          'copy',
          '複製|Copy',
          () =>
            navigator.clipboard
              .writeText(m.text)
              .then(() => toast('已複製|Copied'))
              .catch(error),
        ],
        !x.policy.protect &&
          !m.votes && [
            'forward',
            '轉寄|Forward',
            () =>
              dialog(
                '轉寄到|Forward to',
                s.list
                  .filter((a) => a.canWrite && (a.kind !== 'channel' || channelKind(a) === 'text') && a.kind !== 'group' && !a.semi)
                  .map((a) => (
                    <Row
                      l={a.name}
                      key={a.id}
                      on={() => {
                        close();
                        send(
                          {
                            ...(s.coverEditing && {forwardFrom:{resource:x.id,id:m.id}}),
                            text: m.text,
                            url: m.url,
                            type: m.type,
                            bytes: m.bytes,
                            caption: m.caption,
                          },
                          a.id,
                        );
                      }}
                    />
                  )),
              ),
          ],
        x.canWrite && [
          'pin',
          m.pin ? '取消置頂|Unpin' : '置頂|Pin',
          () => act('pin'),
        ],
        [
          'info',
          '訊息詳細資料|Message details',
          () =>
            dialog(
              '訊息詳細資料|Message details',
              <>
                <h4>{author.name}</h4>
                <p>{stamp(m.time)}</p>
                {m.acceptedLocally && s.coverEditing && (
                  <p>
                    {L('本機隔離服務已接納|Accepted by local test service')} ·{' '}
                    {x.name}
                  </p>
                )}
                <ReceiptNote room={x.id} id={m.id} />
              </>,
            ),
        ],
        own &&
          x.canWrite && [
            'undo-2',
            '撤回|Recall',
            () =>
              ask(
                '撤回這則訊息？|Recall message?',
                (multi && Date.now() - m.time > 900000
                  ? '超過 15 分鐘，需另核對撤回資格。'
                  : '') +
                  '對方可能已看過，無法移除已下載的副本。|Other people may have seen this. Downloads cannot be erased.',
                () => submit('recall', { id: m.id }),
                '撤回|Recall',
                true,
              ),
            true,
          ],
        [
          'trash-2',
          '刪除本機副本|Delete local copy',
          () =>
            dialog(
              '刪除本機副本？|Delete local copy?',
              <>
                <p>
                  {L('其他成員仍會保有原訊息。|Others will keep the original.')}
                </p>
                <label className="row">
                  <input
                    name="notify"
                    defaultChecked={p.notifyRemoval}
                    type="checkbox"
                  />
                  {L('同步刪除記錄給對方|Share removal record')}
                </label>
              </>,
              '刪除|Delete',
              (d) => submit('delete', { id: m.id, notify: !!d.notify }),
              true,
            ),
          true,
        ],
      ],
      e.type === 'click' ? e.currentTarget.getBoundingClientRect() : box,
    );
    if (x.canWrite) u.menu.head = <Reactions on={respond} a={u.menu.a} />;
  };
  const timer = useRef(),
    end = () => clearTimeout(timer.current);
  const gone = m.recalled || m.deleted?.[s.me],
    notice = Object.entries(m.deleted || {}).find(
      ([k, t]) => k !== s.me && t > 0,
    );
  const record = (t, k, recalled) => (
    <div className="date" title={stamp(t)}>
      {p.record === 'icon' && <I n={recalled ? 'undo-2' : 'trash-2'} z={14} />}{' '}
      {time(t)} {who(k).name}{' '}
      {L(
        recalled
          ? '撤回了一條訊息|recalled a message'
          : '刪除了一條訊息|removed a local copy',
      )}
    </div>
  );
  const isPic = !p.hidePictures && ['photo', 'gif'].includes(m.type);
  return (
    <>
      {!sameDay && (
        <div className="date">
          {localDayKey(m.time) === localDayKey(Date.now())
            ? L('今天|Today')
            : localDayKey(m.time)}
        </div>
      )}
      {gone ? (
        record(Math.abs(gone), m.recalled ? m.sender : s.me, !!m.recalled)
      ) : (
        <div
          id={m.id}
          className={'msg ' + mine + (chain ? ' chain' : '')}
          tabIndex={0}
          data-picked={!!u.selected?.includes(m.id)}
          role={u.selected ? 'checkbox' : undefined}
          aria-checked={u.selected ? u.selected.includes(m.id) : undefined}
          aria-label={u.selected ? author.name + ' · ' + (m.text || m.caption || L('訊息|Message')) : undefined}
          onClickCapture={(e) => {
            if (u.skipTap > Date.now()) {
              e.stopPropagation();
              return;
            }
            if (u.selected) {
              e.preventDefault();
              e.stopPropagation();
              toggleMessage(m.id);
            }
          }}
          onContextMenu={(e) => {
            if (u.selected || e.nativeEvent.pointerType === 'touch') {
              e.preventDefault();
              return;
            }
            more(e);
          }}
          onKeyDown={(e) => {
            if (u.selected && (e.key === ' ' || e.key === 'Enter')) {
              e.preventDefault();
              e.stopPropagation();
              toggleMessage(m.id);
            } else if (e.key === 'F10' && e.shiftKey) more(e);
          }}
          onPointerDown={(e) => {
            if (e.pointerType === 'touch') {
              end();
              const { clientX, clientY, currentTarget } = e;
              timer.current = setTimeout(() => {
                if (!currentTarget.isConnected || u.modal || u.menu) return;
                if (u.selected) toggleMessage(m.id);
                else
                  more({
                    type: 'contextmenu',
                    clientX,
                    clientY,
                    currentTarget,
                    preventDefault() {},
                  });
                u.skipTap = Date.now() + 350;
              }, 510);
            }
          }}
          onPointerUp={end}
          onPointerMove={(e) => {
            if (Math.abs(e.movementX) + Math.abs(e.movementY) > 3) end();
          }}
          onPointerCancel={end}
        >
          {u.selected && (
            <span className="selectionMark" aria-hidden="true">
              <I n={u.selected.includes(m.id) ? 'check' : 'circle'} z={17} />
            </span>
          )}
          <div className="messageContent" inert={u.selected ? true : undefined}>
          {p.avatars !== 'none' &&
            (chain || p.avatars === 'reserve' ? (
              <span className="spacer" />
            ) : (
              <button
                className="sender"
                aria-label={author.name}
                onClick={() => profile(m.sender)}
              >
                <Avatar a={author} hidePresence={own} size={32} />
              </button>
            ))}
          <div
            className={
              'bubble ' + (isPic ? 'picture ' : '') + (notice ? 'deleted' : '')
            }
          >
            {m.attribution && <small className="accent">{L('轉寄自 |Forwarded from ')}{m.attribution}</small>}
            {multi && !own && !chain && (
              <small className="accent">{author.name}</small>
            )}
            {m.announcement && (
              <button
                className="reply announcementQuote"
                onClick={() => {
                  const source = get(m.announcement.source),
                    post = source?.messages.find(item => item.id === m.announcement.post && canSee(item, s.me));
                  if (source && post) go(source.id, post.id);
                  else toast('無法檢視原公告|Original announcement unavailable');
                }}
              >
                <I n="megaphone" z={16} />
                <span><small>{L('回覆公告|Replying to announcement')}</small><b>{m.announcement.title}</b></span>
              </button>
            )}
            {m.reply && (
              <button
                className="reply"
                onClick={() =>
                  q && canSee(q, s.me)
                    ? jump(q.id)
                    : toast('無法檢視原文|Original unavailable')
                }
              >
                {q && canSee(q, s.me)
                  ? who(q.sender).name + ' · ' + q.text
                  : L('原訊息無法查看|Original unavailable')}
              </button>
            )}
            {m.votes ? (
              <Vote m={m} />
            ) : isPic ? (
              <button onClick={() => media(m)}>
                <picture>
                  <img
                    style={{ aspectRatio: '350 / 182' }}
                    alt={m.text}
                    src={m.url}
                  />
                </picture>
              </button>
            ) : m.url ? (
              <button className="file line" onClick={() => media(m)}>
                <I
                  n={m.type === 'audio' ? 'audio-lines' : 'file-archive'}
                  z={26}
                />
                <span className="flex">
                  <b>{m.text}</b>
                  {m.bytes ? (
                    <small>{Math.ceil(m.bytes / 1024)} KB</small>
                  ) : null}
                </span>
                <I n="download" />
              </button>
            ) : hasGlyph(m.text) ? (
              <span className="soloEmoji">
                <MotionEmoji value={m.text} />
              </span>
            ) : (
              m.text
            )}
            {m.caption && <p className="caption">{m.caption}</p>}
            {Object.entries(m.reactions || {}).map(
              ([k, v]) =>
                v && (
                  <button
                    key={k}
                    title={who(k).name}
                    onClick={() => act('react', { emoji: v })}
                  >
                    <MotionEmoji value={v} />
                  </button>
                ),
            )}
            {m.readByPeer && (
              <small className="readMark">{L('已讀|Read')}</small>
            )}
            {!isPic && (
              <time title={stamp(m.time)}>
                {m.edited ? L('已編輯 · |Edited · ') : ''}
                {localClockTime(m.time)}
              </time>
            )}
          </div>
          {x.canWrite && (
            <div className="quick">
              <B n="smile" l="回應|React" on={react} z={17} />
              <B n="reply" l="回覆|Reply" on={reply} z={17} />
              <B n="ellipsis" l="更多操作|More actions" on={more} z={17} />
            </div>
          )}
          </div>
        </div>
      )}
      {!gone && notice && record(notice[1], notice[0], false)}
    </>
  );
}
export function useViewed(ref, list) {
  const unreadIds = list.filter((m) => m.unreadHere).map((m) => m.id);
  const pendingViews = JSON.stringify(unreadIds);
  useEffect(() => {
    const el = ref.current,
      room = x.id;
    if (!client.markViewed || !unreadIds.length || !el) return;
    let timer;
    function check() {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (
          document.hidden ||
          !document.hasFocus() ||
          u.modal ||
          u.composerExpanded ||
          u.profile ||
          u.stage !== 'home' ||
          x?.id !== room ||
          !el.isConnected ||
          !el.clientHeight
        )
          return;
        const bounds = el.getBoundingClientRect();
        const visible = unreadIds.filter((id) => {
          const node = document.getElementById(id);
          if (!node || !el.contains(node)) return false;
          const r = node.getBoundingClientRect();
          return r.bottom > bounds.top && r.top < bounds.bottom && r.height > 0;
        });
        if (visible.length) {
          try {
            client.markViewed(room, visible);
          } catch (e) {
            error(e);
          }
        }
      }, 180);
    }
    const events = [
      [el, 'scroll'],
      [window, 'focus'],
      [window, 'resize'],
      [document, 'visibilitychange'],
    ];
    events.forEach(([n, k]) => n.addEventListener(k, check));
    check();
    return () => {
      clearTimeout(timer);
      events.forEach(([n, k]) => n.removeEventListener(k, check));
    };
  }, [pendingViews, x.id, u.modal, u.composerExpanded, u.mobile]);
  return unreadIds;
}
export function Flow() {
  const letters = useLetters();
  useLayoutEffect(() => {
    if (letters.length && !down) bottom();
  }, [letters.length]);
  const ref = useRef(),
    [limit, expand] = useState(u.anchor ? Infinity : u['limit' + x.id] || 24),
    [down, show] = useState(false);
  const list = x.messages.slice(-limit),
    pin = x.messages.findLast((m) => m.pin && canSee(m, s.me));
  useLayoutEffect(() => {
    const el = ref.current;
    const align = () => {
      if (!el.clientHeight) return;
      if (u.anchor) jump(u.anchor);
      else if (u.scroll[x.id] == null || u.bottom?.[x.id])
        el.scrollTop = el.scrollHeight;
      else el.scrollTop = u.scroll[x.id];
    };
    align();
    const ro = new ResizeObserver(() => {
      if (el.clientHeight && (u.bottom?.[x.id] ?? true) && !u.anchor)
        el.scrollTop = el.scrollHeight;
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const unreadIds = useViewed(ref, list);
  const receiptLayout = list
    .filter((m) => m.readByPeer)
    .map((m) => m.id)
    .join(',');
  useLayoutEffect(() => {
    if (!u.anchor && (u.bottom?.[x.id] ?? true)) bottom();
  }, [receiptLayout]);
  const last = useRef(list.at(-1)?.id);
  useLayoutEffect(() => {
    if (last.current !== list.at(-1)?.id && !down) bottom();
    last.current = list.at(-1)?.id;
  }, [list.length, list.at(-1)?.id]);
  return (
    <>
      {u.selected ? (
        <Selection send={send} loaded={list} />
      ) : (
        pin && (
          <button
            className="bar compactPinnedMessage"
            onClick={() => {
              expand(Infinity);
              requestAnimationFrame(() => jump(pin.id));
            }}
          >
            <I n="pin" />
            <span className="cut">{pin.text}</span>
          </button>
        )
      )}
      <div className="flex" data-scroller="">
        <div
          ref={ref}
          className="flow scroll flex"
          data-selecting={u.selected ? 'true' : undefined}
          onScroll={(e) => {
            const a = e.currentTarget;
            if (!a.clientHeight) return;
            u.scroll[x.id] = a.scrollTop;
            (u.bottom ??= {})[x.id] =
              a.scrollHeight - a.scrollTop - a.clientHeight < 12;
            show(a.scrollHeight - a.scrollTop - a.clientHeight > 100);
          }}
        >
          {list.length < x.messages.length && (
            <button
              className="date action"
              onClick={() => {
                const el = ref.current,
                  h = el.scrollHeight;
                expand((u['limit' + x.id] = limit + 30));
                requestAnimationFrame(
                  () => (el.scrollTop += el.scrollHeight - h),
                );
              }}
            >
              {L('較早的訊息|Earlier messages')}
            </button>
          )}
          {!list.length && (
            <p className="date">{L('還沒有訊息|No messages yet')}</p>
          )}
          {list.map((m, i) => (
            <React.Fragment key={m.id}>
              {m.unreadHere && unreadIds[0] === m.id ? (
                <small className="accent date">{L('未讀訊息|Unread')}</small>
              ) : null}
              <Message m={m} prev={list[i - 1]} />
            </React.Fragment>
          ))}
          {letters.map((m) => (
            <Letter key={m.id} m={m} />
          ))}
        </div>
      </div>
      {down && (
        <button className="bar" onClick={bottom}>
          <I n="arrow-down" z={16} />
          {L('回到最新|Latest')}
        </button>
      )}
    </>
  );
}
export function disclosure() {
  const r = x.id,
    ack = x.canWrite;
  let shown;
  const show = () => {
    shown = client.owner.getSnapshot().consent.disclosure;
    return (
      r === x?.id &&
      dialog(
        '半公開大群|Semi-public group',
        <>
          <p>
            因群成員規模或已公佈的管理員政策，本群已轉為【不可被公開搜尋的半公開模式】。外部使用者仍無法透過公開搜尋找到本群；未獲邀請或批准者不得加入。但伺服器將接管新訊息的加密與路由管理，可存取轉換後的訊息內容。畫面同時顯示已簽轉換事件的確切原因（member_cap_exceeded
            或 admin_policy）。你是否知情並接受在此模式下繼續參與？
          </p>
          <p lang="en">
            This group has changed from multi-party end-to-end encryption to
            unlisted semi-public operation because of group size or published
            administrator policy. It is not publicly searchable and remains
            invitation/approval-only. The server manages encryption and routing
            and can read new message content. The signed transition reason is
            displayed as member_cap_exceeded or admin_policy. Do you knowingly
            accept continued participation?
          </p>
          <div className="notice">
            admin_policy · {x.name} · {me.name} · {s.device} ·{' '}
            {
              client.owner.getSnapshot().consent.disclosure
                ?.effectivePrivacyEpoch
            }
          </div>
          {!ack && (
            <>
              <label className="row">
                <input name="readRisk" type="checkbox" required />
                <span>
                  {L(
                    '我已了解伺服器能讀取之後的新訊息。|I understand the server can read new messages.',
                  )}
                </span>
              </label>
              <Row l="維持唯讀|Stay read-only" on={close} />
            </>
          )}
        </>,
        ack ? null : '我已知情並接受，繼續參與',
        ack
          ? null
          : (data) => {
              const current = client.owner.getSnapshot().consent;
              if (
                !data.readRisk ||
                r !== x?.id ||
                !current.requested ||
                current.channel !== r ||
                current.disclosure !== shown
              )
                throw Error('expired');
              return submit('accept', {}, r);
            },
      )
    );
  };
  if (ack) show();
  else
    client.owner.dispatch({ type: 'consent-request', channel: r }).then(show);
}

export function upload(files, r, caption = '', reply) {
  for (const f of files) {
    const o = {
      r,
      op: id(),
      data: { text: f.name, reply, ...(caption ? { caption } : {}) },
      state: 'loading',
      ctrl: new AbortController(),
      file: f,
    };
    caption = '';
    u.out.push(o);
    set({});
    client
      .upload(f, r, o.ctrl.signal)
      .then((a) => {
        Object.assign(o.data, a);
        o.file = null;
        run(o);
      })
      .catch((e) => {
        if (!o.ctrl.signal.aborted) {
          o.state = 'failed';
          error(e);
        }
      });
  }
}
function locate() {
  const r = x.id;
  dialog(
    '分享目前位置|Share current location',
    <p>
      {L(
        '只使用瀏覽器回報的位置，不會持續追蹤。|Use a single browser fix. No continuous tracking.',
      )}
    </p>,
    '允許定位|Request position',
    () => {
      const wait = <p>{L('正在定位…|Locating…')}</p>;
      dialog('位置|Location', wait);
      const live = () => u.modal?.body === wait && x?.id === r;
      const failed = (e) =>
        live() &&
        ask(
          '無法定位|Position unavailable',
          e?.code === 1
            ? '請開啟瀏覽器位置權限。|Enable location permission.'
            : e?.code === 3
              ? '定位逾時。|Location timed out.'
              : '請確認瀏覽器權限和裝置定位設定。|Check browser and device permissions.',
          locate,
          '重試|Retry',
        );
      if (!navigator.geolocation) return failed();
      navigator.geolocation.getCurrentPosition(
        (a) => {
          if (!live()) return;
          if (Date.now() - a.timestamp > 60000) return failed({ code: 3 });
          const c = a.coords,
            text =
              c.latitude.toFixed(5) +
              ', ' +
              c.longitude.toFixed(5) +
              ' · ±' +
              Math.ceil(c.accuracy) +
              ' m · ' +
              stamp(a.timestamp);
          dialog(
            '瀏覽器定位 · 來源未知|Browser fix · Source unknown',
            <>
              <p>{text}</p>
              <p>
                {L(
                  '僅供本機預覽。隔離環境不會傳送或保存實際座標。|Local preview only. Coordinates cannot be saved or shared here.',
                )}
              </p>
            </>,
            '重新定位|Refresh',
            locate,
          );
        },
        failed,
        { timeout: 10000, maximumAge: 0, enableHighAccuracy: true },
      );
    },
  );
}
export function Composer() {
  const f = client.owner.getSnapshot().faults;
  const reason =
    f.release === 'update-required'
      ? '需要更新|Update required'
      : f.release === 'update-rejected'
        ? '更新遭拒|Update rejected'
        : f.policy === 'stale'
          ? '政策過期|Policy expired'
          : f.ssr === 'recovery'
            ? '復原凍結|Recovery freeze'
            : f.ssr === 'hardened'
              ? '等候獨立檢查點|Awaiting independent checkpoint'
              : !s.online
                ? '離線|Offline'
                : '';

  const r = x.id,
    actor = s.me,
    sourceClient = client,
    scope = actor + ':' + r,
    key = 'draft:' + r,
    text = u.edit ? u.edited : (u.overDraft.get(r) ?? p[key] ?? ''),
    enterNewline = p['newline:' + r] ?? p.newline ?? false,
    ref = useRef(),
    file = useRef(),
    rec = useRef(),
    shell = useRef(),
    selection = useRef(null),
    composing = useRef(false),
    compositionEnded = useRef(0),
    previousScope = useRef(scope),
    mounted = useRef(true),
    [expanded, expandEditor] = useState(false),
    [audio, record] = useState(null);
  useEffect(
    () => {
      mounted.current = true;
      return () => {
        mounted.current = false;
        rec.current?.stream.getTracks().forEach((t) => t.stop());
        u.composerExpanded = false;
      };
    },
    [],
  );
  useLayoutEffect(() => {
    if (previousScope.current === scope) return;
    previousScope.current = scope;
    composing.current = false;
    compositionEnded.current = 0;
    selection.current = null;
    const recorder = rec.current;
    if (recorder) {
      recorder.onstop = null;
      recorder.stream.getTracks().forEach((track) => track.stop());
      rec.current = null;
    }
    record(null);
    if (ref.current) {
      ref.current.style.height = '';
      ref.current.scrollTop = 0;
    }
    if (expanded) {
      set({ menu: null, composerExpanded: false });
      expandEditor(false);
    }
  }, [scope]);
  function resizeEditor(open) {
    const editor = ref.current;
    selection.current = editor
      ? [editor.selectionStart, editor.selectionEnd, editor.selectionDirection]
      : null;
    set({ menu: null, composerExpanded: open });
    expandEditor(open);
  }
  useLayoutEffect(() => {
    const panel = shell.current;
    if (expanded && panel?.tagName === 'DIALOG' && !panel.open) panel.showModal();
    const caret = selection.current;
    if (ref.current && caret) {
      ref.current.focus({ preventScroll: true });
      ref.current.setSelectionRange(...caret);
      selection.current = null;
    }
    return () => {
      if (panel?.tagName === 'DIALOG' && panel.open) panel.close();
    };
  }, [expanded]);
  useLayoutEffect(() => {
    if (expanded && !x.canWrite) resizeEditor(false);
  }, [x.canWrite, expanded]);
  async function start() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!ref.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      const media = (rec.current = new MediaRecorder(stream)),
        chunks = [];
      media.ondataavailable = (e) => chunks.push(e.data);
      media.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const f = new File(chunks, ['voice.webm'], { type: media.mimeType });
        record({ f, url: URL.createObjectURL(f) });
      };
      media.start();
      record({});
    } catch {
      toast('無法使用麥克風|Microphone unavailable');
    }
  }
  useLayoutEffect(() => {
    const input = ref.current,
      panel = shell.current;
    if (!input || !panel) return;
    const context = panel.querySelector('.composerContext');
    let measured = '';
    function fit() {
      const viewport = window.visualViewport?.height || window.innerHeight;
      panel.style.setProperty('--composer-limit', viewport / 3 + 'px');
      panel.style.setProperty('--editor-height', viewport + 'px');
      panel.style.setProperty('--editor-top', (window.visualViewport?.offsetTop || 0) + 'px');
      // Hidden mobile panes have no measurable width. Observe their reveal;
      // a new value always gets a fresh measurement, including deleted lines.
      if (!input.clientWidth) return;
      const signature = [input.clientWidth, context?.clientHeight || 0, viewport].join(':');
      if (signature === measured) return;
      measured = signature;
      if (expanded) {
        input.style.height = '100%';
        input.style.overflowY = 'auto';
        return;
      }
      const previousScroll = input.scrollTop;
      // Reset before reading scrollHeight: using the old height prevents
      // shrinking when newlines are removed or a sent draft becomes empty.
      input.style.height = '0px';
      const chrome = 16,
        available = Math.max(40, viewport / 3 - (context?.offsetHeight || 0) - chrome),
        natural = Math.max(40, input.scrollHeight),
        height = Math.min(natural, available);
      input.style.height = height + 'px';
      input.style.overflowY = natural > height + 1 ? 'auto' : 'hidden';
      input.scrollTop = Math.min(previousScroll, Math.max(0, input.scrollHeight - input.clientHeight));
    }
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(input);
    if (context) observer.observe(context);
    window.addEventListener('resize', fit);
    window.visualViewport?.addEventListener('resize', fit);
    window.visualViewport?.addEventListener('scroll', fit);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', fit);
      window.visualViewport?.removeEventListener('resize', fit);
      window.visualViewport?.removeEventListener('scroll', fit);
    };
  }, [r, text, audio, expanded, x.canWrite, u.stage]);
  function change(v) {
    if (u.edit) set({ edited: v });
    else {
      try {
        assertDraft(v);
      } catch {
        u.overDraft.set(r, v);
        set({});
        return;
      }
      u.overDraft.delete(r);
      pref({ [key]: v }).catch(error);
    }
  }
  function afterSend() {
    if (!mounted.current || client !== sourceClient || s.me !== actor || x?.id !== r) return;
    if (ref.current) {
      ref.current.style.height = '';
      ref.current.scrollTop = 0;
    }
    if (expanded) resizeEditor(false);
  }
  async function deliver() {
    if (reason) return toast(L(reason));
    try {
      assertDraft(text);
    } catch {
      return toast('草稿過長，請先縮短內容|Shorten the draft first');
    }
    if (!u.edit && u.drop?.r === r) {
      if (x?.id !== r || !x.canWrite || u.queues.get(r) !== u.drop) return;
      const files = u.drop.files;
      set({ drop: null });
      upload(files, r, text.trim(), u.reply);
      set({ drop: null, reply: null });
      change('');
      afterSend();
      return;
    }
    if (!text.trim()) return;
    if (u.edit) {
      try {
        await submit('edit', { text, id: u.edit });
        if (!mounted.current || client !== sourceClient || s.me !== actor || x?.id !== r) return;
        set({ edit: null });
        afterSend();
      } catch (e) {
        error(e);
      }
      return;
    }
    if (activeMail(x) && !u.reply) {
      const original = client;
      if (
        (await sendMail(text)) &&
        client === original &&
        x?.id === r &&
        p[key] === text &&
        !u.edit
      ) {
        change('');
        afterSend();
      }
      return;
    }
    send({
      text,
      reply: u.reply,
      type: /^https?:\/\//.test(text) ? 'link' : 'text',
    });
    set({ reply: null });
    change('');
    afterSend();
  }
  if (!x.canWrite)
    return (
      <div className="bar">
        <I n="lock-keyhole" z={17} />
        {L(
          x.semi
            ? '確認風險後才能發言|Review required'
            : '目前僅能閱讀|Read only',
        )}
        {x.semi && (
          <button className="action" onClick={disclosure}>
            {L('查看風險|Review')}
          </button>
        )}
      </div>
    );
  const choose = (accept) => {
    file.current.accept = accept;
    file.current.click();
  };
  const Panel = expanded ? 'dialog' : 'div';
  return (
    <Panel
      ref={shell}
      className={'composer composerBounded' + (expanded ? ' composerExpanded' : '')}
      aria-labelledby={expanded ? 'composer-fullscreen-title' : undefined}
      onCancel={expanded ? (e) => { e.preventDefault(); resizeEditor(false); } : undefined}
      onKeyDownCapture={expanded ? (e) => {
        if (e.key !== 'Escape') return;
        e.preventDefault();
        e.stopPropagation();
        if (u.menu) set({ menu: null });
        else resizeEditor(false);
      } : undefined}
    >
      {expanded && (
        <div className="composerEditorHeader">
          <div className="flex">
            <b id="composer-fullscreen-title">{L('全螢幕編輯|Fullscreen editor')}</b>
            <small className="cut">{x.name}</small>
          </div>
          <B n="arrow-left" l="返回聊天 · 保留草稿|Return to chat · Keep draft" on={() => resizeEditor(false)} />
        </div>
      )}
      <div className="composerContext">
      {x.semi ? (
        <div className="notice composerDisclosure">
          下列已揭露伺服器可讀取訊息 / Your messages can be read by the
          disclosed servers · {location.hostname}
        </div>
      ) : null}
      <MailBar />
      {reason && (
        <div className="riskNote" role="status">
          {L(reason)} ·{' '}
          {L(
            '可編輯本機草稿，已暫停傳送。|Local drafts available. Sending paused.',
          )}
        </div>
      )}
      {!u.edit && u.overDraft.has(r) && (
        <div className="riskNote" role="alert">
          {L(
            '超過 8,192 位元組。僅暫留於此分頁，未覆寫原草稿。|Over 8,192 bytes. Kept in this tab only. Saved draft unchanged.',
          )}
        </div>
      )}
      <div className="composerOutbox">
        {u.out
          .filter((o) => o.r === r)
          .map((o) => (
            <div className="bar" key={o.op}>
              <span className="cut">{o.data.text}</span>
              {o.state === 'uncertain' ? (
                <button
                  onClick={async () => {
                    if (!o.op || o.checking) return;
                    o.checking = true;
                    let v;
                    try {
                      v = await client.reconcile(o.op);
                    } catch {
                      v = 'unknown';
                    } finally {
                      o.checking = false;
                    }
                    if (!u.out.includes(o) || o.ctrl?.signal.aborted) return;
                    if (v === 'accepted')
                      set({ out: u.out.filter((a) => a !== o) });
                    else toast('仍待確認|Still unknown');
                  }}
                >
                  {L('結果不明 · 核對原操作|Unknown · Check original')}
                </button>
              ) : o.state === 'failed' ? (
                <button
                  className="danger"
                  disabled={!!reason}
                  onClick={() => {
                    if (o.file) {
                      u.out = u.out.filter((a) => a !== o);
                      upload([o.file], r, o.data.caption, o.data.reply);
                    } else run(o);
                  }}
                >
                  {L('未傳送 · 重試|Failed · Retry')}
                </button>
              ) : (
                <>
                  <span className="spin">
                    <I n="loader-circle" z={15} />
                  </span>
                  {L('正在傳送…|Sending…')}
                </>
              )}
              {o.state !== 'uncertain' && (
                <B
                  n="x"
                  l="取消|Cancel"
                  on={() => {
                    o.ctrl.abort();
                    set({ out: u.out.filter((a) => a !== o) });
                  }}
                />
              )}
            </div>
          ))}
      </div>
      {u.drop?.r === r && !u.edit && <PendingFiles />}
      {(u.reply || u.edit) && (
        <div className="bar">
          <div className="cut">
            {L(u.edit ? '編輯|Editing' : '回覆|Replying')} ·{' '}
            {x.messages.find((m) => m.id === (u.edit || u.reply))?.text}
          </div>
          <B
            n="x"
            l="取消|Cancel"
            on={() => set({ reply: null, edit: null })}
          />
        </div>
      )}
      </div>
      <input
        hidden
        ref={file}
        type="file"
        multiple
        onChange={(e) => {
          stageFiles(e.target.files, r);
          e.target.value = '';
        }}
      />
      {audio ? (
        <div className="bar">
          {audio.url ? (
            <>
              <B n="trash-2" l="刪除|Delete" on={() => record(null)} />
              <audio controls src={audio.url} />
              <B
                n="ec-send"
                l="傳送|Send"
                on={() => {
                  upload([audio.f], r);
                  record(null);
                }}
              />
            </>
          ) : (
            <button className="danger" onClick={() => rec.current.stop()}>
              <I n="circle-stop" />
              {L('停止錄音|Stop recording')}
            </button>
          )}
        </div>
      ) : (
        <div className="line compose">
          {x.semi && <B n="circle-alert" l="查看風險|Review" on={disclosure} />}
          <B
            n="plus"
            l="附件|Attach"
            on={(e) =>
              menu(e, [
                [
                  'images',
                  '相片與影片|Photos & video',
                  () => choose('image/*,video/*'),
                ],
                ['file', '檔案|Files', () => choose('')],
                [
                  'chart-bar',
                  '活動|Activities',
                  () =>
                    dialog(
                      '活動|Activities',
                      <>
                        <Row l="投票|Poll" on={() => activity('poll')} />
                        <Row
                          l="接龍|Sign-up list"
                          on={() => activity('relay')}
                        />
                      </>,
                    ),
                ],
                ['map-pin', '位置|Location', locate],
              ])
            }
          />
          <div className="composerText">
          <textarea
            onPaste={(e) => {
              if (e.clipboardData.files.length) {
                e.preventDefault();
                stageFiles(e.clipboardData.files, r);
              }
            }}
            rows="1"
            ref={ref}
            placeholder={L('輸入訊息|Message')}
            aria-label={L('訊息草稿|Message draft')}
            wrap="soft"
            value={text}
            onChange={(e) => change(e.target.value)}
            onCompositionStart={() => { composing.current = true; }}
            onCompositionEnd={() => { composing.current = false; compositionEnded.current = Date.now(); }}
            onKeyDown={(e) => {
              if (composing.current) return;
              const action = composerKeyAction(e, enterNewline, Date.now() - compositionEnded.current < 180);
              if (action === 'native') return;
              e.preventDefault();
              if (action === 'send') deliver();
              else if (action === 'newline') {
                const editor = e.currentTarget;
                editor.setRangeText('\n', editor.selectionStart, editor.selectionEnd, 'end');
                change(editor.value);
              }
            }}
          />
          {!expanded && <B n="expand" c="composerExpand" l="放大編輯|Expand editor" z={16} on={() => resizeEditor(true)} />}
          </div>
          <B
            n="smile"
            l="表情|Emoji"
            on={(e) => {
              const t = ref.current,
                i = t.selectionStart,
                j = t.selectionEnd;
              emoji(e, (v) => {
                change(text.slice(0, i) + v + text.slice(j));
                requestAnimationFrame(() => {
                  if (t.isConnected) {
                    t.focus();
                    t.setSelectionRange(i + v.length, i + v.length);
                  }
                });
              });
            }}
          />
          {text || u.drop?.r === r ? (
            <B
              n="ec-send"
              c="primary"
              l="傳送|Send"
              disabled={!!reason || (!u.edit && u.overDraft.has(r))}
              on={deliver}
            />
          ) : (
            <B n="mic" l="錄音|Record" disabled={!!reason} on={start} />
          )}
        </div>
      )}
      {expanded && (
        <footer className="composerEditorFooter">
          <span>{L(enterNewline ? 'Ctrl / ⌘ + Enter 傳送 · Enter 換行|Ctrl / ⌘ + Enter sends · Enter adds a line' : 'Enter 傳送 · Ctrl / ⌘ + Enter 換行|Enter sends · Ctrl / ⌘ + Enter adds a line')}</span>
          <small>TEST ONLY · {L('測試環境|Test environment')}</small>
        </footer>
      )}
      {expanded && u.toast && <div className="composerEditorStatus" role="status">{u.toast}</div>}
      {expanded && u.menu && !u.modal && <Pop m={u.menu} />}
    </Panel>
  );
}
