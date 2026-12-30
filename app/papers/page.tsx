import { SHARE_IMAGE } from '@/lib/shareImage';
import type { Metadata } from 'next';
import PapersClient from './PapersClient';

export const metadata: Metadata = {
  title: { absolute: '11 Plus Practice Papers: Free PDFs with Answers (11+)' },
  description: '13 free 11 Plus practice papers to print: maths, English, verbal and non-verbal reasoning, each with worked answers. Plus official sample papers by school.',
  alternates: { canonical: '/papers' },
  openGraph: { images: SHARE_IMAGE,
    title: '11 Plus Practice Papers: Free PDFs with Answers (11+)',
    description: '13 free 11 Plus practice papers to print: maths, English, verbal and non-verbal reasoning, each with worked answers. Plus official sample papers by school.',
    url: '/papers',
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '11 Plus Practice Papers: Free PDFs with Answers (11+)',
    description: '13 free 11 Plus practice papers to print: maths, English, verbal and non-verbal reasoning, each with worked answers. Plus official sample papers by school.',
  },
};

export default function PapersPage() {
  return <PapersClient />;
}
