import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteNav } from '@/components/SiteNav';
import { SiteFooter } from '@/components/SiteFooter';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SHARE_IMAGE } from '@/lib/shareImage';
import { MOCKS, countQuestions, publicMock, totalMarks, totalMinutes } from '@/lib/mocks';
import { MOCK_META } from '@/lib/mocks/meta';
import { MockRunner } from './MockRunner';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => MOCKS.map((m) => ({ slug: m.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params; const m = MOCK_META[slug]; if (!m) return {};
  return { title: { absolute: m.title }, description: m.description, alternates: { canonical: `/mock-exams/${slug}` },
    openGraph: { images: SHARE_IMAGE, title: m.title, description: m.description, url: `/mock-exams/${slug}`, locale: 'en_GB', type: 'website' },
    twitter: { card: 'summary_large_image', title: m.title, description: m.description } };
}

export default async function MockPage({ params }: Props) {
  const { slug } = await params; const mock = MOCKS.find((m) => m.slug === slug); const meta = MOCK_META[slug];
  if (!mock || !meta) notFound();
  const a = 'font-semibold text-emerald-900 underline underline-offset-4';
  return <div className="min-h-screen bg-stone-50"><SiteNav />
    <main id="main-content" className="mx-auto max-w-5xl px-4 pb-16 pt-8 sm:px-6">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Mock exams', href: '/mock-exams' }, { label: mock.name }]} />
      <h1 className="mt-5 text-4xl sm:text-5xl">{meta.h1}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">{meta.intro} New to the test? Read our <Link className={a} href={meta.guide.href}>{meta.guide.label}</Link> and check the <Link className={a} href="/exam-dates">2027 dates</Link> first.</p>
      <div className="mt-7"><MockRunner mock={publicMock(mock)} pdf={`mock-${mock.slug}`} /></div>

      <section className="mt-14"><h2 className="text-3xl">What is in the mock?</h2>
        <div className="mt-5 overflow-x-auto rounded-xl border border-stone-300 bg-white"><table className="w-full text-left"><thead className="bg-emerald-950 text-white"><tr><th className="px-4 py-3">Part</th><th className="px-4 py-3">Questions</th><th className="px-4 py-3">Time</th></tr></thead>
          <tbody>{mock.sections.map((s) => <tr key={s.id} className="border-t border-stone-200"><td className="px-4 py-3">{s.paper}: {s.name}</td><td className="px-4 py-3">{s.questions.length}</td><td className="whitespace-nowrap px-4 py-3">{s.minutes} minutes</td></tr>)}
            <tr className="border-t border-stone-300 font-bold"><td className="px-4 py-3">Total</td><td className="px-4 py-3">{countQuestions(mock)}</td><td className="px-4 py-3">{totalMinutes(mock)} minutes</td></tr></tbody></table></div>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div><h3 className="text-lg font-bold">Like the real test</h3><ul className="mt-3 list-disc space-y-2 pl-5 leading-7">{meta.match.map((t) => <li key={t}>{t}</li>)}</ul></div>
          <div><h3 className="text-lg font-bold">Different from the real test</h3><ul className="mt-3 list-disc space-y-2 pl-5 leading-7">{meta.differ.map((t) => <li key={t}>{t}</li>)}</ul></div>
        </div></section>

      {mock.writing && <section className="mt-12"><h2 className="text-3xl">The writing task</h2><p className="mt-3 max-w-3xl leading-7">The real test also has {mock.writing.minutes} minutes of writing, including 10 for planning. It is not marked, but a head teacher panel may read it. Try one of these on paper:</p><ul className="mt-3 list-disc space-y-2 pl-5 leading-7">{mock.writing.prompts.map((t) => <li key={t}>{t}</li>)}</ul><p className="mt-3"><Link className={a} href="/blog/11-plus-creative-writing-topics">60 more writing topics</Link></p></section>}

      <section className="mt-12"><h2 className="text-3xl">How to use it</h2><ol className="mt-4 max-w-3xl list-decimal space-y-2 pl-5 leading-7">
        <li>Pick a quiet time. Turn off phones, and have a pencil and rough paper ready.</li><li>For a first go, use no timer. For a second, use the clock and do one paper at a sitting.</li><li>Leave the marking until the next day if your child is tired.</li><li>Go through the wrong answers together. Ask “what would you do next time?” before you read the explanation.</li><li>Pick the two weakest topics from the results, and work on those for a fortnight before another mock.</li></ol>
        <p className="mt-4 max-w-3xl leading-7">See also <Link className={a} href="/blog/what-to-do-with-a-practice-paper-after-marking">what to do with a paper after marking</Link> and <Link className={a} href="/blog/how-many-11-plus-mock-exams-should-my-child-sit">how many mocks to sit</Link>.</p></section>

      <section className="mt-12"><h2 className="text-3xl">Common questions</h2><div className="mt-4 max-w-3xl">{meta.faqs.map(([x, y]) => <div key={x} className="border-t border-stone-300 py-5"><h3 className="text-lg font-bold">{x}</h3><p className="mt-2 leading-7">{y}</p></div>)}</div></section>

      <section className="mt-8"><h2 className="text-3xl">More free practice</h2><ul className="mt-4 grid gap-3 sm:grid-cols-2">{[...MOCKS.filter((m) => m.slug !== slug).map((m) => ({ href: `/mock-exams/${m.slug}`, label: `${m.name} mock` })), ...meta.links, { href: '/papers', label: 'Free 11 Plus practice papers' }].map((l) => <li key={l.href}><Link className="flex min-h-12 items-center rounded-lg border border-stone-300 bg-white px-4 font-semibold hover:border-emerald-800" href={l.href}>{l.label}</Link></li>)}</ul></section>
      <p className="mt-10 max-w-3xl text-sm leading-6 text-slate-600">All questions, passages and diagrams are our own. We are not linked to the schools or test providers. Format checked on 30 December 2026: {meta.sources.map((s, i) => <span key={s.href}>{i > 0 && ', '}<a className="underline underline-offset-4" href={s.href}>{s.label}</a></span>)}.</p>
    </main><SiteFooter /></div>;
}
