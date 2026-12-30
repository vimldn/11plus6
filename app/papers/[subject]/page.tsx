import { SHARE_IMAGE } from '@/lib/shareImage';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteNav } from '@/components/SiteNav';
import { SiteFooter } from '@/components/SiteFooter';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PRINTABLE_PRACTICE } from '@/lib/printablePractice';
import { topicPapersFor, type TopicPaperSubject } from '@/lib/topicPapers';

interface Props { params: Promise<{ subject: string }> }

const PAGES: Record<Exclude<TopicPaperSubject, 'verbal'>, { label: string; title: string; description: string; intro: string; starterId: 'maths' | 'english'; starterLabel: string }> = {
  maths: {
    label: 'Maths',
    title: '11 Plus Maths Papers: Free PDFs with Answers (11+)',
    description: 'Free printable 11+ maths practice papers with worked answers: number, fractions, percentages, geometry, measures and problem solving. For 2027 exams.',
    intro: 'Five free printable 11+ maths papers, each with a separate worked-answers booklet. Every question comes from our checked skill guides, so each answer explains the method as well as the result. Start untimed, mark the paper, then use the linked guide for any topic your child found hard.',
    starterId: 'maths',
    starterLabel: 'Maths foundations',
  },
  english: {
    label: 'English',
    title: '11 Plus English Papers: Free PDFs with Answers (11+)',
    description: 'Free printable 11+ English practice papers with worked answers: spelling, grammar, punctuation, vocabulary and reading skills. For 2027 exams.',
    intro: 'Five free printable 11+ English papers, each with a separate worked-answers booklet. They cover spelling, grammar, punctuation, vocabulary and reading skills, using questions from our checked skill guides. Use them untimed first, then revisit the guide for any skill that needs more work.',
    starterId: 'english',
    starterLabel: 'English punctuation',
  },
};

function isSubject(value: string): value is Exclude<TopicPaperSubject, 'verbal'> {
  return value === 'maths' || value === 'english';
}

export function generateStaticParams() {
  return [{ subject: 'maths' }, { subject: 'english' }];
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { subject } = await params;
  if (!isSubject(subject)) return {};
  const page = PAGES[subject];
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: `/papers/${subject}` },
    openGraph: { images: SHARE_IMAGE, title: page.title, description: page.description, url: `/papers/${subject}`, locale: 'en_GB', type: 'website' },
    twitter: { card: 'summary_large_image', title: page.title, description: page.description },
  };
}

export default async function SubjectPapersPage({ params }: Props) {
  const { subject } = await params;
  if (!isSubject(subject)) notFound();
  const page = PAGES[subject];
  const papers = topicPapersFor(subject);
  const starter = PRINTABLE_PRACTICE.find((p) => p.id === page.starterId)!;
  const total = papers.reduce((sum, p) => sum + p.questions.length, 0) + starter.count;
  const other = subject === 'maths' ? 'english' : 'maths';

  return (
    <div className="min-h-screen bg-white">
      <SiteNav />
      <main id="main-content" className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Practice papers', href: '/papers' }, { label: `${page.label} papers` }]} />

        <h1 className="mt-6 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">Free 11 Plus {subject === 'english' ? 'English' : 'maths'} papers with answers</h1>
        <p className="mt-5 text-lg leading-relaxed text-slate-700">{page.intro}</p>
        <p className="mt-4 leading-relaxed text-slate-700">
          {total} questions in all. Prefer to practise on screen? Try a <Link className="font-semibold text-indigo-700 underline" href="/mock-exams">free 11+ mock exam</Link> online, or work through the{' '}
          <Link className="font-semibold text-indigo-700 underline" href={`/subjects/${subject}`}>11+ {subject === 'english' ? 'English' : 'maths'} topic guides</Link>. Looking for the other subject? See our{' '}
          <Link className="font-semibold text-indigo-700 underline" href={`/papers/${other}`}>11+ {other === 'english' ? 'English' : 'maths'} practice papers</Link>.
        </p>
        <p className="mt-4 text-sm leading-6 text-slate-600">These are original practice papers, not official or past papers. For a specific school, check its <Link className="underline" href="/schools">school guide</Link> and official familiarisation materials.</p>

        <section aria-labelledby="paper-list" className="mt-10">
          <h2 id="paper-list" className="text-2xl font-bold text-slate-900">Download the papers</h2>
          <ul className="mt-6 space-y-5">
            <li className="rounded-xl border border-slate-200 p-5">
              <h3 className="text-lg font-bold text-slate-900">{starter.title} <span className="text-sm font-normal text-slate-600">· {starter.count} questions</span></h3>
              <p className="mt-2 text-slate-700">{starter.scope}</p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-emerald-900">
                <a className="underline underline-offset-4" href={`/papers/${starter.id}-practice.pdf`}>Questions PDF</a>
                <a className="underline underline-offset-4" href={`/papers/${starter.id}-worked-answers.pdf`}>Worked answers PDF</a>
              </div>
            </li>
            {papers.map((paper) => (
              <li key={paper.id} className="rounded-xl border border-slate-200 p-5">
                <h3 className="text-lg font-bold text-slate-900">{paper.title} <span className="text-sm font-normal text-slate-600">· {paper.questions.length} questions</span></h3>
                <p className="mt-2 text-slate-700">{paper.scope}</p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-emerald-900">
                  <a className="underline underline-offset-4" href={`/papers/${paper.id}-practice.pdf`}>Questions PDF</a>
                  <a className="underline underline-offset-4" href={`/papers/${paper.id}-worked-answers.pdf`}>Worked answers PDF</a>
                </div>
                <details className="mt-4">
                  <summary className="cursor-pointer text-sm font-semibold text-slate-800">Preview three questions with answers</summary>
                  <ol className="mt-3 list-decimal space-y-3 pl-5 text-slate-700">
                    {paper.questions.slice(0, 3).map((q) => (
                      <li key={q.text}>
                        <p>{q.text}</p>
                        <p className="mt-1 text-sm"><strong>Answer:</strong> {q.answer}</p>
                      </li>
                    ))}
                  </ol>
                </details>
                <p className="mt-3 text-sm text-slate-600">
                  Topic guides:{' '}
                  {Array.from(new Map(paper.questions.map((q) => [q.source, q.sourceTitle])).entries()).map(([slug, title], i, all) => (
                    <span key={slug}>
                      <Link className="underline" href={`/blog/${slug}`}>{title.replace(/^11\+ /, '').split(':')[0]}</Link>{i < all.length - 1 ? ', ' : ''}
                    </span>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="how-to-use" className="mt-12">
          <h2 id="how-to-use" className="text-2xl font-bold text-slate-900">How to use these papers</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 leading-7 text-slate-700">
            <li>Print the question booklet and keep the worked answers closed.</li>
            <li>Work untimed first, showing all working on the paper.</li>
            <li>Mark with the worked answers and note which topics caused mistakes.</li>
            <li>Read the linked topic guide, then retry those questions a week later.</li>
            <li>Once accuracy is secure, try a <Link className="font-semibold text-indigo-700 underline" href="/mock-exams">timed online mock exam</Link>.</li>
          </ol>
          <p className="mt-4 text-slate-700"><Link className="font-semibold text-indigo-700 underline" href="/blog/what-to-do-with-a-practice-paper-after-marking">What to do with a paper after marking it</Link></p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
