import React, { useState, useRef, useEffect } from 'react';
import { L, s, u, p, get, submit, toast, dialog, I } from './ui';

const palettes = [
  ['#203e53', '#507f92', '#8fc6c3', '#f2b25f', '#fff2d8'],
  ['#623342', '#bd614b', '#eda582', '#7c916a', '#fff2de'],
  ['#164638', '#4a8871', '#90bfa3', '#ffbb6d', '#fffae3'],
  ['#3f355c', '#7777a9', '#baa5c7', '#eb8260', '#fdf3ec'],
  ['#12436c', '#207fab', '#73b9da', '#e07e52', '#f9eecf'],
];
const choices = [
  '唱片|Vinyl',
  '庭園|Garden',
  '折頁|Folds',
  '路線|Route',
  '拼版|Print',
  '聲音|Sound',
];
function artFor(a) {
  const seed = Array.from(a.id || a.name).reduce(
    (n, c) => (n * 31 + c.codePointAt(0)) >>> 0,
    7,
  );
  const shape =
    a.kind === 'room'
      ? 3
      : a.kind === 'channel'
        ? ({ voice: 5, notice: 2, media: 0, show: 1 }[a.layout] ?? 4)
        : a.emoji === '🎧'
          ? 0
          : a.emoji === '🌿'
            ? 1
            : a.emoji === '☕'
              ? 2
              : seed % 6;
  return {
    seed,
    shape,
    tone:
      a.kind === 'room'
        ? (seed + 3) % 5
        : a.kind === 'channel'
          ? (seed + 1) % 5
          : seed % 5,
  };
}
const each = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
export function Print({ art }) {
  const { seed, shape, tone } = art,
    c = palettes[tone],
    r = seed % 31;
  return (
    <svg
      viewBox="0 0 480 220"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="480" height="220" fill={c[4]} />
      {shape === 0 ? (
        <>
          <path d="M0 0h480v220H90Z" fill={c[2]} />
          <circle cx="153" cy="167" r="105" fill={c[3]} />
          <circle cx={328 + r} cy="108" r="151" fill={c[0]} />
          {each(14, (i) => (
            <circle
              key={i}
              cx={328 + r}
              cy="108"
              r={61 + i * 6}
              stroke={c[1]}
              strokeWidth={i % 4 ? 1 : 3}
              fill="none"
            />
          ))}
          <circle cx={328 + r} cy="108" r="49" fill={c[3]} />
          <circle cx={328 + r} cy="108" r="7" fill={c[4]} />
          <path d="M56 0v88l-40 32" fill="none" stroke={c[0]} strokeWidth="8" />
        </>
      ) : shape === 1 ? (
        <>
          <circle cx="324" cy="75" r="102" fill={c[3]} />
          {each(8, (i) => (
            <path
              key={i}
              d={`M${100 + 51 * i} 245 q${-80 + r} ${-155 + (i % 3) * 28} ${i % 2 ? 43 : -115} ${-260 + ((i * 53 + r) % 120)} q116 93 ${i % 2 ? -43 : 115} ${260 - ((i * 53 + r) % 120)}`}
              fill={c[i % 3]}
            />
          ))}
        </>
      ) : shape === 2 ? (
        <>
          {each(7, (i) => (
            <path
              key={i}
              d={`M${i * 69} 0l${67 + r} ${i % 2 ? 149 : 78}L${i * 69} 220h90l${68 + r} -111L${i * 69 + 90} 0Z`}
              fill={c[(i + seed) % 4]}
            />
          ))}
        </>
      ) : shape === 3 ? (
        <>
          <path fill={c[2]} d="M0 163Q89 188 182 78T405 0H480V220H0Z" />
          <path fill={c[1]} d="M60 220Q260 129 307 141T480 40V220Z" />
          <path
            d={`M0 218L137 78H${198 + r}L283 146H365L451 53H490`}
            stroke={c[0]}
            strokeWidth="8"
            fill="none"
          />
          {[137, 283, 451].map((x, i) => (
            <circle
              key={i}
              cx={x}
              cy={[78, 146, 53][i]}
              r={i === 1 ? 19 : 12}
              fill={i === 1 ? c[3] : c[4]}
              stroke={c[0]}
              strokeWidth="7"
            />
          ))}
        </>
      ) : shape === 4 ? (
        <>
          {each(8, (i) => {
            const x = 20 + (i % 4) * 115,
              y = i > 3 ? 110 : 0;
            return (
              <g key={i}>
                <rect
                  x={x}
                  y={y}
                  width="115"
                  height="110"
                  fill={c[(i + seed) % 4]}
                />
                <path
                  d={`M${x} ${y}h115a115 110 0 0 1 -115 110Z`}
                  fill={c[(i + seed + 2) % 5]}
                />
                <circle
                  cx={x + 56}
                  cy={y + 54}
                  r={12 + ((seed + i * 7) % 30)}
                  fill={c[(i + seed + 1) % 4]}
                />
              </g>
            );
          })}
        </>
      ) : (
        each(30, (i) => {
          const h =
            14 + Math.abs(162 * Math.sin((i + r) / 4) * Math.cos(i / 3));
          return (
            <rect
              key={i}
              x={16 * i}
              y={110 - h / 2}
              width="10"
              height={h}
              rx="5"
              fill={c[(i + seed) % 4]}
            />
          );
        })
      )}
    </svg>
  );
}
const canChange = (id) => id === s.me || get(id)?.canIcon;
const scopeLabels = {
  everyone: '所有人|Everyone',
  contacts: '聯絡人|Contacts',
  nobody: '僅自己|Only me',
  members: '有權查看的成員|Authorized members',
  owner: '僅擁有者|Owner only',
};
function Editor({ draft }) {
  const [scope, change] = useState(draft.scope);
  const exceptions = Object.values(p['exceptions:ProfileCover'] || {}).filter(
    Boolean,
  ).length;
  const [art, set] = useState(draft.initial),
    [error, warn] = useState(''),
    [image, photo] = useState(null),
    [crop, adjust] = useState([100, 50, 50]),
    token = useRef(0),
    canvas = useRef();
  useEffect(
    () => () => {
      token.current++;
      draft.busy = true;
    },
    [],
  );
  useEffect(() => {
    if (!image || !canvas.current) return;
    const el = canvas.current,
      ctx = el.getContext('2d'),
      scale =
        (Math.max(el.width / image.width, el.height / image.height) * crop[0]) /
        100;
    const w = image.width * scale,
      h = image.height * scale;
    ctx.fillStyle = '#f3efe8';
    ctx.fillRect(0, 0, el.width, el.height);
    ctx.drawImage(
      image,
      ((el.width - w) * crop[1]) / 100,
      ((el.height - h) * crop[2]) / 100,
      w,
      h,
    );
    draft.value = el.toDataURL('image/jpeg', 0.86);
    draft.busy = false;
  }, [image, crop]);
  function pick(v) {
    token.current++;
    warn('');
    photo(null);
    set(v);
    draft.value = v;
    draft.busy = false;
  }
  async function file(e) {
    const f = e.target.files?.[0];
    if (!f) return;
    e.target.value = '';
    const rev = ++token.current;
    draft.busy = true;
    warn(L('讀取中…|Loading…'));
    try {
      if (
        f.size > 8 * 1024 * 1024 ||
        !['image/png', 'image/jpeg', 'image/webp'].includes(f.type)
      )
        throw Error();
      const img = await createImageBitmap(f);
      if (rev !== token.current) {
        img.close();
        return;
      }
      if (img.width * img.height > 36000000) {
        img.close();
        throw Error();
      }
      adjust([100, 50, 50]);
      warn('');
      photo(img);
    } catch {
      if (rev === token.current)
        warn(
          L(
            '無法讀取，請選 8 MB 以內、3600 萬畫素以下的 JPG、PNG 或 WebP。|Use a valid JPG, PNG or WebP up to 8 MB and 36 MP.',
          ),
        );
    }
  }
  useEffect(() => () => image?.close(), [image]);
  return (
    <div className="printEditor">
      <div className="proof">
        {image ? (
          <canvas width="960" height="440" ref={canvas} />
        ) : typeof art === 'string' ? (
          <img src={art} alt={L('目前封面|Current cover')} />
        ) : (
          <Print art={art || draft.base} />
        )}
      </div>
      <div className="scopeControl">
        <label>
          {L('誰可以查看封面|Cover visibility')}
          <select
            value={scope}
            onChange={(e) => {
              draft.scope = e.target.value;
              change(draft.scope);
            }}
          >
            {(draft.self
              ? ['contacts', 'everyone', 'nobody']
              : ['members', 'owner']
            ).map((v) => (
              <option value={v} key={v}>
                {L(scopeLabels[v])}
              </option>
            ))}
          </select>
        </label>
        <small>
          {L(
            '儲存後套用至本瀏覽器內的合成帳號。|Applies to synthetic accounts in this browser on save.',
          )}
          {draft.self &&
            exceptions > 0 &&
            ' ' +
              L('仍套用個人隱私例外|Privacy exceptions still apply') +
              ' · ' +
              exceptions}
        </small>
      </div>
      {draft.previous && (
        <button
          type="button"
          className="action"
          onClick={() => pick(draft.previous)}
        >
          {L('載入舊版本機封面|Load previous private cover')}
        </button>
      )}
      <label className="pickPrint">
        <I n="cloud-upload" z={18} />
        {L('選擇相片|Select a photo')}
        <input
          aria-label={L('選擇相片|Select a photo')}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={file}
        />
      </label>
      {error && (
        <small className="red" role="alert">
          {error}
        </small>
      )}
      {image &&
        ['縮放|Zoom', '水平|Horizontal', '垂直|Vertical'].map((l, i) => (
          <label className="printSlider" key={l}>
            {L(l)}
            <input
              type="range"
              min={i ? 0 : 100}
              max={i ? 100 : 300}
              value={crop[i]}
              onChange={(e) =>
                adjust(crop.map((v, j) => (i === j ? +e.target.value : v)))
              }
            />
            {crop[i]}%
          </label>
        ))}
      <div className="printOptions">
        {choices.map((l, i) => {
          const v = { ...draft.base, shape: i, tone: i % 5 };
          return (
            <button
              type="button"
              key={l}
              aria-pressed={!image && (art || draft.base).shape === i}
              onClick={() => pick(v)}
            >
              <Print art={v} />
              {L(l)}
            </button>
          );
        })}
      </div>
      <button type="button" className="action" onClick={() => pick(null)}>
        <I n="rotate-ccw" z={15} />
        {L('移除封面，還原預設|Remove and restore default')}
      </button>
    </div>
  );
}
export function Cover({ a, guest }) {
  const key = 'cover:' + a.id,
    custom = a.cover,
    base = artFor(a);
  function edit() {
    const actor = s.me,
      draft = {
        base,
        self: a.id === actor,
        scope: a.coverScope,
        revision: a.coverRevision,
        previous: p[key],
        initial: custom || null,
        value: custom || null,
      };
    dialog(
      '自訂封面|Customize cover',
      <Editor draft={draft} />,
      '儲存|Save',
      async () => {
        if (draft.busy) return false;
        if (s.me !== actor || u.profile !== a.id || !canChange(a.id)) {
          toast('無法儲存，請檢查圖片及權限。|Check image and permissions.');
          return false;
        }
        if (!draft.value && !draft.initial && !draft.previous) {
          toast('請先選擇圖片或圖案|Choose a photo or design first');
          return false;
        }
        await submit(
          'publishCover',
          { art: draft.value, scope: draft.scope },
          a.id,
          draft.revision,
        );
      },
    );
  }
  return (
    <div
      className={'folioPrint' + (typeof custom === 'string' ? ' custom' : '')}
    >
      {typeof custom === 'string' ? (
        <img alt={L('自訂封面|Custom cover')} src={custom} />
      ) : (
        <Print art={custom || base} />
      )}
      {!guest &&
        s.coverEditing &&
        a.coverRevision != null &&
        canChange(a.id) && (
          <button onClick={edit}>
            <I n="image" z={16} />
            {L(custom ? '更換封面|Change cover' : '自訂封面|Customize cover')}
          </button>
        )}
    </div>
  );
}
