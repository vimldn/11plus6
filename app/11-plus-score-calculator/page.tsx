import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteNav } from '@/components/SiteNav';
import { SiteFooter } from '@/components/SiteFooter';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SHARE_IMAGE } from '@/lib/shareImage';
import ScoreCalculator from './ScoreCalculator';

const title = '11 Plus Score Calculator: Kent, Bucks and Practice Marks';
const description = 'Free 11 Plus score calculator. Check a Kent Test total, work out a weighted Buckinghamshire score, or turn practice paper marks into a percentage.';
export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: '/11-plus-score-calculator' },
  openGraph: { title, description, url: '/11-plus-score-calculator', locale: 'en_GB', type: 'website', images: SHARE_IMAGE },
  twitter: { card: 'summary_large_image', title, description },
};
const a = 'font-semibold text-emerald-900 underline underline-offset-4';

export default function Page() {
  return <div className="min-h-screen bg-white"><SiteNav />
    <main id="main-content" className="mx-auto max-w-3xl px-5 py-10 text-slate-800">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: '11 Plus score calculator' }]} />
      <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">11 Plus score calculator</h1>
      <p className="mt-4 text-lg leading-8">Check a <a className={a} href="#kent">Kent Test</a> or <a className={a} href="#buckinghamshire">Buckinghamshire</a> result, or work out the percentage on a <a className={a} href="#practice">practice paper</a>. Nothing you type is saved or sent anywhere.</p>
      <div className="mt-8"><ScoreCalculator /></div>

      <section className="mt-14 space-y-4 leading-8" aria-labelledby="highest">
        <h2 id="highest" className="text-3xl font-bold">What is the highest score in the 11 Plus?</h2>
        <p>It depends on the test, because each area uses its own scale. In Kent the highest total is 423. In Buckinghamshire standardised scores run from 60 to 170.</p>
        <div className="overflow-x-auto rounded-xl border border-slate-200"><table className="w-full border-collapse text-left text-sm leading-6">
          <thead className="bg-slate-100"><tr><th scope="col" className="px-4 py-3">Test</th><th scope="col" className="px-4 py-3">Scale</th><th scope="col" className="px-4 py-3">Needed to qualify</th></tr></thead>
          <tbody>
            <tr className="border-t border-slate-200"><th scope="row" className="px-4 py-3">Kent (2026 test)</th><td className="px-4 py-3">69 to 141 in each of three tests, 423 in total</td><td className="px-4 py-3">345 in total, with at least 111 in each</td></tr>
            <tr className="border-t border-slate-200"><th scope="row" className="px-4 py-3">Buckinghamshire</th><td className="px-4 py-3">60 to 170</td><td className="px-4 py-3">121</td></tr>
          </tbody></table></div>
        <p>Kent sets its standard each year after the test, so the 2027 figure will be different. Some Kent grammar schools also need a much higher score than the county standard.</p>
        <h2 className="pt-6 text-3xl font-bold">How is an 11 Plus score calculated?</h2>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Correct answers are added up to give a raw mark.</li>
          <li>The raw mark is converted to a standardised score, which usually allows for your child’s age in years and months.</li>
          <li>Section scores are added or weighted. Kent adds three scores. Buckinghamshire counts verbal as half.</li>
          <li>The result is compared with that area’s qualifying standard.</li>
        </ol>
        <p>The second step is why no website can turn a practice mark into an official score. The conversion uses the results of everyone who sat the real test. Our guide to <Link className={a} href="/blog/how-is-the-11-plus-scored-and-marked">how the 11 Plus is scored</Link> explains it in more detail.</p>
        <h2 className="pt-6 text-3xl font-bold">Does a qualifying score mean a place?</h2>
        <p>No. It means your child can be considered. Places then go by each school’s rules, such as distance, siblings or rank order. See <Link className={a} href="/blog/what-score-do-you-need-to-get-into-a-grammar-school">what score you need for grammar school</Link>.</p>
        <h2 className="pt-6 text-3xl font-bold">What to do with a practice percentage</h2>
        <p>Look at which questions were wrong, not only how many. If most mistakes share a topic, work on that topic before the next paper. You can find more in our <Link className={a} href="/papers">11 Plus practice papers</Link> and <Link className={a} href="/mock-exams">free online mock exams</Link>.</p>
        <p className="pt-4 text-sm text-slate-600">Sources, checked 30 December 2026: <a className="underline" href="https://www.kent.gov.uk/education-and-children/schools/school-places/kent-test/kent-test-results">Kent County Council, Kent Test results</a> and <a className="underline" href="https://www.buckinghamshire.gov.uk/schools-libraries-and-parks/school-admissions-and-appeals/guides-and-policies/guide-to-grammar-schools-and-the-secondary-school-transfer-test-11-plus/marking-the-secondary-transfer-test/">Buckinghamshire Council, marking the Secondary Transfer Test</a>.</p>
      </section>
    </main><SiteFooter /></div>;
}
