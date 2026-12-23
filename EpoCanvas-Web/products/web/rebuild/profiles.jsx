import React, { useState, useLayoutEffect, useRef } from 'react';
import {
  u,
  stageFiles,
  search,
  set,
  submit,
  error,
  dialog,
  toast,
  close,
  p,
  s,
  get,
  me,
  L,
  status,
  time,
  go,
  back,
  settings,
  profile,
  Row,
  Toggle,
  B,
  I,
  Avatar,
} from './ui';
import { canSee } from './port';
import { media, disclosure } from './messages';
import { call, Timeline } from './calls';
import { Cover } from './covers';
import './profiles.css';

const labels = {
  room: '房間資料|Room profile',
  channel: '頻道資料|Channel profile',
  chat: '個人資料|Profile',
};
const layouts = {
  text: '文字頻道|Text channel',
  notice: '公告頻道|Announcements',
  media: '媒體頻道|Media channel',
  show: '展示頻道|Showcase',
  voice: '語音頻道|Voice channel',
};
const audiences = {
  contacts: '聯絡人|Contacts',
  everyone: '所有人|Everyone',
  nobody: '沒有人|Nobody',
};
const fields = [
  ['ProfileCover', 'image', '個人封面|Profile cover'],
  ['ProfilePhoto', 'image', '個人相片|Profile picture'],
  ['About', 'contact', '個人簡介|Bio'],
  ['StatusTimestamp', 'clock', '上線時間與狀態|Presence & status'],
];
const person = (id) => (id === s.me ? me : get(id));
const portrait = (a, guest) =>
  !guest
    ? a
    : {
        name: a.name,
        kind: 'chat',
        ...(p.ProfileCover === 'everyone' && { cover: a.cover }),
        ...(p.ProfilePhoto === 'everyone' && { icon: a.icon, photo: a.photo }),
        ...(p.About === 'everyone' && { bio: a.bio }),
        ...(p.StatusTimestamp === 'everyone' && {
          status: a.status,
          emoji: a.emoji,
        }),
      };

