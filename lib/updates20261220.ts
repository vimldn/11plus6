import type { BlogPost, BlockType } from './blogPosts';
import { AREA_GUIDES_20261220 } from './areaGuides20261220';

// 20 December 2026 content update.
// 1. Adds four area guides (Kent, Buckinghamshire, CSSE, West Midlands).
// 2. Merges two overlapping score posts into the scoring guide (301s in next.config.js).
// 3. Adds an official sample papers section to the past papers guide.
// 4. Adds a quick-picks section to the books guide.

const SCORE_GUIDE = 'how-is-the-11-plus-scored-and-marked';
export const MERGED_INTO_SCORE_GUIDE = [
  'what-is-a-good-11-plus-score-or-pass-mark',
  'standardised-scores-in-the-11-plus-what-do-they-mean',
];

function sectionsFrom(post: BlogPost | undefined, headings: string[]): BlockType[] {
  if (!post) return [];
  const out: BlockType[] = [];
  let take = false;
  for (const block of post.content) {
    if (block.type === 'h2') take = headings.includes(block.text);
    if (take) out.push(block);
  }
  return out;
}

function rewriteLinks(text: string) {
  return MERGED_INTO_SCORE_GUIDE.reduce((t, slug) => t.split(`/blog/${slug}`).join(`/blog/${SCORE_GUIDE}`), text);
}

function rewriteBlock(block: BlockType): BlockType {
  if ('text' in block) return { ...block, text: rewriteLinks(block.text) };
  if ('items' in block) return { ...block, items: block.items.map(rewriteLinks) };
  if (block.type === 'table') return { ...block, headers: block.headers.map(rewriteLinks), rows: block.rows.map((r) => r.map(rewriteLinks)) };
  return block;
}

const PAST_PAPERS_SECTION: BlockType[] = [
  { type: 'h2', text: 'Free official 11+ sample papers by test' },
  { type: 'p', text: 'Genuine 11+ past papers are rarely released. What test providers and schools do publish is free familiarisation material, which is the closest thing to a past paper and the best place to start. These are the main official sources, checked 20 December 2026:' },
  { type: 'table', headers: ['Test', 'Official free material', 'Our area guide'], rows: [
    ['GL Assessment tests (many areas)', '[GL Assessment free familiarisation materials](https://11plus.gl-assessment.co.uk/pages/free-materials)', '[11+ exam dates](/exam-dates)'],
    ['Kent Test (Quest Assessments from 2027)', '[Quest familiarisation for the Kent Test](https://www.questassessments.com/parent-guidance-consortium/the-kent-test)', '[Kent Test 2027 guide](/blog/kent-test-2027-guide)'],
    ['Buckinghamshire Secondary Transfer Test', 'Familiarisation booklet sent to every registered child ([council guide](https://www.buckinghamshire.gov.uk/schools-libraries-and-parks/school-admissions-and-appeals/guides-and-policies/guide-to-grammar-schools-and-the-secondary-school-transfer-test-11-plus/))', '[Buckinghamshire 11 Plus guide](/blog/buckinghamshire-11-plus-guide-2027)'],
    ['CSSE (Essex and Southend)', '[Free CSSE familiarisation papers](https://csse.org.uk/examination/)', '[CSSE 11 Plus guide](/blog/csse-11-plus-essex-guide-2027)'],
    ['West Midlands Grammar Schools', '[GL Assessment free familiarisation materials](https://11plus.gl-assessment.co.uk/pages/free-materials)', '[Birmingham 11 Plus guide](/blog/birmingham-west-midlands-11-plus-guide-2027)'],
    ['Individual schools', 'Specimen and sample papers where the school publishes them', '[Official papers by school](/papers#official-materials)'],
  ] },
  { type: 'p', text: 'Once your child knows the format, use original practice to work on specific skills. We publish thirteen free papers with worked answers: [11+ maths practice papers](/papers/maths), [11+ English practice papers](/papers/english) and the [verbal and non-verbal reasoning starters](/papers).' },
];

