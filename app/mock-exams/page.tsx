import { SHARE_IMAGE } from '@/lib/shareImage';
import type { Metadata } from 'next';
import MockExamsClient from './MockExamsClient';

export const metadata: Metadata = {
  title: { absolute: '11 Plus Mock Exams: Free Online Tests with Answers' },
  description: 'Free 11 Plus mock tests online in maths, English, verbal and non-verbal reasoning. Timed or untimed, with worked answers and no sign-up.',
  alternates: { canonical: '/mock-exams' },
  openGraph: { images: SHARE_IMAGE,
    title: '11 Plus Mock Exams: Free Online Tests with Answers',
    description: 'Free 11 Plus mock tests online in maths, English, verbal and non-verbal reasoning. Timed or untimed, with worked answers and no sign-up.',
    url: '/mock-exams',
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '11 Plus Mock Exams: Free Online Tests with Answers',
    description: 'Free 11 Plus mock tests online in maths, English, verbal and non-verbal reasoning. Timed or untimed, with worked answers and no sign-up.',
  },
};

export default function MockExamsPage() {
  return <MockExamsClient />;
}
