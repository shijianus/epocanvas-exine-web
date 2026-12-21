// Articulation is local to the symbol. A pose has two directional accents and
// a recovery, specified in em fractions, degrees and relative stretch.
//                    pivot       lead x   y  turn squash   return x y turn
const poses = {
  grin: [50, 49, 0, -3, 2, -10, 1, 2, -3],
  wink: [39, 56, -2, 1, -8, -14, 1, -3, 2],
  kiss: [55, 58, 4, -2, 6, 6, -1, 2, -2],
  sob: [46, 52, -2, 3, -3, 8, 1, -1, 4],
  heat: [50, 87, 1, -6, 3, 10, -2, -3, -4],
  frost: [50, 54, -4, -1, -2, -2, 4, 1, 3],
  snore: [45, 85, 1, -1, 2, 5, -1, 2, -4],
  surprise: [53, 39, 0, 3, 0, 14, 0, -1, -2],
  blush: [50, 71, 2, 2, 4, -4, -1, -1, -3],
  refusal: [50, 78, -6, 0, -5, 1, 5, 0, 4],
  look: [50, 48, 4, -1, 3, -4, -5, 1, -4],
  punch: [38, 89, 3, -5, 8, 4, -2, 2, -3],
  point: [23, 78, 5, -2, -3, -2, -3, 1, 3],
  greet: [51, 86, -1, -2, -10, 5, 1, 1, 9],
  stride: [47, 54, -5, -2, -8, -4, 5, 2, 8],
  breathe: [50, 90, 1, -2, -2, 6, -1, 2, 3],
  tail: [45, 43, -3, 2, -8, -4, 4, -2, 9],
  flap: [50, 54, 0, -4, 3, -14, -1, 2, -3],
  sprout: [48, 99, 1, -2, 5, 8, -2, 1, -4],
  paw: [53, 74, -2, -3, -6, 3, 3, 2, 5],
  fizz: [50, 88, -2, -4, -5, 6, 2, 1, 4],
  slice: [21, 70, 4, -4, -8, -3, -1, 2, 3],
  simmer: [50, 66, 0, -4, 3, 7, -1, 1, -3],
  roll: [50, 57, 4, -2, 10, -6, -2, 1, -6],
  strike: [54, 86, 3, -2, -11, 5, -2, 2, 5],
  bounce: [50, 95, 0, 3, 1, -12, 2, -5, 4],
  coast: [50, 50, -5, -2, -4, -2, 3, 1, 4],
  launch: [50, 87, 3, -6, 5, 4, -2, 1, -3],
  orbit: [50, 50, -2, -2, -13, 3, 2, 1, 7],
  chime: [50, 10, -2, 0, 11, 3, 2, 1, -9],
  click: [50, 88, 1, 2, 3, -10, -1, -2, -3],
  turn: [42, 51, 1, 0, 12, -1, -1, 1, -6],
  flash: [50, 51, 0, -2, 1, 10, -1, 2, -3],
  pulse: [51, 50, 0, -2, 1, 12, 0, 1, -2],
  show: [50, 83, 0, -2, -3, 3, 1, 1, 2],
  cloth: [5, 50, 0, -4, 2, 3, 1, 4, -3],
};
const rules = [
  [/heart|cupid|love_letter/, 'pulse'],
  [/kiss|kissing/, 'kiss'],
  [/wink|stuck_out_tongue/, 'wink'],
  [/laugh|grin|joy|smil|grin|yum|rofl/, 'grin'],
  [/cry|sob|tear|sweat|rain|drop/, 'sob'],
  [/sleep|yawn|tired|weary|zzz/, 'snore'],
  [/cold|ice|snow|shak|freez/, 'frost'],
  [/fire|flame|volcano|hot_|candle/, 'heat'],
  [/astonish|shock|scream|fear|open_mouth|explod|gasp/, 'surprise'],
  [/angry|rage|denied|no_good|disappoint/, 'refusal'],
  [/eyes?|thinking|monocle|neutral|rolling_eyes/, 'look'],
  [/blush|face|pensive|relieved/, 'blush'],
  [/fist|punch|muscle/, 'punch'],
  [/point|finger|arrow|direction/, 'point'],
  [/hand|thumb|palm|clap|wave|victory|sign_of/, 'greet'],
  [/walk|run|danc|jump|cycl|skating|skiing/, 'stride'],
  [/fish|whale|shark|dolphin|snake|lizard|mermaid/, 'tail'],
  [/eagle|bird|wing|butterfly|bee$|bat$|dove|duck|parrot/, 'flap'],
  [
    /tree|plant|herb|leav|flower|blossom|rose|tulip|bouquet|seedling|cactus/,
    'sprout',
  ],
  [/coffee|tea$|stew|soup|ramen|pot_of_food|cooking/, 'simmer'],
  [/beer|wine|bottle|cocktail|cup|drink/, 'fizz'],
  [/pizza|knife|cut|sandwich|cake|wedge/, 'slice'],
  [/ball|soccer|tennis/, 'bounce'],
  [/airplane|rocket|helicopter|parachute|balloon/, 'launch'],
  [/car$|train|boat|ship|bus$|truck|taxi|surf|swim/, 'coast'],
  [/earth|planet|moon|globe|sun|star|sparkle/, 'orbit'],
  [/bell|sound|music|guitar|note|drum/, 'chime'],
  [/lock|phone|keyboard|mouse|keycap|button|computer/, 'click'],
  [/clock|watch|wheel|disc|gear|compass|key$/, 'turn'],
  [/light|bulb|camera|flash|gem|diamond|sign|warning/, 'flash'],
];
const defaultPose = {
  people: 'breathe',
  nature: 'paw',
  foods: 'roll',
  activity: 'strike',
  places: 'show',
  objects: 'turn',
  symbols: 'flash',
  flags: 'cloth',
};
export function gesture(category, id) {
  const part =
    category === 'flags'
      ? 'cloth'
      : rules.find(([r]) => r.test(id))?.[1] || defaultPose[category];
  let [ox, oy, x, y, a, stretch, rx, ry, ra] = poses[part];
  const horizontal = part === 'cloth' || part === 'tail' || part === 'flap';
  const direction = /left|backward/.test(id) ? -1 : 1;
  // Derive separate path handles from the full symbol id, not its position
  // in filtered results. Changing a skin tone retains the gesture.
  let index = 2166136261;
  for (const char of id)
    index = Math.imul(index ^ char.charCodeAt(0), 16777619) >>> 0;
  const intensity = 0.76 + (index % 97) / 200;
  const recoil = 0.68 + ((index >>> 8) % 79) / 130;
  const bias = (((index >>> 16) % 113) - 56) / 32;
  function frame(dx, dy, angle, k, s, b) {
    // Pin both edges of the joint. Only the outer edge flexes, so an
    // expression never separates into two pieces on a strong accent.
    const bend = ((angle * 0.68 + dx * 0.6) * k + b) * direction;
    const extent = 1 + (s * k + dy * 0.45 - b) / 100;
    return horizontal
      ? 'skewY(' + bend.toFixed(4) + 'deg) scaleX(' + extent.toFixed(5) + ')'
      : 'skewX(' + bend.toFixed(4) + 'deg) scaleY(' + extent.toFixed(5) + ')';
  }
  const hinge = (horizontal ? 45 : 54) + (index % 10) + '%';
  return {
    part,
    style: {
      '--origin': horizontal ? hinge + ' ' + oy + '%' : ox + '% ' + hinge,
      '--first': frame(x, y, a, intensity, stretch, bias),
      '--return': frame(rx, ry, ra, recoil, -stretch * 0.56, -bias),
      '--finish': frame(x, y, a, recoil * 0.32, stretch * 0.36, bias * 0.25),
      '--hinge': hinge,
    },
  };
}
