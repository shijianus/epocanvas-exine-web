import { encode, receive } from './codecs';
import { lab, ordered, request, sessionRoom } from './lab';
import { u, s, set, record, toast } from './ui';

const peers = new Map();
let muted = false;
function drop(id) {
  const p = peers.get(id);
  if (!p) return;
  peers.delete(id);
  p.video.close();
  p.sound.close();
  p.audio.pause();
  p.audio.srcObject = null;
  p.stream.getTracks().forEach((t) => t.stop());
}
export function output() {
  muted = !muted;
  for (const p of peers.values()) p.audio.muted = muted;
  record('output', !muted);
  set({ speakerMuted: muted });
}
export function leave(remote = false) {
  for (const id of peers.keys()) drop(id);
  if (lab.nonce && !remote)
    ordered({ op: 'leave' }).catch(() =>
      toast('未能確認離會紀錄|Leave not confirmed'),
    );
  for (const e of encoders.values()) e.close();
  encoders.clear();
  packets = [];
  lab.nonce = '';
  lab.callId = '';
  lab.room = '';
  lab.parent = '';
  lab.session = '';
  muted = false;
  u.audioBlocked = false;
  u.speakerMuted = false;
}
export function join(room, video, invite, session = '') {
  const expected = sessionRoom(room, session);
  return ordered({ op: 'join', room, video, invite, ...(session && { session }) }).then(
    ({ nonce, callId, room: admitted, parent, session: admittedSession }) => {
      if (admitted !== expected || parent !== room || admittedSession !== session || typeof nonce !== 'string' || typeof callId !== 'string') throw Error('lab scope');
      lab.callId = callId;
      lab.room = admitted;
      lab.parent = room;
      lab.session = session;
      lab.nonce = nonce;
      u.ringing = null;
    },
  );
}
const encoders = new Map();
let packets = [];
export async function publish() {
  const c = u.call;
  if (!lab.nonce || !c) return;
  for (const kind of ['audio', 'video']) {
    const track = (
      kind === 'audio' ? c.mic : c.screen || c.cam
    )?.getTracks()[0];
    const old = encoders.get(kind);
    if (old?.track === track) continue;
    old?.close();
    encoders.delete(kind);
    packets = packets.filter((x) => x.kind !== kind);
    if (track)
      encoders.set(
        kind,
        encode(kind, track, (packet) => {
          if (peers.size && u.call === c)
            packets.push({
              ...packet,
              targets: [...peers.values()].map((p) => p.nonce),
            });
          if (packets.length > 24) packets.shift();
        }),
      );
  }
  await ordered({
    op: 'media',
    audio: !!c.mic,
    video: !!c.cam,
    screen: !!c.screen,
  });
}
async function playPeer(peer) {
  const outputId = s.prefs.audiooutput || '';
  const { audio } = peer;
  const active = () => peers.get(peer.id) === peer;
  try {
    // Never start on the default speaker while the selected sink is pending.
    if ((audio.sinkId || '') !== outputId) {
      audio.pause();
      if (!audio.setSinkId) throw new Error('sink unavailable');
      await audio.setSinkId(outputId);
    }
    if (active()) await audio.play();
  } catch {
    if (!active()) return;
    audio.pause();
    record('output', 'failed');
    set({ audioBlocked: true });
    if (outputId)
      toast(
        '無法使用選定的喇叭，請檢查音訊設定|Selected speaker unavailable. Check audio settings',
      );
  }
}
function setup(entry) {
  const p = {
    ...entry,
    audio: new Audio(),
    state: 'connected',
    video: receive('video'),
    sound: receive('audio'),
  };
  p.stream = new MediaStream([p.video.track]);
  peers.set(p.id, p);
  p.audio.autoplay = false;
  p.audio.muted = muted;
  p.audio.srcObject = new MediaStream([p.sound.track]);
  void playPeer(p);
  record('network', 'connected');
  return p;
}
export function unlockAudio() {
  record('output', true);
  set({ audioBlocked: false });
  for (const p of peers.values()) void playPeer(p);
}
export const remotes = () => [...peers.values()];
export const remote = (id) => peers.get(id);
export function watch(stop) {
  let running = true,
    timer,
    failures = 0;
  async function tick() {
    const session = lab.nonce;
    try {
      const data = await request({ op: 'poll' });
      if (!running || lab.nonce !== session) return;
      if (!session) {
        if (u.ringing?.nonce !== data.invites[0]?.nonce)
          set({ ringing: data.invites[0] });
        return;
      }
      if (!u.call) return;
      if (session !== data.nonce || data.room !== lab.room || data.parent !== lab.parent || data.session !== lab.session) {
        stop('remote');
        toast('對方已離開或通話已結束|Call ended');
        return;
      }
      let changed = false;
      for (const [id, p] of peers)
        if (!data.peers.some((x) => x.nonce === p.nonce)) {
          record('network', 'disconnected');
          drop(id);
          changed = true;
        }
      for (const entry of data.peers) {
        if (!running || lab.nonce !== session) return;
        let p = peers.get(entry.id);
        if (!p) {
          p = setup(entry);
          changed = true;
        }
        if (JSON.stringify(p.media) !== JSON.stringify(entry.media)) {
          p.media = entry.media;
          changed = true;
        }
      }
      for (const packet of data.packets) {
        const p = peers.get(packet.from);
        if (p?.nonce === packet.nonce)
          (packet.kind === 'video' ? p.video : p.sound).push(packet);
      }
      if (packets.length) {
        const targets = packets[0].targets,
          batch = [];
        let bytes = 0;
        while (
          packets.length &&
          bytes + packets[0].data.length < 480000 &&
          String(packets[0].targets) === String(targets)
        ) {
          const { targets: _, ...packet } = packets.shift();
          bytes += packet.data.length;
          batch.push(packet);
        }
        await request({
          op: 'packets',
          room: lab.room,
          nonce: session,
          targets,
          batch,
        });
      }
      if (changed) set({});
      failures = 0;
    } catch {
      if (running && lab.nonce === session && ++failures >= 3) {
        if (u.call) stop('blocked');
        set({ ringing: null });
        toast('隔離連線失敗，請重新進入|Lab unavailable');
      }
    } finally {
      if (running) timer = setTimeout(tick, lab.nonce ? 65 : 600);
    }
  }
  const failed = () => {
    if (u.call) {
      record('network', 'failed');
      stop('blocked');
      toast('無法解碼或傳送媒體|Media unavailable');
    }
  };
  window.addEventListener('epo-media-error', failed);
  tick();
  const close = () => {
    running = false;
    clearTimeout(timer);
    if (u.call) stop('blocked');
  };
  window.addEventListener('pagehide', close);
  return () => {
    window.removeEventListener('pagehide', close);
    window.removeEventListener('epo-media-error', failed);
    close();
  };
}
