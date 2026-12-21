// Short-lived local VP8 / Opus packets only. Decode to live tracks, never a file.
const audioConfig = { codec: 'opus', sampleRate: 48000, numberOfChannels: 2 };
function failure(error) {
  window.dispatchEvent(
    new CustomEvent('epo-media-error', { detail: error.name }),
  );
}
export function encode(kind, track, send) {
  const video = kind === 'video';
  const { width, height } = track.getSettings();
  const scale = Math.min(1, 720 / width, 540 / height);
  const config = video
    ? {
        codec: 'vp8',
        width: 2 * Math.round((width * scale) / 2),
        height: 2 * Math.round((height * scale) / 2),
        bitrate: 580000,
        framerate: 20,
        latencyMode: 'realtime',
      }
    : { ...audioConfig, bitrate: 48000 };
  let ctx, out;
  if (!video) {
    ctx = new AudioContext({ sampleRate: 48000 });
    out = ctx.createMediaStreamDestination();
    ctx.createMediaStreamSource(new MediaStream([track])).connect(out);
    ctx.resume().catch(failure);
  }
  const reader = new MediaStreamTrackProcessor({
    track: video ? track : out.stream.getAudioTracks()[0],
  }).readable.getReader();
  const Encoder = video ? VideoEncoder : AudioEncoder;
  let closed = false,
    last = -Infinity,
    keyframe = -Infinity;
  const encoder = new Encoder({
    error: failure,
    output(chunk) {
      if (closed || chunk.byteLength > 240000) return;
      const bytes = new Uint8Array(chunk.byteLength);
      chunk.copyTo(bytes);
      let raw = '';
      for (let i = 0; i < bytes.length; i += 8192)
        raw += String.fromCharCode(...bytes.subarray(i, i + 8192));
      send({ kind, type: chunk.type, ts: chunk.timestamp, data: btoa(raw) });
    },
  });
  const close = () => {
    closed = true;
    reader.cancel().catch(() => {});
    if (encoder.state !== 'closed') encoder.close();
    out?.stream.getTracks().forEach((t) => t.stop());
    ctx?.close();
  };
  try {
    encoder.configure(config);
  } catch (e) {
    close();
    throw e;
  }
  async function pump() {
    while (!closed) {
      const { value, done } = await reader.read();
      if (done) return;
      try {
        if (closed || encoder.encodeQueueSize > 4) continue;
        if (video) {
          if (value.timestamp - last < 48000) continue;
          last = value.timestamp;
          const keyFrame = last - keyframe > 750000;
          if (keyFrame) keyframe = last;
          encoder.encode(value, { keyFrame });
        } else encoder.encode(value);
      } finally {
        value.close();
      }
    }
  }
  pump().catch((e) => {
    if (!closed) failure(e);
  });
  return { track, close };
}
export function receive(kind) {
  const video = kind === 'video',
    Decoder = video ? VideoDecoder : AudioDecoder,
    Chunk = video ? EncodedVideoChunk : EncodedAudioChunk;
  const track = new MediaStreamTrackGenerator({ kind }),
    writer = track.writable.getWriter();
  let closed = false,
    waiting = video;
  const decoder = new Decoder({
    error: failure,
    output(frame) {
      if (closed || writer.desiredSize < 0) {
        frame.close();
        return;
      }
      writer
        .write(frame)
        .catch((e) => {
          if (!closed) failure(e);
        })
        .finally(() => frame.close());
    },
  });
  decoder.configure(
    video ? { codec: 'vp8', optimizeForLatency: true } : audioConfig,
  );
  return {
    track,
    push(packet) {
      if (waiting && packet.type !== 'key') return;
      waiting = false;
      decoder.decode(
        new Chunk({
          timestamp: packet.ts,
          type: packet.type,
          data: Uint8Array.from(atob(packet.data), (x) => x.charCodeAt(0)),
        }),
      );
    },
    close() {
      closed = true;
      if (decoder.state !== 'closed') decoder.close();
      writer.abort().catch(() => {});
      track.stop();
    },
  };
}
