import { SHARE_IMAGE } from '@/lib/shareImage';
import type { Metadata } from 'next';
import CompareClient from './CompareClient';

export const metadata: Metadata = {
  title: { absolute: 'Compare 11+ Schools Side by Side: Format and Subjects' },
  description:
    'Compare up to 3 grammar and independent schools side-by-side. See exam format, subjects tested, gender, entry points and mock exam availability for each school.',
  alternates: { canonical: '/compare' },
  openGraph: { images: SHARE_IMAGE,
    title: 'Compare 11+ Schools Side-by-Side',
    description:
      'Compare grammar and independent schools side-by-side, exam format, subjects, entry points and mock availability.',
    url: '/compare',
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Compare 11+ Schools Side-by-Side',
    description:
      'Compare grammar and independent schools side-by-side, exam format, subjects and mock availability.',
  },
};

export default function ComparePage() {
  return <CompareClient />;
}
