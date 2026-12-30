import { SHARE_IMAGE } from '@/lib/shareImage';
// Server component, handles metadata + schema injection
// The actual UI is in SchoolPageClient (client component)
import type { Metadata } from 'next';
import { SCHOOL_GUIDES, UNVERIFIED_SCHOOL_GUIDES } from '@/data/schoolGuides20261230';
import { notFound } from 'next/navigation';
import { SCHOOLS } from '@/lib/schools';
import { schoolPageSchema } from '@/lib/schemas';
import { SchemaOrg } from '@/components/SchemaOrg';
import SchoolPageClient from './SchoolPageClient';
import catalog from '@/data/schools.catalog.json';

interface Props { params: Promise<{ id: string }> }

export async function generateStaticParams() {
  return (catalog as { id: string }[]).map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params: paramsPromise }: Props): Promise<Metadata> {
  const params = await paramsPromise;
  const school = SCHOOLS.find((s) => s.id === params.id);
  if (!school) return {};

  const s = school as any;
  const city: string = s.location?.city ?? 'UK';
  const area: string = s.location?.area ?? city;
  const guide = SCHOOL_GUIDES[school.id];
  const description = guide?.description ?? (school.id === 'latymer' ? 'Latymer School 11+ guide: proposed Quest tests in 2027 for 2028 entry, consultation status, unconfirmed dates and English and maths preparation.' : `${school.name} 11+ guide for 2027: entrance exam format, subjects, admissions sources and free practice papers.`);

  const shortName: string = s.shortName ?? school.name;
  const seoTitle = guide?.title ?? (`${school.name} 11+ Entrance Exam Guide 2027`.length <= 60 ? `${school.name} 11+ Entrance Exam Guide 2027` : `${shortName} 11+ Entrance Exam Guide 2027`);

  return {
    title: { absolute: seoTitle },
    description,
    alternates: { canonical: `/schools/${school.id}` },
    ...(UNVERIFIED_SCHOOL_GUIDES.has(school.id) ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      url: `/schools/${school.id}`, images: SHARE_IMAGE,
      title: seoTitle,
      description,
      locale: 'en_GB',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description,
    },
  };
}

export default async function SchoolPage({ params: paramsPromise }: Props) {
  const params = await paramsPromise;
  const school = SCHOOLS.find((s) => s.id === params.id);
  if (!school) notFound();

  const s = school as any;
  const city: string = s.location?.city ?? 'UK';

  const schema = schoolPageSchema({
    id: school.id,
    name: school.name,
    description: SCHOOL_GUIDES[school.id]?.intro ?? `${school.name} 11+ preparation guide. Check assessment sources, distinguish test year from school-entry year and explore original skill practice.`,
    city,
    category: school.category,
    admissionsUrl: undefined,
  });

  return (
    <>
      <SchemaOrg data={schema} />
      <SchoolPageClient params={params} />
    </>
  );
}
