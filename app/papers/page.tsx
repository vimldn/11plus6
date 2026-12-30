import { SHARE_IMAGE } from '@/lib/shareImage';
import type { Metadata } from 'next';
import PapersClient from './PapersClient';

export const metadata: Metadata = {
  title: { absolute: 'Free 11+ Practice Papers with Answers (PDF Downloads)' },
  description: '13 free printable 11+ practice papers for maths, English, verbal and non-verbal reasoning, each with worked answers. Plus official sample paper links by school.',
  alternates: { canonical: '/papers' },
  openGraph: { images: SHARE_IMAGE,
    title: 'Free 11+ Practice Papers with Answers (PDF Downloads)',
    description: '13 free printable 11+ practice papers for maths, English, verbal and non-verbal reasoning, each with worked answers. Plus official sample paper links by school.',
    url: '/papers',
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free 11+ Practice Papers with Answers (PDF Downloads)',
    description: '13 free printable 11+ practice papers for maths, English, verbal and non-verbal reasoning, each with worked answers. Plus official sample paper links by school.',
  },
};

export default function PapersPage() {
  return <PapersClient />;
}
