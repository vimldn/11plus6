import { blogImageSrcSet } from '@/lib/blogArtwork';
import { SEO_OVERRIDES_20261230 } from '@/lib/seoOverrides20261230';
import { SEO_OVERRIDES_20261220 } from '@/lib/seoOverrides20261220';
import { PRUNED_POSTS_20261220 } from '@/lib/prunedPosts20261220';
import { mathsJourneys, topicPracticeHref } from '@/lib/practiceJourneys';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { SiteNav } from '@/components/SiteNav';
import { SiteFooter } from '@/components/SiteFooter';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { BookOpen, Clock, Calendar, ArrowRight, Lightbulb, AlertTriangle, Info, ExternalLink, ClipboardList } from 'lucide-react';
import { BLOG_POSTS, getPostBySlug, getAllSlugs, type BlockType } from '@/lib/publicBlogPosts';
import { SchemaOrg } from '@/components/SchemaOrg';
import { articleSchema } from '@/lib/schemas';
import { publishedLessons } from '@/lib/lessonPublishing';
import { getExternalLinks } from '@/lib/externalLinks';

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params: paramsPromise }: Props): Promise<Metadata> {
  const params = await paramsPromise;
  const post = getPostBySlug(params.slug);
  if (!post) return {};


  const seo = SEO_OVERRIDES_20261220[params.slug] ?? SEO_OVERRIDES_20261230[params.slug];
  const metaTitle = seo?.title ?? post.title;
  const metaDescription = seo?.description ?? post.desc;

  return {
    title: { absolute: metaTitle },
    description: metaDescription,
    alternates: { canonical: `/blog/${params.slug}` },
    ...(PRUNED_POSTS_20261220.has(params.slug) ? { robots: { index: false, follow: true } } : {}),
    twitter: { card: 'summary_large_image', title: metaTitle, description: metaDescription, images: [{ url: post.imageUrl, alt: post.imageAlt }] },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      images: [{ url: post.imageUrl, alt: post.imageAlt }],
      type: 'article',
      url: `/blog/${params.slug}`,
    },
  };
}

// ─── Inline text renderer ─────────────────────────────────────────────────────