function Heading({ l, n, children }) {
  return (
    <div className="folioHeading">
      <h3>
        {L(l)}
        {n != null && <small>{n}</small>}
      </h3>
      {children}
    </div>
  );
}
function Identity({ a, self, guest, edit }) {
  const chat = a.kind === 'chat',
    channel = a.kind === 'channel',
    active = u.call?.id === a.id;
  const context = chat
    ? status(a)
    : [
        channel ? get(a.group)?.name : null,
        channel ? a.space : null,
        channel ? L(layouts[a.layout] || layouts.text) : L('獨立房間|Room'),
        a.members.length + L(' 位成員| members'),
      ]
        .filter(Boolean)
        .join('  /  ');
  const open = () => (u.current === a.id ? back() : go(a.id, undefined, true));
  return (
    <div className="folioIdentity" data-kind={a.kind}>
      <Cover a={a} guest={guest} />
      <Avatar
        a={
          channel && !a.icon
            ? { ...a, icon: a.layout === 'voice' ? 'headset' : 'channel' }
            : a
        }
        size={94}
      />
      <div className="folioName">
        <h2>
          {a.name} {a.emoji && <span>{a.emoji}</span>}
        </h2>
        {context && (
          <small className={a.status === 'online' ? 'online' : ''}>
            {context}
          </small>
        )}
        {a.bio && <p>{a.bio}</p>}
        {chat && !guest && !self && a.publicDetails && (
          <div className="cardFacts">
            {Object.entries(a.publicDetails).map(([k,v])=><span key={k}>
              <I n={{phone:"phone",music:"headset",birthday:"calendar"}[k]} z={14}/>
              {L({phone:"電話|Phone",music:"音樂|Music",birthday:"生日|Birthday"}[k])} · {v}
            </span>)}
          </div>
        )}
        {!chat && (
          <p>
            {a.semi ? L('半公開頻道|Semi-public channel') + ' · ' : ''}
            {a.canWrite
              ? L('可閱讀與發言|Read and post')
              : L('目前僅能閱讀|Read only')}
          </p>
        )}
      </div>
      {!guest && (
        <div className="folioActions">
          {self ? (
            <>
              <button className="primary" onClick={edit}>
                <I n="pencil" z={17} />
                {L('編輯個人資料|Edit profile')}
              </button>
              <button onClick={() => settings('self', 'privacy')}>
                <I n="eye" z={18} />
                {L('隱私設定|Privacy')}
              </button>
            </>
          ) : (
            <>
              <button className="primary" onClick={open}>
                <I n="message-square" z={18} />
                {L(
                  chat
                    ? '訊息|Message'
                    : channel
                      ? '開啟頻道|Open channel'
                      : '開啟房間|Open room',
                )}
              </button>
              {chat && !p['block:' + a.id] && a.canWrite && (
                <>
                  <button onClick={() => call(a)}>
                    <I n="phone" z={17} />
                    {L(active ? '回到通話|Resume call' : '語音通話|Call')}
                  </button>
                  {!active && (
                    <button onClick={() => call(a, true)}>
                      <I n="video" z={18} />
                      {L('視訊|Video')}
                    </button>
                  )}
                </>
              )}
            </>
          )}
          {!chat && (
            <>
              <button onClick={() => settings(a.id, 'notice')}>
                <I n="bell" z={17} />
                {L('通知|Notifications')}
              </button>
              <button onClick={() => settings(a.id, 'rights')}>
                <I n="lock-keyhole" z={17} />
                {L('權限|Permissions')}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
function Spaces({ a, self }) {
  const spaces = s.list.filter(
    (v) =>
      ['room', 'group'].includes(v.kind) &&
      !v.group &&
      v.members.includes(s.me) &&
      v.members.includes(a.id),
  );
  if (!spaces.length && !self) return null;
  return (
    <section>
      <Heading
        n={spaces.length}
        l={self ? '我的空間|My spaces' : '共同空間|Shared spaces'}
      />
      {spaces.map((v) => (
        <button
          className="folioItem"
          key={v.id}
          onClick={() => go(v.id, undefined, true)}
        >
          <Avatar a={v} size={38} />
          <span className="cut">
            <b>{v.name}</b>
            <small>
              {L(v.kind === 'room' ? '房間|Room' : '組織|Group')} ·{' '}
              {v.members.length}
              {L(' 位成員| members')}
            </small>
          </span>
          <I n="chevron-right" z={16} />
        </button>
      ))}
      {!spaces.length && (
        <p>{L('目前沒有可顯示的共同空間。|No visible spaces in common.')}</p>
      )}
    </section>
  );
}
function useFilter(a, key, initial = '') {
  const [value, set] = useState(u.folioFilters?.[a.id]?.[key] ?? initial);
  return [
    value,
    (v) => {
      ((u.folioFilters ??= {})[a.id] ??= {})[key] = v;
      set(v);
    },
  ];
}
function lookup(str, q) {
  return str.toLocaleLowerCase().includes(q.trim().toLocaleLowerCase());
}
function Find({ label, value, on }) {
  return (
    <div className="folioFind">
      <I n="search" z={16} />
      <input
        type="text"
        placeholder={L(label)}
        aria-label={L(label)}
        value={value}
        onChange={(e) => on(e.target.value)}
      />
      {value && <B n="x" z={16} l="清除|Clear" on={() => on('')} />}
    </div>
  );
}
function Members({ a }) {
  const [q, filter] = useFilter(a, 'members');
  const people = a.members
    .map(person)
    .filter((v) => v?.kind === 'chat' && lookup(v.name, q));
  return (
    <section>
      <Heading l="成員|Members" n={q ? people.length : a.members.length}>
        <button className="action" onClick={() => settings(a.id, 'members')}>
          {L('查看全部|View all')}
          <I n="chevron-right" z={15} />
        </button>
      </Heading>
      <Find label="尋找成員|Find a member" value={q} on={filter} />
      {people.map((v) => (
        <button key={v.id} className="folioItem" onClick={() => profile(v.id)}>
          <Avatar a={v} size={36} />
          <span className="cut">
            {v.name} {v.emoji} {v.id === s.me && L('（你）| (you)')}
          </span>
          <small className={v.status === 'online' ? 'online' : ''}>
            {status(v)}
          </small>
          <I n="chevron-right" z={15} />
        </button>
      ))}
      {!people.length && (
        <p role="status">{L('找不到符合的個人資料。|No matching profiles.')}</p>
      )}
    </section>
  );
}
function links(m) {
  const source = ['text', 'link'].includes(m.type) ? m.text : m.caption;
  const found = new Set();
  for (const part of source?.match(
    /https?:\/\/[^\s<>"「」【】，。！？、]+/gi,
  ) || []) {
    try {
      const url = new URL(part.replace(/[.,;!?）]+$/, ''));
      if (
        !url.username &&
        !url.password &&
        ['http:', 'https:'].includes(url.protocol)
      )
        found.add(url.href);
    } catch {
      /* incomplete link */
    }
  }
  return Array.from(found);
}
function openLink(a, m, href) {
  u.viewing = m.id;
  u.viewSource = { id: a.id, href, body: m.text, caption: m.caption };
  dialog(
    '連結詳細資料|Link details',
    <>
      <h4>{new URL(href).hostname}</h4>
      <p style={{ overflowWrap: 'anywhere' }}>{href}</p>
      <small>
        {person(m.sender)?.name} · {time(m.time)}
      </small>
      <p>
        {L(
          '外部網站會在新分頁開啟，請先確認網址。|Check the address before opening this site in a new tab.',
        )}
      </p>
      <a
        className="action"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        referrerPolicy="no-referrer"
      >
        {L('開啟連結|Open link')}
      </a>
      <Row
        n="copy"
        l="複製網址|Copy address"
        on={async () => {
          try {
            await navigator.clipboard.writeText(href);
            toast('已複製|Copied');
          } catch {
            toast('請手動複製網址|Select and copy the address');
          }
        }}
      />
      <Row
        n="message-square"
        l="返回原訊息|Go to message"
        on={() => {
          close();
          go(a.id, m.id, true);
        }}
      />
    </>,
  );
}
const categories = ['所有|All', '媒體|Media', '檔案|Files', '連結|Links'];
function Library({ a, items, tab, choose }) {
  const [q, filter] = useFilter(a, 'query');
  const entries = items.flatMap((m) => [
    ...(m.url &&
    ['photo', 'gif', 'movie', 'audio', 'music', 'file'].includes(m.type)
      ? [{ m, kind: m.type === 'file' ? 2 : 1 }]
      : []),
    ...links(m).map((href) => ({ m, kind: 3, href })),
  ]);
  const list = entries.filter(
    ({ kind, m, href }) =>
      (!tab || kind === tab) &&
      lookup(
        [href || m.text, href ? '' : m.caption, person(m.sender)?.name].join(
          ' ',
        ),
        q,
      ),
  );
  const group = (kind) =>
    list.filter((e) => e.kind === kind).map((e) => e.m.id);
  const [limit, extend] = useFilter(a, 'limit', 12);
  const shown = list.slice(0, limit);
  const chooseTab = (i) => {
    choose(i);
    filter('');
    extend(12);
  };
  const photos = shown.filter(
    ({ m, kind }) => kind === 1 && ['photo', 'gif'].includes(m.type),
  );
  return (
    <section>
      <Heading
        l="共享內容|Shared content"
        n={tab || q ? list.length : entries.length}
      />
      <div
        className="folioTabs"
        role="group"
        aria-label={L('內容分類|Categories')}
      >
        {categories.map((l, i) => (
          <button key={i} aria-pressed={i === tab} onClick={() => chooseTab(i)}>
            {L(l)}
            {i > 0 && (
              <small>{entries.filter((e) => e.kind === i).length}</small>
            )}
          </button>
        ))}
      </div>
      {!!(
        q ||
        entries.length > 4 ||
        (tab && entries.some((v) => v.kind === tab))
      ) && (
        <Find
          label="標題、網址或分享者|Title, URL or sender"
          value={q}
          on={filter}
        />
      )}
      {photos.length > 0 && (
        <div className={'folioPhotos' + (!tab ? ' summary' : '')}>
          {photos.map(({ m }) => (
            <button
              key={m.id}
              className="folioPhoto"
              onClick={() => media(m, a.id, group(1))}
            >
              <img loading="lazy" alt="" src={m.url} />
              <span className="cut">{m.text}</span>
              <small>{time(m.time)}</small>
            </button>
          ))}
        </div>
      )}
      {shown
        .filter((entry) => !photos.includes(entry))
        .map(({ kind, m, href }) => (
          <button
            key={m.id + (href || '')}
            className="folioItem"
            onClick={() =>
              href ? openLink(a, m, href) : media(m, a.id, group(kind))
            }
          >
            <span className="folioFile">
              <I
                n={
                  href
                    ? 'link'
                    : kind === 2
                      ? 'file-archive'
                      : m.type === 'movie'
                        ? 'video'
                        : 'list-music'
                }
              />
            </span>
            <span className="cut">
              <span>{href ? new URL(href).hostname : m.text}</span>
              <small className="cut">
                {[
                  person(m.sender)?.name,
                  href || (m.bytes ? Math.ceil(m.bytes / 1024) + ' KB' : null),
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </small>
            </span>
            <small>{time(m.time)}</small>
            <I n="chevron-right" z={15} />
          </button>
        ))}
      {list.length > limit && (
        <button className="action" onClick={() => extend(limit + 12)}>
          {L('繼續瀏覽|Browse more')} · {list.length - limit}
        </button>
      )}
      {!shown.length && (
        <div className="folioEmpty">
          <I n={['images', 'image', 'file', 'link'][tab]} z={22} />
          <span>
            {L(
              q
                ? '沒有相符項目|No matches'
                : [
                    '尚未分享媒體、檔案或連結|No media, files or links shared',
                    '還沒有共享的相片、影音|No shared images, video or audio',
                    '尚未分享檔案|No files shared',
                    '尚未分享連結|No shared links',
                  ][tab],
            )}
          </span>
          {a.canWrite && !q && [1, 2].includes(tab) && (
            <Attach a={a} tab={tab} />
          )}
          <button
            className="action"
            onClick={() =>
              q
                ? filter('')
                : a.id === u.current
                  ? back()
                  : go(a.id, undefined, true)
            }
          >
            {L(
              q
                ? '清除|Clear'
                : a.canWrite
                  ? '前往對話|Start chatting'
                  : '查看訊息|View messages',
            )}
          </button>
        </div>
      )}
    </section>
  );
}
function Attach({ a, tab }) {
  const input = useRef(null);
  return (
    <>
      <input
        hidden
        className="profilePicker"
        tabIndex={-1}
        type="file"
        multiple
        accept={tab === 1 ? 'image/*,audio/*,video/*' : undefined}
        ref={input}
        onChange={(e) => {
          const files = Array.from(e.target.files);
          e.target.value = '';
          if (
            !files.length ||
            !get(a.id)?.canWrite ||
            u.profile !== a.id ||
            u.edit
          )
            return;
          go(a.id, undefined, true);
          stageFiles(files, a.id);
        }}
      />
      <button
        className="action"
        disabled={!!u.edit}
        onClick={() => input.current.click()}
      >
        <I n="cloud-upload" z={16} />
        {L(tab === 1 ? '選擇媒體|Choose media' : '選擇檔案|Choose files')}
      </button>
    </>
  );
}
function FirstExchange({ a }) {
  const draft = p['draft:' + a.id] || '';
  const open = () => {
    if (a.id === u.current && !u.profileStack?.length) back();
    else go(a.id, undefined, true);
    requestAnimationFrame(() =>
      document.querySelector('.compose textarea')?.focus(),
    );
  };
  return (
    <section className="firstExchange">
      <Heading
        l={
          draft ? '繼續撰寫|Continue writing' : '開始對話|Start a conversation'
        }
      />
      <button className="firstLine" onClick={open}>
        <Avatar a={me} size={34} />
        <span className="cut">
          {draft || L('寫訊息給 |Write to ') + a.name}
        </span>
        <I n="arrow-right" z={18} />
      </button>
      <div>
        <Attach a={a} tab={1} />
        <Attach a={a} tab={2} />
      </div>
    </section>
  );
}
function ConversationTools({ a }) {
  return (
    <section>
      <Heading l="整理對話|Organize chat" />
      {[
        ['pins', 'pin', '置頂對話|Pin chat', '取消置頂|Unpin'],
        [
          'archived',
          'archive',
          '封存對話|Archive chat',
          '移回對話清單|Move to chats',
        ],
      ].map(([key, n, add, remove]) => {
        const ids = p[key] || [],
          has = ids.includes(a.id);
        return (
          <Row
            key={key}
            n={n}
            l={has ? remove : add}
            on={async () => {
              const next = has
                ? ids.filter((id) => id !== a.id)
                : [...ids, a.id];
              try {
                await submit('prefer', { diff: { [key]: next } });
                if (
                  key === 'archived' &&
                  has &&
                  u.archived &&
                  !next.some((id) => get(id))
                )
                  set({ archived: false, listAt: 0 });
              } catch (e) {
                error(e);
              }
            }}
          />
        );
      })}
      <Row
        n="eye"
        l="誰可以看見我的資料|My profile visibility"
        on={() => settings('self', 'privacy')}
      />
    </section>
  );
}
function Shared({ a }) {
  const [tab, choose] = useFilter(a, 'tab', 0);
  const items = a.messages
    .filter((m) => canSee(m, s.me) && (m.text || m.url))
    .slice()
    .reverse();
  const texts = items.filter((m) => m.type === 'text'),
    pins = texts.filter((m) => m.pin);
  const jump = (m) => go(a.id, m.id, true);
  if (a.semi)
    return (
      <section>
        <Heading l="內容可見性|Visibility" />
        <p>
          {L(
            '此頻道為半公開。請在原頻道內檢視內容與傳送範圍。|Review content and its audience in this semi-public channel.',
          )}
        </p>
        <Row n="eye" l="查看風險|Review" on={disclosure} />
      </section>
    );
  if (a.policy.protect)
    return (
      <section>
        <Heading l="內容保護|Content protection" />
        <Row
          n="lock-keyhole"
          l="僅在對話中查看內容|View protected content in the conversation"
          on={() => (a.id === u.current ? back() : go(a.id, undefined, true))}
        />
      </section>
    );
  return (
    <>
      {a.kind === 'chat' && a.canWrite && items.length <= 1 && !tab && (
        <FirstExchange a={a} />
      )}
      <Library a={a} items={items} tab={tab} choose={choose} />
      {!tab && pins.length > 0 && (
        <section>
          <Heading
            l={pins.length ? '置頂訊息|Pinned' : '近期對話|Recent conversation'}
          />
          {(pins.length ? pins : texts).slice(0, 3).map((m) => (
            <button
              key={m.id}
              className="folioItem folioQuote"
              onClick={() => jump(m)}
            >
              <span className="cut">
                <small>
                  {m.sender === s.me
                    ? L('你|You')
                    : person(m.sender)?.name || L('成員|Member')}{' '}
                  · {time(m.time)}
                </small>
                {m.text}
              </span>
              <I n="arrow-right" z={16} />
            </button>
          ))}
        </section>
      )}
      {a.kind === 'chat' && !items.some((m) => m.url || links(m).length) && (
        <ConversationTools a={a} />
      )}
    </>
  );
}
function Visibility() {
  return (
    <section>
      <Heading l="誰能看見我的資料|Who can see my profile" />
      {fields.map(([key, n, l]) => (
        <Row
          key={key}
          l={l}
          n={n}
          end={
            L(audiences[p[key] || 'contacts']) +
            (Object.keys(p['exceptions:' + key] || {}).length
              ? L(' · 含例外| · Exceptions')
              : '')
          }
          on={() => settings('self', 'privacy')}
        />
      ))}
    </section>
  );
}
export function ProfilePage({ edit, relation }) {
  const [guest, preview] = useState(false),
    self = u.profile === s.me,
    a = self ? me : get(u.profile);
  const page = useRef(null);
  useLayoutEffect(() => {
    if (!page.current || !a) return;
    page.current.scrollTop = guest ? 0 : u.profileOffsets?.[a.id] || 0;
  }, [guest, a?.id]);
  if (!a)
    return (
      <main className="body">
        <button onClick={back}>{L('返回|Back')}</button>
      </main>
    );
  const chat = a.kind === 'chat';
  const hasSpaces = s.list.some(
    (v) =>
      ['room', 'group'].includes(v.kind) &&
      !v.group &&
      v.members.includes(s.me) &&
      v.members.includes(a.id),
  );
  const relationship = p['block:' + a.id]
    ? '已封鎖|Blocked'
    : {
        yes: '聯絡人|Contact',
        stranger: '尚未加入聯絡人|Not in contacts',
        pending: '已送出申請|Request pending',
      }[p['friend:' + a.id] ?? (a.id === 'yuna' ? 'stranger' : 'yes')];
  return (
    <main className="body folioProfile">
      <header>
        <B n="arrow-left" l="返回|Back" on={back} />
        <h3 className="flex">
          {L(self ? '我的主頁|My profile' : labels[a.kind])}
        </h3>
        {self && <Toggle l="訪客視角|Visitor view" v={guest} on={preview} />}
        {!guest && (
          <B
            n="settings"
            l={
              self
                ? '帳號設定|Account settings'
                : chat
                  ? '私聊設定|Chat settings'
                  : a.group
                    ? '頻道設定|Channel settings'
                    : '房間設定|Room settings'
            }
            on={() => settings(self ? 'self' : a.id, 'info')}
          />
        )}
      </header>
      <div
        className="scroll flex folioScroll"
        ref={page}
        onScroll={(e) => {
          if (!guest)
            (u.profileOffsets ??= {})[a.id] = e.currentTarget.scrollTop;
        }}
      >
        <div className="folioSheet">
          <Identity
            a={portrait(a, guest)}
            self={self}
            guest={guest}
            edit={edit}
          />
          {guest ? (
            <div className="folioGuest">
              <I n="eye" />
              {L(
                '未加入聯絡人的訪客只會看到上方的公開資料。個別例外另計。|Preview for a visitor outside your contacts. Exceptions may differ.',
              )}
            </div>
          ) : (
            <>
              <button
                className="folioSkip"
                onClick={() => {
                  const target = page.current.querySelector('.folioRelations');
                  target.focus({ preventScroll: true });
                  target.scrollIntoView({ block: 'start' });
                }}
              >
                <I n={chat ? 'blocks' : 'users-round'} z={16} />
                {L(
                  self
                    ? '我的空間|My spaces'
                    : chat
                      ? hasSpaces
                        ? '共同空間與備註|Spaces & notes'
                        : '聯絡人與備註|Contact & notes'
                      : '查看成員|Members',
                )}
                <I n="arrow-down" z={15} />
              </button>
              <div className="folioColumns">
                <div>
                  {self ? (
                    <>
                      <Visibility />
                      <section>
                        <Heading l="管理帳號|Account" />
                        <Row
                          n="contact"
                          l="聯絡人與申請|Contacts"
                          on={() => settings('self', 'contacts')}
                        />
                        <Row
                          n="lock-keyhole"
                          l="安全與裝置|Security & devices"
                          on={() => settings('self', 'security')}
                        />
                      </section>
                    </>
                  ) : (
                    <>
                      <section className="contextInfo">
                        <Heading
                          l={
                            chat
                              ? '聯絡資料|Contact details'
                              : a.group
                                ? '頻道概覽|Channel overview'
                                : '房間概覽|Room overview'
                          }
                        />
                        {chat ? (
                          <>
                            <Row n="user-round" l={relationship} end={a.name} />
                            <Row
                              n="search"
                              l="搜尋對話|Search chat"
                              on={() => {
                                go(a.id);
                                search(true);
                              }}
                            />
                          </>
                        ) : (
                          <>
                            <Row
                              n={a.group ? 'channel' : 'room'}
                              l={
                                a.group
                                  ? [get(a.group)?.name, a.space]
                                      .filter(Boolean)
                                      .join(' / ')
                                  : a.name
                              }
                              end={
                                a.canWrite
                                  ? '可發言|Can post'
                                  : '唯讀|Read only'
                              }
                            />
                            <Row
                              n="sliders-horizontal"
                              l="我的權限|My permissions"
                              on={() => settings(a.id, 'rights')}
                            />
                          </>
                        )}
                        <Row
                          n="bell"
                          l="通知|Notifications"
                          end={
                            p.muted?.includes(a.id)
                              ? '靜音|Muted'
                              : {
                                  none: '靜音|Muted',
                                  all: '所有訊息|All',
                                  mentions: '只在提及我時|Mentions',
                                }[p['notice:' + a.id] || p['notice:' + s.me]] ||
                                '預設|Default'
                          }
                          on={() => settings(a.id, 'notice')}
                        />
                        <Timeline a={a} />
                      </section>
                      <Shared a={a} />
                    </>
                  )}
                </div>
                <div className="folioRelations" tabIndex={-1}>
                  {chat ? (
                    <>
                      <Spaces a={a} self={self} />
                      {!self && (
                        <section>
                          <Heading l={relationship} />
                          {relation(a)}
                        </section>
                      )}
                    </>
                  ) : (
                    <Members a={a} />
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
