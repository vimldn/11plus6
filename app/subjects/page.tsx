import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteNav } from '@/components/SiteNav';
import { SiteFooter } from '@/components/SiteFooter';
import { SUBJECTS } from '@/lib/siteData';
import { BookOpen, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: '11 Plus Subjects',
  description:
    'Explore 11+ subjects: Maths, English, Verbal Reasoning and Non-Verbal Reasoning. Topic guides and resources for realistic preparation.',
  alternates: { canonical: '/subjects' },
};

export default function SubjectsIndexPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteNav />

      <main id="main-content" className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-full text-indigo-700 font-bold text-sm mb-5 border border-indigo-100">
            <BookOpen size={16} /> Subjects
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mb-4">
            11+ subjects
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Most 11+ tests cover some or all of four subjects: maths, English, verbal reasoning and non-verbal reasoning. Your area decides which. Choose a subject for topic guides, worked examples and free practice.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-10">
          {SUBJECTS.map((s) => (
            <Link
              key={s.slug}
              href={`/subjects/${s.slug}`}
              className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50 transition-all group"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-10 h-10 rounded-2xl ${s.bg} flex items-center justify-center shrink-0`}>
                  <div className={`w-2.5 h-2.5 rounded-full ${s.dot}`} />
                </div>
                <div className="font-black text-slate-900 text-lg group-hover:text-indigo-700 transition-colors">
                  {s.label}
                </div>
                <ArrowRight size={18} className="ml-auto text-slate-300 group-hover:text-indigo-400" />
              </div>
              <div className="text-sm text-slate-600 leading-relaxed">{s.desc}</div>
            </Link>
          ))}
        </div>

        <section className="mt-14 max-w-3xl space-y-4 leading-7 text-slate-700" aria-labelledby="which-subjects">
          <h2 id="which-subjects" className="text-2xl font-bold text-slate-900">Which 11+ subjects does your child need?</h2>
          <p>Check this before you buy a book or plan a week. It is easy to spend months on reasoning for a test that does not include it.</p>
          <div className="overflow-x-auto rounded-xl border border-slate-200"><table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100"><tr><th scope="col" className="px-4 py-3">Test</th><th scope="col" className="px-4 py-3">Subjects</th></tr></thead>
            <tbody>{[
              ['CSSE (Essex)', 'English and maths', '/blog/csse-11-plus-essex-guide-2027'],
              ['Sutton SET', 'English and maths', '/schools/sutton-grammar'],
              ['Tiffin School', 'English and maths', '/schools/tiffin'],
              ['Newstead Wood', 'Verbal and non-verbal reasoning', '/schools/newstead-wood'],
              ['Trafford, from September 2027', 'English, maths and other KS2 subjects', '/schools/altrincham-girls'],
              ['ISEB pre-tests (many independent schools)', 'All four', '/schools/westminster'],
            ].map(([test, subjects, href]) => <tr key={test} className="border-t border-slate-200"><th scope="row" className="px-4 py-3 font-semibold"><Link className="underline underline-offset-4" href={href}>{test}</Link></th><td className="px-4 py-3">{subjects}</td></tr>)}</tbody>
          </table></div>
          <h2 className="pt-6 text-2xl font-bold text-slate-900">Where to start</h2>
          <p><strong>Maths and English first.</strong> They appear in the most tests and take the longest to build. Start with <Link className="underline" href="/subjects/maths">maths topics</Link> your child has met at school, and <Link className="underline" href="/subjects/english/comprehension-retrieval">finding details in a passage</Link> for English.</p>
          <p><strong>Reasoning second.</strong> Most children have not seen <Link className="underline" href="/subjects/verbal-reasoning">letter codes</Link> or <Link className="underline" href="/subjects/non-verbal-reasoning">shape sequences</Link> before. A few short sessions make the question types familiar.</p>
          <p><strong>Then mix them.</strong> Once methods are secure, use a <Link className="underline" href="/papers">free practice paper</Link> or an <Link className="underline" href="/mock-exams">online mock</Link>. Not sure what your school tests? Look it up in the <Link className="underline" href="/schools">school guides</Link>.</p>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
