import React, { useState, useLayoutEffect, useRef } from 'react';
import {
  u,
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
import { call } from './calls';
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
function Members({ a }) {
  const people = a.members.map(person).filter((v) => v?.kind === 'chat');
  return (
    <section>
      <Heading l="成員|Members" n={a.members.length}>
        <button className="action" onClick={() => settings(a.id, 'members')}>
          {L('查看全部|View all')}
          <I n="chevron-right" z={15} />
        </button>
      </Heading>
      {people.slice(0, 7).map((v) => (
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
    </section>
  );
}
const isImage = (m) => ['photo', 'gif'].includes(m.type) && m.url;
function Shared({ a }) {
  const [expanded, more] = useState(false);
  const items = a.messages
    .filter((m) => canSee(m, s.me) && (m.text || m.url))
    .slice()
    .reverse();
  const shared = items.filter((m) => m.url || m.type === 'link'),
    photos = shared.filter(isImage),
    docs = shared.filter((m) => !isImage(m));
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
      {shared.length > 0 && (
        <section>
          <Heading l="共享內容|Shared content" n={shared.length}>
            {shared.length > 0 && (photos.length > 3 || docs.length > 3) && (
              <button className="action" onClick={() => more(!expanded)}>
                {L(expanded ? '收合|Show less' : '查看全部|Show all')}
              </button>
            )}
          </Heading>
          {!!photos.length && (
            <div className="folioPhotos">
              {(expanded ? photos : photos.slice(0, 3)).map((m) => (
                <button
                  key={m.id}
                  className="folioPhoto"
                  onClick={() => media(m, a.id)}
                >
                  <img loading="lazy" alt="" src={m.url} />
                  <span className="cut">{m.text}</span>
                  <small>{time(m.time)}</small>
                </button>
              ))}
            </div>
          )}
          {(expanded ? docs : docs.slice(0, 3)).map((m) => (
            <button
              className="folioItem"
              key={m.id}
              onClick={() => (m.url ? media(m, a.id) : jump(m))}
            >
              <span className="folioFile">
                <I
                  n={
                    m.type === 'link'
                      ? 'link'
                      : m.type === 'file'
                        ? 'file-archive'
                        : 'file'
                  }
                />
              </span>
              <span className="cut">
                {m.text}
                <small>
                  {[
                    person(m.sender)?.name,
                    m.bytes ? Math.ceil(m.bytes / 1024) + ' KB' : null,
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </small>
              </span>
              <small>{time(m.time)}</small>
              <I n="chevron-right" z={15} />
            </button>
          ))}
        </section>
      )}
      {texts.length > 0 && (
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
      {!shared.length && !texts.length && (
        <section>
          <Heading l="共享內容|Shared content" />
          <p>
            {L(
              '尚無可顯示的對話或檔案。|No conversations or files to display.',
            )}
          </p>
          <Row
            n="bell"
            l="管理通知|Notifications"
            on={() => settings(a.id, 'notice')}
          />
        </section>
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
                      ? '共同空間與備註|Spaces & notes'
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
                    <Shared a={a} />
                  )}
                </div>
                <div className="folioRelations" tabIndex={-1}>
                  {chat ? (
                    <>
                      <Spaces a={a} self={self} />
                      {!self && (
                        <section>
                          <Heading l="聯絡人|Contact" />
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
