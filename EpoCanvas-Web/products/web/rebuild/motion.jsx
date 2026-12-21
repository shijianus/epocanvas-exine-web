import React, { useEffect, useRef } from 'react';
import { gesture } from './gesture';
import data from '@emoji-mart/data';

// Match the complete native sequence (including ZWJ and regional indicators).
const recipes = new Map();
const motions = [
  [/heart|kiss|love|cupid|pulse/, 'beat'],
  [/joy|laugh|grin|rofl|tears|smile|sweat/, 'laugh'],
  [/sleep|tired|relieved|cloud|moon/, 'sleep'],
  [/astonished|scream|fear|open_mouth|surpris|boom|explod/, 'gasp'],
  [/wave|clap|hand|thumb|fist|palm|finger|point|sign_of/, 'wave'],
  [/angry|rage|no_good|confound|shaking|cold/, 'shake'],
  [/fly|bird|butterfly|bee|dove|airplane|rocket|balloon/, 'rise'],
  [/wheel|soccer|clock|disc|gear|sun|star|sparkle|snowflake/, 'spin'],
  [/coffee|tea|wine|cup|drink|beer|bottle/, 'toast'],
  [/running|dance|sport|jump|ball|bounc/, 'play'],
  [/fish|whale|boat|ship|surf|swim/, 'sail'],
  [/rain|drop|cry|sad|disappointed|sob/, 'sigh'],
];
const family = {
  people: 'nod',
  nature: 'sway',
  foods: 'taste',
  activity: 'play',
  places: 'travel',
  objects: 'tilt',
  symbols: 'signal',
  flags: 'flag',
};
for (const c of data.categories)
  for (const id of c.emojis) {
    const motion =
      c.id === 'flags'
        ? 'flag'
        : motions.find(([r]) => r.test(id))?.[1] || family[c.id];
    const recipe = { id, motion, ...gesture(c.id, id) };
    for (const skin of data.emojis[id].skins) recipes.set(skin.native, recipe);
  }
export const hasGlyph = (v) => recipes.has(v);
let observer;
function track(el) {
  observer ??= new IntersectionObserver((events) => {
    for (const e of events) e.target.dataset.play = String(e.isIntersecting);
  });
  observer.observe(el);
  return () => observer.unobserve(el);
}
const originals = ['❤️', '👍', '😂', '😮', '👏'];
function Detail({ value: v }) {
  const outline = {
    fill: 'none',
    stroke: '#633714',
    strokeWidth: 2.4,
    strokeLinecap: 'round',
  };
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40">
      {v === '❤️' ? (
        <>
          <path
            fill="#f43e62"
            d="M20 36C16 33 2 24 2 14C2 3 14 1 20 10C26 1 38 3 38 14C38 24 24 33 20 36Z"
          />
          <path
            className="shine"
            fill="white"
            d="M11 7L12 12L17 13L12 14L11 19L10 14L5 13L10 12Z"
          />
        </>
      ) : v === '👍' ? (
        <>
          <path
            className="thumb"
            fill="#ffbd36"
            stroke="#db8520"
            d="M11 18Q18 14 19 6C20 1 26 4 25 11L24 16H33Q38 16 36 22L33 32Q32 36 27 36L11 35Z"
          />
          <rect x="3" y="17" width="8" height="20" rx="2" fill="#268acb" />
          <path
            className="shine"
            stroke="#f29a1d"
            strokeWidth="2.5"
            strokeLinecap="round"
            d="M30 10l4-4M31 13h6M13 10l-3-4"
          />
        </>
      ) : v === '👏' ? (
        <>
          {[0, 1].map((i) => (
            <path
              key={i}
              className={i ? 'palm' : ''}
              transform={i ? undefined : 'translate(6 -3)'}
              fill={i ? '#ffcd47' : '#e78819'}
              stroke="#cd791c"
              d="M20 38L6 22Q4 18 8 19L15 25L4 12Q3 8 7 10L18 21L8 7Q8 4 11 5L21 18L15 7Q16 4 19 7L29 21L29 15Q31 10 33 15L34 27L29 35Z"
            />
          ))}
          <path
            className="shine"
            stroke="#ec9525"
            strokeWidth="2"
            strokeLinecap="round"
            d="M27 8V2M31 9L35 4M34 12L39 11"
          />
        </>
      ) : (
        <>
          <circle cx="20" cy="20" r="18" fill="#ffc333" />
          {v === '😂' ? (
            <>
              <path {...outline} d="M7 17Q12 10 16 17M24 17Q28 10 33 17" />
              <path
                className="jaw"
                fill="#652f21"
                d="M8 21Q20 25 32 21C29 38 11 38 8 21Z"
              />
              <path fill="white" d="M9 21Q20 24 31 21L29 25H11Z" />
              <path
                className="tears"
                fill="#209ee8"
                d="M8 17Q-5 22 3 27Q10 29 8 17M32 17Q45 22 37 27Q30 29 32 17"
              />
            </>
          ) : (
            <>
              <g className="blink" fill="#50301c">
                <ellipse cx="13" cy="15" rx="2.5" ry="4" />
                <ellipse cx="27" cy="15" rx="2.5" ry="4" />
              </g>
              <ellipse
                className="jaw"
                cx="20"
                cy="27"
                rx="5"
                ry="6"
                fill="#632a21"
              />
            </>
          )}
        </>
      )}
    </svg>
  );
}
export function MotionEmoji({ value }) {
  const ref = useRef(null),
    recipe = recipes.get(value);
  useEffect(() => (ref.current ? track(ref.current) : undefined), [recipe]);
  if (!recipe) return value;
  const seed = Array.from(value).reduce(
    (a, b) => (a * 31 + b.codePointAt(0)) >>> 0,
    0,
  );
  return (
    <span
      ref={ref}
      className="glyph"
      role="img"
      aria-label={value}
      data-motion={recipe.motion}
      data-part={recipe.part}
      data-symbol={recipe.id}
      style={{
        ...recipe.style,
        '--period': 2.45 + (seed % 17) / 13 + 's',
        '--phase': -(seed % 137) / 39 + 's',
      }}
    >
      {originals.includes(value) ? (
        <>
          <b className="nativeLabel">{value}</b>
          <Detail value={value} />
        </>
      ) : (
        <span className="articulation" data-ink={value} aria-hidden="true">
          <span>{value}</span>
        </span>
      )}
    </span>
  );
}
