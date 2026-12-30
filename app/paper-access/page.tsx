import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteNav } from '@/components/SiteNav';
import { SiteFooter } from '@/components/SiteFooter';
import PaperAccessForm from './PaperAccessForm';

export const metadata: Metadata = {
  title: 'Open the free 11+ papers',
  description: 'Enter your name and email to open the free 11+ practice papers and worked answers.',
  alternates: { canonical: '/paper-access' },
  robots: { index: false, follow: true },
};

export default function PaperAccessPage() {
  return <div className="min-h-screen bg-white"><SiteNav />
    <main id="main-content" className="mx-auto max-w-xl px-5 py-12">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Open your free 11+ papers</h1>
      <p className="mt-4 text-lg leading-7 text-slate-700">Tell us your name and email once. All 19 papers and their worked answers then open on this device, free.</p>
      <PaperAccessForm />
      <p className="mt-8 text-sm leading-6 text-slate-600">Prefer to practise on screen? <Link className="font-semibold underline underline-offset-4" href="/mock-exams">Our online mocks</Link> need no details.</p>
    </main><SiteFooter /></div>;
}
