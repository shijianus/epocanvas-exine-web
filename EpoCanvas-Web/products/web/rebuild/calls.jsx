import React, { useEffect, useState, useRef } from 'react';
import {
  client,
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
export function stop() {
  for (const stream of [u.call?.cam, u.call?.screen, u.call?.mic])
    stream?.getTracks().forEach((t) => t.stop());
  set({ call: null });
}
export async function call(a, video = false) {
  if (u.call?.id === a.id) return resume();
  if (u.call)
    return ask(
      '切換通話？|Switch calls?',
      get(u.call.id)?.name + ' → ' + a.name,
      () => {
        stop();
        return call(a, video);
      },
      '掛斷並切換|End and switch',
      true,
    );
  if (u.dial) return;
  set({ dial: true });
  try {
    await submit('call', { action: 'join' }, a.id);
    if (!get(a.id)) return;
    go(a.id);
    set({
      call: {
        id: a.id,
        start: Date.now(),
        video,
        muted: true,
        chat: false,
        hidden: false,
        group: a.kind !== 'chat',
      },
    });
  } catch (e) {
    error(e);
  } finally {
    set({ dial: false });
  }
}
export function resume() {
  if (u.guard) return u.guard(resume);
  go(u.call.id);
}
async function toggle(k) {
  const a = u.call;
  if (a[k]) {
    a[k].getTracks().forEach((t) => t.stop());
    a[k] = null;
    if (k === 'mic') a.muted = true;
    if (k === 'cam') a.video = false;
    set({});
    return;
  }
  try {
    const stream = await (k === 'screen'
      ? navigator.mediaDevices.getDisplayMedia({ video: true })
      : navigator.mediaDevices.getUserMedia({
          audio: k === 'mic',
          video: k === 'cam',
        }));
    if (a !== u.call) {
      stream.getTracks().forEach((t) => t.stop());
      return;
    }
    a[k + 'Error'] = null;
    a[k] = stream;
    if (k === 'mic') a.muted = false;
    if (k === 'cam') a.video = true;
    stream.getTracks()[0].onended = () => {
      if (a[k] === stream) toggle(k);
    };
    set({});
  } catch (e) {
    a[k + 'Error'] = e.name;
    toast('未取得裝置或共享權限|Device or screen unavailable');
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
        n="volume-2"
        l="音訊|Audio"
        on={() =>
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
    <div className="bar">
      <Clock />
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
    roster = s.roster?.[x.id] || [],
    names = group
      ? [...new Set([...roster.map((a) => a.id), s.me])]
      : [x.id, s.me];
  return (
    <div className="meeting flex">
      {group && (
        <div className="bar">
          <button
            className="action"
            onClick={() => {
              c.chat = !c.chat;
              set({});
            }}
          >
            <I n="message-square" z={18} />
            {L(c.chat ? '收起聊天|Hide chat' : '會議文字|Chat')}
          </button>
          <button
            className="action"
            onClick={() => {
              c.video = !c.video;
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
            (c.screen || c.chat ? 'mini' : c.video ? 'video' : '')
          }
        >
          {names.map((k, i) => {
            const a = who(k),
              self = k === s.me,
              peer = roster.find((y) => y.id === k),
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
              <div key={k} className="person">
                {self && c.cam ? (
                  <Video stream={c.cam} />
                ) : (
                  <div
                    className={
                      'ring ' + (active && network !== 'offline' ? 'talk' : '')
                    }
                  >
                    <Avatar
                      a={{ ...a, status: null }}
                      size={c.chat || c.screen ? 42 : 76}
                    />
                    {badge && (
                      <span className="badge" aria-label={badge}>
                        <I n={badge} z={17} />
                      </span>
                    )}
                  </div>
                )}
                <b>{a.name}</b>
              </div>
            );
          })}
        </div>
      )}
      {c.chat && (
        <>
          <Flow />
          <Composer />
        </>
      )}
    </div>
  );
}
