import { MetadataRoute } from 'next';
import { MOCKS } from '@/lib/mocks';
import { SCHOOL_GUIDES, UNVERIFIED_SCHOOL_GUIDES } from '@/data/schoolGuides20261230';
import { SUBJECTS } from '@/lib/siteData';
import catalog from '@/data/schools.catalog.json';
import { BLOG_POSTS } from '@/lib/publicBlogPosts';
import { publishedLessons } from '@/lib/lessonPublishing';
import { PRUNED_POSTS_20261220 } from '@/lib/prunedPosts20261220';

const BASE = 'https://www.11plusexampapers.com';

function url(
  path: string,
  priority: number = 0.7,
  changeFreq: MetadataRoute.Sitemap[0]['changeFrequency'] = 'monthly',
  lastMod?: string,
): MetadataRoute.Sitemap[0] {
  return {
    url: `${BASE}${path}`,
    ...(lastMod ? { lastModified: lastMod } : {}),
    changeFrequency: changeFreq,
    priority,
  };
}

/**
 * Converts a human-readable date string (e.g. "January 15, 2025") to YYYY-MM-DD.
 * Omits the date if parsing fails; deployment is not a content update.
 */
function parsePostDate(dateStr: string): string | undefined {
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return undefined;
    return d.toISOString().split('T')[0];
  } catch {
    return undefined;
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  // ── Static pages ───────────────────────────────────────────────────────────
  const staticPages: MetadataRoute.Sitemap = [
    url('/',               1.0, 'weekly'),
    url('/mock-exams',     0.9, 'weekly'),
    url('/papers',         0.9, 'weekly'),
    url('/papers/maths',   0.9, 'monthly'),
    url('/papers/english', 0.9, 'monthly'),
    url('/11-plus-score-calculator', 0.9, 'monthly', '2026-12-30'),
    url('/schools',        0.9, 'monthly'),
    url('/subjects',       0.8, 'monthly'),
    url('/exam-dates',     0.8, 'weekly', '2026-12-30'),
    url('/blog',           0.8, 'weekly'),
    url('/compare',        0.7, 'monthly'),
    url('/guides/gl-vs-cem', 0.7, 'monthly'),
    url('/privacy',        0.3, 'yearly'),
    ...MOCKS.map((m) => url(`/mock-exams/${m.slug}`, 0.9, 'monthly', '2026-12-30')),
    url('/terms',          0.3, 'yearly'),
  ];

  // ── School profile pages ───────────────────────────────────────────────────
  const schoolPages: MetadataRoute.Sitemap = (catalog as { id: string }[]).filter((s) => !UNVERIFIED_SCHOOL_GUIDES.has(s.id)).map((s) =>
    url(`/schools/${s.id}`, 0.8, 'monthly', SCHOOL_GUIDES[s.id] ? '2026-12-30' : undefined),
  );

  // ── Subject pages ──────────────────────────────────────────────────────────
  const subjectPages: MetadataRoute.Sitemap = SUBJECTS.map((s) =>
    url(`/subjects/${s.slug}`, 0.8, 'monthly'),
  );

  // ── Blog posts ─────────────────────────────────────────────────────────────
  // lastModified uses the actual post date so Googlebot doesn't re-crawl every
  // post on every deploy.
  const blogPages: MetadataRoute.Sitemap = BLOG_POSTS.filter((p) => !PRUNED_POSTS_20261220.has(p.slug)).map((p) =>
    url(`/blog/${p.slug}`, 0.7, 'monthly', p.updatedAt ?? parsePostDate(p.date)),
  );

  return [
    ...staticPages,
    ...schoolPages,
    ...subjectPages,
    ...publishedLessons().map((lesson) =>
      url(`/subjects/${lesson.subject}/${lesson.slug}`, 0.7, 'monthly', lesson.reviewedAt),
    ),
    ...blogPages,
  ];
}
