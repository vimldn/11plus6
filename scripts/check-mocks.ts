import { MOCKS, countQuestions, totalMinutes } from '../lib/mocks';
import { isRight, type Fig } from '../lib/mocks/types';
let bad = 0; const fail = (id: string, m: string) => { bad++; console.log('FAIL', id, m); };
const shift = (w: string, n: number) => [...w].map((c) => String.fromCharCode(((c.charCodeAt(0) - 65 + n + 26) % 26) + 65)).join('');
const V: Record<string, number> = { '½': .5, '⅓': 1 / 3, '⅔': 2 / 3, '¼': .25, '¾': .75, '⅜': .375, '⅝': .625, '⅖': .4 };
const num = (s: string): number => { const t = s.replace(/−/g, '-').replace(/[£€,]/g, '').trim(); if (V[t] !== undefined) return V[t]; const f = t.match(/^(-?\d+)\/(\d+)$/); if (f) return +f[1] / +f[2]; const h = t.match(/^(\d+) hour (\d+)/); if (h) return +h[1] * 60 + +h[2]; if (/%$/.test(t)) return parseFloat(t) / 100; return parseFloat(t); };
// two figures look the same if their shapes match after allowing for each shape's own symmetry
const SYM: Record<string, number> = { circle: 1, square: 90, tri: 120, pent: 72, hex: 60, star: 72, bar: 180 };
const norm = (f: Fig) => JSON.stringify(f.map((s) => [s.k, s.x || 0, s.y || 0, s.r || 30, SYM[s.k] ? (s.k === 'circle' ? 0 : (s.rot || 0) % SYM[s.k]) : (s.rot || 0) % 360, s.w || 0, s.h || 0, s.pts ? flat(s.pts) : 0, SYM[s.k] || s.k === 'arrow' ? false : !!s.flip, s.fill || 'none']).sort());
const flat = (p: number[][]) => { const lo = p[0].map((_, i) => Math.min(...p.map((c) => c[i]))); return p.map((c) => c.map((v, i) => v - lo[i]).join()).sort().join(' '); };
const turns = (p: number[][]) => { const out: string[] = []; let q = p; for (let i = 0; i < 4; i++) { q = q.map(([x, y]) => [-y, x]); out.push(flat(q), flat(q.map(([x, y]) => [-x, y]))); } return out; };
const mirror = (w: string) => [...w].map((c) => String.fromCharCode(155 - c.charCodeAt(0))).join('');
// rolls a cube over the squares: six different faces must touch the paper
const folds = (p: number[][]) => { if (p.length !== 6) return false; const seen = new Map<string, number[]>(); const go = (c: number[], f: number[]) => { const k = c.join(); if (seen.has(k) || !p.some((x) => x.join() === k)) return; seen.set(k, f); const [d, u, n, s, e, w] = f; go([c[0] + 1, c[1]], [e, w, n, s, u, d]); go([c[0] - 1, c[1]], [w, e, n, s, d, u]); go([c[0], c[1] + 1], [s, n, d, u, e, w]); go([c[0], c[1] - 1], [n, s, u, d, e, w]); }; go(p[0], [1, 2, 3, 4, 5, 6]); return seen.size === 6 && new Set([...seen.values()].map((f) => f[0])).size === 6; };
const everywhere = new Map<string, string>();
for (const m of MOCKS) { const pos: Record<number, number> = {}; const ids = new Set<string>(); const stems = new Set<string>();
  for (const sec of m.sections) for (const x of sec.questions) {
    if (ids.has(x.id)) fail(x.id, 'dup id'); ids.add(x.id);
    if (!x.figOptions && !x.stem) { if (stems.has(x.q + x.options?.join())) fail(x.id, 'dup question'); stems.add(x.q + x.options?.join()); }
    if (!x.why || x.why === 'x') fail(x.id, 'no explanation');
    if (x.open) { if (!x.open.guide.length || !x.open.marks) fail(x.id, 'no mark guide'); continue; }
    const same = x.q + '|' + (x.accept?.[0] ?? x.options?.[x.answer]); if (!x.stem && !x.figOptions) { if (everywhere.has(same)) fail(x.id, `same as ${everywhere.get(same)}`); everywhere.set(same, x.id); }
    if (x.accept) { if (!isRight(x, x.accept[0])) fail(x.id, 'accept'); }
    else { const n = (x.options ?? x.figOptions)!.length; if (n !== m.optionCount) fail(x.id, `options ${n}`); pos[x.answer] = (pos[x.answer] || 0) + 1;
      if (x.options && new Set(x.options.map((o) => o.toLowerCase() + (/[A-Z]{2}/.test(o) ? '' : ''))).size !== n && sec.id !== 'english') fail(x.id, 'repeat option');
      if (x.options && new Set(x.options).size !== n) fail(x.id, 'repeat option');
      if (x.figOptions && new Set(x.figOptions.map(norm)).size !== n) fail(x.id, 'two figures look the same');
    }
    const right = x.accept ? x.accept[0] : x.options?.[x.answer] ?? '';
    if (x.check) {
      if (x.check === 'net') { const v = x.figOptions!.map((f) => folds(f[0].pts!)); if (v.filter(Boolean).length !== 1 || !v[x.answer]) fail(x.id, `nets ${v}`); if (new Set(x.figOptions!.map((f) => turns(f[0].pts!).sort()[0])).size !== v.length) fail(x.id, 'same net turned'); }
      else if (x.check === 'plan' || x.check === 'blocks') { const c = x.stem!.figs[0]![0].pts!; const h = (a: number, b: number) => c.filter((p) => p[0] === a && p[1] === b).length; for (const [a, b] of c) if (h(a, b) < h(a + 1, b) && h(a, b) || h(a, b) < h(a, b + 1)) fail(x.id, 'hidden blocks');
        if (x.check === 'blocks') { if (String(c.length) !== right) fail(x.id, 'count'); } else { const top = turns(c.map((p) => [p[0], p[1]]).filter((p, i, l) => l.findIndex((q) => q.join() === p.join()) === i)); x.figOptions!.forEach((f, i) => { if (top.includes(flat(f[0].pts!)) !== (i === x.answer)) fail(x.id, `plan option ${i}`); }); } }
      else if (x.check.startsWith('enc:')) { const [, w, k] = x.check.split(':'); if (shift(w, +k) !== right) fail(x.id, shift(w, +k)); }
      else if (x.check.startsWith('enc4:')) { const [, w, k] = x.check.split(':'); const r = [...w].map((c, i) => shift(c, +k.split(',')[i])).join(''); if (r !== right) fail(x.id, r); if ([...'COLD'].map((c, i) => shift(c, +k.split(',')[i])).join('') !== 'DNOZ') fail(x.id, 'example'); }
      else if (x.check.startsWith('sum:')) { const r = [...x.check.slice(4)].reduce((a, c) => a + c.charCodeAt(0) - 64, 0); if (String(r) !== right) fail(x.id, String(r)); }
      else if (x.check.startsWith('hid:')) { const [, pair, w] = x.check.split(':'); const j = pair.replace(' ', ''); const at = j.indexOf(w); const g = pair.indexOf(' '); if (at < 0 || !(at < g && at + 4 > g) || w !== right) fail(x.id, 'not hidden'); const sent = x.q.split('“')[1].toLowerCase().replace(/[^a-z ]/g, ''); const words = sent.split(' '); for (const o of x.options!) if (o !== right) for (let i = 0; i < words.length - 1; i++) { const jj = words[i] + words[i + 1]; const a = jj.indexOf(o); if (a >= 0 && a < words[i].length && a + 4 > words[i].length) fail(x.id, `also hidden: ${o}`); } }
      else { const v = eval(x.check); if (typeof v === 'string') { if (v !== right) fail(x.id, `${v} vs ${right}`); } else if (typeof v === 'boolean') { if (!v) fail(x.id, 'false'); } else if (/^\d\d:\d\d$/.test(right)) { if (v !== 0) fail(x.id, 'time'); } else if (x.id === 'se-8') { if (v < 3.4 || v > 3.7) fail(x.id, 'years'); } else { if (Math.abs(v - num(right)) > 1e-6) fail(x.id, `${v} vs ${right}`); x.options?.forEach((o, i) => { if (i !== x.answer && Math.abs(num(o) - v) < 1e-6 && o.replace(/[\d.,£€−-]/g, '') === right.replace(/[\d.,£€−-]/g, '')) fail(x.id, `also right: ${o}`); }); } }
    } else if (/maths|adventure|beacon/.test(sec.id) && /\d/.test(right)) console.log('  unchecked', x.id, right);
  }
  console.log(m.name, countQuestions(m), 'questions', totalMinutes(m), 'min; answer positions', pos);
}
const enc = [['LAMP', 2, 'NCOR'], ['STONE', -1, 'RSNMD'], ['TRAIN', 1, 'USBJO'], ['WINTER', -2, 'UGLRCP'], ['MUSIC', 2, 'OWUKE'], ['BRIDGE', -1, 'AQHCFD'], ['HOUSE', 3, 'KRXVH'], ['GREEN', -1, 'FQDDM']] as const; for (const [a, n, b] of enc) if (shift(a, n) !== b) fail(a, 'example code');
if (mirror('CAT') !== 'XZG') fail('CAT', 'mirror');
console.log(bad ? `${bad} problems` : 'all checks passed'); process.exit(bad ? 1 : 0);
