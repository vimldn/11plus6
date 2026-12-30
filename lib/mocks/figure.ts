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
    case 'rect': { const w = s.w ?? 60, h = s.h ?? 60; b = `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" ${st}/>`; break; }
    case 'dash': b = `<line x1="0" y1="${-r}" x2="0" y2="${r}" stroke="#172c25" stroke-width="2" stroke-dasharray="5 4"/>`; break;
    case 'cells': { const p = s.pts!; const xs = p.map((c) => c[0]), ys = p.map((c) => c[1]); const W = Math.max(...xs) - Math.min(...xs) + 1, H = Math.max(...ys) - Math.min(...ys) + 1; const u = Math.min(18, 84 / Math.max(W, H)); b = p.map(([x, y]) => `<rect x="${+((x - Math.min(...xs) - W / 2) * u).toFixed(2)}" y="${+((y - Math.min(...ys) - H / 2) * u).toFixed(2)}" width="${+u.toFixed(2)}" height="${+u.toFixed(2)}" ${st}/>`).join(''); break; }
    case 'iso': b = iso(s.pts!); break;
    case 'bar': b = P([[-0.15, -1], [0.15, -1], [0.15, 1], [-0.15, 1]]); break;
  }
  return `<g transform="translate(${s.x ?? 0} ${s.y ?? 0}) rotate(${s.rot ?? 0}) scale(${s.flip ? -1 : 1} 1)">${b}</g>`;
}
// A pile of cubes. Each point is [x, y, z]; x runs down to the right, y down to the left, z up.
function iso(cubes: number[][]): string {
  const pr = (x: number, y: number, z: number) => [(x - y) * 0.866, (x + y) * 0.5 - z];
  const all = cubes.flatMap(([x, y, z]) => [0, 1].flatMap((i) => [0, 1].flatMap((j) => [0, 1].map((k) => pr(x + i, y + j, z + k)))));
  const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]); const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys); const u = Math.min(22, 88 / Math.max(x1 - x0, y1 - y0));
  const face = (c: number[][], f: string) => `<polygon points="${pts(c.map(([x, y, z]) => { const [a, b] = pr(x, y, z); return [(a - (x0 + x1) / 2) * u, (b - (y0 + y1) / 2) * u]; }))}" fill="${f}" stroke="#172c25" stroke-width="1.5" stroke-linejoin="round"/>`;
  return [...cubes].sort((a, b) => a[0] + a[1] + a[2] - (b[0] + b[1] + b[2])).map(([x, y, z]) => face([[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]], '#fff') + face([[x, y + 1, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]], '#cfd6ce') + face([[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]], '#8f9c92')).join('');
}
const grid = (p: number[][]) => { const xs = p.map((c) => c[0]), ys = p.map((c) => c[1]); const out: string[] = []; for (let y = Math.min(...ys); y <= Math.max(...ys); y++) { const a: number[] = []; for (let x = Math.min(...xs); x <= Math.max(...xs); x++) if (p.some((c) => c[0] === x && c[1] === y)) a.push(x - Math.min(...xs) + 1); out.push(`row ${y - Math.min(...ys) + 1}, columns ${a.join(' ')}`); } return out.join('; '); };
const NAME: Record<Shape['k'], string> = { circle: 'circle', square: 'square', tri: 'triangle', pent: 'pentagon', hex: 'hexagon', star: 'star', arrow: 'arrow', ell: 'L shape', flag: 'flag', bar: 'bar', rect: 'sheet of paper', dash: 'dotted fold line', cells: 'squares', iso: 'pile of blocks' };
const COL = { none: 'white', black: 'black', grey: 'grey' };
export const describe = (f: Fig) => f.map((s) => s.k === 'cells' ? `squares joined together: ${grid(s.pts!)}` : s.k === 'iso' ? 'a pile of blocks' : `${COL[s.fill ?? 'none']} ${NAME[s.k]}${s.rot ? ` turned ${s.rot} degrees clockwise` : ''}${s.flip ? ', flipped' : ''}${s.x || s.y ? ` at ${s.y && s.y < 0 ? 'top' : s.y && s.y > 0 ? 'bottom' : 'middle'} ${s.x && s.x < 0 ? 'left' : s.x && s.x > 0 ? 'right' : 'centre'}` : ''}`).join('; ');
export const figureSvg = (f: Fig, label = '') => `<svg viewBox="-50 -50 100 100" role="img" aria-label="${label}${describe(f)}" xmlns="http://www.w3.org/2000/svg"><rect x="-49" y="-49" width="98" height="98" rx="4" fill="#fff" stroke="#c9cec5" stroke-width="1"/>${f.map(shape).join('')}</svg>`;
