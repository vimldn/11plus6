import { SHARE_IMAGE } from '@/lib/shareImage';
import type { Metadata } from 'next';
import SchoolsIndexClient from './SchoolsIndexClient';
import { SCHOOLS } from '@/lib/schools';

export const metadata: Metadata = {
  title: { absolute: `11+ School Guides: ${SCHOOLS.length} Grammar & Independent Schools` },
  description:
    `Browse 11+ guides for ${SCHOOLS.length} grammar and independent schools: exam format, subjects tested, key dates, admissions links and free practice.`,
  alternates: { canonical: '/schools' },
  openGraph: { images: SHARE_IMAGE,
    title: '11+ School Profiles | Grammar & Independent Schools',
    description:
      'Browse 11+ school profiles: exam format, subjects tested and admissions info for grammar and independent schools.',
    url: '/schools',
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '11+ School Profiles',
    description:
      'Exam format, subjects tested and admissions info for grammar and independent schools across the UK.',
  },
};

export default function SchoolsPage() {
  return <SchoolsIndexClient />;
}
