import React, { useEffect, useReducer, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  u,
  s,
  x,
  p,
  me,
  who,
  get,
  set,
  client,
  init,
  sync,
  L,
  I,
  B,
  Avatar,
  Row,
  Pop,
  Modal,
  colors,
  back,
  go,
  dialog,
  ask,
  menu,
  close,
  submit,
  error,
  search,
  profile,
  settings,
  toast,
} from './ui';
import { connect } from './port';
import { Sidebar } from './navigation';
import { stageFiles } from './ui';
import { Composer, Flow, media, disclosure } from './messages';
import {
  recoverSession,
  call,
  Stage,
  Dock,
  PrivateBar,
  resume,
  stop,
} from './calls';
import { Security } from './security';
import { Settings, Profile } from './settings';
import { SurfaceEffects, contextual } from './controls';
import './style.css';
import './refine.css';
import './interaction.css';
import './workspace.css';
document.addEventListener('contextmenu', (e) => e.preventDefault());
const root = createRoot(document.getElementById('root'));
function Home() {
  const a = x,
    group = a.kind === 'group',
    voice = a.layout === 'voice',
    active = u.call?.id === a.id,
    privateCall = active && !u.call.group;
  const list = s.list.filter((c) => c.group === a.id);
  return (
    <main
      className="body"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        if (!u.modal && !u.menu) stageFiles(e.dataTransfer.files, a.id);
      }}
    >
      <header>
        <B
          c={u.history.length ? '' : 'mobile'}
          n="arrow-left"
          l="返回|Back"
          on={back}
        />
        <button
          className="line flex"
          onClick={() => (group ? settings(a.id, 'info') : profile(a.id))}
        >
          {group ? (
            <I n="blocks" />
          ) : a.group && !a.icon ? (
            <I n={voice ? 'headset' : 'channel'} />
          ) : (
            <Avatar a={a} size={42} />
          )}
          <span className="cut">
            <b>
              {a.name} {a.emoji}
            </b>
            <small className={a.status === 'online' ? 'online' : ''}>
              {a.group
                ? get(a.group)?.name
                : a.kind === 'chat'
                  ? a.status === 'online'
                    ? L('線上|Online')
                    : a.status && L('最近上線 |Last seen ') + a.status
                  : L('成員 |Members · ') + a.members.length}
            </small>
          </span>
        </button>
        {a.kind === 'chat' && !active && (
          <>
            <B n="phone" l="語音通話|Call" on={() => call(a)} />
            <B n="video" l="視訊通話|Video" on={() => call(a, true)} />
          </>
        )}
        {a.kind !== 'chat' && (
          <B
            n="users-round"
            l="成員|Members"
            on={() => settings(a.id, 'members')}
          />
        )}
        <B n="search" l="搜尋對話|Search chat" on={() => search(true)} />
        <B
          n="ellipsis"
          l="更多|More"
          on={(e) =>
            menu(e, [
              ['settings', '設定|Settings', () => settings(a.id)],
              !group && [
                'images',
                '共享內容|Shared content',
                () => settings(a.id, 'shared'),
              ],
              ['bell', '通知|Notifications', () => settings(a.id, 'notice')],
              a.kind === 'room' &&
                !active && ['phone', '開始通話|Start call', () => call(a)],
            ])
          }
        />
      </header>
      {u.call && !active && (
        <button className="bar mobile" onClick={resume}>
          {L('返回通話|Resume')} · {get(u.call.id)?.name}
        </button>
      )}
      {u.dial && <div className="bar">…</div>}
      {!s.online && (
        <div className="notice">
          {L('離線中，傳送功能暫停|Offline. Sending paused.')}
        </div>
      )}
      {a.semi && (
        <button className="notice" onClick={disclosure}>
          🔓⚠️ 半公開大群（不可搜尋 · 伺服器可協管路由） ·{' '}
          {L(
            '伺服器端可讀取轉換後的新訊息|The server can read new messages after the transition',
          )}
        </button>
      )}
      {privateCall && <PrivateBar />}
      {group ? (
        <section className="page scroll">
          <div className="identity">
            <Avatar a={a} size={76} />
            <div>
              <h2>{a.name}</h2>
              <p>{a.bio}</p>
            </div>
          </div>
          <h4>{u.focusSpace || L('繼續閱讀|Continue reading')}</h4>
          {list
            .filter((y) => !u.focusSpace || y.space === u.focusSpace)
            .map((y) => (
              <Row
                key={y.id}
                n={y.layout === 'voice' ? 'headset' : 'channel'}
                l={y.name}
                end={y.space}
                on={() => go(y.id)}
              />
            ))}
          <h4>{L('組織管理|Organization')}</h4>
          {['members', 'spaces', 'info'].map((v, i) => (
            <Row
              key={v}
              l={
                [
                  '成員與角色|Members and roles',
                  '空間與引用|Spaces',
                  '組織設定|Group settings',
                ][i]
              }
              n={['users-round', 'space', 'settings'][i]}
              on={() => settings(a.id, v)}
            />
          ))}
        </section>
      ) : active && (!privateCall || u.call.showStage || u.call.screen) ? (
        <Stage />
      ) : (
        <>
          {voice && (
            <div className="bar">
              <button className="primary" onClick={() => call(a)}>
                {L('加入語音|Join audio')}
              </button>
              <button className="soft" onClick={() => call(a, true)}>
                {L('加入視訊|Join video')}
              </button>
            </div>
          )}
          {['media', 'show'].includes(a.layout) ? (
            <div className={'scroll page flex ' + a.layout}>
              <div className="albumTitle">
                <h2>
                  {a.layout === 'show'
                    ? L('作品集|Showcase')
                    : L('相片與影片|Photos & videos')}
                </h2>
                <small>{a.space}</small>
              </div>
              {a.messages
                .filter((m) => m.url || m.text)
                .map((m) => (
                  <button
                    key={m.id}
                    id={m.id}
                    onClick={() =>
                      m.url ? media(m) : dialog(a.name, <p>{m.text}</p>)
                    }
                  >
                    {m.type === 'movie' ? (
                      <video src={m.url} width="100%" muted playsInline />
                    ) : ['photo', 'gif'].includes(m.type) ? (
                      <img src={m.url} />
                    ) : (
                      <I n={m.url ? 'file' : 'message-square'} />
                    )}
                    <b>{m.text}</b>
                    <small>
                      {who(m.sender).name} ·{' '}
                      {new Date(m.time).toLocaleDateString(p.lang || 'zh-Hant')}
                    </small>
                  </button>
                ))}
            </div>
          ) : (
            <Flow />
          )}
          <Composer />
        </>
      )}
    </main>
  );
}
function App({ c }) {
  const [, update] = useReducer((v) => v + 1, 0);
  init(c, update);
  const owner = c.owner.getSnapshot();
  useEffect(() => {
    recoverSession();
    const unsub = c.subscribe(() => {
      const prior = x,
        before = s;
      sync();
      const lost = before.list.some(
        (a) => !get(a.id) || (a.admin && !get(a.id)?.admin),
      );
      if (
        u.viewing &&
        !s.list.some(
          (a) =>
            (!u.viewSource ||
              (a.id === u.viewSource.id && !a.semi && !a.policy.protect)) &&
            a.messages.some(
              (m) =>
                m.id === u.viewing &&
                !m.recalled &&
                !m.deleted?.[s.me] &&
                (u.viewSource?.href
                  ? m.text === u.viewSource.body &&
                    m.caption === u.viewSource.caption
                  : m.url && (!u.viewSource || m.url === u.viewSource.url)),
            ),
        )
      ) {
        u.modal = null;
        u.viewing = null;
        u.viewSource = null;
      }
      if (
        u.call &&
        (!get(u.call.id)?.canWrite ||
          c.owner.getSnapshot().session.status !== 'unlocked')
      )
        stop('blocked');
      if (
        before.me !== s.me ||
        before.device !== s.device ||
        (c.owner.getSnapshot().session.status !== 'unlocked' &&
          (u.stage === 'settings' ||
            u.modal ||
            u.out.length ||
            u.selected ||
            u.drop ||
            u.menu ||
            u.profile ||
            u.search)) ||
        lost ||
        (prior &&
          (!x ||
            (prior.admin && !x.admin) ||
            (prior.canWrite && !x.canWrite && !p['block:' + x.id]) ||
            c.owner.getSnapshot().faults.locked))
      ) {
        u.visits?.clear();
        u.queues.clear();
        for (const o of u.out) o.ctrl?.abort();
        Object.assign(u, {
          stage: 'home',
          search: false,
          profile: null,
          profileStack: [],
          editor: null,
          inline: null,
          directory: undefined,
          guard: null,
          modal: null,
          menu: null,
          history: [],
          out: [],
          edited: '',
          anchor: null,
          viewing: null,
          viewSource: null,
          folioFilters: {},
          profileOffsets: {},
          query: '',
          source: '',
          edit: null,
          reply: null,
          drop: null,
          selected: null,
          current: x?.id || s.list[0]?.id,
          mobile: x ? 'body' : 'list',
        });
        toast('權限已變更，已關閉原操作|Access changed. Action cancelled.');
      }
      update();
    });
    const key = (e) => {
      if (e.key === 'Escape' && !u.modal) {
        if (u.inline && !u.menu) return set({ inline: null });
        if (
          u.selected ||
          u.menu ||
          u.profile ||
          u.stage === 'settings' ||
          u.search ||
          u.history.length
        )
          back();
      }
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key === 'k' &&
        u.stage === 'home' &&
        !u.modal
      ) {
        e.preventDefault();
        if (u.search) document.querySelector('.find input')?.focus();
        else search();
      }
    };
    const mq = matchMedia('(prefers-color-scheme:dark)');
    mq.addEventListener('change', update);
    window.addEventListener('keydown', key);
    return () => {
      unsub();
      window.removeEventListener('keydown', key);
      mq.removeEventListener('change', update);
    };
  }, []);
  useEffect(() => {
    if (s.incoming && get(s.incoming))
      dialog(
        '來電|Incoming call',
        <h3>{get(s.incoming).name}</h3>,
        '接聽|Accept',
        () => call(get(s.incoming)),
        false,
        () => {
          submit('call', { action: 'reject' }, s.incoming);
          close();
        },
      );
  }, [s.incoming]);
  const style = colors(p.theme);
  Object.assign(document.body.style, {
    fontSize: (p.size || 100) * 0.15 + 'px',
  });
  for (const k in style) document.body.style.setProperty(k, style[k]);
  document.body.dataset.dark = String(style['--paper'] !== '#FFFFFF');
  document.documentElement.lang = p.lang || 'zh-Hant';
  if (owner.session.status === 'bootstrap')
    return (
      <main className="page scroll" style={{ height: '100dvh' }}>
        <small>DEMO / TEST ONLY</small>
        <Security pairing />
        {u.modal && <Modal m={u.modal} />}
      </main>
    );
  if (
    owner.session.status === 'locked' ||
    owner.session.status === 'logged-out'
  )
    return (
      <div className="welcome">
        <h2>{L('已鎖定|Locked')}</h2>
        <button
          className="primary"
          onClick={() => c.owner.dispatch({ type: 'session-unlock' })}
        >
          {L('解鎖本機體驗|Unlock local session')}
        </button>
      </div>
    );
  return (
    <div
      className="app"
      onContextMenu={contextual}
      data-fade={p.fade || '5000'}
      data-mobile={u.mobile}
      data-reduce={!!p.reduce}
      data-tight={!!p.tight}
    >
      <SurfaceEffects />
      {u.stage === 'settings' ? (
        <Settings key={u.scopeKey} />
      ) : (
        <>
          <Sidebar />
          {u.profile ? (
            <Profile key={u.profile} />
          ) : x ? (
            <Home key={x.id + String(u.anchor)} />
          ) : null}
        </>
      )}
      <small className="boundary">TEST ONLY · R2.1220e</small>
      {u.menu && !u.modal && <Pop m={u.menu} />}
      {u.modal && <Modal m={u.modal} />}
      {u.toast && !u.modal && (
        <div className="toast" role="status">
          {u.toast}
        </div>
      )}
    </div>
  );
}
async function launch() {
  if (import.meta.env.MODE === 'isolated') {
    const { isolated, reset } = await import('./isolated');
    root.render(
      <div className="welcome">
        <h2>EpoCanvas Web</h2>
        <p>僅供演示／測試 · TEST ONLY</p>
        <p>
          合成資料儲存在這台裝置。請勿輸入真實憑證、金鑰或私人內容。只選用公開測試檔。通話、權限與收發由本機演練，不連接其他人。定位與媒體預覽需瀏覽器授權。
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const d = new FormData(e.currentTarget);
            root.render(
              <App c={isolated(d.get('actor'), d.get('scenario'))} />,
            );
          }}
        >
          <label className="field">
            帳號
            <select name="actor">
              <option value="alex">Alex Lin</option>
              <option value="maya">Maya Chen</option>
              <option value="grace">Grace Yu · 組織管理</option>
            </select>
          </label>
          <label className="field">
            情境
            <select name="scenario">
              {Object.entries({
                normal: '一般',
                history: '多日期搜尋 · 12 天 / 11 類',
                slow: '慢速回應',
                reject: '拒絕一次',
                failure: '失敗一次',
                conflict: '版本衝突',
                uncertain: '送出結果未知',
                offline: '離線',
                weak: '網路波動',
                poor: '網路不佳',
                incoming: '來電',
                lose: '編輯時失權',
              }).map(([v, n]) => (
                <option key={v} value={v}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <button className="primary">進入工作區</button>{' '}
          <button
            className="action"
            type="button"
            onClick={() => {
              if (confirm('清除所有本機演練資料？')) reset();
            }}
          >
            重設資料
          </button>
        </form>
      </div>,
    );
  } else
    try {
      root.render(<App c={await connect(window.epoTestClient)} />);
    } catch {
      root.render(
        <div className="welcome">
          <h2>EpoCanvas Web · TEST ONLY</h2>
          <p>尚未連接獲准的隔離服務。未載入帳號或本機資料。</p>
          <button className="primary" onClick={() => location.reload()}>
            重新連線
          </button>
        </div>,
      );
    }
}
launch();
