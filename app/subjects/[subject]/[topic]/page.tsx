import { SHARE_IMAGE } from '@/lib/shareImage';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SchemaOrg } from '@/components/SchemaOrg';
import LessonContent from '@/components/LessonContent';
import { publishedLesson, publishedLessons } from '@/lib/lessonPublishing';

interface Props { params: Promise<{ subject: string; topic: string }> }

export function generateStaticParams() {
  return publishedLessons().map((lesson) => ({ subject: lesson.subject, topic: lesson.slug }));
}

export async function generateMetadata({ params: paramsPromise }: Props): Promise<Metadata> {
  const params = await paramsPromise;
  const lesson = publishedLesson(params.subject, params.topic);
  if (!lesson) notFound();
  return {
    title: { absolute: lesson.title },
    description: lesson.description,
    alternates: { canonical: `/subjects/${lesson.subject}/${lesson.slug}` },
    openGraph: { images: SHARE_IMAGE, title: lesson.title, description: lesson.description, type: 'article', url: `/subjects/${lesson.subject}/${lesson.slug}` },
  };
}

export default async function LessonPage({ params: paramsPromise }: Props) {
  const params = await paramsPromise;
  const lesson = publishedLesson(params.subject, params.topic);
  if (!lesson) notFound();
  return <>
    <SchemaOrg data={{
      '@context': 'https://schema.org', '@type': 'LearningResource',
      name: lesson.title, description: lesson.description,
      url: `https://www.11plusexampapers.com/subjects/${lesson.subject}/${lesson.slug}`,
      inLanguage: 'en-GB', learningResourceType: 'Lesson',
      isAccessibleForFree: true, dateModified: lesson.reviewedAt,
      ...(lesson.publishedAt ? { datePublished: lesson.publishedAt } : {}),
      teaches: lesson.title,
    }} />
    <LessonContent lesson={lesson} />
  </>;
}
