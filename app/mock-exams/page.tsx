import { SHARE_IMAGE } from '@/lib/shareImage';
import type { Metadata } from 'next';
import MockExamsClient from './MockExamsClient';

export const metadata: Metadata = {
  title: 'Free 11+ Mock Exams and Online Practice',
  description: 'Choose free 11+ online practice in maths, English, verbal or non-verbal reasoning. Try timed or untimed questions, then review worked answers. No sign-up.',
  alternates: { canonical: '/mock-exams' },
  openGraph: { images: SHARE_IMAGE,
    title: 'Free 11+ Mock Exams and Online Practice',
    description: 'Choose free 11+ online practice in maths, English, verbal or non-verbal reasoning. Try timed or untimed questions, then review worked answers. No sign-up.',
    url: '/mock-exams',
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free 11+ Mock Exams and Online Practice',
    description: 'Choose free 11+ online practice in maths, English, verbal or non-verbal reasoning. Try timed or untimed questions, then review worked answers. No sign-up.',
  },
};

export default function MockExamsPage() {
  return <MockExamsClient />;
}
