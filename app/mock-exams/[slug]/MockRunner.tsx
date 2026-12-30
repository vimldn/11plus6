'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { figureSvg } from '@/lib/mocks/figure';
import { isRight, marksFor, scoreOf, type Fig, type MockQuestion, type MockTest } from '@/lib/mocks/types';
import { TOPIC_LINKS } from '@/lib/mocks/meta';
import { trackEvent } from '@/lib/analytics';

type Answers = Record<string, number | string>;
type Saved = { answers: Answers; section: number; left: number; timed: boolean; stage: 'intro' | 'running' | 'done'; given?: Record<string, number> };
const LETTERS = 'ABCDE';
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

function Figure({ fig, label, className = '' }: { fig: Fig; label?: string; className?: string }) {
  return <span className={`block [&>svg]:h-auto [&>svg]:w-full ${className}`} dangerouslySetInnerHTML={{ __html: figureSvg(fig, label ? `${label}: ` : '') }} />;
}
function Stem({ stem }: { stem: NonNullable<MockQuestion['stem']> }) {
  const four = stem.kind === 'pairs' || stem.kind === 'codes';
  if (stem.kind === 'one') return <Figure fig={stem.figs[0]!} label="Model" className="my-4 w-56 max-w-full" />;
  return <div className={`my-5 grid gap-2 ${four ? 'max-w-md grid-cols-4' : 'max-w-xl grid-cols-5'}`}>
    {stem.figs.map((f, i) => <div key={i} className="text-center">
      {f ? <Figure fig={f} label={`Figure ${i + 1}`} /> : <span className="flex aspect-square items-center justify-center rounded border-2 border-dashed border-slate-400 text-3xl" aria-label="Missing figure">?</span>}
      {stem.labels && <span className="mt-1 block text-lg font-bold tracking-widest">{stem.labels[i]}</span>}
    </div>)}
  </div>;
}

/** Marking a longer answer: the points to look for, and a box for the mark. */
function MarkIt({ q, value, onMark }: { q: MockQuestion; value: number | undefined; onMark: (n: number | undefined) => void }) {
  const max = q.open!.marks;
  return <div className="mt-4 rounded-lg bg-stone-100 p-4"><p className="font-bold">What to look for</p><ul className="mt-2 list-disc space-y-1 pl-5 leading-7">{q.open!.guide.map((t) => <li key={t}>{t}</li>)}</ul>
    <label className="mt-4 flex flex-wrap items-center gap-3 font-semibold">Marks given<select className="min-h-12 rounded-lg border-2 border-stone-400 bg-white px-3 text-lg" value={value ?? ''} onChange={(e) => onMark(e.target.value === '' ? undefined : Number(e.target.value))}><option value="">Not marked yet</option>{Array.from({ length: max + 1 }, (_, i) => <option key={i} value={i}>{i} out of {max}</option>)}</select></label></div>;
}

