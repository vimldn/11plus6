import type { BlogPost, BlockType } from './blogPosts';
import { NEW_GUIDES_20261230 } from './areaGuides20261231';

// 30 December 2026, second update.
// 1. Adds six guides (July tests, Gloucestershire, FSCE, Quest, Wandsworth, vocabulary list).
// 2. Merges three overlapping posts (redirects in prunedRedirects.json).
// 3. Rewrites the opening of the creative writing and grammar vs comprehensive posts.
// 4. Corrects the West Midlands guide: three schools leave the shared test from the 2027 sitting.

const p = (text: string): BlockType => ({ type: 'p', text });
const h2 = (text: string): BlockType => ({ type: 'h2', text });

const MERGED: Record<string, string> = {
  '/blog/how-do-i-register-my-child-for-the-grammar-school-entry-test': '/blog/how-to-register-my-child-for-the-11-plus',
  '/blog/how-to-choose-the-right-grammar-school-after-the-11-plus': '/blog/how-do-i-choose-between-several-grammar-schools',
  '/blog/gl-vs-cem-11-plus-what-is-the-difference': '/guides/gl-vs-cem',
};
const slugOf = (path: string) => path.replace('/blog/', '');

// Sections worth keeping from each merged post.
const KEEP: Record<string, { from: string; headings: string[] }> = {
  'how-to-register-my-child-for-the-11-plus': {
    from: 'how-do-i-register-my-child-for-the-grammar-school-entry-test',
    headings: ['Shared tests: check the permissions, not just the test name', 'What if two different tests clash?'],
  },
  'how-do-i-choose-between-several-grammar-schools': {
    from: 'how-to-choose-the-right-grammar-school-after-the-11-plus',
    headings: ['Check that the school is a realistic option', 'Questions to ask about teaching and support', 'Test the whole daily journey'],
  },
};

function sections(post: BlogPost | undefined, headings: string[]): BlockType[] {
  const out: BlockType[] = [];
  let take = false;
  for (const block of post?.content ?? []) {
    if (block.type === 'h2') take = headings.includes(block.text);
    if (take) out.push(block);
  }
  return out;
}

const relink = (text: string) => Object.entries(MERGED).reduce((t, [from, to]) => t.split(from).join(to), text);
function relinkBlock(b: BlockType): BlockType {
  if ('text' in b) return { ...b, text: relink(b.text) };
  if ('items' in b) return { ...b, items: b.items.map(relink) };
  if (b.type === 'table') return { ...b, headers: b.headers.map(relink), rows: b.rows.map((r) => r.map(relink)) };
  return b;
}

