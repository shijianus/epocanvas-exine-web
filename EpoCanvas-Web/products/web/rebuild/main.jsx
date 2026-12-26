import {notice} from './delivery';
import { Relay, retireMail } from './mail';
import './mail.css';
import { useRetiredFocus, resetFocus, retireSheets } from './ui';
import { lab, enter } from './lab';
import { LabCall } from './calls';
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
import { HeaderContext, objectItems, channelIcons } from './shortcuts';
import { ChannelSurface } from './channel-types';
import { stageFiles } from './ui';
import { Composer, Flow, useViewed, media, disclosure } from './messages';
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
import './edition.css';
import './entry.css';
import './detail-refined.css';
document.addEventListener('contextmenu', (e) => e.preventDefault());
const root = createRoot(document.getElementById('root'));
function Home() {
  const a = x,
    group = a.kind === 'group',
    voice = a.layout === 'voice',
    active = u.call?.id === a.id,
    privateCall = active && !u.call.group;
  const list = s.list.filter((c) => c.group === a.id);
  const order=a.policy.order;
  if(group && order) list.sort((l,r)=>order.indexOf(l.id)-order.indexOf(r.id));
  const gallery = React.useRef();
  useViewed(gallery, ['media', 'show'].includes(a.layout) ? a.messages : []);
  return (
    <main
      className="body"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        if (!u.modal && !u.menu) stageFiles(e.dataTransfer.files, a.id);
      }}
    >
      <header className="conversationHeader">
        <B
          c={u.history.length ? '' : 'mobile'}
          n="arrow-left"
          l="返回|Back"
          on={back}
        />
        <button
          className="line headerIdentity"
          onClick={() => (group ? settings(a.id, 'info') : profile(a.id))}
        >
          {group ? (
            <I n="blocks" />
          ) : a.group && !a.icon ? (
            <I n={channelIcons[a.layout] || 'channel'} />
          ) : (
            <Avatar a={a} size={42} />
          )}
          <span className="cut">
            <b>
              {a.name} {a.emoji}
            </b>
            <small className={a.status === 'online' ? 'online' : ''}>
              {a.kind === 'channel' && !a.group
                ? L(
                    '獨立頻道 · 未公開上層資料|Independent channel · Parent undisclosed',
                  )
                : a.group
                  ? [
                      get(a.group)?.name,
                      u.refPath?.id === a.id &&
                      s.references?.some(
                        (ref) =>
                          ref.id === a.id && ref.space === u.refPath.space,
                      )
                        ? u.refPath.space
                        : a.space,
                    ]
                      .filter(Boolean)
                      .join(' / ')
                  : a.kind === 'chat'
                    ? a.status === 'online'
                      ? L('線上|Online')
                      : a.status && L('最近上線 |Last seen ') + a.status
                    : L('成員 |Members · ') + a.members.length}
            </small>
          </span>
        </button>
        {!group && <HeaderContext a={a} />}
        <div className="headerTools">
        {a.kind === 'chat' && !active && (
          <>
            <B n="phone" l="語音通話|Call" on={() => call(a)} />
            <B n="video" l="視訊通話|Video" on={() => call(a, true)} />
          </>
        )}
        {lab.actor && a.kind === 'room' && a.id === 'walk' && !active && (
          <B n="video" l="加入視訊|Join video" on={() => call(a, true)} />
        )}
        {a.kind !== 'chat' && (
          <B
            n="users-round"
            l="成員|Members"
            on={() => settings(a.id, 'members')}
          />
        )}
        <B n="search" l="搜尋對話|Search chat" on={() => search(true)} />
        <B c="headerSettings" n="settings" l="對話設定|Conversation settings" on={() => settings(a.id)} />
        <B
          n="ellipsis"
          l="更多|More"
          on={(e) =>
            menu(e, [
              ...objectItems(a),
              a.kind === 'room' &&
                !active && ['phone', '開始通話|Start call', () => call(a)],
            ])
          }
        />
        </div>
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
            .filter(
              (y) =>
                !u.focusSpace ||
                y.space === u.focusSpace ||
                s.references?.some(
                  (ref) => ref.id === y.id && ref.space === u.focusSpace,
                ),
            )
            .map((y) => (
              <Row
                key={y.id}
                n={y.layout === 'voice' ? 'headset' : 'channel'}
                l={y.name}
                end={u.focusSpace || y.space}
                on={() => {
                  const space = u.focusSpace;
                  go(y.id);
                  if (space) set({ refPath: { id: y.id, space } });
                }}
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
      ) : a.kind === 'channel' && ['voice','forum','notice','event'].includes(a.layout) ? (
        <ChannelSurface a={a} />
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
            <div ref={gallery} className={'scroll page flex ' + a.layout}>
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
function Incoming(){
  const {resource,id}=u.incoming;
  const a=get(resource);
  const item=a?.messages.findLast(m=>m.id===id);
  const alert=item && notice(s,a,item);
  if(!alert) return null;
  return <div className="toast incoming" role="status"><b>{alert.name}</b>
    <span className="cut">{alert.body || L('新訊息|New message')}</span></div>;
}
function App({ c }) {
  const [, update] = useReducer((v) => v + 1, 0);
  init(c, update);
  useRetiredFocus();
  const owner = c.owner.getSnapshot();
  useEffect(() => {
    recoverSession();
    const openLink = () => {
      if (!location.hash.startsWith('#open=')) return;
      try {
        const resource = decodeURIComponent(location.hash.slice(6));
        if (get(resource)) go(resource);
        else toast('目前無法存取此對話|This conversation is not accessible');
      } catch { toast('無效連結|Invalid link'); }
    };
    openLink();
    window.addEventListener('hashchange', openLink);
    const unsub = c.subscribe(() => {
      const prior = x,
        before = s;
      sync();
      if (u.stage==='home' && before.me===s.me &&
        c.owner.getSnapshot().session.status==='unlocked') {
        for (const a of s.list) {
          const previous=before.list.find(y=>y.id===a.id);
          const last=a.messages.at(-1);
          if (!previous || !last || previous.messages.at(-1)?.id === last.id ||
              !notice(s,a,last) || previous.messages.some(m=>m.id===last.id)) continue;
          clearTimeout(u.incomingTimer);
          u.incoming={resource:a.id,id:last.id};
          u.incomingTimer=setTimeout(()=>set({incoming:null}),3200);
        }
      } else u.incoming=null;
      const retired = before.list.filter(
        (a) => !get(a.id) || (a.admin && !get(a.id)?.admin),
      );
      const lost = retired.length > 0;
      const callTarget = u.call && get(u.call.id);
      const sessionCall = callTarget?.kind === 'channel' && ['voice', 'event'].includes(callTarget.layout);
      const callAllowed = !u.call || (sessionCall
        ? callTarget.channelView?.canParticipate && callTarget.channelView.rooms.some(room =>
            room.id === u.call.session && !room.ended && room.current.includes(s.me))
        : callTarget?.canWrite && callTarget.directAllowed !== false);
      if (
        lab.actor &&
        (before.me !== s.me ||
          before.device !== s.device ||
          !callAllowed ||
          c.owner.getSnapshot().session.status !== 'unlocked')
      )
        retireMail();
      if (lost) retireSheets(before, new Set(retired.map((a) => a.id)));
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
        (!callAllowed ||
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
        resetFocus();
        u.visits?.clear();
        u.overDraft.clear();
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
        !u.modal && !u.composerExpanded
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
      window.removeEventListener('hashchange', openLink);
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
  if (['runtime-blocked', 'unqualified'].includes(owner.faults.release))
    return (
      <main className="welcome">
        <small>TEST ONLY</small>
        <h2 role="alert">
          {owner.faults.release === 'runtime-blocked'
            ? L('執行環境遭阻擋|Runtime blocked')
            : L('發行資格不足|Unqualified client')}
        </h2>
        <p>
          {L(
            '無法顯示對話或存取草稿。|Conversations and drafts are unavailable.',
          )}
        </p>
        <button className="action" onClick={() => location.reload()}>
          {L('離開工作區|Leave workspace')}
        </button>
      </main>
    );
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
      {lab.actor && (
        <>
          <LabCall />
          <Relay />
        </>
      )}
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
      <small className="boundary">
        TEST ONLY · {lab.actor ? 'Lab · ' + lab.actor : 'R2.1224b'}
      </small>
      {u.menu && !u.modal && !u.composerExpanded && <Pop m={u.menu} />}
      {u.modal && <Modal m={u.modal} />}
      {u.incoming && !u.toast && !u.modal && u.stage==='home' && <Incoming/>}
      {u.toast && !u.modal && (
        <div className="toast" role="status">
          {u.toast}
        </div>
      )}
    </div>
  );
}
function GenesisExercise({ owner }) {
  const [, refresh] = useReducer((n) => n + 1, 0);
  const act = (type, data = {}) => owner.dispatch({ type, ...data });
  const finish = async () => {
    await act('mnemonic-close');
    location.reload();
  };
  useEffect(() => {
    const sub = owner.subscribe(refresh);
    const timer = setInterval(() => owner.tick(), 500);
    const clear = () => {
      if (document.hidden) void act('mnemonic-close');
    };
    document.addEventListener('visibilitychange', clear);
    return () => {
      clearInterval(timer);
      sub();
      document.removeEventListener('visibilitychange', clear);
      owner.dispose();
    };
  }, [owner]);
  const m = owner.getSnapshot().mnemonic;
  const label = (n) => 'DEMO-WORD-' + String(n).padStart(2, '0');
  const positions = [3, 8, 12, 17, 23],
    step = positions[m.question];
  return (
    <main className="welcome genesis scroll">
      <small>TEST ONLY · 空白工作階段</small>
      <h2>建立身分練習</h2>
      <p>僅使用無效標籤。不接受真實密鑰，也不會建立帳號或登記裝置。</p>
      {m.stage === 'reading' ? (
        <>
          <ol>
            {Array.from({ length: 24 }, (_, i) => (
              <li key={i}>{label(i + 1)}</li>
            ))}
          </ol>
          <button className="primary" onClick={() => act('mnemonic-quiz')}>
            開始核對 · {m.secondsRemaining} s
          </button>
        </>
      ) : m.stage === 'quiz' ? (
        <>
          <h3>第 {m.question + 1} / 5 題</h3>
          <p>請選出第 {step} 個標籤。</p>
          <div key={step} className="practiceOptions">
            {[8, 23, 3, 17, 12].map((n) => (
              <button
                type="button"
                key={n}
                className="action"
                onClick={() => act('mnemonic-answer', { correct: n === step })}
              >
                {label(n)}
              </button>
            ))}
          </div>
        </>
      ) : m.stage === 'passed' ? (
        <p role="status">五題核對完成。未建立身分。</p>
      ) : (
        <>
          {m.stage === 'failed' && (
            <p className="danger">順序不符，這次練習已結束。</p>
          )}
          <button
            className="primary"
            onClick={() => act('mnemonic-begin', { mode: 'genesis' })}
          >
            開始練習
          </button>
        </>
      )}
      <button className="action" onClick={finish}>
        清除並返回
      </button>
    </main>
  );
}
// Keep portrait indexes in the same order as the bundled contact sheet.
const identities = [
  ['maya','Maya Chen'], ['alex','Alex Lin'], ['grace','Grace Yu · 組織管理'],
  ['oliver','Oliver Su'], ['nina','Nina Huang'], ['daniel','Daniel Lee'],
  ['noah','Noah Park'], ['iris','Iris Chang'], ['yuna','Yuna Wu'],
];

function Entry({isolated, reset, practiceOwner}) {
  const [actor, setActor] = useState(lab.actor || 'alex');
  const [confirmReset, setConfirmReset] = useState(false);
  const [feedback, setFeedback] = useState('');
  const photo = identities.findIndex(([id]) => id === actor);
  return (
    <main className="entry">
      <div className="entryPanel">
        <header>
          <h1>EpoCanvas Web</h1>
          <small>TEST ONLY · 合成資料</small>
          <p>{lab.actor
            ? '隔離連線 · 裝置預設關閉。開啟後會向已入會的測試帳號傳送聲音或畫面。伺服器留存操作摘要，不錄製影音。'
            : '對話與設定保存在這台裝置。同一瀏覽器的分頁可以切換帳號互傳訊息。通話僅供本機演練，定位與媒體預覽需瀏覽器授權。'}</p>
        </header>
        <section>
          <h2>選擇測試身分</h2>
          <p>請勿輸入真實憑證、金鑰或私人內容。只選用公開測試檔。</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (confirmReset) return;
            const d = new FormData(e.currentTarget);
            try {
              const account = lab.actor || d.get('actor');
              const scenario = lab.actor ? 'normal' : d.get('scenario');
              root.render(<App c={isolated(account, scenario)} />);
            } catch {
              setFeedback('無法開啟本機工作區。請確認瀏覽器允許這個網站儲存資料，再重試。');
            }
          }}
        >
          <label className="entryField">
            帳號
            <span className="accountPicker">
            <span aria-hidden="true" style={{backgroundPosition: (photo % 3)*50 + "% " + Math.floor(photo/3)*50 + "%"}} />
            <select
              name="actor"
              disabled={!!lab.actor}
              value={actor} onChange={e=>setActor(e.target.value)}
            >
              {[identities[1], identities[0], ...identities.slice(2)].map(([value, name]) => <option key={value} value={value}>{name}</option>)}
            </select>
            </span>
          </label>
          <label className="entryField">
            情境
            <select name="scenario" disabled={!!lab.actor}>
              {Object.entries({
                normal: '一般',
                directory: '獨立頻道與目錄 · 引用測試',
                history: '多日期搜尋 · 12 天 / 11 類',
                slow: '慢速回應',
                reject: '拒絕一次',
                failure: '失敗一次',
                conflict: '版本衝突',
                delayed: '等候送出回應 · 32 秒',
                uncertain: '送出結果未知',
                offline: '離線',
                'runtime-blocked': '執行環境遭阻擋',
                unqualified: '發行資格不足',
                'update-required': '需要更新',
                'update-rejected': '更新遭拒',
                stale: '政策過期',
                recovery: '復原凍結',
                hardened: '等候獨立檢查點',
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
          <button className="primary" disabled={confirmReset}>進入工作區</button>
        </form>
        {confirmReset ? (
          <div className="entryReset" onKeyDown={e => {if (e.key === 'Escape') setConfirmReset(false)}}>
            <p role="alert">清除本機所有測試帳號的演練資料？此操作無法復原。</p>
            <button type="button" autoFocus onClick={()=>setConfirmReset(false)}>取消</button>
            <button type="button" className="erase" onClick={()=>{
              try {reset(); setFeedback('本機演練資料已重設。')}
              catch {setFeedback('無法完成重設，請檢查瀏覽器的儲存權限。')}
              setConfirmReset(false)
            }}>確認清除</button>
          </div>
        ) : (
          <footer>
            {!lab.actor && <button type="button" onClick={() =>
              root.render(<GenesisExercise owner={practiceOwner()} />)
            }>建立身分練習</button>}
            <button type="button" className="erase" onClick={()=>{setFeedback(''); setConfirmReset(true)}}>重設資料</button>
          </footer>
        )}
        {feedback && <p role="status">{feedback}</p>}
        </section>
      </div>
    </main>
  );
}
async function launch() {
  // A failed stylesheet must not expose an unstyled workspace.
  if (!getComputedStyle(document.documentElement).getPropertyValue('--epo-style-ready').trim()) {
    root.render(<main style={{padding:'2rem',fontFamily:'system-ui'}}>
      <h2>EpoCanvas Web · TEST ONLY</h2>
      <p role="alert">無法載入介面樣式。請檢查連線後再試。</p>
      <a href="">重新載入</a>
    </main>);
    return;
  }
  if (import.meta.env.MODE === 'isolated') {
    const { isolated, reset, practiceOwner } = await import('./isolated');
    try {
      await enter();
    } catch {
      root.render(
        <main className="welcome"><h2>EpoCanvas Web · TEST ONLY</h2><p role="alert">隔離測試連結已失效，請使用本次啟動的新連結。</p></main>,
      );
      return;
    }
    root.render(<Entry isolated={isolated} reset={reset} practiceOwner={practiceOwner} />);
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
launch().catch(() => root.render(
  <main className="welcome">
    <h2>EpoCanvas Web · TEST ONLY</h2>
    <p role="alert">無法載入工作區。請檢查連線後再試。</p>
    <button className="primary" onClick={() => location.reload()}>重新載入</button>
  </main>
));
