'use client';
import { useState } from 'react';

const input = 'mt-1 w-full rounded-xl border border-slate-400 bg-white px-3 py-3 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700';
const card = 'scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7';

const KENT = { min: 69, max: 141, total: 345, each: 111 };
const BUCKS = { min: 60, max: 170, qualify: 121 };

function Field({ label, value, onChange, min, max }: { label: string; value: string; onChange: (v: string) => void; min: number; max?: number }) {
  return <label className="block font-semibold text-slate-900">{label}
    <input className={input} type="number" inputMode="numeric" min={min} max={max} value={value} onChange={(e) => onChange(e.target.value)} />
  </label>;
}
const read = (v: string, min: number, max: number) => { const n = Number(v); return v !== '' && Number.isFinite(n) && n >= min && n <= max ? n : null; };
const Result = ({ children }: { children: React.ReactNode }) => <div role="status" className="mt-5 min-h-[4.5rem] rounded-xl bg-emerald-50 p-4 leading-7 text-emerald-950">{children}</div>;

export default function ScoreCalculator() {
  const [mark, setMark] = useState(''); const [out, setOut] = useState('');
  const [k, setK] = useState(['', '', '']); const [b, setB] = useState(['', '', '']);

  const total = Number(out); const got = Number(mark);
  const practice = mark !== '' && out !== '' && total > 0 && got >= 0 && got <= total ? Math.round((got / total) * 1000) / 10 : null;

  const ks = k.map((v) => read(v, KENT.min, KENT.max)); const kDone = ks.every((n) => n !== null);
  const kTotal = kDone ? (ks as number[]).reduce((a, n) => a + n, 0) : 0; const kLow = kDone ? Math.min(...(ks as number[])) : 0;
  const bs = b.map((v) => read(v, BUCKS.min, BUCKS.max)); const bDone = bs.every((n) => n !== null);
  const bScore = bDone ? Math.round((bs[0]! * 0.5 + bs[1]! * 0.25 + bs[2]! * 0.25) * 100) / 100 : 0;
  const set = (list: string[], i: number, v: string) => list.map((x, j) => (j === i ? v : x));

  return <div className="space-y-6">
    <section className={card} id="practice" aria-labelledby="practice-title">
      <h2 id="practice-title" className="text-2xl font-bold">Practice paper marks</h2>
      <p className="mt-2 leading-7 text-slate-700">Turn a marked paper into a percentage.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2"><Field label="Marks your child got" value={mark} onChange={setMark} min={0} /><Field label="Marks available" value={out} onChange={setOut} min={1} /></div>
      <Result>{practice === null ? (mark && out ? 'Check the two numbers: the marks your child got cannot be more than the marks available.' : 'Enter both numbers to see the percentage.') : <><strong className="text-xl">{practice}%</strong><br />This is a practice mark. It cannot be turned into an official 11 Plus score.</>}</Result>
    </section>
    <section className={card} id="kent" aria-labelledby="kent-title">
      <h2 id="kent-title" className="text-2xl font-bold">Kent Test score</h2>
      <p className="mt-2 leading-7 text-slate-700">Enter the three scores from the results letter. Each is between 69 and 141.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">{['English', 'Maths', 'Reasoning'].map((l, i) => <Field key={l} label={l} value={k[i]} onChange={(v) => setK(set(k, i, v))} min={KENT.min} max={KENT.max} />)}</div>
      <Result>{!kDone ? 'Enter three scores from 69 to 141.' : <><strong className="text-xl">Total: {kTotal} out of 423</strong><br />{kTotal >= KENT.total && kLow >= KENT.each ? 'This meets both parts of the 2026 standard: 345 or more in total, and 111 or more in every test.' : kTotal >= KENT.total ? `The total meets the 2026 standard of 345, but the lowest score (${kLow}) is under the 111 needed in every test.` : kLow >= KENT.each ? `Every score reaches 111, but the total is ${KENT.total - kTotal} short of the 2026 standard of 345.` : `This is below the 2026 standard of 345 in total and 111 in every test.`}</>}</Result>
    </section>
    <section className={card} id="buckinghamshire" aria-labelledby="bucks-title">
      <h2 id="bucks-title" className="text-2xl font-bold">Buckinghamshire test score</h2>
      <p className="mt-2 leading-7 text-slate-700">Enter the three standardised scores. Verbal counts for half, maths and non-verbal for a quarter each.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">{['Verbal', 'Maths', 'Non-verbal'].map((l, i) => <Field key={l} label={l} value={b[i]} onChange={(v) => setB(set(b, i, v))} min={BUCKS.min} max={BUCKS.max} />)}</div>
      <Result>{!bDone ? 'Enter three scores from 60 to 170.' : <><strong className="text-xl">Weighted score: {bScore}</strong><br />{bScore >= BUCKS.qualify ? 'This reaches the qualifying score of 121. Going further above it does not improve the chance of a place.' : `This is ${Math.round((BUCKS.qualify - bScore) * 100) / 100} below the qualifying score of 121. Families can ask for a Selection Review.`}{' '}Use the score on your letter if it differs, because the council may round.</>}</Result>
    </section>
  </div>;
}
