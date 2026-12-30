import { SHARE_IMAGE } from '@/lib/shareImage';
import type { Metadata } from 'next';
import ExamDatesClient from './ExamDatesClient';

export const metadata: Metadata = {
  title: { absolute: '11 Plus Exam Dates 2027: Registration and Test Dates' },
  description:
    '11 Plus dates for tests taken in 2027 (September 2028 entry): registration windows, test days and results by area and school, with official sources.',
  alternates: { canonical: '/exam-dates' },
  openGraph: { images: SHARE_IMAGE,
    title: '11+ Exam Dates: Test Year & School Entry',
    description:
      'Key 11+ exam dates, registration deadlines and results days for grammar school consortia across the UK.',
    url: '/exam-dates',
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '11+ Exam Dates: Test Year & School Entry',
    description:
      '11+ exam dates, registration deadlines and results days for UK grammar school consortia.',
  },
};

export default function ExamDatesPage() {
  return <ExamDatesClient />;
}
