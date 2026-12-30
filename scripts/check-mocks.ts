import { MOCKS, countQuestions, totalMinutes } from '../lib/mocks';
import { isRight, type Fig } from '../lib/mocks/types';
let bad = 0; const fail = (id: string, m: string) => { bad++; console.log('FAIL', id, m); };
const shift = (w: string, n: number) => [...w].map((c) => String.fromCharCode(((c.charCodeAt(0) - 65 + n + 26) % 26) + 65)).join('');
const V: Record<string, number> = { '½': .5, '⅓': 1 / 3, '⅔': 2 / 3, '¼': .25, '¾': .75, '⅜': .375, '⅝': .625, '⅖': .4 };
const num = (s: string): number => { const t = s.replace(/−/g, '-').replace(/[£€,]/g, '').trim(); if (V[t] !== undefined) return V[t]; const f = t.match(/^(-?\d+)\/(\d+)$/); if (f) return +f[1] / +f[2]; const h = t.match(/^(\d+) hour (\d+)/); if (h) return +h[1] * 60 + +h[2]; if (/%$/.test(t)) return parseFloat(t) / 100; return parseFloat(t); };
// two figures look the same if their shapes match after allowing for each shape's own symmetry
const SYM: Record<string, number> = { circle: 1, square: 90, tri: 120, pent: 72, hex: 60, star: 72, bar: 180 };
const norm = (f: Fig) => JSON.stringify(f.map((s) => [s.k, s.x || 0, s.y || 0, s.r || 30, SYM[s.k] ? (s.k === 'circle' ? 0 : (s.rot || 0) % SYM[s.k]) : (s.rot || 0) % 360, SYM[s.k] || s.k === 'arrow' ? false : !!s.flip, s.fill || 'none']).sort());
for (const m of MOCKS) { const pos: Record<number, number> = {}; const ids = new Set<string>(); const stems = new Set<string>();
  for (const sec of m.sections) for (const x of sec.questions) {
    if (ids.has(x.id)) fail(x.id, 'dup id'); ids.add(x.id);
    if (!x.figOptions && !x.stem) { if (stems.has(x.q + x.options?.join())) fail(x.id, 'dup question'); stems.add(x.q + x.options?.join()); }
    if (!x.why || x.why === 'x') fail(x.id, 'no explanation');
    if (x.accept) { if (!isRight(x, x.accept[0])) fail(x.id, 'accept'); }
    else { const n = (x.options ?? x.figOptions)!.length; if (n !== m.optionCount) fail(x.id, `options ${n}`); pos[x.answer] = (pos[x.answer] || 0) + 1;
      if (x.options && new Set(x.options.map((o) => o.toLowerCase() + (/[A-Z]{2}/.test(o) ? '' : ''))).size !== n && sec.id !== 'english') fail(x.id, 'repeat option');
      if (x.options && new Set(x.options).size !== n) fail(x.id, 'repeat option');
      if (x.figOptions && new Set(x.figOptions.map(norm)).size !== n) fail(x.id, 'two figures look the same');
    }
    const right = x.accept ? x.accept[0] : x.options?.[x.answer] ?? '';
    if (x.check) {
      if (x.check.startsWith('enc:')) { const [, w, k] = x.check.split(':'); if (shift(w, +k) !== right) fail(x.id, shift(w, +k)); }
      else if (x.check.startsWith('enc4:')) { const [, w, k] = x.check.split(':'); const r = [...w].map((c, i) => shift(c, +k.split(',')[i])).join(''); if (r !== right) fail(x.id, r); if ([...'COLD'].map((c, i) => shift(c, +k.split(',')[i])).join('') !== 'DNOZ') fail(x.id, 'example'); }
      else if (x.check.startsWith('sum:')) { const r = [...x.check.slice(4)].reduce((a, c) => a + c.charCodeAt(0) - 64, 0); if (String(r) !== right) fail(x.id, String(r)); }
      else if (x.check.startsWith('hid:')) { const [, pair, w] = x.check.split(':'); const j = pair.replace(' ', ''); const at = j.indexOf(w); const g = pair.indexOf(' '); if (at < 0 || !(at < g && at + 4 > g) || w !== right) fail(x.id, 'not hidden'); const sent = x.q.split('“')[1].toLowerCase().replace(/[^a-z ]/g, ''); const words = sent.split(' '); for (const o of x.options!) if (o !== right) for (let i = 0; i < words.length - 1; i++) { const jj = words[i] + words[i + 1]; const a = jj.indexOf(o); if (a >= 0 && a < words[i].length && a + 4 > words[i].length) fail(x.id, `also hidden: ${o}`); } }
      else { const v = eval(x.check); if (typeof v === 'boolean') { if (!v) fail(x.id, 'false'); } else if (/^\d\d:\d\d$/.test(right)) { if (v !== 0) fail(x.id, 'time'); } else if (x.id === 'se-8') { if (v < 3.4 || v > 3.7) fail(x.id, 'years'); } else { if (Math.abs(v - num(right)) > 1e-6) fail(x.id, `${v} vs ${right}`); x.options?.forEach((o, i) => { if (i !== x.answer && Math.abs(num(o) - v) < 1e-6 && o.replace(/[\d.,£€−-]/g, '') === right.replace(/[\d.,£€−-]/g, '')) fail(x.id, `also right: ${o}`); }); } }
    } else if (/maths|adventure|beacon/.test(sec.id) && /\d/.test(right)) console.log('  unchecked', x.id, right);
  }
  console.log(m.name, countQuestions(m), 'questions', totalMinutes(m), 'min; answer positions', pos);
}
const enc = [['LAMP', 2, 'NCOR'], ['STONE', -1, 'RSNMD']] as const; for (const [a, n, b] of enc) if (shift(a, n) !== b) fail(a, 'example code');
console.log(bad ? `${bad} problems` : 'all checks passed'); process.exit(bad ? 1 : 0);
