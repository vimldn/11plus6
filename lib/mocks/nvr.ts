// Shared builders for non-verbal and spatial questions.
import { order, type Fig, type MockQuestion, type Shape } from './types';
export const s = (k: Shape['k'], o: Partial<Shape> = {}): Shape => ({ k, ...o });
export function nv(id: string, topic: string, text: string, stem: MockQuestion['stem'], right: Fig, wrong: Fig[], why: string): MockQuestion {
  const all = [right, ...wrong]; const o = order(all.length, id + why);
  return { id, topic, q: text, stem, figOptions: o.map((i) => all[i]), answer: o.indexOf(0), why };
}
export const row = (n: number, k: Shape['k'], y: number, fill: Shape['fill'] = 'none', r = 6): Shape[] => Array.from({ length: n }, (_, i) => s(k, { x: Math.round((i - (n - 1) / 2) * (2 * r + 3)), y, r, fill }));
const cdText = 'The letters are a code for each figure. Work out what each letter stands for. What is the code for the last figure?';
export const cd = (id: string, figs: Fig[], labels: string[], right: string, wrong: string[], why: string): MockQuestion => { const all = [right, ...wrong]; const o = order(5, id); return { id, topic: 'Codes', q: cdText, stem: { kind: 'codes', figs, labels: [...labels, '?'] }, options: o.map((i) => all[i]), answer: o.indexOf(0), why }; };

// ── Spatial reasoning ────────────────────────────────────────────────────────
const cells = (pts: number[][]): Fig => [{ k: 'cells', pts }];
/** Turns ['XX.', '.X.'] into squares. */
export const G = (...rows: string[]): number[][] => rows.flatMap((r, y) => [...r].flatMap((c, x) => (c === 'X' ? [[x, y]] : [])));
export function net(id: string, right: number[][], wrong: number[][][], why: string): MockQuestion {
  return { ...nv(id, 'Nets and cubes', 'Each figure is made of six squares. Which one can be folded to make a closed cube?', undefined, cells(right), wrong.map(cells), why), check: 'net' };
}
/** heights[y][x] is how many blocks are piled on each square. Keep the tall piles at the back so that nothing is hidden. */
const pile = (heights: number[][]): number[][] => heights.flatMap((r, y) => r.flatMap((h, x) => Array.from({ length: h }, (_, z) => [x, y, z])));
export function plan(id: string, heights: number[][], wrong: number[][][], why: string): MockQuestion {
  const right = heights.flatMap((r, y) => r.flatMap((h, x) => (h ? [[x, y]] : [])));
  return { ...nv(id, 'Block models', 'You look straight down on this model from above. Which shape do you see?', { kind: 'one', figs: [[{ k: 'iso', pts: pile(heights) }]] }, cells(right), wrong.map(cells), why), check: 'plan' };
}
export function count(id: string, heights: number[][], wrong: string[], why: string): MockQuestion {
  const n = String(heights.flat().reduce((a, b) => a + b, 0)); const all = [n, ...wrong]; const o = order(all.length, id + why);
  return { id, topic: 'Block models', q: 'How many blocks are in this model? Every block that is off the ground sits on another block.', stem: { kind: 'one', figs: [[{ k: 'iso', pts: pile(heights) }]] }, options: o.map((i) => all[i]), answer: o.indexOf(0), why, check: 'blocks' };
}
type P = [number, number];
const hole = ([x, y]: P): Shape => ({ k: 'circle', x, y, r: 4.5, fill: 'black' });
const sheet: Shape = { k: 'rect', w: 76, h: 76 };
/** Holes are given on the folded part: the left half for one fold, the top left quarter for two. The sheet runs from -38 to 38. */
export function punch(id: string, folds: 1 | 2, holes: P[], wrong: P[][], why: string): MockQuestion {
  const open = holes.flatMap(([x, y]): P[] => (folds === 1 ? [[x, y], [-x, y]] : [[x, y], [-x, y], [x, -y], [-x, -y]]));
  const half: Shape = { k: 'rect', x: -19, w: 38, h: 76, fill: 'grey' }; const quarter: Shape = { k: 'rect', x: -19, y: -19, w: 38, h: 38, fill: 'grey' };
  const across: Shape = { k: 'dash', r: 19, rot: 90, x: -19 };
  const figs: Fig[] = folds === 1 ? [[sheet, { k: 'dash', r: 38 }], [half], [half, ...holes.map(hole)]] : [[sheet, { k: 'dash', r: 38 }], [half, across], [quarter, ...holes.map(hole)]];
  const f = (h: P[]): Fig => [sheet, ...h.map(hole)];
  const text = folds === 1 ? 'A square of paper is folded in half, right over left. Holes are punched through both layers. What does the paper look like when it is opened out?' : 'A square of paper is folded in half, right over left, and then in half again, bottom to top. Holes are punched through all four layers. What does the paper look like when it is opened out?';
  return nv(id, 'Folded paper', text, { kind: 'row', figs }, f(open), wrong.map(f), why);
}