function InlineText({ text }: { text: string }) {
  const stripped = text.replace(/\*\*([^*]+)\*\*/g, '$1');
  const parts = stripped.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (linkMatch) {
          return (
            <a
              key={i}
              href={linkMatch[2]}
              className="text-indigo-600 font-semibold underline underline-offset-2 decoration-indigo-300 hover:text-indigo-800 hover:decoration-indigo-600 transition-colors"
            >
              {linkMatch[1]}
            </a>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

// ─── CTA Banners ─────────────────────────────────────────────────────────────

function MockBanner() {
  return (
    <div className="my-8 rounded-2xl overflow-hidden border border-violet-100 bg-gradient-to-r from-violet-50 to-indigo-50 flex flex-col sm:flex-row items-center gap-4 px-6 py-5 shadow-sm">
      <div className="w-11 h-11 rounded-xl bg-violet-600 flex items-center justify-center shrink-0">
        <ClipboardList size={22} className="text-white" />
      </div>
      <div className="flex-1 text-center sm:text-left">
        <p className="font-black text-slate-900 text-sm mb-0.5">Sit a free 11+ mock exam</p>
        <p className="text-slate-500 text-xs leading-relaxed">Realistic timed practice with instant results and explanations for every question.</p>
      </div>
      <Link
        href="/mock-exams"
        className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-black text-sm rounded-xl transition-colors shadow-md shadow-violet-200 whitespace-nowrap"
      >
        Start mock exam <ArrowRight size={14} />
      </Link>
    </div>
  );
}

// ─── Block renderer ───────────────────────────────────────────────────────────

function Block({ block }: { block: BlockType }) {
  switch (block.type) {
    case 'h2':
      return (
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-12 mb-4 leading-tight tracking-tight">
          {block.text}
        </h2>
      );
    case 'h3':
      return (
        <h3 className="text-lg font-black text-slate-800 mt-7 mb-3 leading-snug">
          {block.text}
        </h3>
      );
    case 'p':
      return (
        <p className="text-slate-700 leading-relaxed text-[17px]">
          <InlineText text={block.text} />
        </p>
      );
    case 'ul':
      return (
        <ul className="space-y-2.5 my-1">
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-700 text-[16px] leading-relaxed">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
              <span className="min-w-0"><InlineText text={item} /></span>
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol className="space-y-3 my-1">
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-700 text-[16px] leading-relaxed">
              <span className="mt-0.5 w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 text-xs font-black flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              <span className="min-w-0"><InlineText text={item} /></span>
            </li>
          ))}
        </ol>
      );
    case 'table':
      return (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 my-1">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-indigo-600 text-white">
                {block.headers.map((h, i) => (
                  <th key={i} className="px-4 py-3 text-left font-black text-xs uppercase tracking-wide first:rounded-tl-2xl last:rounded-tr-2xl">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                  {row.map((cell, j) => (
                    <td key={j} className="px-4 py-3 text-slate-700 border-t border-slate-100 font-medium">
                      <InlineText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'callout': {
      const variants = {
        tip:     { bg: 'bg-emerald-50', border: 'border-emerald-200', icon: Lightbulb,      iconColor: 'text-emerald-600', label: 'Tip',        labelColor: 'text-emerald-700' },
        warning: { bg: 'bg-amber-50',   border: 'border-amber-200',   icon: AlertTriangle,  iconColor: 'text-amber-600',   label: 'Watch out', labelColor: 'text-amber-700'   },
        info:    { bg: 'bg-indigo-50',  border: 'border-indigo-200',  icon: Info,           iconColor: 'text-indigo-600',  label: 'Note',      labelColor: 'text-indigo-700'  },
      };
      const v = variants[block.variant];
      const Icon = v.icon;
      return (
        <div className={`${v.bg} ${v.border} border rounded-2xl p-5 flex gap-4 my-1`}>
          <Icon size={18} className={`${v.iconColor} shrink-0 mt-0.5`} />
          <div>
            <span className={`text-xs font-black uppercase tracking-widest ${v.labelColor} block mb-1`}>{v.label}</span>
            <p className="text-sm text-slate-700 leading-relaxed"><InlineText text={block.text} /></p>
          </div>
        </div>
      );
    }
    case 'question':
      return <section className="my-8 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
        <p className="text-lg font-semibold leading-relaxed whitespace-pre-wrap"><InlineText text={block.text}/></p>
        <details className="mt-5 border-t border-slate-200 pt-4">
          <summary className="cursor-pointer min-h-[44px] font-semibold text-indigo-700">Show answer and explanation</summary>
          <div className="mt-5 space-y-4"><p className="text-lg font-semibold whitespace-pre-wrap"><InlineText text={block.answer}/></p><p className="text-base leading-loose whitespace-pre-wrap"><InlineText text={block.explanation}/></p></div>
        </details>
      </section>;
    case 'divider':
      return <hr className="border-slate-200 my-2" />;
    default:
      return null;
  }
}

// ─── Relevance scoring for "Keep reading" ─────────────────────────────────────

function getRelatedPosts(current: { slug: string; category: string; title: string }, count = 3) {
  const currentWords = new Set(current.title.toLowerCase().split(/\W+/).filter(w => w.length > 3));
  return BLOG_POSTS
    .filter((p) => p.slug !== current.slug)
    .map((p) => {
      let score = 0;
      if (p.category === current.category) score += 3;
      const words = p.title.toLowerCase().split(/\W+/).filter(w => w.length > 3);
      for (const w of words) { if (currentWords.has(w)) score += 1; }
      return { post: p, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((r) => r.post);
}

// ─── Content renderer with interleaved banners + images ──────────────────────

function ContentWithBanners({ content, images }: { content: BlockType[]; images: string[] }) {
  // Mock banner after the second h2 section.
  // Inline images (_1 _2 _3 _4) displayed after every 3rd h2.
  let h2Count = 0;
  let imageIdx = 0;
  const MOCK_AFTER_H2  = 2;
  const elements: React.ReactNode[] = [];

  for (let i = 0; i < content.length; i++) {
    const block = content[i];
    const isH2 = block.type === 'h2';

    // Before rendering a new h2 (not the first), close off the previous section
    if (isH2 && h2Count > 0) {
      if (h2Count === MOCK_AFTER_H2) {
        elements.push(<MockBanner key="mock-banner" />);
      }
      // Show inline image after every 3rd h2 section
      if (h2Count % 3 === 0 && imageIdx < images.length) {
        elements.push(
          <div key={`img-${imageIdx}`} className="my-6 rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
            <img src={images[imageIdx]} alt="" className="w-full h-52 sm:h-64 object-cover" />
          </div>
        );
        imageIdx++;
      }
    }

    elements.push(<Block key={`block-${i}`} block={block} />);
    if (isH2) h2Count++;
  }

  // End of content, append any remaining banners
  if (h2Count >= MOCK_AFTER_H2) {
    const hasMock = elements.some((el: any) => el?.key === 'mock-banner');
    if (!hasMock) elements.push(<MockBanner key="mock-banner" />);
  }

  return <div className="space-y-5">{elements}</div>;
}

// ─── Above-the-fold links to the main practice pages ─────────────────────────

const SUBJECT_BY_CATEGORY: Record<string, { slug: string; label: string }> = {
  Maths: { slug: 'maths', label: 'maths' },
  English: { slug: 'english', label: 'English' },
  'Verbal Reasoning': { slug: 'verbal-reasoning', label: 'verbal reasoning' },
  'Non-Verbal Reasoning': { slug: 'non-verbal-reasoning', label: 'non-verbal reasoning' },
};

function QuickLinks({ category, subject }: { category: string; subject?: string }) {
  const fromSubject = subject === 'maths' ? SUBJECT_BY_CATEGORY.Maths : subject === 'english' ? SUBJECT_BY_CATEGORY.English : undefined;
  const hub = fromSubject ?? SUBJECT_BY_CATEGORY[category];
  const linkClass = 'font-semibold text-indigo-700 underline underline-offset-2';
  if (hub) {
    return (
      <p className="mb-8 text-slate-700 leading-relaxed">
        Ready to practise? Try our <Link className={linkClass} href={`/subjects/${hub.slug}`}>11+ {hub.label} practice questions</Link>, download{' '}
        <Link className={linkClass} href="/papers">free 11+ practice papers with answers</Link> or sit a{' '}
        <Link className={linkClass} href="/mock-exams">free 11+ mock exam</Link> online.
      </p>
    );
  }
  return (
    <p className="mb-8 text-slate-700 leading-relaxed">
      Preparing for the 11+? Check the <Link className={linkClass} href="/exam-dates">2027 11+ exam dates</Link>, read our{' '}
      <Link className={linkClass} href="/schools">grammar school guides</Link>, then download{' '}
      <Link className={linkClass} href="/papers">free 11+ practice papers with answers</Link>.
    </p>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function BlogPostPage({ params: paramsPromise }: Props) {
  const params = await paramsPromise;
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const related = getRelatedPosts(post);
  const practiceSlugs = ['what-topics-are-in-11-plus-maths', 'how-to-improve-11-plus-mental-maths', 'common-11-plus-maths-mistakes-to-avoid'];
  const englishPracticeSlugs = ['what-is-the-11-plus-exam', 'what-subjects-are-in-the-11-plus-english-maths-verbal-non-verbal'];
  const practiceSubject = englishPracticeSlugs.includes(post.slug) ? 'english' : 'maths';
  const topicPractice = englishPracticeSlugs.includes(post.slug) ? publishedLessons('english') : practiceSlugs.includes(post.slug) ? publishedLessons('maths') : [];
  const externalLinks = post.kind === 'news' || post.subject || post.editorial ? [] : getExternalLinks(post.category);
  // The article cover also supplies cards, social previews and Article image metadata.
  const heroImage = post.imageUrl;
  const focusedJourney = mathsJourneys.find(j => j.guide === `/blog/${post.slug}`);

  return (
    <>
      <SchemaOrg data={articleSchema({ slug: post.slug, title: post.title, description: post.desc, datePublished: new Date(`${post.date} UTC`).toISOString().split("T")[0], dateModified: post.updatedAt, articleType: post.kind === 'news' ? 'NewsArticle' : 'Article', image: post.imageUrl })} />
      <SiteNav />
      <main id="main-content" className="editorial-reading min-h-screen bg-white">

        {/* ── Featured image ── */}
        <div className={heroImage.startsWith('/blog-artwork/') ? 'relative w-full max-w-6xl mx-auto aspect-[3/2] sm:aspect-[2/1] overflow-hidden bg-slate-100' : 'relative w-full h-64 sm:h-80 md:h-96 overflow-hidden bg-slate-100'}>
          <img src={heroImage} srcSet={blogImageSrcSet(heroImage)} sizes="(min-width: 1152px) 1152px, 100vw" width={1200} height={800} alt={post.imageAlt} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 max-w-3xl mx-auto px-4 pb-8">
            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white rounded-full text-xs font-black uppercase tracking-wide border border-white/30">
                {post.category}
              </span>
              <span className="text-white/80 text-xs font-medium flex items-center gap-1"><Clock size={11} /> {post.readTime}</span>
              <span className="text-white/80 text-xs font-medium flex items-center gap-1"><Calendar size={11} /> {post.date}</span>
              {post.updatedAt && <span className="text-white/80 text-xs font-medium">Updated {post.updatedAt}</span>}
            </div>
          </div>
        </div>

        {/* ── Article body ── */}
        <div className="max-w-3xl mx-auto px-4 py-10">

          <div className="mb-8">
            <Breadcrumbs items={[
              { label: 'Home', href: '/' },
              { label: 'Blog', href: '/blog' },
              { label: post.title },
            ]} />
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-full text-xs font-black uppercase tracking-widest mb-5 border border-indigo-100">
            <BookOpen size={11} /> {post.category}
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-5 leading-tight">
            {post.title}
          </h1>
          <p className="text-xl text-slate-500 mb-10 leading-relaxed border-b border-slate-100 pb-10">
            {post.desc}
          </p>

          <QuickLinks category={post.category} subject={post.subject} />

          {post.kind === 'news' && <nav className="mb-10 border-y border-slate-200 py-5" aria-label="News parent hub"><Link href="/exam-dates" className="font-semibold text-indigo-700 underline">Back to exam dates and admissions</Link><p className="mt-3 text-sm text-slate-600">News published {post.date}. {post.eventNote ?? (post.slug === 'kent-test-2027-quest-assessments' ? 'Development announced 16 October 2026.' : 'Sources and development dates are stated below.')}</p></nav>}
          {post.subject && <nav className="mb-10 border-y border-slate-200 py-5" aria-label="Learning hub"><Link className="font-semibold text-indigo-700 underline" href={`/subjects/${post.subject}`}>Back to the {post.subject === 'maths' ? 'Maths' : 'English'} learning hub</Link><p className="mt-3 text-sm text-slate-600">Original skill practice for exams taken in 2027. Published {post.date}.</p></nav>}
          {focusedJourney && <nav aria-label="Practise this skill" className="mb-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6"><h2 className="text-xl font-bold">Read the method, then try it</h2><p className="mt-3 leading-7">Practise 10 original {focusedJourney.title.toLowerCase()} questions with worked feedback, then review and retry any mistakes. Number variations may recur.</p><Link className="mt-4 inline-block rounded-xl bg-emerald-900 px-5 py-3 font-bold text-white" href={topicPracticeHref(focusedJourney.topic)}>Start focused practice →</Link></nav>}
          {/* Content blocks with interleaved banners + images */}
          {post.slug === 'what-score-do-you-need-to-get-into-a-grammar-school' && (
            <section aria-labelledby="score-examples" className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
              <h2 id="score-examples" className="text-xl font-bold">What score do you need? Two examples</h2>
              <p className="mt-2">There is no UK-wide pass mark. A qualifying score makes a child eligible to be considered; a place is allocated under the individual school’s admissions rules.</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li><strong>Kent Test, taken in 2026:</strong> at least 345 in total and at least 111 in each of the three tests for grammar-school assessment. <a className="underline" href="https://www.kent.gov.uk/education-and-children/schools/school-places/kent-test/kent-test-results">Kent County Council’s 2026 results</a>.</li>
                <li><strong>Buckinghamshire test, taken in 2026:</strong> a standardised score of at least 121 qualified a child to be considered for a grammar-school place. <a className="underline" href="https://www.buckinghamshire.gov.uk/schools-libraries-and-parks/school-admissions-and-appeals/grammar-schools-and-transfer-testing-11/secondary-transfer-test-results/">Buckinghamshire Council’s results guidance</a>.</li>
              </ul>
              <p className="mt-3 text-sm">These are different scoring systems, not offer cut-offs. Look at the school’s own admissions policy for your entry year, including any rules on catchment, distance or priority groups.</p>
            </section>
          )}
          <div>{(post.subject || post.kind === 'news' || post.editorial) ? <div className="space-y-5">{post.content.map((block,index)=><Block key={index} block={block}/>)}</div> : <ContentWithBanners content={post.content} images={post.images ?? [post.imageUrl]} />}</div>
          {topicPractice.length > 0 && <section className="my-10 rounded-2xl bg-indigo-50 p-6" aria-label={`Practise these ${practiceSubject} skills`}>
            <h2 className="text-xl font-bold text-slate-900">Practise these {practiceSubject} skills</h2>
            <p className="mt-3 text-slate-700">Work through a short lesson, try the questions and check each answer with an explanation.</p>
            <ul className="mt-4 space-y-3">{topicPractice.map(lesson => <li key={lesson.slug}><Link className="font-semibold text-indigo-700 underline" href={`/subjects/${lesson.subject}/${lesson.slug}`}>{lesson.title}</Link></li>)}</ul>
          </section>}

          {[
            'how-many-children-pass-the-11-plus-pass-rate',
            'how-does-pupil-premium-priority-work-for-grammar-schools',
            'what-score-do-you-need-to-get-into-a-grammar-school',
            'what-happens-if-my-child-passes-the-11-plus-but-doesnt-get-a-place',
          ].includes(post.slug) && <section className="mt-10 rounded-xl border border-emerald-200 bg-emerald-50 p-5" aria-labelledby="official-school-paper-route">
            <h2 id="official-school-paper-route" className="text-xl font-bold">Preparing for a future 11+?</h2>
            <p className="mt-2">Choose your target school first. Its official examples, where published, are the best starting point for understanding what to practise.</p>
            <p className="mt-3"><Link className="font-semibold text-emerald-900 underline underline-offset-4" href="/papers#official-school-papers">Find free official papers by school</Link></p>
          </section>}

          {/* ── End CTA ── */}
          <div className="mt-16 p-7 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-3xl text-white">
            <p className="font-black text-xl mb-2">Ready to practise?</p>
            <p className="text-indigo-100 text-sm mb-5 leading-relaxed">
              {(post.subject || post.kind === 'news' || post.editorial) ? 'Choose original practice and use the answer explanations to decide what to work on next. These are not official school papers.' : 'Sit a free school-themed mock exam and get instant results with explanations for every question.'}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/mock-exams" className="inline-flex items-center gap-2 px-5 py-3 bg-white text-indigo-700 font-black text-sm rounded-xl hover:scale-[1.02] transition-all shadow-lg">
                Sit a mock exam <ArrowRight size={15} />
              </Link>
              <Link href="/papers" className="inline-flex items-center gap-2 px-5 py-3 bg-white/15 border border-white/30 text-white font-bold text-sm rounded-xl hover:bg-white/25 transition-colors">
                School papers <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* ── Keep reading ── */}
          {related.length > 0 && (
            <div className="mt-14">
              <h2 className="text-xl font-black text-slate-900 mb-1">Keep reading</h2>
              <p className="text-sm text-slate-500 mb-5">More guides relevant to this topic.</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {related.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/blog/${p.slug}`}
                    className="group flex flex-col rounded-2xl border border-slate-200 hover:border-indigo-200 hover:shadow-md transition-all overflow-hidden"
                  >
                    <div className="relative h-32 overflow-hidden">
                      <img src={p.imageUrl} srcSet={blogImageSrcSet(p.imageUrl)} sizes="(min-width: 768px) 360px, 100vw" loading="lazy" decoding="async" width={1200} height={800} alt={p.imageAlt} className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                      <span className="text-[10px] font-black text-indigo-600 uppercase tracking-wide mb-1">{p.category}</span>
                      <span className="text-sm font-black text-slate-800 group-hover:text-indigo-700 transition-colors leading-snug line-clamp-3">
                        {p.title}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* ── Useful resources ── */}
          {externalLinks.length > 0 && (
            <div className="mt-12 pt-10 border-t border-slate-100">
              <h2 className="text-xl font-black text-slate-900 mb-1">Useful resources</h2>
              <p className="text-sm text-slate-500 mb-5">Authoritative sources we reference and recommend on this topic.</p>
              <div className="space-y-3">
                {externalLinks.map((link, i) => (
                  <a
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-4 p-4 rounded-2xl border border-slate-200 hover:border-indigo-200 hover:bg-indigo-50 transition-all"
                  >
                    <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-indigo-100 flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                      <ExternalLink size={14} className="text-slate-500 group-hover:text-indigo-600 transition-colors" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-black text-slate-800 group-hover:text-indigo-700 transition-colors mb-0.5">
                        {link.title}
                      </div>
                      <div className="text-xs text-slate-500 leading-relaxed mb-1">{link.description}</div>
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-wide">{link.domain}</div>
                    </div>
                    <ArrowRight size={14} className="text-slate-300 group-hover:text-indigo-400 shrink-0 mt-1 group-hover:translate-x-0.5 transition-all" />
                  </a>
                ))}
              </div>
            </div>
          )}

        </div>
      </main>
      <SiteFooter />
    </>
  );
}