const OPENINGS: Record<string, BlockType[]> = {
  'what-is-covered-in-11-plus-creative-writing': [
    p('11 Plus creative writing usually means one short piece, written by hand in 20 to 40 minutes. Your child might be asked to write a story, describe a place, continue a passage or write a letter. Not every area includes it, so check your school first. To practise now, use our guides to [describing settings](/blog/11-plus-describing-settings) and [story endings](/blog/11-plus-story-endings).'),
    h2('Which 11 Plus tests include writing?'),
    { type: 'table', headers: ['Test', 'Writing task'], rows: [
      ['Kent Test', '40 minutes, including 10 for planning. Not marked, but a headteacher panel may read it. See our [Kent guide](/blog/kent-test-2027-guide)'],
      ['The Latymer School', 'Writing is part of its proposed 2027 test, with English and maths. See our [Latymer guide](/schools/latymer)'],
      ['Some FSCE schools', 'Short written answers, and a creative paper at some schools. See our [FSCE guide](/blog/fsce-11-plus-guide-2027)'],
      ['Many independent schools', 'Often part of the English paper. Check the sample papers in our [past papers list](/blog/best-11-plus-practice-papers-and-past-papers)'],
      ['Buckinghamshire', 'None in the Secondary Transfer Test'],
    ] },
    h2('How to use 30 minutes'),
    { type: 'table', headers: ['Time', 'What to do'], rows: [
      ['First 5 minutes', 'Read the task twice. Decide who, where and the one thing that changes. Choose the last line now'],
      ['Next 20 minutes', 'Write three to five paragraphs. Keep to one place and a short stretch of time'],
      ['Last 5 minutes', 'Check full stops, speech marks and tense. Swap one weak word for a better one'],
    ] },
    h2('What makes a piece stand out'),
    { type: 'ul', items: [
      'It answers the task. A story when the question asked for a description loses marks, however good it is.',
      'It has a small idea told well: a lost key beats an alien war.',
      'It shows and does not tell: “Her hands shook” beats “She was scared”.',
      'Sentences vary in length.',
      'It ends on purpose, and does not just stop.',
    ] },
    p('Try these three tasks: describe an empty school in August; write about a time a plan went wrong; continue from “The letter had no stamp and no name.”'),
    h2('Why memorising a story can backfire'),
  ],
  'what-is-the-difference-between-grammar-and-comprehensive-schools': [
    p('A grammar school picks pupils by an ability test, usually the 11 Plus. A comprehensive school takes children of all abilities. Both are state schools, both are free, and both teach to GCSE. That is the main difference, and most others follow from it.'),
    h2('Grammar school vs comprehensive at a glance'),
    { type: 'table', headers: ['', 'Grammar school', 'Comprehensive school'], rows: [
      ['Entry test', 'Yes, usually the 11 Plus', 'No pass or fail test. A few use a banding test'],
      ['Fees', 'None', 'None'],
      ['Who gets in', 'Children who reach the standard, then by the school’s rules', 'By rules such as siblings, faith and distance'],
      ['Range of ability', 'Narrow, and higher on entry', 'Wide'],
      ['Teaching groups', 'Often mixed, with sets in some subjects', 'Often sets, so able children can work at a high level'],
      ['Where they are', '[163 in England](/blog/how-many-grammar-schools-are-there-in-england), only in some areas', 'Everywhere'],
      ['GCSE results', 'Higher on average, largely because pupils start higher', 'Vary a lot from school to school'],
    ] },
    h2('Which is better for my child?'),
    { type: 'ul', items: [
      'A grammar may suit a child who enjoys fast-paced academic work and would reach the standard without months of strain.',
      'A good comprehensive may suit a child who is strong in some subjects and not others, or who would rather have a short journey and local friends.',
      'Compare real schools, not types. A strong local comprehensive can be a better choice than a grammar an hour away.',
    ] },
    p('For the evidence on results, read [are grammar schools better?](/blog/are-grammar-schools-better-than-other-state-schools) For everyday life, see the [pros and cons of grammar schools](/blog/what-are-the-pros-and-cons-of-grammar-schools).'),
  ],
  'birmingham-west-midlands-11-plus-guide-2027': [
    { type: 'callout', variant: 'warning', text: 'Update, 30 December 2026: three schools are leaving this shared test. Haberdashers’ Adams, Newport Girls’ High School and Wolverhampton Girls’ High School will use [a new FSCE test](https://www.wghs.org.uk/post/shropshire-and-wolverhampton-grammar-schools-unite-to-launch-new-11-entrance-test-provided-by-futur) from September 2027, for entry in September 2028. The eight Birmingham schools stay with the shared GL test. If you are applying in both groups, your child will need to sit both. See our [FSCE guide](/blog/fsce-11-plus-guide-2027).' },
  ],
};

const DROP_FIRST = new Set(['what-is-the-difference-between-grammar-and-comprehensive-schools']);

const HEADS: Record<string, Partial<BlogPost>> = {
  'what-is-covered-in-11-plus-creative-writing': {
    title: '11 Plus Creative Writing: What to Expect and How to Prepare',
    desc: 'Which 11 Plus tests include creative writing, how long children get, a 30-minute plan, three tasks to try and why a memorised story can backfire.',
  },
  'birmingham-west-midlands-11-plus-guide-2027': {
    desc: 'The Birmingham and West Midlands 11+ for the 2027 test: the shared GL test, the three schools leaving it, dates, what is tested and how to prepare.',
  },
};