const BOOKS_SECTION: BlockType[] = [
  { type: 'h2', text: 'Quick picks: which 11+ books for which job?' },
  { type: 'table', headers: ['If you need', 'Look for', 'Free alternative to try first'], rows: [
    ['To learn a topic from scratch', 'A study guide or handbook with worked examples, such as the Bond Handbooks or CGP 11+ study books', '[Our maths](/subjects/maths) and [English](/subjects/english) topic guides'],
    ['Short, regular practice', 'Ten-minute test books or graded assessment papers', '[Free 11+ maths papers](/papers/maths) and [English papers](/papers/english)'],
    ['To learn the real test format', 'Official familiarisation material from your test provider, then the provider’s own practice papers', '[Official sample papers by test](/blog/best-11-plus-practice-papers-and-past-papers)'],
    ['A full timed rehearsal', 'Full practice papers matched to your area’s test', '[Free online mock exams](/mock-exams)'],
  ] },
  { type: 'p', text: 'Check your area’s test before you buy: a CSSE child needs written English and maths, while a Kent or Buckinghamshire child also needs verbal and non-verbal reasoning. Our area guides for [Kent](/blog/kent-test-2027-guide), [Buckinghamshire](/blog/buckinghamshire-11-plus-guide-2027), [Essex](/blog/csse-11-plus-essex-guide-2027) and [Birmingham](/blog/birmingham-west-midlands-11-plus-guide-2027) list what each test covers.' },
];

function insertAfter(content: BlockType[], index: number, blocks: BlockType[]) {
  return [...content.slice(0, index), ...blocks, ...content.slice(index)];
}

export function applyUpdates20261220(posts: BlogPost[]): BlogPost[] {
  const bySlug = new Map(posts.map((p) => [p.slug, p]));
  const goodScore = bySlug.get('what-is-a-good-11-plus-score-or-pass-mark');
  const standardised = bySlug.get('standardised-scores-in-the-11-plus-what-do-they-mean');
  const mergedBlocks: BlockType[] = [
    ...sectionsFrom(standardised, ['Raw mark, percentage, standardised score and rank', 'What does age standardisation do?', 'Is 100 always average, and is 141 the maximum?']),
    ...sectionsFrom(goodScore, ['An official example: Buckinghamshire', 'A historical example: Kent', 'Is 80% in practice enough?']),
  ];

  const updated = posts
    .filter((p) => !MERGED_INTO_SCORE_GUIDE.includes(p.slug))
    .map((p) => {
      if (p.slug === SCORE_GUIDE) {
        const sourcesAt = p.content.findIndex((b) => b.type === 'h2' && b.text === 'Sources');
        const at = sourcesAt === -1 ? p.content.length : sourcesAt;
        return { ...p, updatedAt: '2026-12-20', content: insertAfter(p.content, at, mergedBlocks) };
      }
      if (p.slug === 'best-11-plus-practice-papers-and-past-papers') {
        // After the opening three paragraphs.
        return { ...p, updatedAt: '2026-12-20', content: insertAfter(p.content, 3, PAST_PAPERS_SECTION) };
      }
      if (p.slug === 'kent-test-2027-quest-assessments') {
        return { ...p, content: insertAfter(p.content, 1, [{ type: 'p', text: 'For dates, format, pass marks and a preparation plan, see our full [Kent Test 2027 guide](/blog/kent-test-2027-guide).' }]) };
      }
      if (p.slug === 'best-books-for-11-plus-preparation') {
        return { ...p, updatedAt: '2026-12-20', content: insertAfter(p.content, 2, BOOKS_SECTION) };
      }
      return p;
    })
    .map((p) => ({ ...p, content: p.content.map(rewriteBlock) }));

  return [...AREA_GUIDES_20261220, ...updated];
}
