import { delivery } from './delivery';
import { useInbox } from './mail';
import React, { useEffect, useState, useRef, useLayoutEffect } from 'react';
import {
  client,
  s,
  u,
  p,
  x,
  me,
  who,
  get,
  set,
  L,
  Avatar,
  I,
  B,
  Row,
  menu,
  dialog,
  input,
  ask,
  pref,
  go,
  back,
  search,
  clearQuery,
  profile,
  settings,
  submit,
  status,
  time,
  up,
  close,
  toast,
  error,
} from './ui';
import { localClockTime } from '../../../shared/presentation/local-time';
import { canSee } from './port';
import { Dock } from './calls';
const scopes = {
  '': '全部|All',
  chat: '私聊|Chats',
  room: 'Room',
  group: 'Group',
  space: 'Space',
  channel: 'Channel',
};
const kinds = {
  '': '所有內容|All content',
  text: '文字|Text',
  photo: '圖片|Images',
  movie: '影片|Video',
  file: '檔案|Files',
  link: '連結|Links',
  music: '音樂|Music',
  audio: '語音|Voice',
  gif: '動圖|GIF',
  location: '位置|Place',
  poll: '投票|Poll',
  relay: '接龍|List',
};
export function path(a) {
  return [get(a.group)?.name, a.space, a.name].filter(Boolean).join(' / ');
}
export function openObject(a) {
  if (a.kind === 'group') {
    if (!x?.group && x?.kind !== 'group') u.beforeGroup = u.current;
    set({
      directory: a.id,
      mobile: 'nav',
      search: false,
      menu: null,
      listScope: '',
    });
  } else go(a.id);
}
function newItem() {
  const create = (kind, l) =>
    dialog(l, input('名稱|Name', 'name'), '建立|Create', async (d) =>
      go(await submit('create', { kind, name: d.name.trim() || 'New' })),
    );
  dialog(
    '新增對話|New conversation',
    <>
      <Row
        n="user-round"
        l="私聊|Private chat"
        on={() =>
          dialog(
            '選擇聯絡人|Choose a contact',
            s.list
              .filter((a) => a.kind === 'chat')
              .map((a) => <Row key={a.id} l={a.name} on={() => go(a.id)} />),
          )
        }
      />
      <Row
        n="room"
        l="建立 Room|Create Room"
        on={() => create('room', '建立 Room|Create Room')}
      />
      <Row
        n="link"
        l="使用邀請碼加入|Join by invitation"
        on={() =>
          dialog(
            '加入|Join',
            input('邀請碼|Invite code', 'code'),
            '加入|Join',
            async (d) => {
              let k = await submit('join', d);
              if (k === 'pending') toast('等待審核|Awaiting review');
              else go(k);
            },
          )
        }
      />
      <Row
        n="blocks"
        l="建立 Group|Create Group"
        on={() => create('group', '建立 Group|Create Group')}
      />
      <Row
        n="contact"
        l="聯絡人與申請|Contact requests"
        on={() => settings('self', 'contacts')}
      />
    </>,
  );
}
export function tagged(t, a) {
  return (
    !a.group && (t.auto ? !t.excluded?.includes(a.id) : t.items.includes(a.id))
  );
}
export function tags() {
  const all = p.tags || [];
  const edit = (t, i) =>
    dialog(
      '編輯標籤|Edit tag',
      <>
        {input('標籤名稱|Name', 'name', t.name)}
        <label className="row">
          <input name="auto" type="checkbox" defaultChecked={t.auto} />
          {L('自動加入新對話|Include new conversations')}
        </label>
        {s.list
          .filter((x) => !x.group)
          .map((x) => (
            <label className="row" key={x.id}>
              <input
                type="checkbox"
                name="member"
                value={x.id}
                defaultChecked={tagged(t, x)}
              />
              {x.name}
            </label>
          ))}
      </>,
      '儲存|Save',
      async (d, f) => {
        if (
          !d.name.trim() ||
          all.some((a, j) => a.name === d.name.trim() && i !== j)
        ) {
          toast('請輸入不同的名稱|Choose a unique name');
          return false;
        }
        const a = [...all];
        const items = new FormData(f).getAll('member');
        a[i] = {
          name: d.name.trim(),
          items,
          auto: !!d.auto,
          excluded: s.list
            .filter((a) => !a.group && !items.includes(a.id))
            .map((a) => a.id),
        };
        u.tag = '';
        await pref({ tags: a });
        tags();
      },
    );
  dialog(
    '管理標籤|Manage tags',
    <>
      {all.map((t, i) => (
        <Row l={t.name} key={t.name}>
          <B n="pencil" l="編輯|Edit" on={() => edit(t, i)} />
          {i > 0 && (
            <B
              n="arrow-up"
              l="上移|Move up"
              on={async () => {
                await pref({ tags: up(all, i) });
                tags();
              }}
            />
          )}
          <B
            n="trash-2"
            l="刪除|Delete"
            on={() =>
              ask(
                '刪除標籤|Delete tag',
                '對話會保留。|Conversations are kept.',
                () => {
                  u.tag = '';
                  return pref({ tags: all.filter((a) => a !== t) });
                },
                '刪除|Delete',
                true,
              )
            }
          />
        </Row>
      ))}
      <Row
        n="plus"
        l="新增標籤|New tag"
        on={() => edit({ items: [] }, all.length)}
      />
    </>,
  );
}
function Scope() {
  const active = u.search ? u.scope : u.listScope || '';
  return (
    <button
      className="scope"
      aria-haspopup="menu"
      onClick={(e) =>
        menu(
          e,
          Object.entries(scopes).map(([k, l]) => [
            active === k
              ? 'check'
              : {
                  chat: 'user-round',
                  room: 'room',
                  group: 'blocks',
                  space: 'space',
                  channel: 'channel',
                }[k] || 'inbox',
            l,
            () => {
              if (!u.search) return set({ listScope: k, listAt: 0 });
              set({
                scope: k,
                source: '',
                resultsAt: 0,
                page: 1,
                ...(k === 'space' || k === 'group'
                  ? { kind: '', day: '' }
                  : {}),
              });
              requestAnimationFrame(() =>
                document.querySelector('.find input')?.focus(),
              );
            },
          ]),
        )
      }
    >
      {L(scopes[active])}
      <I n="chevron-down" z={13} />
    </button>
  );
}
function dayLabel(d) {
  return (
    d.slice(0, 4) === String(new Date().getFullYear())
      ? d.slice(5).split('-').map(Number).join('/')
      : d
  ).replaceAll('-', '/');
}
const hidden = (a) => a.semi || delivery(p,s.me,a).hidden;
function latest(a, space) {
  const list =
    a.kind === 'group'
      ? s.list.filter((c) => c.group === a.id)
      : space
        ? s.list.filter((c) => c.group === a.group && c.space === space)
        : [a];
  return list
    .flatMap((c) =>
      hidden(c) ? [] : c.messages.filter((m) => canSee(m, s.me)),
    )
    .sort((a, b) => b.time - a.time)[0];
}
// Only projected history and explicit visits in this unlocked session.
function recentObjects() {
  const q = u.scope || get(u.source)?.kind;
  let rows = objectRows(q).filter(({ a }) => !u.source || a.id === u.source);
  return rows
    .map(({ a, space }) => ({
      resource: a.id,
      space,
      at: Math.max(u.visits?.get(a.id) || 0, latest(a, space)?.time || 0),
    }))
    .filter((h) => h.at > 0)
    .sort((a, b) => b.at - a.at)
    .slice(0, 5);
}
function objectRows(q) {
  const seen = new Set();
  return s.list.flatMap((a) => {
    if (q === 'space') {
      if (!a.space || !get(a.group)) return [];
      const k = JSON.stringify([a.group, a.space]);
      if (seen.has(k)) return [];
      seen.add(k);
      return [{ a, space: a.space }];
    }
    return (q ? a.kind === q : !a.group) ? [{ a }] : [];
  });
}
function Match({ value = '' }) {
  const needle = u.query.trim(),
    idx = value.toLocaleLowerCase().indexOf(needle.toLocaleLowerCase());
  if (!needle || idx < 0) return value;
  const begin = Math.max(0, idx - 6);
  return (
    <>
      {begin > 0 ? '…' : ''}
      {value.slice(begin, idx)}
      <mark>{value.slice(idx, idx + needle.length)}</mark>
      {value.slice(idx + needle.length)}
    </>
  );
}
function Results() {
  const [hits, show] = useState(null),
    ref = useRef();
  useEffect(() => {
    const c = new AbortController();
    if (u.page === 1) show(null);
    if (!u.query.trim() && !u.kind) {
      show(recentObjects());
      return () => c.abort();
    }
    client
      .search(u.query.trim(), u.scope, u.kind, u.source, '', u.page, c.signal)
      .then((h) => {
        if (!c.signal.aborted) show(h);
      })
      .catch((e) => {
        if (!c.signal.aborted) {
          error(e);
          show([]);
        }
      });
    return () => c.abort();
  }, [
    u.query,
    u.scope,
    u.kind,
    u.source,
    u.day,
    u.page,
    s.me,
    JSON.stringify(Object.entries(p).filter(([k]) => k.startsWith('hide:'))),
    s.list
      .map(
        (a) =>
          a.id +
          a.name + a.discoverable +
          a.messages
            .map(
              (m) =>
                m.id + m.text + m.caption + !!m.recalled + !!m.deleted?.[s.me],
            )
            .join(),
      )
      .join(),
  ]);
  useLayoutEffect(() => {
    if (hits) ref.current.scrollTop = u.resultsAt || 0;
  }, [hits]);
  const filter = (patch) => set({ resultsAt: 0, page: 1, ...patch });
  const empty = !u.query.trim() && !u.kind;
  const token = JSON.stringify([u.query, u.kind, u.source, u.scope]);
  const [expanded, expand] = useState('');
  const limit = !u.query.trim() && u.kind && expanded !== token;
  const rows = limit ? hits?.slice(0, 5) : hits;
  const days = [
    ...new Set(
      (rows || []).flatMap((h) => {
        const m = get(h.resource)?.messages.find((m) => m.id === h.anchor);
        return m && canSee(m, s.me)
          ? [new Date(m.time).toLocaleDateString('sv-SE')]
          : [];
      }),
    ),
  ];
  let prior = '';
  const [here, activeDay] = useState('');
  function track() {
    const el = ref.current;
    if (!el) return;
    let found = '';
    for (const h of el.querySelectorAll('[data-date]')) {
      if (h.getBoundingClientRect().top > el.getBoundingClientRect().top + 34)
        break;
      found = h.dataset.date;
    }
    activeDay(found);
  }
  useLayoutEffect(track, [hits, expanded]);
  function jumpDate(d) {
    const el = ref.current,
      h = el.querySelector('[data-date="' + d + '"]');
    if (h) {
      el.scrollTop +=
        h.getBoundingClientRect().top - el.getBoundingClientRect().top;
      activeDay(d);
    }
  }
  return (
    <>
      <div
        className="choices fine"
        onFocus={(e) =>
          e.target.scrollIntoView({ inline: 'nearest', block: 'nearest' })
        }
      >
        {Object.entries(kinds).map(([k, l]) => (
          <button
            key={k}
            className={u.kind === k ? 'selected' : ''}
            onClick={() =>
              filter({
                kind: k,
                ...(k && ['space', 'group'].includes(u.scope)
                  ? { scope: '' }
                  : {}),
              })
            }
          >
            {L(l)}
          </button>
        ))}
      </div>
      {u.source && (
        <button className="row" onClick={() => filter({ source: '' })}>
          {get(u.source)?.name}
          <I n="x" />
        </button>
      )}
      {days.length > 1 && (
        <details key={token} className="jumpDays">
          <summary>
            {L('日期索引|Date index')} · {days.length}
          </summary>
          <div>
            {days.map((d) => (
              <button
                key={d}
                aria-current={here === d ? 'date' : undefined}
                onClick={() => jumpDate(d)}
              >
                {dayLabel(d)}
              </button>
            ))}
          </div>
        </details>
      )}
      <div className="flex trackArea" data-scroller="">
        <div
          ref={ref}
          className="scroll flex results"
          onScroll={(e) => {
            if (hits) {
              u.resultsAt = e.currentTarget.scrollTop;
              track();
            }
          }}
        >
          {hits?.length > 0 && (empty || !hits[0].anchor) && (
            <h4>
              {empty ? L('最近聯絡|Recent') : L('相符對象|Conversations')}
            </h4>
          )}
          {!hits ? (
            '…'
          ) : !hits.length ? (
            <p className="noMatch">
              {L(
                empty
                  ? '目前範圍沒有最近聯絡|No recent conversations here'
                  : '找不到相符項目|No matches',
              )}
            </p>
          ) : (
            rows.map(({ resource, anchor, space }) => {
              const a = get(resource),
                m = a?.messages.find((m) => m.id === anchor);
              if (!a || (anchor && (!m || !canSee(m, s.me)))) return null;
              const preview = m || latest(a, space);
              const date = m
                ? new Date(m.time).toLocaleDateString('sv-SE')
                : '';
              const divider = date && prior !== date;
              prior = date;
              return (
                <React.Fragment key={JSON.stringify([resource, anchor, space])}>
                  {divider && (
                    <h2 data-date={date}>
                      <time dateTime={date}>{dayLabel(date)}</time>
                    </h2>
                  )}
                  <button
                    className="row"
                    onClick={() => {
                      if (a.kind === 'group' && !anchor) return openObject(a);
                      if (space) u.fold[a.group + space] = false;
                      go(space ? a.group : resource, anchor, true);
                      if (space) set({ mobile: 'body', focusSpace: space });
                    }}
                  >
                    <Avatar
                      a={space ? get(a.group) : a}
                      size={36}
                      hidePresence
                    />
                    <span className="flex">
                      <span className="line matchTop">
                        <b className="cut">
                          <I
                            n={
                              space
                                ? 'space'
                                : {
                                    chat: 'user-round',
                                    room: 'room',
                                    group: 'blocks',
                                    channel: 'channel',
                                  }[a.kind]
                            }
                            z={15}
                          />
                          <span className="cut">
                            <Match value={space || a.name} />
                          </span>
                        </b>
                        {preview && (
                          <small>
                            {m
                              ? localClockTime(preview.time)
                              : time(preview.time)}
                          </small>
                        )}
                      </span>
                      <span className="cut resultLine">
                        {space ? (
                          get(a.group)?.name
                        ) : !preview || hidden(a) ? (
                          L(scopes[a.kind])
                        ) : (
                          <>
                            {(a.kind !== 'chat' || preview.sender === s.me) &&
                              (preview.sender === s.me
                                ? L('我|Me')
                                : who(preview.sender).name) + ' · '}
                            <Match
                              value={[preview.text, preview.caption]
                                .filter(Boolean)
                                .join(' · ')}
                            />
                          </>
                        )}
                      </span>
                      {a.group && !space && (
                        <small className="cut">{path(a)}</small>
                      )}
                    </span>
                  </button>
                </React.Fragment>
              );
            })
          )}
          {limit && hits?.length > 5 && (
            <button className="moreDays" onClick={() => expand(token)}>
              {L('展開所有日期|Show all dates')} · {hits.length}
              {hits.length === u.page * 30 ? '+' : ''}
            </button>
          )}
          {!limit && hits?.length === u.page * 30 && (
            <button onClick={() => set({ page: u.page + 1 })}>
              {L('更多結果|More')}
            </button>
          )}
        </div>
        {days.length > 1 && (
          <div className="dayRail" aria-label={L('依日期定位|Jump by date')}>
            {days.map((d) => (
              <button
                key={d}
                type="button"
                aria-label={d}
                aria-current={here === d ? 'date' : undefined}
                onClick={() => jumpDate(d)}
              >
                <span>{dayLabel(d)}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
export function listMenu(e, a) {
  const actions = [
    ['pins', 'pin', '置頂|Pin', '取消置頂|Unpin'],
    ['muted', 'bell-off', '靜音|Mute', '開啟通知|Unmute'],
    ['archived', 'archive', '封存|Archive', '移回清單|Unarchive'],
  ];
  menu(e, [
    ...actions.map(([k, n, l, f]) => {
      const ar = p[k] || [],
        inList =
          ar.includes(a.id) ||
          (k === 'muted' &&
            delivery(p,s.me,a).mode==='none');
      return [
        n,
        inList ? f : l,
        () =>
          pref({
            ...(k === 'muted'
              ? { ['notice:' + a.id]: inList ? 'all' : 'none' }
              : {}),
            [k]: inList ? ar.filter((v) => v !== a.id) : [...ar, a.id],
          }),
      ];
    }),
    ['settings', '設定|Settings', () => settings(a.id)],
  ]);
}
function Conversations({ group }) {
  const inbox = useInbox();
  const compact = !!group,
    tag = p.tags?.find((a) => a.name === u.tag);
  const scope = u.listScope || '';
  const list = inbox.filter(
    (a) =>
      !a.group &&
      (!scope || a.kind === scope) &&
      (p.archived || []).includes(a.id) === !!u.archived &&
      (!tag || tagged(tag, a)) &&
      (!u.onlyDrafts || !!p['draft:' + a.id]?.trim()) &&
      (!u.unread || a.unread),
  );
  const ref = useRef();
  useLayoutEffect(() => {
    ref.current.scrollTop = u.listAt || 0;
  }, [compact, u.tag, u.archived, scope, u.unread, u.onlyDrafts]);
  const arch = inbox.filter(
    (a) =>
      !a.group && (!scope || a.kind === scope) && p.archived?.includes(a.id),
  );
  if (scope === 'space' || scope === 'channel') {
    const items = objectRows(scope).filter(
      ({ a }) =>
        (!u.onlyDrafts || !!p['draft:' + a.id]?.trim()) &&
        (!u.unread || a.unread) &&
        (!tag || tagged(tag, get(a.group) || a)),
    );
    return (
      <div
        className={'scroll flex ' + (compact ? 'rail' : 'normal')}
        ref={ref}
        onScroll={(e) => (u.listAt = e.currentTarget.scrollTop)}
      >
        {items.map(({ a, space }) => {
          const g = get(a.group);
          if (!g && space) return null;
          const name = space || a.name,
            info = space
              ? g.name
              : g
                ? [g.name, a.space].filter(Boolean).join(' / ')
                : L('獨立頻道|Independent channel');
          return (
            <button
              className={
                'thread ' + (!space && a.id === u.current ? 'selected' : '')
              }
              title={info + ' / ' + name}
              key={a.id}
              onClick={() => {
                if (space) {
                  u.fold[a.group + space] = false;
                  go(a.group);
                  set({ mobile: 'body', focusSpace: space });
                } else go(a.id);
              }}
            >
              <span className="avatar group">
                <I n={space ? 'space' : 'channel'} />
              </span>
              {!compact && (
                <span className="flex">
                  <b className="cut">{name}</b>
                  <small className="cut">{info}</small>
                </span>
              )}
            </button>
          );
        })}
        {!items.length && <p>{L('沒有項目|No items')}</p>}
      </div>
    );
  }
  const rows = list
    .sort(
      (a, b) => Number(p.pins?.includes(b.id)) - Number(p.pins?.includes(a.id)),
    )
    .map((a) => {
      const active = (compact ? group.id : u.current) === a.id,
        pinned = p.pins?.includes(a.id),
        muted = delivery(p,s.me,a).mode==='none';
      const recent =
        a.kind === 'group'
          ? s.list
              .filter((c) => c.group === a.id && c.messages.length)
              .sort(
                (a, b) => b.messages.at(-1).time - a.messages.at(-1).time,
              )[0]
          : a;
      const m = recent?.messages.findLast((m) => canSee(m, s.me)),
        draft = p['draft:' + a.id],
        failed = u.out.some((o) => o.r === a.id && o.state === 'failed');
      return (
        <button
          className={'thread ' + (active ? 'selected' : '')}
          key={a.id}
          onClick={() => openObject(a)}
          onContextMenu={(e) => listMenu(e, a)}
          title={a.name}
          aria-current={active}
        >
          {active && <span className="selectionStripe" aria-hidden />}
          <Avatar a={a} />
          {!compact && (
            <span className="flex">
              <span className="line">
                {a.kind === 'chat' ? (
                  <I n="user-round" z={14} />
                ) : a.kind === 'room' ? (
                  <I n="room" z={15} />
                ) : null}
                <b
                  className="cut"
                  style={{ fontWeight: a.unread || active ? 700 : 500 }}
                >
                  {a.name} {a.emoji}
                </b>
                <small>{m && time(m.time)}</small>
              </span>
              <span className="line">
                {failed && (
                  <span className="danger">
                    <I n="circle-alert" z={15} />
                  </span>
                )}
                <small className={'cut ' + (draft ? 'accent' : '')}>
                  {hidden(a) || (recent && hidden(recent))
                    ? L('已隱藏預覽|Preview hidden')
                    : draft
                      ? L('草稿 · |Draft · ') + draft
                      : (recent !== a && recent ? recent.name + ' · ' : '') +
                        (m?.text || a.bio || '')}
                </small>
                {muted && <I n="bell-off" z={14} />}
                {pinned && <I n="pin" z={14} />}
                {a.unread > 0 && (
                  <strong className={muted ? 'muted' : ''}>{a.unread}</strong>
                )}
              </span>
            </span>
          )}
          {compact && a.unread > 0 && <strong>{a.unread}</strong>}
        </button>
      );
    });
  return (
    <div
      className={'scroll flex ' + (compact ? 'rail' : 'normal')}
      ref={ref}
      onScroll={(e) => {
        if (!u.search) u.listAt = e.currentTarget.scrollTop;
      }}
    >
      {(u.archived ||
        (!u.tag && !u.unread && !u.onlyDrafts && arch.length > 0)) && (
        <button
          className="thread archiveItem"
          title={L(
            u.archived ? '回到對話|Back to chats' : '封存的對話|Archived chats',
          )}
          onClick={() =>
            set({
              archived: !u.archived,
              listAt: 0,
              tag: '',
              unread: false,
              onlyDrafts: false,
            })
          }
        >
          <span className="avatar">
            <I n={u.archived ? 'arrow-left' : 'archive'} />
          </span>
          {!compact && (
            <span className="cut">
              {L(
                u.archived
                  ? '回到對話|Back to chats'
                  : '封存的對話|Archived chats',
              )}
              <small className="cut">
                {arch.map((a) => a.name).join('、')}
              </small>
            </span>
          )}
          {!u.archived && arch.some((a) => a.unread > 0) && (
            <strong className="muted">
              {arch.reduce((sum, a) => sum + a.unread, 0)}
            </strong>
          )}
        </button>
      )}
      {rows}
      {!rows.length && !compact && <p>{L('沒有對話|No conversations')}</p>}
    </div>
  );
}
export function Channels({ group }) {
  const order = group.policy.order || [],
    list = s.list
      .filter((a) => a.group === group.id)
      .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  return (
    <div className="flex scroll channels">
      <div className="line">
        <B
          n="arrow-left"
          l="回到列表|All chats"
          on={() => {
            set({
              directory: false,
              mobile: 'nav',
              listScope: u.restoreScope || '',
              restoreScope: '',
            });
          }}
        />
        <button className="cut" onClick={() => go(group.id)}>
          {group.name}
        </button>
        <B
          n="ellipsis"
          l="組織選單|Group menu"
          on={(e) =>
            menu(e, [
              ['blocks', '組織首頁|Overview', () => go(group.id)],
              ['settings', '組織設定|Group settings', () => settings(group.id)],
            ])
          }
        />
      </div>
      {s.directory
        ?.filter((entry) => entry.group === group.id)
        .map((entry) => (
          <details className="listedChannel" key={entry.name}>
            <summary>
              <I n="lock-keyhole" z={15} /> {entry.name}{' '}
              <small>{L('未加入|Not joined')}</small>
            </summary>
            <p>
              {L(
                '需另取得頻道成員資格。成員與訊息不公開。|Separate membership required. Members and messages are private.',
              )}
            </p>
          </details>
        ))}
      {[...new Set(list.map((a) => a.space))].map((name) => {
        const key = group.id + name;
        return (
          <section key={name}>
            <div className="spaceLine">
              <button
                aria-expanded={!u.fold[key]}
                aria-label={L('展開或收合|Toggle') + ' ' + name}
                onClick={() =>
                  set({ fold: { ...u.fold, [key]: !u.fold[key] } })
                }
              >
                <I n={u.fold[key] ? 'chevron-right' : 'chevron-down'} z={14} />
              </button>
              <button
                className={'space ' + (name === u.focusSpace ? 'selected' : '')}
                onClick={() => {
                  u.fold[key] = false;
                  go(group.id);
                  set({ focusSpace: name });
                }}
              >
                {name}
              </button>
            </div>
            {!u.fold[key] &&
              list
                .filter(
                  (a) =>
                    a.space === name ||
                    s.references?.some(
                      (ref) => ref.id === a.id && ref.space === name,
                    ),
                )
                .map((a) => (
                  <button
                    className={
                      'channel ' +
                      (x.id === a.id &&
                      (u.refPath?.id === a.id ? u.refPath.space : a.space) ===
                        name
                        ? 'selected'
                        : '')
                    }
                    key={a.id}
                    onClick={() => {
                      go(a.id);
                      set({ refPath: { id: a.id, space: name } });
                    }}
                    onContextMenu={(e) =>
                      menu(e, [
                        [
                          'settings',
                          '頻道設定|Channel settings',
                          () => settings(a.id),
                        ],
                        [
                          'users-round',
                          '成員|Members',
                          () => settings(a.id, 'members'),
                        ],
                      ])
                    }
                  >
                    {x.id === a.id &&
                      (u.refPath?.id === a.id ? u.refPath.space : a.space) ===
                        name && (
                        <span className="selectionStripe" aria-hidden />
                      )}
                    {a.icon?.startsWith('data:') ? (
                      <Avatar a={a} size={22} />
                    ) : (
                      <I
                        n={
                          a.icon ||
                          {
                            media: 'images',
                            show: 'gallery-horizontal',
                            voice: 'headset',
                            notice: 'megaphone',
                          }[a.layout] ||
                          'channel'
                        }
                        z={18}
                      />
                    )}
                    <span className="flex cut"><span className="cut">{a.name}</span>
                      <small className="cut channelSummary">{hidden(a) ? L('已隱藏預覽|Preview hidden') :
                        a.messages.findLast(m=>canSee(m,s.me))?.text}</small>
                    </span>
                    {delivery(p,s.me,a).mode==='none' && <I n="bell-off" z={14}/>}
                    {a.space !== name ? (
                      <I n="link" z={14} />
                    ) : a.readOnly || (a.layout === 'notice' && !a.canWrite) ? (
                      <I n="lock-keyhole" z={14} />
                    ) : u.call?.id === a.id ? (
                      <I n="audio-lines" />
                    ) : null}
                    {a.space === name && a.unread > 0 && (
                      <strong className={delivery(p,s.me,a).mode === 'none' ? 'muted' : ''}>{a.unread}</strong>
                    )}
                  </button>
                ))}
          </section>
        );
      })}
    </div>
  );
}
export function Sidebar() {
  const inbox = useInbox();
  const currentGroup =
    u.directory === false
      ? null
      : get(u.directory) ||
        (x?.group ? get(x.group) : x?.kind === 'group' ? x : null);
  const group = u.listScope ? null : currentGroup;
  return (
    <aside className={'side ' + (u.search ? 'finding' : '')}>
      {u.search ? (
        <>
          <div className="find">
            <div>
              <Scope />
              <input
                autoFocus
                aria-label={L('搜尋|Search')}
                placeholder={L('搜尋|Search')}
                value={u.query}
                onChange={(e) =>
                  set({ query: e.target.value, page: 1, resultsAt: 0 })
                }
              />
              <B n="x" l="結束搜尋|Close search" on={clearQuery} />
            </div>
          </div>
          <Results />
        </>
      ) : (
        <>
          <div className="find">
            <div>
              <Scope />
              <I n="search" z={17} />
              <input
                placeholder={L('搜尋|Search')}
                aria-label={L('搜尋|Search')}
                onFocus={() => search()}
              />
            </div>
            <B n="square-pen" l="新增對話|New chat" on={newItem} />
          </div>
          <div className="tags">
            <button
              className={!u.tag && !u.unread && !u.onlyDrafts ? 'tab' : ''}
              onClick={() =>
                set({
                  tag: '',
                  unread: false,
                  archived: false,
                  onlyDrafts: false,
                })
              }
            >
              {L('對話|Chats')}
            </button>
            {(p.tags || []).map((t) => (
              <button
                key={t.name}
                className={u.tag === t.name ? 'tab' : ''}
                onClick={() =>
                  set({
                    tag: t.name,
                    archived: false,
                    unread: false,
                    onlyDrafts: false,
                  })
                }
              >
                {t.name}{' '}
                {inbox
                  .filter((a) => !a.group && tagged(t, a))
                  .reduce((n, a) => n + a.unread, 0) || ''}
              </button>
            ))}
            <button
              className={u.unread ? 'tab' : ''}
              onClick={() =>
                set({ unread: !u.unread, tag: '', onlyDrafts: false })
              }
            >
              {L('未讀|Unread')}
            </button>
            <button
              className={u.onlyDrafts ? 'tab' : ''}
              aria-pressed={!!u.onlyDrafts}
              onClick={() =>
                set({
                  onlyDrafts: !u.onlyDrafts,
                  tag: '',
                  unread: false,
                  listAt: 0,
                })
              }
            >
              {L('草稿|Drafts')}
            </button>
          </div>
          <div className="flex line columns">
            <div data-scroller="" className={group ? 'railHost' : 'flex'}>
              <Conversations group={group} />
            </div>
            {group && (
              <div data-scroller="" className="flex">
                <Channels group={group} />
              </div>
            )}
          </div>
        </>
      )}
      <Dock />
      <div
        className="account"
        onContextMenu={(e) =>
          menu(e, [
            ['user-round', '我的主頁|My profile', () => profile(s.me)],
            ['smile', '個人狀態|Status', () => settings('self', 'info')],
            ['settings', '個人設定|Personal settings', () => settings()],
            [
              'lock-keyhole',
              '鎖定|Lock',
              () => client.owner.dispatch({ type: 'session-lock' }),
            ],
          ])
        }
      >
        <button
          className="line flex"
          onClick={(e) =>
            menu(e, [
              ['user-round', '我的主頁|My profile', () => profile(s.me)],
              ['smile', '個人狀態|Status', () => settings('self', 'info')],
              [
                'contact',
                '聯絡人|Contacts',
                () => settings('self', 'contacts'),
              ],
              [
                'lock-keyhole',
                '鎖定|Lock',
                () => client.owner.dispatch({ type: 'session-lock' }),
              ],
            ])
          }
        >
          <Avatar a={me} hidePresence size={38} />
          <span className="cut">
            {me.name} {me.emoji}
            {!s.online && <small className="danger">{L('離線|Offline')}</small>}
          </span>
        </button>
        <B n="settings" l="個人設定|Personal settings" on={() => settings()} />
      </div>
    </aside>
  );
}
