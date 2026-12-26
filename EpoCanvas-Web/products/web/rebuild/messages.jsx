import { Reading } from './reading';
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
  jump, search,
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
  if (x?.id===r) requestAnimationFrame(bottom);
  run(job);
}
async function run(o) {
  const c = (o.ctrl = new AbortController());
  o.state = 'pending';
  o.started = Date.now();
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
    if(job) return jobMenu(e,job);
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
        m.url && ['file', {audio:'播放語音|Play voice message',music:'播放音樂|Play audio',photo:'檢視圖片|View photo',movie:'播放影片|Play video',gif:'檢視動圖|View GIF'}[m.type]||'檔案詳細資料|File details', () => media(m,x.id)],
        m.url && !x.policy.protect && ['download','下載檔案|Download file',()=>{
          const a=document.createElement('a'); a.href=m.url; a.download=m.text||'attachment';a.click();
        }],
        m.caption && !x.policy.protect && ['copy','複製說明|Copy caption',()=>navigator.clipboard.writeText(m.caption).then(()=>toast('已複製|Copied')).catch(error)],
        text && !x.semi && ['search','搜尋此段文字|Search this text',()=>{search(true);set({query:m.text.slice(0,80)});}],
        !x.policy.protect && [
          'copy',
          m.url?'複製檔名|Copy filename':m.type==='link'?'複製連結|Copy link':'複製文字|Copy text',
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
              <MessageFacts room={x.id} id={m.id}/>,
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
    origin = useRef(), end = () => {clearTimeout(timer.current);origin.current=null;};
  useEffect(()=>end,[]);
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
  const job = own && u.out.find(o=>o.r===x.id && o.op===m.id);
  const isPic = !p.hidePictures && ['photo', 'gif'].includes(m.type);
  return (
    <>
      {gone ? (
        record(Math.abs(gone), m.recalled ? m.sender : s.me, !!m.recalled)
      ) : (
        <div
          id={m.id}
          className={'msg ' + mine + (chain ? ' chain' : '')}
          tabIndex={0}
          data-picked={!!u.selected?.includes(m.id)}
          role={u.selected && !job ? 'checkbox' : undefined}
          aria-checked={u.selected && !job ? u.selected.includes(m.id) : undefined}
          aria-label={u.selected ? author.name + ' · ' + (m.text || m.caption || L('訊息|Message')) : undefined}
          onClickCapture={(e) => {
            if (u.skipTap > Date.now()) {
              e.stopPropagation();
              return;
            }
            if (u.selected) {
              if(!e.target.closest('.bubble,.selectionMark') || job)return;
              e.preventDefault();
              e.stopPropagation();
              toggleMessage(m.id);
            }
          }}
          onContextMenu={(e) => {
            if (!e.target.closest('.bubble,.selectionMark') || u.selected || e.nativeEvent.pointerType === 'touch') {
              e.preventDefault();
              return;
            }
            more(e);
          }}
          onKeyDown={(e) => {
            if (u.selected && !job && (e.key === ' ' || e.key === 'Enter')) {
              e.preventDefault();
              e.stopPropagation();
              toggleMessage(m.id);
            } else if (e.key === 'F10' && e.shiftKey) more(e);
          }}
          onPointerDown={e=>{
            end();
            if(e.button!==0 || !e.isPrimary || !e.target.closest('.bubble') || job) return;
            origin.current=[e.clientX,e.clientY];
            const row=e.currentTarget;
            timer.current=setTimeout(()=>{
              if(!row.isConnected || u.modal || u.menu || !origin.current || !canSee(m,s.me))return;
              if(window.getSelection()?.type==='Range')return;
              toggleMessage(m.id);
              u.skipTap=Date.now()+600;
              origin.current.held=true;
            },460);
          }}
          onPointerUp={()=>{if(origin.current?.held)u.skipTap=Date.now()+320;end();}}
          onPointerLeave={end}
          onPointerMove={e=>{
            const point=origin.current;
            if(point && Math.hypot(e.clientX-point[0],e.clientY-point[1])>9)end();
          }}
          onPointerCancel={end}
        >
          {u.selected && !job && (
            <span className="selectionMark" aria-hidden="true">
              <I n={u.selected.includes(m.id) ? 'check' : 'circle'} z={17} />
            </span>
          )}
          <div
            className={
              'bubble ' + (isPic ? 'picture ' : '') + (notice ? 'deleted' : '')
            }
          >
            <div className="messageContent" inert={u.selected?true:undefined}>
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
          {job && <JobState job={job}/>}
          </div>
          {x.canWrite && !job && (
            <div className="quick">
              <B n="smile" l="回應|React" on={react} z={17} />
              <B n="reply" l="回覆|Reply" on={reply} z={17} />
              <B n="ellipsis" l="更多操作|More actions" on={more} z={17} />
            </div>
          )}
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
          {runs(list,unreadIds[0]).map(({items,first,start})=>{
            const own=first.sender===s.me, author=who(first.sender);
            return <React.Fragment key={first.id}>
              {first.id===unreadIds[0] && <small className="accent date">{L('未讀訊息|Unread')}</small>}
              {(!list[start-1]||localDayKey(first.time)!==localDayKey(list[start-1].time))&&
                <h2 className="date">{dayLabel(first.time)}</h2>}
              <div className={'messageRun'+(own?' selfRun':'')} data-avatars={p.avatars}>
                {p.avatars!=='none' && p.avatars!=='reserve' && canSee(first,s.me) &&
                  <button className="sender" aria-label={author.name} onClick={()=>profile(first.sender)}>
                    <Avatar a={author} hidePresence={own} size={32}/>
                  </button>}
                <div className="runBody">{items.map((m,i)=><Message key={m.id} m={m} prev={items[i-1]}/>)}</div>
              </div>
            </React.Fragment>;
          })}
          <WaitingMessages room={x}/>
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
        if (o.ctrl.signal.aborted || !u.out.includes(o)) return;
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
    [canExpand, allowExpand] = useState(false),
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
      allowExpand(input.value.length>0 && natural>viewport/3);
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
  const Panel = 'div';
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
            <b id="composer-fullscreen-title">{x.name}</b>
            <small>{text.length} {L('字|characters')}</small>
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
      {!u.edit && u.overDraft.has(r) && (
        <div className="riskNote" role="alert">
          {L(
            '超過 8,192 位元組。僅暫留於此分頁，未覆寫原草稿。|Over 8,192 bytes. Kept in this tab only. Saved draft unchanged.',
          )}
        </div>
      )}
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
          {expanded && <Reading text={text}/>}
          {!expanded && canExpand && <B n="expand" c="composerExpand" l="放大編輯|Expand editor" z={16} on={() => resizeEditor(true)} />}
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

      {expanded && u.menu && !u.modal && <Pop m={u.menu} />}
    </Panel>
  );
}

function dayLabel(t) {
  const key=localDayKey(t), today=localDayKey(Date.now());
  if (key===today) return L('今天|Today');
  const [y,m,d]=key.split('-');
  return (today.startsWith(y+'-')?'':y+'/')+Number(m)+'/'+Number(d);
}
function runs(list,unread) {
  const result=[];
  list.forEach((m,i)=>{
    const prev=list[i-1];
    if(!prev || m.id===unread || !canSee(prev,s.me) || !canSee(m,s.me)
       || m.sender!==prev.sender || m.time-prev.time>=300000
       || localDayKey(prev.time)!==localDayKey(m.time)) result.push({first:m,start:i,items:[]});
    result.at(-1).items.push(m);
  });
  return result;
}

function MessageFacts({room,id}){
  const a=get(room),m=a?.messages.find(v=>v.id===id&&canSee(v,s.me));
  if(!m) return <p>{L('此訊息已不可用|Message no longer available')}</p>;
  const job=u.out.find(o=>o.r===room&&o.op===id);
  const details=[
    ['建立時間 (UTC)|Created (UTC)',new Date(m.time).toISOString()],
    ['訊息識別碼|Message ID',id],
    ['內容類型|Content type',m.type+(m.edited?L(' · 已編輯| · Edited'):'')],
    [m.url?'檔案大小|File size':'文字大小|Text size',m.url?(m.bytes?m.bytes+' B':L('未提供|Unavailable')):new TextEncoder().encode(m.text).length+' B · UTF-8'],
    ['引用來源|Reply to',a.messages.some(v=>v.id===m.reply&&canSee(v,s.me))?m.reply:''],
    ['複製與轉寄|Copy & forward',L(a.policy.protect?'受到限制|Restricted':'未限制|Unrestricted')],
    ['來源主機|Link host',m.type==='link'?safeHost(m.text):''],
  ];
  return <section className="facts">
    <div className="factAuthor"><Avatar a={who(m.sender)} hidePresence size={44}/><div><strong>{who(m.sender).name}</strong><small>{a.name===who(m.sender).name?m.sender:a.name}</small></div></div>
    <dl>{details.filter(([,v])=>v).map(([k,v])=><React.Fragment key={k}><dt>{L(k)}</dt><dd>{v}</dd></React.Fragment>)}</dl>
    <div className="factPolicy"><I n="shield-alert"/><div>
      <b>{L(a.semi?'已揭露的伺服器可讀取內容|Disclosed servers can read this':'未提供此訊息的獨立驗證證明|No independent proof for this message')}</b>
      {job?<p>{L('仍在核對送出結果|Submission not yet confirmed')}</p>:m.acceptedLocally&&s.coverEditing?<p>{L('本機隔離服務已接納|Accepted by local test service')}</p>:null}
      {m.sender===s.me&&<ReceiptNote room={room} id={id}/>}
    </div></div>
  </section>;
}
function safeHost(value){try{return new URL(value.split(/\s/)[0]).hostname}catch{return ''}}

function removeJob(job,label){
  set({out:u.out.filter(o=>o!==job)});
  toast(label);
}
async function reconcileJob(job){
  if(job.checking)return;
  job.checking=true;
  try{
    const result=await client.reconcile(job.op);
    if(!u.out.includes(job))return;
    if(result==='accepted')removeJob(job,'已確認接納|Acceptance confirmed');
    else if(result==='absent'&&job.ctrl.signal.aborted)removeJob(job,'未接納，已取消|Not accepted. Cancelled');
    else toast('尚未確認，請稍後再查|Unconfirmed. Check again later');
  }catch(e){error(e)}finally{job.checking=false}
}
function stopJob(o,discard) {
  const accepted=()=>get(o.r)?.messages.find(m=>m.id===o.op&&m.sender===s.me&&canSee(m,s.me));
  const finish=async()=>{
    if(!u.out.includes(o))return toast('狀態已更新，請檢查訊息|State changed. Check the message');
    const failed=o.state==='failed',loading=o.state==='loading';
    o.ctrl.abort();
    if(!failed&&!loading){
      const result=accepted()?'accepted':await client.reconcile(o.op).catch(()=>'unknown');
      if(!u.out.includes(o))return;
      if(result==='accepted'&&accepted()){
        try {
          await submit('recall',{id:o.op},o.r);
          if(discard && s.coverEditing)await pref({hidden:[...new Set([...(p.hidden||[]),o.op])]});
          return removeJob(o,discard?'已撤回並從本機移除|Recalled and removed locally':'已撤回，對方可能已看過|Recalled. It may have been seen');
        }catch(e){removeJob(o,'撤回未確認，請檢查原訊息|Recall unconfirmed. Check original message');return;}
      }
      if(result!=='absent'){o.state='uncertain';set({});return toast('取消結果待核對|Cancellation unconfirmed');}
    }
    if(discard) return removeJob(o,'已移除待送訊息|Pending message removed');
    o.state='cancelled';set({});toast('已取消傳送，可重新送出|Cancelled. You can resend');
  };
  if(accepted() || discard || o.state==='uncertain')return ask(discard?'刪除待送訊息？|Delete pending message?':'取消傳送？|Cancel sending?',
    '如已接納，將嘗試撤回。對方可能已看過或下載。|Accepted messages will be recalled if possible. Recipients may already have seen or saved them.',finish,discard?'刪除|Delete':'取消傳送|Cancel send',true);
  return finish();
}
function resend(o){
  if(!u.out.includes(o)||!get(o.r)?.canWrite||!s.online)return;
  if(o.file){u.out=u.out.filter(j=>j!==o);upload([o.file],o.r,o.data.caption,o.data.reply);}
  else run(o);
}
function jobMenu(e,o){
  const inactive=['failed','cancelled'].includes(o.state);
  menu(e,[
    o.state==='uncertain'&&['search','核對原操作|Check original operation',()=>reconcileJob(o)],
    inactive&&['send','重新送出|Resend',()=>resend(o)],
    !inactive&&['x','取消傳送|Cancel sending',()=>stopJob(o,false)],
    ['trash-2',inactive?'刪除|Delete':'取消並刪除|Cancel and delete',()=>stopJob(o,true),true]
  ]);
  if(u.menu) Object.assign(u.menu,{job:o,jobState:o.state});
}
export function JobState({job:o}){
  const failed=o.state==='failed', cancelled=o.state==='cancelled', unknown=o.state==='uncertain';
  return <div className={'job '+o.state} onContextMenu={e=>{e.stopPropagation();jobMenu(e,o)}}>
    <button className="jobAction" onClick={e=>failed||cancelled?resend(o):unknown?reconcileJob(o):jobMenu(e,o)}>
      <I n={failed?'circle-alert':cancelled?'x':'clock'} z={16}/>
      <span>{L(failed?'未傳送 · 重試|Failed · Retry':cancelled?'已取消 · 重新送出|Cancelled · Resend':unknown?'結果不明 · 核對原操作|Unknown · Check original':o.state==='loading'?'正在準備檔案|Preparing file':'等候送出回應|Awaiting confirmation')}</span>
    </button>
    <B n="ellipsis" z={16} l="傳送選項|Sending options" on={e=>jobMenu(e,o)}/>
    {!failed&&!cancelled&&!unknown&&<span className="pendingTrack" role="progressbar" aria-label={L('等待確認|Awaiting confirmation')}/>}
  </div>
}
export function WaitingMessages({room}){
  if(!room.canWrite)return null;
  return u.out.filter(o=>o.r===room.id&&!room.messages.some(m=>m.id===o.op)).map(o=>
    <div key={o.op} className="msg mine temporary">
      <div className="bubble" onContextMenu={e=>jobMenu(e,o)}>{o.data.text}
        {o.data.caption&&<p>{o.data.caption}</p>}<JobState job={o}/>
      </div>
    </div>);
}
