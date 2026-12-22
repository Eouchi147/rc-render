// actor.js: place a silhouette from the shape library SH (shapes.js, props.js).
// A shape is { w, h, d, det?, rule? }: d is the outline in a box w wide and h high, origin at the top left, standing on y = h, centred on x = w / 2,
// facing right. det is optional inner detail (SVG markup) that takes its colour from var(--det).
// actor(name, x, y, h, o): the base centre goes to (x, y), h is the height on screen in px.
// o: fill, det (colour of the inner detail), flip (face left), rot (degrees, about the base), op, a (moves, data-a), l (loop, data-l), o (origin for the moves, e.g. '50% 100%').
window.SH = window.SH || {};
const actor = (name, x, y, h, o = {}) => {
  const s = SH[name]; if (!s) { (window.MISS ||= []).push('shape ' + name); return ''; }
  const k = h / s.h, f = o.flip ? -1 : 1;
  return `<g transform="translate(${x},${y})"${o.op != null ? ` opacity="${o.op}"` : ''}><g${o.a ? ` data-a="${o.a}"` : ''}${o.l ? ` data-l="${o.l}"` : ''}${o.o ? ` data-o="${o.o}"` : ''}>` +
    `<g transform="${o.rot ? `rotate(${o.rot}) ` : ''}scale(${(k * f).toFixed(4)},${k.toFixed(4)}) translate(${-s.w / 2},${-s.h})" style="--det:${o.det || 'rgba(255,255,255,.2)'}">` +
    `<path d="${s.d}" fill="${o.fill || '#05070b'}"${s.rule ? ` fill-rule="${s.rule}"` : ''}/>${s.det || ''}</g></g></g>`;
};
