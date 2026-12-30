'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { SearchParamSync } from '@/components/SearchParamSync';
import { trackEvent } from '@/lib/analytics';
import { safePaper } from '@/lib/paperAccess';

const field = 'mt-2 w-full rounded-xl border border-slate-400 bg-white px-4 py-3 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700';

export default function PaperAccessForm() {
  const [paper, setPaper] = useState<string | null>(null);
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState('');
  const opened = useRef(0);
  useEffect(() => { opened.current = Date.now(); }, []);
  const onQuery = useCallback((query: string) => setPaper(safePaper(new URLSearchParams(query).get('paper'))), []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setState('sending'); setError('');
    try {
      const res = await fetch('/api/paper-access', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: data.get('name'), email: data.get('email'), updates: data.get('updates') === 'on', website: data.get('website'), elapsed: opened.current ? Date.now() - opened.current : undefined, paper }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => null))?.error || 'Something went wrong. Please try again.');
      trackEvent('resource_request', { source_path: '/paper-access' });
      setState('done');
      if (paper) window.location.assign(`/papers/${paper}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setState('idle');
    }
  }

  return <>
    <SearchParamSync onChange={onQuery} />
    {state === 'done' ? <div role="status" className="mt-8 rounded-2xl border border-emerald-900/15 bg-emerald-50 p-6">
      <h2 className="text-xl font-bold text-emerald-950">You’re in. All the papers are open.</h2>
      <div className="mt-4 flex flex-wrap gap-3">
        {paper && <a className="rounded-xl bg-emerald-900 px-5 py-3 font-semibold text-white" href={`/papers/${paper}`}>Open your paper</a>}
        <Link className="rounded-xl border border-emerald-900 px-5 py-3 font-semibold text-emerald-900" href="/papers#free-papers-by-subject">See all the papers</Link>
      </div>
    </div> : <form onSubmit={submit} className="mt-8 rounded-2xl border border-slate-200 bg-stone-50 p-5 sm:p-7">
      <label className="block font-semibold text-slate-900">Your name
        <input className={field} name="name" type="text" autoComplete="name" required minLength={2} maxLength={100} />
      </label>
      <label className="mt-5 block font-semibold text-slate-900">Your email address
        <input className={field} name="email" type="email" autoComplete="email" inputMode="email" required maxLength={254} />
      </label>
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="mt-5 flex items-start gap-3 text-sm leading-6 text-slate-700">
        <input name="updates" type="checkbox" className="mt-1 h-5 w-5 shrink-0" />
        <span>Email me new 11+ papers, exam date alerts and offers. Optional, and you can stop at any time.</span>
      </label>
      {error && <p role="alert" className="mt-4 font-semibold text-red-700">{error}</p>}
      <button type="submit" disabled={state === 'sending'} className="mt-6 w-full rounded-xl bg-emerald-900 px-5 py-4 text-base font-bold text-white hover:bg-emerald-950 disabled:opacity-60">{state === 'sending' ? 'Opening…' : 'Open the free papers'}</button>
      <p className="mt-4 text-sm leading-6 text-slate-600">For parents and carers aged 18 or over. Please give your details, not your child’s. See our <Link className="underline" href="/privacy">privacy policy</Link>.</p>
    </form>}
  </>;
}