const LINKS: [string[], string][] = [
  [['what-is-the-timeline-for-grammar-school-admissions', 'what-age-do-children-sit-the-11-plus', 'when-do-you-apply-for-grammar-school-places', 'when-are-the-11-plus-exam-dates-in-my-area'], 'Some tests are earlier in 2027: see [which 11 Plus tests are moving to July](/blog/11-plus-tests-moving-to-july-2027) and the [Gloucestershire 11 Plus guide](/blog/gloucestershire-11-plus-guide-2027).'],
  [['what-exams-do-grammar-schools-use-gl-cem-schools-own', 'which-schools-use-the-11-plus-exam', 'do-all-grammar-schools-use-the-same-11-plus-test', 'how-different-are-11-plus-exams-by-region'], 'For the two providers taking on new areas in 2027, read our guides to the [FSCE 11 Plus](/blog/fsce-11-plus-guide-2027) and the [Quest 11 Plus](/blog/quest-11-plus-guide-2027).'],
  [['kent-test-2027-guide', 'kent-test-2027-quest-assessments', 'wirral-11-plus-results-october-2026'], 'See every area that uses the same provider in our [Quest 11 Plus guide](/blog/quest-11-plus-guide-2027).'],
  [['what-is-11-plus-verbal-reasoning', '11-plus-synonyms-antonyms', 'how-to-improve-11-plus-vocabulary-quickly', 'what-topics-are-in-11-plus-english'], 'Building word knowledge? Use our [11 Plus vocabulary list](/blog/11-plus-vocabulary-list) of 96 words with meanings and examples.'],
  [['what-is-11-plus-non-verbal-reasoning', 'do-grammar-schools-have-banding-or-lotteries', 'are-there-alternatives-if-my-child-doesnt-go-to-a-grammar-school'], 'Applying in south-west London? Read our guide to the [Wandsworth Test](/blog/wandsworth-test-guide-2027).'],
];

const QUEST_ROWS = [
  ['Slough, Dorset, Wirral, Bexley and other Quest areas', '[Free Quest familiarisation booklets](https://www.questassessments.com/parent-guidance)', '[Quest 11 Plus guide](/blog/quest-11-plus-guide-2027)'],
  ['FSCE tests (Gloucestershire, Trafford and others)', 'Familiarisation guides on each school’s website. FSCE has no past papers', '[FSCE 11 Plus guide](/blog/fsce-11-plus-guide-2027)'],
];

export function applyUpdates20261231(posts: BlogPost[]): BlogPost[] {
  const bySlug = new Map(posts.map((x) => [x.slug, x]));
  const gone = new Set(Object.keys(MERGED).map(slugOf));
  const updated = posts.filter((x) => !gone.has(x.slug)).map((original) => {
    let content = original.content;
    let touched = false;
    const keep = KEEP[original.slug];
    if (keep) {
      const extra = sections(bySlug.get(keep.from), keep.headings);
      const at = content.findIndex((b) => b.type === 'h2' && /^(Sources|Primary sources|Official sources)/.test(b.text));
      const i = at === -1 ? content.length : at;
      content = [...content.slice(0, i), ...extra, ...content.slice(i)];
      touched = true;
    }
    const opening = OPENINGS[original.slug];
    if (opening) {
      content = [...opening, ...content.slice(DROP_FIRST.has(original.slug) ? 1 : 0)];
      touched = true;
    }
    if (original.slug === 'best-11-plus-practice-papers-and-past-papers') {
      content = content.map((b) => (b.type === 'table' && b.headers[0] === 'Test' ? { ...b, rows: [...b.rows.slice(0, 2), ...QUEST_ROWS, ...b.rows.slice(2)] } : b));
    }
    const links = LINKS.filter(([slugs]) => slugs.includes(original.slug)).map(([, text]) => p(text));
    if (links.length) content = [...content.slice(0, 1), ...links, ...content.slice(1)];
    return { ...original, ...HEADS[original.slug], ...(touched ? { updatedAt: '2026-12-30' } : {}), content: content.map(relinkBlock) };
  });
  return [...NEW_GUIDES_20261230, ...updated];
}
