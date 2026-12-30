import type { Fig, Shape } from './types';
const poly = (n: number, r: number) => Array.from({ length: n }, (_, i) => { const a = (i * 2 * Math.PI) / n - Math.PI / 2; return [r * Math.cos(a), r * Math.sin(a)]; });
const pts = (a: number[][]) => a.map(([x, y]) => `${+x.toFixed(2)},${+y.toFixed(2)}`).join(' ');
const FILL = { none: '#fff', black: '#172c25', grey: '#a9b3aa' };
function shape(s: Shape): string {
  const r = s.r ?? 30; const f = FILL[s.fill ?? 'none']; const st = `fill="${f}" stroke="#172c25" stroke-width="2" stroke-linejoin="round"`;
  const P = (a: number[][]) => `<polygon points="${pts(a.map(([x, y]) => [x * r, y * r]))}" ${st}/>`;
  let b = '';
  switch (s.k) {
    case 'circle': b = `<circle r="${r}" ${st}/>`; break;
    case 'square': { const h = r * 0.88; b = `<rect x="${-h}" y="${-h}" width="${2 * h}" height="${2 * h}" ${st}/>`; break; }
    case 'tri': b = P(poly(3, 1)); break;
    case 'pent': b = P(poly(5, 1)); break;
    case 'hex': b = P(poly(6, 1)); break;
    case 'star': b = P(Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2; const q = i % 2 ? 0.42 : 1; return [q * Math.cos(a), q * Math.sin(a)]; })); break;
    case 'arrow': b = P([[0, -1], [0.62, -0.25], [0.24, -0.25], [0.24, 1], [-0.24, 1], [-0.24, -0.25], [-0.62, -0.25]]); break;
    case 'ell': b = P([[-0.7, -1], [-0.15, -1], [-0.15, 0.45], [0.85, 0.45], [0.85, 1], [-0.7, 1]]); break;
    case 'flag': b = `<line x1="${-0.5 * r}" y1="${-r}" x2="${-0.5 * r}" y2="${r}" stroke="#172c25" stroke-width="4" stroke-linecap="round"/>` + P([[-0.5, -1], [0.85, -0.55], [-0.5, -0.1]]); break;
    case 'bar': b = P([[-0.15, -1], [0.15, -1], [0.15, 1], [-0.15, 1]]); break;
  }
  return `<g transform="translate(${s.x ?? 0} ${s.y ?? 0}) rotate(${s.rot ?? 0}) scale(${s.flip ? -1 : 1} 1)">${b}</g>`;
}
const NAME: Record<Shape['k'], string> = { circle: 'circle', square: 'square', tri: 'triangle', pent: 'pentagon', hex: 'hexagon', star: 'star', arrow: 'arrow', ell: 'L shape', flag: 'flag', bar: 'bar' };
const COL = { none: 'white', black: 'black', grey: 'grey' };
export const describe = (f: Fig) => f.map((s) => `${COL[s.fill ?? 'none']} ${NAME[s.k]}${s.rot ? ` turned ${s.rot} degrees clockwise` : ''}${s.flip ? ', flipped' : ''}${s.x || s.y ? ` at ${s.y && s.y < 0 ? 'top' : s.y && s.y > 0 ? 'bottom' : 'middle'} ${s.x && s.x < 0 ? 'left' : s.x && s.x > 0 ? 'right' : 'centre'}` : ''}`).join('; ');
export const figureSvg = (f: Fig, label = '') => `<svg viewBox="-50 -50 100 100" role="img" aria-label="${label}${describe(f)}" xmlns="http://www.w3.org/2000/svg"><rect x="-49" y="-49" width="98" height="98" rx="4" fill="#fff" stroke="#c9cec5" stroke-width="1"/>${f.map(shape).join('')}</svg>`;
