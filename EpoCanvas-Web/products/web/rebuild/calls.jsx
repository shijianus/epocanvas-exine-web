import { lab, ordered, supports, sessionRoom } from './lab';
import * as mesh from './mesh';
import { inspect, waiting, retryPending } from './timeline';
import React, { useEffect, useState, useRef } from 'react';
import {
  client,
  record,
  channelKey,
  u,
  s,
  x,
  p,
  L,
  set,
  get,
  who,
  me,
  go,
  ask,
  dialog,
  toast,
  submit,
  error,
  I,
  B,
  Avatar,
  Row,
} from './ui';
import { Flow, Composer } from './messages';
const actions = {
  busy: '通話中|Busy',
  'expired-invite': '邀請已失效|Invite expired',
  accept: '接聽|Accepted',
  invite: '呼叫|Invite',
  join: '加入|Join',
  leave: '離開|Leave',
  declined: '對方拒接|Declined',
  'peer-left': '對方離開|Peer left',
  network: '媒體連線|Media',
  timeout: '逾時|Timeout',
  'media-state': '媒體狀態|Media',
  'channel-state': '頻道狀態留存|Retained channel state',
  'server-stop': '伺服器中斷|Server interrupted',
  pin: '置頂|Pin',
  role: '角色|Roles',
  rename: '名稱與簡介|Profile',
  member: '成員|Membership',
  icon: '圖示|Icon',
  publishCover: '封面|Cover',
  'poll-closed': '投票結束|Poll ended',
  stage: '通話畫面|Call view',
  video: '視訊|Video',
  audio: '語音|Audio',
  call: '通話|Call',
  chat: '聊天|Chat',
  end: '結束|End',
  reject: '拒接|Declined',
  interrupted: '上次通話中斷|Interrupted call',
  blocked: '無法存取|Access lost',
  focus: '主畫面|Focus',
  grid: '並排|Grid',
  width: '副畫面|Inset',
  mic: '麥克風|Mic',
  cam: '攝影機|Camera',
  screen: '螢幕分享|Share',
  hidden: '隱藏成員|Hide participants',
  resume: '返回通話|Resume',
  output: '音訊輸出|Audio output',
  policy: '權限與設定|Policy',
  send: '傳送|Send',
  recall: '撤回|Recall',
  edit: '編輯|Edit',
  delete: '刪除|Delete',
  vote: '投票|Vote',
  react: '回應|React',
};
export function Timeline({ a, session = u.call?.id === a.id ? u.call.session || '' : '' }) {
  const [open, toggle] = useState(false),
    [frames, show] = useState(null);
  const room = sessionRoom(channelKey(a), session);
  const [, redraw] = useState(0);
  useEffect(() => {
    if (!open) return;
    let n = 0;
    function read() {
      const seq = ++n;
      if (lab.actor && waiting(room)) {
        show(false);
        redraw((v) => v + 1);
        return;
      }
      inspect(room).then(
        (data) => {
          if (n === seq) show(data);
        },
        () => {
          if (n === seq) show(false);
        },
      );
    }
    read();
    const refresh = lab.actor ? setInterval(read, 2500) : null;
    window.addEventListener('epo-frames', read);
    window.addEventListener('storage', read);
    return () => {
      clearInterval(refresh);
      n++;
      window.removeEventListener('epo-frames', read);
      window.removeEventListener('storage', read);
    };
  }, [room, open]);
  if (!s.coverEditing || (lab.actor && !supports(room))) return null;
  return (
    <div className="frameBox">
      <button
        className="action"
        aria-expanded={open}
        onClick={() => {
          show(null);
          toggle(!open);
        }}
      >
        <I n="history" z={16} />
        {L('操作記錄|Activity')}
      </button>
      {open && (
        <div className="frameRows">
          <small>
            {L(
              lab.actor
                ? '隔離通話 · 僅成員可見，未錄製影音|Lab · members only, no recordings'
                : '本機測試 · 對話成員可見，未經伺服器簽署。無錄音或影像。|Local demo · visible to participants, unsigned. No recordings.',
            )}
          </small>
          {lab.actor && waiting(room) ? (
            <div className="riskNote" role="status">
              {L('操作記錄待補送，暫停匯出|Pending reports. Export paused')} ·{' '}
              {waiting(room)}
              <button className="action" onClick={() => retryPending()}>
                {L('立即重試|Retry now')}
              </button>
            </div>
          ) : frames === false ? (
            <p className="danger" role="alert">
              {L('記錄不完整，無法驗證|History integrity check failed')}
            </p>
          ) : frames === null ? (
            '…'
          ) : !frames.length ? (
            L('尚無操作|No events')
          ) : (
            <>
              <button
                className="accent"
                onClick={() => {
                  if (
                    lab.actor &&
                    (waiting(room) || frames.some((f) => f.room !== room))
                  )
                    return;
                  const el = document.createElement('a');
                  el.href = URL.createObjectURL(
                    new Blob([JSON.stringify(frames, null, 2)], {
                      type: 'application/json',
                    }),
                  );
                  el.download = 'frames.json';
                  el.click();
                  setTimeout(() => URL.revokeObjectURL(el.href), 2000);
                }}
              >
                {L('匯出已核對的摘要|Export verified chain')} · {frames.length}
              </button>
              {frames
                .slice()
                .reverse()
                .map((f) => (
                  <details key={f.seq}>
                    <summary>
                      #{f.seq} · {new Date(f.at).toLocaleTimeString()} ·{' '}
                      {who(f.actor).name} · {L(actions[f.event] || f.event)}{' '}
                      {L(
                        {
                          connected: '已連線|Connected',
                          disconnected: '中斷|Disconnected',
                          video: '視訊|Video',
                          audio: '語音|Audio',
                          true: '開|On',
                          false: '關|Off',
                          ok: '完成|OK',
                          failed: '失敗|Failed',
                        }[f.value] || (f.event === 'channel-state' ? '已簽署|Signed' : f.value),
                      )}
                    </summary>
                    <small>
                      {new Date(f.at).toLocaleDateString()} · SHA-256
                      {f.signature && (
                        <>
                          {' '}
                          · {L('簽章通過|Signature verified')} ·{' '}
                          {L(
                            f.origin === 'recovered'
                              ? '補送 · 依接收順序|Recovered · receipt order'
                              : f.origin === 'client'
                                ? '用戶端回報|Client report'
                                : '伺服器觀察|Server event',
                          )}
                        </>
                      )}
                    </small>
                    {f.callId && (
                      <code>
                        {L('通話|Call')} {f.callId}
                      </code>
                    )}
                    {f.event === 'channel-state' && <code>{L('操作內容摘要|Action digest')} {f.value}</code>}
                    <code>{f.hash}</code>
                    <code>← {f.previous || '—'}</code>
                  </details>
                ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}
const layoutKey = (a) => 'epo:layout:' + s.me + ':' + channelKey(a);
function layout(a) {
  try {
    return JSON.parse(localStorage.getItem(layoutKey(a))) || {};
  } catch {
    return {};
  }
}
function arrange(c, patch, event, value) {
  Object.assign(c, patch);
  record(event, value);
  set({});
  try {
    localStorage.setItem(
      layoutKey(get(c.id)),
      JSON.stringify({ grid: c.grid, focus: c.focus, width: c.width }),
    );
  } catch {
    toast('無法記住排列|Layout not persisted');
  }
}
const sessionKey = () =>
  'epo:active-call:' + s.testCase + ':' + s.me + ':' + s.device;
function saveSession(id, session = '') {
  if (!s.coverEditing) return;
  try {
    if (id)
      sessionStorage.setItem(
        sessionKey(),
        lab.actor
          ? JSON.stringify({ id, session: lab.session, callId: lab.callId, issuer: lab.publicKey })
          : JSON.stringify({ id, session, issuer: 'local' }),
      );
    else sessionStorage.removeItem(sessionKey());
  } catch {
    toast('此分頁無法記錄中斷|Session recovery unavailable');
  }
}
export function recoverSession() {
  if (!s.coverEditing || u.call) return;
  try {
    const raw = sessionStorage.getItem(sessionKey());
    if (lab.actor && raw?.startsWith('{')) {
      const old = JSON.parse(raw);
      if (old.issuer === lab.publicKey && get(old.id))
        record('interrupted', '', get(old.id), old.callId, old.session || '');
    } else if (!lab.actor && raw?.startsWith('{')) {
      const old = JSON.parse(raw);
      if (old.issuer === 'local' && get(old.id)) record('interrupted', '', get(old.id), undefined, old.session || '');
    } else if (!lab.actor && get(raw)) record('interrupted', '', get(raw));
    saveSession();
  } catch {
    return;
  }
}
export function stop(reason) {
  saveSession();
  if (u.call && reason !== 'remote')
    record(
      reason === 'blocked' ? 'blocked' : 'end',
      Math.floor((Date.now() - u.call.start) / 1000) + ' s',
    );

  if (lab.actor) mesh.leave(reason === 'remote');
  for (const stream of [u.call?.cam, u.call?.screen, u.call?.mic])
    stream?.getTracks().forEach((t) => t.stop());
  set({ call: null });
}
export async function call(a, video = false, invite = '', session = '') {
  const originalClient = client, actor = s.me;
  if (lab.actor && !supports(channelKey(a)))
    return toast('此對象未加入隔離測試|No connected lab account');
  if (u.call?.id === a.id && (u.call.session || '') === session) return resume();
  if (u.call)
    return ask(
      '切換通話？|Switch calls?',
      get(u.call.id)?.name + ' → ' + a.name,
      () => {
        stop();
        return call(a, video, invite, session);
      },
      '掛斷並切換|End and switch',
      true,
    );
  if (u.dial) return;
  set({ dial: true });
  try {
    await submit('call', { action: 'join', ...(session && { session }) }, a.id);
    if (!get(a.id) || client !== originalClient || s.me !== actor) return;
    if (lab.actor) {
      await mesh.join(channelKey(a), video, invite, session);
      const current = get(a.id),
        permitted = a.kind === 'channel'
          ? current?.channelView?.canParticipate && current.channelView.rooms.some(room => room.id === session && !room.ended && room.current.includes(s.me))
          : current?.canWrite && current.directAllowed !== false;
      if (
        !permitted || client !== originalClient || s.me !== actor ||
        client.owner.getSnapshot().session.status !== 'unlocked'
      ) {
        mesh.leave();
        return;
      }
    }
    go(a.id);
    record(video ? 'video' : 'audio', 'true', a, undefined, session);
    saveSession(a.id, session);
    const prefs = layout(a);
    set({
      call: {
        id: a.id,
        session,
        start: Date.now(),
        grid: !!prefs.grid,
        focus: prefs.focus,
        width: [20, 28, 36].includes(prefs.width) ? prefs.width : 28,
        video,
        showStage: video,
        muted: true,
        chat: false,
        hidden: false,
        group: a.kind !== 'chat',
      },
    });
  } catch (e) {
    if (lab.actor && String(e.message).startsWith('lab '))
      toast('連線失敗或邀請已過期|Connection failed or invitation expired');
    else error(e);
  } finally {
    set({ dial: false });
  }
}
export function resume() {
  if (u.guard) return u.guard(resume);
  record('resume');
  go(u.call.id);
}
function inputConstraint(id) {
  return id ? { deviceId: { exact: id } } : true;
}
async function toggle(k) {
  const a = u.call;
  if (!a || a[k + 'Busy']) return;
  if (a[k]) {
    record(k, false);
    a[k].getTracks().forEach((t) => t.stop());
    a[k] = null;
    if (k === 'mic') a.muted = true;
    if (lab.actor)
      mesh.publish().catch(() => {
        if (u.call === a) {
          record('network', 'failed');
          stop('blocked');
          toast('媒體功能無法使用|Media unavailable');
        }
      });
    if (k === 'cam') a.video = false;
    set({});
    return;
  }
  try {
    a[k + 'Busy'] = true;
    const stream = await (k === 'screen'
      ? navigator.mediaDevices.getDisplayMedia({ video: true })
      : navigator.mediaDevices.getUserMedia({
          // An unsaved device preview must never change the call input.
          audio: k === 'mic' && inputConstraint(s.prefs.audioinput),
          video: k === 'cam' && inputConstraint(s.prefs.videoinput),
        }));
    if (a !== u.call) {
      stream.getTracks().forEach((t) => t.stop());
      return;
    }
    a[k + 'Error'] = null;
    a[k] = stream;
    if (lab.actor)
      mesh.publish().catch(() => {
        if (u.call === a) {
          record('network', 'failed');
          stop('blocked');
          toast('媒體功能無法使用|Media unavailable');
        }
      });
    record(k, true);
    if (k === 'mic') a.muted = false;
    if (k === 'cam') {
      a.video = true;
      a.showStage = true;
    }
    stream.getTracks()[0].onended = () => {
      if (a[k] === stream) toggle(k);
    };
    set({});
  } catch (e) {
    if (a !== u.call) return;
    record(k, 'failed');
    a[k + 'Error'] = e.name;
    toast('未取得裝置或共享權限|Device or screen unavailable');
  } finally {
    a[k + 'Busy'] = false;
  }
}
function Clock() {
  const [n, t] = useState(0);
  useEffect(() => {
    const h = setInterval(
      () => t(Math.floor((Date.now() - (u.call?.start || Date.now())) / 1000)),
      1000,
    );
    return () => clearInterval(h);
  }, []);
  return (
    <b className="online">
      {!s.online
        ? L('重新連線中|Reconnecting')
        : [Math.floor(n / 60), n % 60]
            .map((v) => String(v).padStart(2, '0'))
            .join(':')}
    </b>
  );
}
function Controls() {
  const c = u.call;
  return (
    <div className="line ctl">
      <B
        n={c.muted ? 'mic-off' : 'mic'}
        l={c.muted ? '開啟麥克風|Unmute' : '靜音|Mute'}
        on={() => toggle('mic')}
      />
      <B
        n={c.cam ? 'video' : 'video-off'}
        l="攝影機|Camera"
        on={() => toggle('cam')}
      />
      <B
        n={c.screen ? 'screen-share-off' : 'screen-share'}
        c={c.screen ? 'selected' : ''}
        l={c.screen ? '停止共享|Stop sharing' : '分享螢幕|Share screen'}
        on={() => toggle('screen')}
      />
      <B
        n={u.speakerMuted ? 'volume-x' : 'volume-2'}
        l={
          lab.actor
            ? u.speakerMuted
              ? '開啟聲音|Sound on'
              : '關閉聲音|Sound off'
            : '音訊|Audio'
        }
        on={() =>
          lab.actor
            ? mesh.output()
            : record('output') ||
              dialog(
                '音訊|Audio',
                <Row
                  n="headphones"
                  l="瀏覽器預設輸出|Browser default"
                  sub="本機預覽，沒有遠端音訊|Local preview without remote audio"
                />,
              )
        }
      />
      <B n="hang" c="danger" l="掛斷|End call" on={stop} />
    </div>
  );
}
export function Dock({ settings = false }) {
  const c = u.call;
  if (!c || !get(c.id) || (!settings && !c.group && c.id === x?.id))
    return null;
  const a = get(c.id);
  return (
    <div className="dock">
      <button className="line" onClick={resume}>
        <Clock />
        <span className="cut">
          {get(a.group)?.name} {a.name}
        </span>
        <I n="chevron-right" z={16} />
      </button>
      {c.group && <Controls />}
    </div>
  );
}
export function PrivateBar() {
  return (
    <div className="bar privateControls">
      <Clock />
      <button
        className="action"
        onClick={() => {
          const c = u.call;
          c.showStage = !c.showStage;
          record('stage', c.showStage);
          set({});
        }}
      >
        {L(u.call.showStage ? '回到聊天|Chat' : '通話畫面|Call view')}
      </button>
      <Controls />
    </div>
  );
}
export function Video({ stream }) {
  const ref = useRef();
  useEffect(() => {
    ref.current.srcObject = stream;
  }, [stream]);
  return <video autoPlay playsInline muted ref={ref} />;
}
function useVoiceLevel(mic) {
  const [level, show] = useState('silent');
  useEffect(() => {
    if (!mic || !window.AudioContext) {
      show('silent');
      return;
    }
    const ctx = new AudioContext(),
      signal = ctx.createAnalyser();
    signal.fftSize = 512;
    const buf = new Float32Array(signal.fftSize);
    const src = ctx.createMediaStreamSource(mic);
    src.connect(signal);
    const task = setInterval(() => {
      signal.getFloatTimeDomainData(buf);
      const rms = Math.sqrt(
        buf.reduce((sum, x) => sum + x * x, 0) / buf.length,
      );
      show(
        rms > 0.09
          ? 'high'
          : rms > 0.04
            ? 'mid'
            : rms > 0.012
              ? 'low'
              : 'silent',
      );
    }, 90);
    return () => {
      clearInterval(task);
      src.disconnect();
      ctx.close();
    };
  }, [mic]);
  return level;
}
export function Stage() {
  const c = u.call,
    group = c.group;
  const voice = useVoiceLevel(c.mic),
    names = lab.actor
      ? [...mesh.remotes().map((p) => p.id), s.me]
      : [s.me];
  const lead = names.includes(c.focus) ? c.focus : names[0];
  const ordered = c.grid ? names : [lead, ...names.filter((id) => id !== lead)];
  const mini = c.screen || (!c.session && c.chat);
  return (
    <div className="meeting flex">
      <div className="layoutBar">
        {lab.actor && (
          <small role="status">
            {ordered.length === 1
              ? L('等待加入|Waiting')
              : ordered.length + L(' 人參與| joined')}
          </small>
        )}
        {!lab.actor && <small role="status">{L('本機演練 · 沒有遠端連線|Local rehearsal · No remote connection')}</small>}
        <button
          className="action"
          aria-pressed={!c.grid}
          onClick={() => arrange(c, { grid: false }, 'grid', false)}
        >
          {L('主副畫面|Spotlight')}
        </button>
        <button
          className="action"
          aria-pressed={!!c.grid}
          onClick={() => arrange(c, { grid: true }, 'grid', true)}
        >
          {L('並排|Grid')}
        </button>
        {!c.grid && !mini && (
          <select
            aria-label={L('副畫面大小|Inset size')}
            value={c.width}
            onChange={(e) =>
              arrange(
                c,
                { width: +e.target.value },
                'width',
                e.target.value + '%',
              )
            }
          >
            {[20, 28, 36].map((w) => (
              <option key={w} value={w}>
                {L('副畫面|Inset')} {w}%
              </option>
            ))}
          </select>
        )}
        <Timeline a={x} />
      </div>
      {group && (
        <div className="bar">
          {!c.session && <button
            className="action"
            onClick={() => {
              c.chat = !c.chat;
              record('chat', c.chat);
              set({});
            }}
          >
            <I n="message-square" z={18} />
            {L(c.chat ? '收起聊天|Hide chat' : '會議文字|Chat')}
          </button>}
          <button
            className="action"
            onClick={() => {
              c.video = !c.video;
              record('video', c.video);
              set({});
            }}
          >
            {L(c.video ? '語音排列|Voice layout' : '視訊排列|Video layout')}
          </button>
        </div>
      )}
      {c.screen && (
        <div className="stage">
          <Video stream={c.screen} />
          <button
            className="primary"
            onClick={() => {
              c.hidden = !c.hidden;
              record('hidden', c.hidden);
              set({});
            }}
          >
            {L(
              c.hidden
                ? '顯示參與者|Show participants'
                : '隱藏參與者|Hide participants',
            )}
          </button>
        </div>
      )}
      {(!c.screen || !c.hidden) && (
        <div
          className={
            'participants scroll ' +
            (mini
              ? 'mini'
              : (c.grid ? 'equal' : 'spotlight') +
                (c.video ? ' video' : ' voice'))
          }
          style={{
            '--n': ordered.length,
            '--cols': Math.ceil(Math.sqrt(ordered.length)),
            '--inset': c.width + '%',
          }}
        >
          {ordered.map((k, i) => {
            const a = who(k),
              self = k === s.me,
              live = mesh.remote(k),
              peer = null,
              network = self ? s.network : peer?.network,
              active = self
                ? voice !== 'silent'
                : ['mid', 'high'].includes(peer?.activity);
            const badge =
              network === 'offline'
                ? 'network-interrupted'
                : network === 'poor'
                  ? 'network-1'
                  : network === 'weak'
                    ? 'network-2'
                    : self
                      ? c.micError === 'NotFoundError'
                        ? null
                        : c.micError
                          ? 'circle-alert'
                          : c.muted
                            ? 'mic-off'
                            : 'level-' + voice
                      : peer?.activity === 'muted'
                        ? 'mic-off'
                        : peer?.activity
                          ? 'level-' + peer.activity
                          : null;
            return (
              <button
                key={k}
                className="person"
                aria-label={L('設為主畫面|Focus') + ' · ' + a.name}
                aria-pressed={!c.grid && i === 0}
                onClick={() =>
                  arrange(c, { grid: false, focus: k }, 'focus', k)
                }
              >
                {live &&
                (live.media.video || live.media.screen) &&
                live.stream.getVideoTracks().length ? (
                  <Video stream={live.stream} />
                ) : self && c.cam ? (
                  <Video stream={c.cam} />
                ) : (
                  <div
                    className={
                      'ring ' + (active && network !== 'offline' ? 'talk' : '')
                    }
                  >
                    <Avatar
                      a={{ ...a, status: null }}
                      size={mini ? 42 : c.grid || i === 0 ? 76 : 48}
                    />
                    {badge && (
                      <span className="badge" aria-label={badge}>
                        <I n={badge} z={17} />
                      </span>
                    )}
                  </div>
                )}
                <b>
                  {lab.actor
                    ? {
                        alex: 'Alex Lin',
                        maya: 'Maya Chen',
                        grace: 'Grace Yu',
                      }[k] || a.name
                    : a.name}
                  {live?.media.screen && ' · ' + L('分享畫面|Sharing')}
                  {live &&
                    ' · ' +
                      (live.state === 'connected'
                        ? live.media.audio
                          ? L('麥克風開啟|Mic on')
                          : L('靜音|Muted')
                        : live.state === 'failed'
                          ? L('連線失敗|Failed')
                          : L('連線中|Connecting'))}
                </b>
              </button>
            );
          })}
        </div>
      )}
      {c.chat && !c.session && (
        <>
          <Flow />
          <Composer />
        </>
      )}
    </div>
  );
}

export function LabCall() {
  useEffect(() => {
    const off = mesh.watch(stop);
    retryPending();
    const timer = setInterval(retryPending, 2500);
    window.addEventListener('online', retryPending);
    return () => {
      off();
      clearInterval(timer);
      window.removeEventListener('online', retryPending);
    };
  }, []);
  const invite = u.ringing,
    peer = get(invite?.id);
  if (u.call && u.audioBlocked)
    return (
      <div className="labRing">
        <button className="primary" onClick={mesh.unlockAudio}>
          {L('播放通話聲音|Play call audio')}
        </button>
      </div>
    );
  if (!invite || !peer?.canWrite || u.call || u.modal || u.stage === 'settings')
    return null;
  return (
    <div className="labRing" role="status">
      <Avatar a={peer} size={36} />
      <div>
        <b>{peer.name}</b>
        <small>
          {L(
            invite.video
              ? '視訊邀請|Video invitation'
              : '語音邀請|Audio invitation',
          )}
        </small>
      </div>
      <button
        className="action danger"
        disabled={u.dial}
        onClick={async () => {
          try {
            await ordered({
              op: 'decline',
              room: invite.room,
              invite: invite.nonce,
            });
            set({ ringing: null });
          } catch {
            toast('邀請已失效|Expired');
          }
        }}
      >
        {L('拒接|Decline')}
      </button>
      <button
        disabled={u.dial}
        className="primary"
        onClick={() => call(peer, invite.video, invite.nonce)}
      >
        {L('接聽|Answer')}
      </button>
    </div>
  );
}
