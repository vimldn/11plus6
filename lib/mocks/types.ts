// Full mock tests, 30 December 2026. Every question, passage and diagram is original.
export type Shape = { k: 'circle' | 'square' | 'tri' | 'pent' | 'hex' | 'star' | 'arrow' | 'ell' | 'flag' | 'bar' | 'rect' | 'dash' | 'cells' | 'iso'; w?: number; h?: number; pts?: number[][]; x?: number; y?: number; r?: number; rot?: number; flip?: boolean; fill?: 'none' | 'black' | 'grey' };
export type Fig = Shape[];
export type MockQuestion = {
  id: string; topic: string; q: string; why: string;
  options?: string[]; figOptions?: Fig[]; answer: number; // index of the right option
  marks?: number; // worth more than one mark
  open?: { marks: number; lines: number; guide: string[] }; // longer answer, marked by a grown-up
  accept?: string[]; // written answers: first entry is shown as the answer
  stem?: { figs: (Fig | null)[]; labels?: string[]; kind: 'row' | 'pairs' | 'codes' | 'one' };
  check?: string; // sum the checking script evaluates. Never sent to the browser.
};
export type MockSection = { id: string; paper: string; name: string; minutes: number; intro: string; passage?: { title: string; paras: string[]; until?: number }; questions: MockQuestion[] };
export type MockTest = { slug: string; name: string; short: string; optionCount: number; sections: MockSection[]; writing?: { minutes: number; prompts: string[] } };

// Compact authoring form: topic, question, right answer, wrong answers, explanation, optional check.
export type Row = [string, string, string, string[], string, string?];
const hash = (s: string) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
export function order(n: number, seed: string): number[] {
  const a = Array.from({ length: n }, (_, i) => i); let h = hash(seed);
  for (let i = n - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0; h ^= h >>> 13; const j = (h >>> 0) % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
export function mc(prefix: string, rows: Row[]): MockQuestion[] {
  return rows.map(([topic, q, right, wrong, why, check], i) => {
    const id = `${prefix}-${i + 1}`; const all = [right, ...wrong]; const o = order(all.length, id + q);
    return { id, topic, q, why, options: o.map((x) => all[x]), answer: o.indexOf(0), ...(check ? { check } : {}) };
  });
}
export type WrittenRow = [string, string, string[], string, string?];
export function written(prefix: string, rows: WrittenRow[]): MockQuestion[] {
  return rows.map(([topic, q, accept, why, check], i) => ({ id: `${prefix}-${i + 1}`, topic, q, why, accept, answer: 0, ...(check ? { check } : {}) }));
}
export const tidy = (s: string) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[£€,\s.]+$/g, '').replace(/^[£€\s]+/, '').replace(/,/g, '').replace(/\s+/g, ' ').trim();
export function isRight(q: MockQuestion, a: number | string | undefined): boolean {
  if (q.open || a === undefined || a === '') return false;
  return q.accept ? q.accept.some((x) => tidy(x) === tidy(String(a))) : a === q.answer;
}
export const marksFor = (q: MockQuestion) => q.open?.marks ?? q.marks ?? 1;
/** Marks earned. Longer answers count only once a grown-up has marked them. */
export const scoreOf = (q: MockQuestion, a: number | string | undefined, given: Record<string, number>) => (q.open ? given[q.id] ?? 0 : isRight(q, a) ? marksFor(q) : 0);