export function MockRunner({ mock, pdf }: { mock: MockTest; pdf: string }) {
  const key = `mock-${mock.slug}-v1`;
  const [started, setStarted] = useState(false);
  const [timed, setTimed] = useState(true);
  const [stage, setStage] = useState<Saved['stage']>('intro');
  const [section, setSection] = useState(0);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [given, setGiven] = useState<Record<string, number>>({});
  const [left, setLeft] = useState(0);
  const [saved, setSaved] = useState<Saved | null>(null);
  const [onlyWrong, setOnlyWrong] = useState(true);
  const [timeUp, setTimeUp] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const sec = mock.sections[section];
  const total = mock.sections.reduce((n, s) => n + s.questions.length, 0);
  const outOf = (qs: MockQuestion[]) => qs.reduce((n, x) => n + marksFor(x), 0);
  const got = (qs: MockQuestion[]) => qs.reduce((n, x) => n + scoreOf(x, answers[x.id], given), 0);
  const all = mock.sections.flatMap((s) => s.questions);
  const byMarks = all.some((x) => marksFor(x) > 1);
  const toMark = all.filter((x) => x.open && given[x.id] === undefined).length;

  useEffect(() => { try { const s = JSON.parse(localStorage.getItem(key) || 'null') as Saved | null; if (s && s.answers && Object.keys(s.answers).length && mock.sections[s.section]) setSaved(s); } catch { /* storage is optional */ } }, [key, mock.sections]);
  useEffect(() => { if (!started) return; try { localStorage.setItem(key, JSON.stringify({ answers, section, left, timed, stage, given } satisfies Saved)); } catch { /* storage is optional */ } }, [answers, section, left, timed, stage, started, key, given]);

  const jump = () => requestAnimationFrame(() => { top.current?.scrollIntoView({ block: 'start' }); top.current?.focus({ preventScroll: true }); });
  const finishSection = useCallback(() => {
    if (section + 1 < mock.sections.length) { setSection(section + 1); setIndex(0); setStage('intro'); }
    else { setStage('done'); trackEvent('practice_complete', { subject: mock.slug, practice_mode: timed ? 'exam' : 'practice', question_count: total }); }
    jump();
  }, [section, mock, timed, total]);

  useEffect(() => {
    if (!started || stage !== 'running' || !timed) return;
    const t = setInterval(() => setLeft((v) => Math.max(0, v - 1)), 1000);
    return () => clearInterval(t);
  }, [started, stage, timed, section]);
  useEffect(() => { if (started && stage === 'running' && timed && left === 0) { setTimeUp(true); finishSection(); } }, [left, started, stage, timed, finishSection]);

  const begin = (withTimer: boolean) => { setTimed(withTimer); setStarted(true); setStage('intro'); setSection(0); setIndex(0); setAnswers({}); setGiven({}); setTimeUp(false); trackEvent('practice_start', { subject: mock.slug, practice_mode: withTimer ? 'exam' : 'practice', question_count: total }); jump(); };
  const resume = () => { if (!saved) return; setAnswers(saved.answers); setGiven(saved.given ?? {}); setSection(saved.section); setTimed(saved.timed); setLeft(saved.left); setStage(saved.stage); setIndex(0); setStarted(true); jump(); };
  const openSection = () => { setLeft(sec.minutes * 60); setTimeUp(false); setStage('running'); jump(); };
  const put = (id: string, v: number | string) => setAnswers((a) => ({ ...a, [id]: v }));

  const topics = useMemo(() => {
    const m = new Map<string, [number, number]>();
    for (const s of mock.sections) for (const q of s.questions) { if (q.open && given[q.id] === undefined) continue; const v = m.get(q.topic) ?? [0, 0]; m.set(q.topic, [v[0] + scoreOf(q, answers[q.id], given), v[1] + marksFor(q)]); }
    return [...m].map(([t, [r, n]]) => ({ t, r, n })).filter((x) => x.r < x.n).sort((a, b) => a.r / a.n - b.r / b.n || b.n - a.n);
  }, [mock, answers, given]);

  const box = 'rounded-xl border border-stone-300 bg-white p-5 sm:p-8';
  const primary = 'inline-flex min-h-12 items-center justify-center rounded-lg bg-emerald-900 px-6 py-3 font-bold text-white hover:bg-emerald-950';
  const second = 'inline-flex min-h-12 items-center justify-center rounded-lg border border-emerald-900 bg-white px-6 py-3 font-bold text-emerald-950 hover:bg-emerald-50';

  if (!started) return <div ref={top} tabIndex={-1} className={`${box} scroll-mt-28 outline-none`}>
    <h2 className="text-2xl">Start the mock</h2>
    <p className="mt-2 leading-7 text-slate-700">{total} questions in {mock.sections.length} parts{byMarks ? `, worth ${outOf(all)} marks` : ''}. You can stop between parts and carry on later on this device.</p>
    <div className="mt-5 flex flex-wrap gap-3">
      <button type="button" className={primary} onClick={() => begin(true)}>Start with the timer</button>
      <button type="button" className={second} onClick={() => begin(false)}>Start with no timer</button>
    </div>
    {saved && <p className="mt-4"><button type="button" className="min-h-11 font-semibold underline underline-offset-4" onClick={resume}>{saved.stage === 'done' ? 'See your last results' : `Carry on from part ${saved.section + 1}`}</button></p>}
    <p className="mt-4 text-sm leading-6 text-slate-600">Prefer paper? <a className="font-semibold underline underline-offset-4" href={`/papers/${pdf}-paper.pdf`} rel="nofollow">Print the paper and answer sheet</a>, then <a className="font-semibold underline underline-offset-4" href={`/papers/${pdf}-answers.pdf`} rel="nofollow">the worked answers</a>. Free, with your name and email.</p>
  </div>;

  if (stage === 'done') {
    return <div ref={top} tabIndex={-1} className="scroll-mt-28 outline-none">
      <div className={box}>
        <h2 className="text-3xl">Finished. Well done!</h2>
        <p className="mt-3 text-lg">You got <strong>{got(all)} out of {outOf(all)}</strong>{byMarks ? ' marks' : ''}{toMark > 0 ? ' so far' : ''}.</p>
        {toMark > 0 && <p className="mt-3 rounded-lg bg-amber-100 px-4 py-3 leading-7"><strong>{toMark} longer {toMark === 1 ? 'answer needs' : 'answers need'} marking by a grown-up.</strong> Scroll down, read each answer beside the mark guide and choose a mark. The total updates as you go.</p>}
        <ul className="mt-5 divide-y divide-stone-200 border-y border-stone-200">{mock.sections.map((s) => { const r = got(s.questions); return <li key={s.id} className="flex justify-between gap-4 py-3"><span>{s.paper}: {s.name}</span><strong className="whitespace-nowrap">{r} / {outOf(s.questions)}</strong></li>; })}</ul>
        <p className="mt-4 text-sm leading-6 text-slate-600">This is a practice mark. It is not a standardised score and it cannot tell you if your child would pass.</p>
        {topics.length > 0 && <><h3 className="mt-7 text-lg font-bold">What to work on next</h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">{topics.slice(0, 6).map((x) => <li key={x.t}><Link className="flex min-h-12 items-center justify-between gap-3 rounded-lg border border-stone-300 px-4 py-2 hover:border-emerald-800" href={TOPIC_LINKS[x.t] ?? '/blog/fsce-11-plus-guide-2027'}><span className="font-semibold underline underline-offset-4">{x.t}</span><span className="whitespace-nowrap text-sm">{x.r} of {x.n} {byMarks ? 'marks' : 'right'}</span></Link></li>)}</ul></>}
        <div className="mt-6 flex flex-wrap gap-3"><button type="button" className={second} onClick={() => { setStarted(false); setSaved(null); jump(); }}>Take it again</button></div>
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3"><h2 className="text-2xl">Go through the answers</h2>
        <label className="flex min-h-11 items-center gap-2"><input type="checkbox" className="h-5 w-5" checked={onlyWrong} onChange={(e) => setOnlyWrong(e.target.checked)} />Only show the ones to look at again</label></div>
      {mock.sections.map((s) => { const list = s.questions.map((q, i) => ({ q, i })).filter(({ q }) => !onlyWrong || q.open || !isRight(q, answers[q.id])); return <section key={s.id} className="mt-7"><h3 className="text-lg font-bold">{s.paper}: {s.name}</h3>
        {list.length === 0 ? <p className="mt-2">All correct.</p> : <ol className="mt-3 space-y-4">{list.map(({ q, i }) => { const a = answers[q.id]; const ok = isRight(q, a); return <li key={q.id} className="rounded-xl border border-stone-300 bg-white p-5">
          <p className="font-semibold leading-7">{i + 1}. {q.q}{byMarks && <span className="font-normal text-slate-600"> ({marksFor(q)} {marksFor(q) === 1 ? 'mark' : 'marks'})</span>}</p>{q.stem && <Stem stem={q.stem} />}
          {q.open && <><p className="mt-3 text-sm font-bold">Your answer</p><p className="whitespace-pre-wrap leading-7">{a ? a : 'Nothing typed here. If it was written on paper, mark that.'}</p><MarkIt q={q} value={given[q.id]} onMark={(n) => setGiven((g) => { const next = { ...g }; if (n === undefined) delete next[q.id]; else next[q.id] = n; return next; })} /></>}
          {!q.open && <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div><p className="text-sm font-bold">{ok ? 'Your answer, correct' : 'Your answer'}</p>{a === undefined || a === '' ? <p>Not answered</p> : q.accept ? <p>{a}</p> : <><p>{LETTERS[a as number]}{q.options ? `. ${q.options[a as number]}` : ''}</p>{q.figOptions && <Figure fig={q.figOptions[a as number]} className="mt-2 w-24" />}</>}</div>
            {!ok && <div><p className="text-sm font-bold">Right answer</p>{q.accept ? <p>{q.accept[0]}</p> : <><p>{LETTERS[q.answer]}{q.options ? `. ${q.options[q.answer]}` : ''}</p>{q.figOptions && <Figure fig={q.figOptions[q.answer]} className="mt-2 w-24" />}</>}</div>}
          </div>}
          <p className="mt-3 border-t border-stone-200 pt-3 leading-7">{q.why}</p>
        </li>; })}</ol>}</section>; })}
    </div>;
  }

  if (stage === 'intro') return <div ref={top} tabIndex={-1} className={`${box} scroll-mt-28 outline-none`}>
    {timeUp && <p role="status" className="mb-4 rounded-lg bg-amber-100 px-4 py-3 font-semibold">Time is up for that part. Your answers are saved.</p>}
    <p className="text-sm font-bold text-emerald-900">Part {section + 1} of {mock.sections.length} · {sec.paper}</p>
    <h2 className="mt-2 text-3xl">{sec.name}</h2>
    <p className="mt-3 text-lg">{sec.questions.length} {sec.questions.length === 1 ? 'question' : 'questions'}{timed ? ` in ${sec.minutes} minutes` : ', no timer'}</p>
    <p className="mt-3 max-w-2xl leading-7">{sec.intro} {timed ? 'When the time runs out, this part closes.' : ''} If you are stuck, have a guess and move on. You can come back to a question until you finish the part.</p>
    <button type="button" className={`${primary} mt-6`} onClick={openSection}>Start this part</button>
  </div>;

  const q = sec.questions[index]; const done = sec.questions.filter((x) => answers[x.id] !== undefined && answers[x.id] !== '').length; const last = index === sec.questions.length - 1;
  const showPassage = sec.passage && index < (sec.passage.until ?? 15);
  return <div ref={top} tabIndex={-1} className="scroll-mt-28 outline-none">
    <div className="sticky top-[75px] z-20 flex items-center justify-between gap-3 rounded-t-xl border border-stone-300 bg-emerald-950 px-4 py-3 text-white md:top-[88px]">
      <span className="text-sm font-semibold sm:text-base">{sec.name}</span>
      <span className="whitespace-nowrap font-bold tabular-nums">{timed ? <span aria-label={`${Math.ceil(left / 60)} minutes left`} className={left <= 60 ? 'rounded bg-amber-200 px-2 py-1 text-emerald-950' : ''}>{clock(left)}</span> : 'No timer'}</span>
    </div>
    <div className={`rounded-b-xl border border-t-0 border-stone-300 bg-white p-5 sm:p-8 ${showPassage ? 'lg:grid lg:grid-cols-2 lg:gap-8' : ''}`}>
      {showPassage && <details open className="mb-6 rounded-lg border border-stone-200 bg-stone-50 p-4 lg:mb-0"><summary className="min-h-8 cursor-pointer font-bold">{sec.passage!.title} (tap to hide or show)</summary>
        <div className="mt-3 max-h-[45vh] space-y-3 overflow-y-auto pr-2 leading-7 lg:max-h-[65vh]" tabIndex={0} role="region" aria-label="Reading passage">{sec.passage!.paras.map((t, i) => <p key={i}>{t}</p>)}</div></details>}
      <div>
        <p className="text-sm font-semibold text-slate-600">Question {index + 1} of {sec.questions.length}{byMarks ? ` · ${marksFor(q)} ${marksFor(q) === 1 ? 'mark' : 'marks'}` : ''}</p>
        <fieldset className="mt-2"><legend className="text-xl font-semibold leading-8">{q.q}</legend>
          {q.stem && <Stem stem={q.stem} />}
          {q.open ? <><textarea key={q.id} aria-label="Your answer" className="mt-5 w-full rounded-lg border-2 border-stone-400 bg-white px-4 py-3 text-lg leading-8" rows={Math.min(14, q.open.lines + 1)} value={(answers[q.id] as string) ?? ''} onChange={(e) => put(q.id, e.target.value)} maxLength={8000} /><p className="mt-2 text-sm text-slate-600">Type here, or write on paper. A grown-up marks this one at the end.</p></>
            : q.accept ? <input key={q.id} aria-label="Your answer" autoComplete="off" autoCapitalize="off" spellCheck={false} className="mt-5 w-full max-w-xs rounded-lg border-2 border-stone-400 bg-white px-4 py-3 text-xl" value={(answers[q.id] as string) ?? ''} onChange={(e) => put(q.id, e.target.value)} maxLength={30} />
            : <div className={`mt-5 grid gap-3 ${q.figOptions ? 'grid-cols-2 sm:grid-cols-3' : ''}`}>{(q.options ?? q.figOptions)!.map((o, i) => { const on = answers[q.id] === i; return <label key={i} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border-2 px-4 py-3 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 ${on ? 'border-emerald-900 bg-emerald-50' : 'border-stone-300 hover:border-emerald-700'}`}>
              <input type="radio" name={q.id} className="h-5 w-5 shrink-0" checked={on} onChange={() => put(q.id, i)} /><span className="font-bold">{LETTERS[i]}</span>{typeof o === 'string' ? <span className="text-lg">{o}</span> : <Figure fig={o} label={`Option ${LETTERS[i]}`} className="w-full max-w-[110px]" />}</label>; })}</div>}
        </fieldset>
        <div className="mt-7 flex justify-between gap-3">
          <button type="button" className={`${second} disabled:opacity-40`} disabled={index === 0} onClick={() => setIndex(index - 1)}>Back</button>
          {!last && <button type="button" className={primary} onClick={() => setIndex(index + 1)}>Next</button>}
          {last && <button type="button" className={primary} onClick={() => { if (done === sec.questions.length || window.confirm(`You have ${sec.questions.length - done} left to answer in this part. Finish it anyway?`)) finishSection(); }}>Finish this part</button>}
        </div>
      </div>
    </div>
    <nav aria-label="Questions in this part" className="mt-4 rounded-xl border border-stone-300 bg-white p-4"><p className="mb-3 text-sm">{done} of {sec.questions.length} answered</p>
      <div className="flex flex-wrap gap-2">{sec.questions.map((x, i) => { const has = answers[x.id] !== undefined && answers[x.id] !== ''; return <button key={x.id} type="button" aria-label={`Question ${i + 1}, ${has ? 'answered' : 'not answered'}`} aria-current={i === index ? 'step' : undefined} onClick={() => setIndex(i)} className={`h-11 w-11 rounded border text-sm font-semibold ${has ? 'border-emerald-900 bg-emerald-900 text-white' : 'border-stone-400 bg-white'} ${i === index ? 'outline outline-2 outline-offset-2 outline-emerald-950' : ''}`}>{i + 1}</button>; })}</div>
    </nav>
  </div>;
}
