import type { BlogPost, BlockType } from './blogPosts';

// 30 December 2026: direct answers for six posts that slipped after the December core update,
// plus internal links to pages that only the blog or school index linked to.

const p = (text: string): BlockType => ({ type: 'p', text });
const h2 = (text: string): BlockType => ({ type: 'h2', text });

const OPENINGS: Record<string, { drop?: number[]; blocks: BlockType[] }> = {
  '11-plus-ough-spelling': {
    blocks: [
      h2('Ough words grouped by sound'),
      { type: 'table', headers: ['Sounds like', 'Ough words', 'In a sentence'], rows: [
        ['“off”', 'cough, trough', 'The pigs ate from the trough.'],
        ['“uff”', 'rough, tough, enough', 'The sea was too rough to swim.'],
        ['“oh”', 'though, although, dough', 'Although it rained, we played.'],
        ['“oo”', 'through', 'The train sped through the tunnel.'],
        ['“ow” as in cow', 'bough, plough, drought', 'Snow bent the bough.'],
        ['“or”', 'ought, bought, brought, fought, thought, nought, sought', 'She brought a spare pencil.'],
        ['“uh”', 'thorough, borough', 'He gave the room a thorough clean.'],
      ] },
      p('These are the sounds in standard British English. Learn the words a row at a time, not as one long list: the words in a row share a sound as well as a spelling, so each one helps with the next.'),
      h2('Tricks for the ones children mix up'),
      { type: 'ul', items: [
        'Bought and brought: brought has an r because it comes from bring. Bought has no r because it comes from buy.',
        'Though, through, thorough: add one letter each time. Though + r = through. Through + o = thorough.',
        'Thought: it is though with a t on the end, even though the sound changes.',
      ] },
    ],
  },
  '11-plus-adverbs-adverbials': {
    blocks: [
      h2('What is an adverbial? The quick answer'),
      p('An adverbial is a word, phrase or clause that tells you more about the verb or the whole sentence: how, when, where, why or how often something happens. An adverb is one word. An adverbial can be one word or many.'),
      { type: 'table', headers: ['Tells you', 'One-word adverbial', 'Longer adverbial'], rows: [
        ['How', 'quickly', 'with a loud crash'],
        ['When', 'yesterday', 'before the bell rang'],
        ['Where', 'outside', 'under the old bridge'],
        ['How often', 'sometimes', 'every other weekend'],
        ['Why', '(rarely one word)', 'because the road was icy'],
      ] },
      p('A fronted adverbial is one that comes first in the sentence, usually followed by a comma: Under the old bridge, the otters were asleep.'),
    ],
  },
  '11-plus-direct-speech-punctuation': {
    drop: [0],
    blocks: [
      h2('The rules at a glance'),
      { type: 'table', headers: ['Rule', 'Example'], rows: [
        ['Put speech marks around the spoken words only', '“The kettle is hot,” said Dad.'],
        ['Start the speech with a capital letter', 'Dad said, “The kettle is hot.”'],
        ['Put a comma before the speech when the speaker comes first', 'Dad said, “Mind your hands.”'],
        ['Put the punctuation inside the closing speech marks', '“Is it hot?” asked Zara.'],
        ['Use a comma, not a full stop, when the speaker comes after a statement', '“It is hot,” he warned.'],
        ['Start a new line for each new speaker', '“Ready?” asked Dad. (new line) “Ready,” said Zara.'],
      ] },
    ],
  },
  'how-is-the-11-plus-scored-and-marked': {
    drop: [0],
    blocks: [
      p('Most 11 Plus tests are scored in three steps. First your child’s correct answers are added up to give a raw mark. Then many tests convert it to a standardised score, which allows for the difficulty of the paper and often for your child’s age. Finally the school or council compares that score with its qualifying standard and applies its admissions rules.'),
      { type: 'table', headers: ['Number on the letter', 'What it tells you', 'What it does not tell you'], rows: [
        ['Raw mark', 'How many marks were earned', 'How that compares with other children'],
        ['Standardised score', 'Performance on the test’s own scale', 'A percentage'],
        ['Qualifying score', 'The standard needed to be considered', 'Whether there is a place'],
        ['Cut-off score', 'The lowest score offered a place in a past year', 'This year’s cut-off'],
      ] },
    ],
  },
  'how-many-children-pass-the-11-plus-pass-rate': {
    drop: [0, 1],
    blocks: [
      p('There is no official national pass rate for the 11 Plus. Each area sets its own test and its own standard, so the share of children who pass in one county says little about another. The useful figure is the one for your area, your test year and children in your position.'),
      { type: 'table', headers: ['If you want to know', 'Ask for this figure', 'From'], rows: [
        ['How many children reach the standard', 'Qualification rate: children who qualified ÷ children who sat the test', 'The council or test consortium'],
        ['How many get a place', 'Offer rate: offers made ÷ applicants', 'The school or council admissions team'],
        ['Whether my child might get in', 'The lowest score and furthest distance offered a place in your priority group', 'The school’s admissions pages'],
      ] },
      p('Be careful with any site that gives a single national percentage. Check who was counted before you rely on it.'),
    ],
  },
  'can-my-child-join-a-grammar-school-in-year-8-or-later': {
    blocks: [
      { type: 'table', headers: ['Joining in', 'Often called', 'What usually has to happen'], rows: [
        ['Year 8', '12+ or late transfer', 'A test for the right age group, and a free place'],
        ['Year 9', '13+ or late transfer', 'A test for the right age group, and a free place'],
        ['Part-way through a year', 'In-year admission', 'An application to the school or council, often a test, and a free place'],
        ['Year 12', 'Sixth form entry', 'GCSE results that meet the school’s requirements. There is no 11 Plus'],
      ] },
      p('In every case the place matters as much as the test. Before you book any preparation, ask the school one question: how many places do you expect to have in my child’s year?'),
    ],
  },
};

const LINKS: [slugs: string[], text: string][] = [
  [['how-much-homework-do-grammar-school-students-get', 'what-are-the-pros-and-cons-of-grammar-schools'], 'Worried about workload? Read [whether grammar schools are too pressured for some children](/blog/are-grammar-schools-too-pressured-or-stressful-for-some-children).'],
  [['how-to-prepare-for-the-11-plus-at-home', 'free-11-plus-resources-and-websites'], 'If you decide to buy something, our [guide to 11 Plus books](/blog/best-books-for-11-plus-preparation) matches each type of book to a need.'],
  [['what-are-the-grammar-school-admission-criteria', 'do-grammar-schools-offer-places-based-on-distance-or-score-first'], 'Some schools use other methods: see [banding and lotteries at grammar schools](/blog/do-grammar-schools-have-banding-or-lotteries).'],
  [['what-exams-do-grammar-schools-use-gl-cem-schools-own', 'how-different-are-11-plus-exams-by-region'], 'For the two best-known formats side by side, read [GL and CEM: what is the difference?](/blog/gl-vs-cem-11-plus-what-is-the-difference)'],
  [['are-grammar-schools-better-than-other-state-schools', 'what-are-the-pros-and-cons-of-grammar-schools'], 'See also [the GCSE and A level results grammar schools get](/blog/what-gcse-and-a-level-results-do-grammar-schools-get).'],
  [['how-hard-is-the-11-plus-exam', 'what-topics-are-in-11-plus-maths'], 'Not sure if your child is at the right level? Read [what KS2 level is needed for the 11 Plus](/blog/what-level-of-ks2-is-needed-for-the-11-plus).'],
  [['how-many-children-pass-the-11-plus-pass-rate', 'what-level-of-ks2-is-needed-for-the-11-plus', 'what-score-do-you-need-to-get-into-a-grammar-school', 'kent-test-2027-guide', 'buckinghamshire-11-plus-guide-2027'], `Have a result or a practice mark to check? Use the [11 Plus score calculator](/11-plus-score-calculator).`],
  [['what-is-11-plus-verbal-reasoning'], 'Ready to try some? Go to [11 Plus verbal reasoning practice questions](/subjects/verbal-reasoning).'],
  [['what-is-11-plus-non-verbal-reasoning'], 'Ready to try some? Go to [11 Plus non-verbal reasoning practice](/subjects/non-verbal-reasoning).'],
  [['when-do-you-apply-for-grammar-school-places', 'what-is-the-timeline-for-grammar-school-admissions', 'what-age-do-children-sit-the-11-plus', 'how-to-register-my-child-for-the-11-plus'], 'For dates by area, see our table of [11 Plus exam dates for 2027](/exam-dates).'],
  [['do-independent-schools-use-the-11-plus'], 'Some schools select years before entry. See how it works at [Eton](/schools/eton), [Westminster](/schools/westminster), [St Paul’s](/schools/st-pauls) and [Dulwich College](/schools/dulwich-college).'],
];

const CALC = '/11-plus-score-calculator';
OPENINGS['how-is-the-11-plus-scored-and-marked'].blocks.push(
  h2('What is the highest score in the 11 Plus?'),
  p(`There is no single maximum, because each area uses its own scale. In Kent, each of the three tests is scored from 69 to 141, so the highest total is 423. In Buckinghamshire, standardised scores run from 60 to 170. You can check a result with our [11 Plus score calculator](${CALC}).`),
  h2('What is the 11 Plus pass mark?'),
  p('It changes by area. For the test taken in 2026, Kent needed 345 or more in total with at least 111 in each test. Buckinghamshire needed 121. Neither guarantees a place, because schools then apply their own admissions rules.'),
);
OPENINGS['how-many-grammar-schools-are-there-in-england'] = { blocks: [
  h2('How many grammar schools are there in the UK?'),
  { type: 'table', headers: ['Nation', 'State grammar schools'], rows: [
    ['England', '163 (January 2026 census)'],
    ['Northern Ireland', '66 or 67, depending on the source'],
    ['Wales', 'None'],
    ['Scotland', 'None'],
  ] },
  p('That makes about 230 across the UK. The Northern Ireland figure comes from the [Good Schools Guide](https://goodschoolsguide.co.uk/choosing-a-school/grammar-schools), which lists 67; another published count gives 66. Some schools in Wales and Scotland keep “grammar” in their name but do not select by ability.'),
] };
const official = (label: string, href: string) => `[${label}](${href})`;
OPENINGS['best-11-plus-practice-papers-and-past-papers'] = { drop: [0, 1, 2], blocks: [
  p('Real 11 Plus past papers are hard to find, because most test providers never publish them. Some independent schools do, and most test areas offer a free official sample. This page lists both, with every link going to the school or test provider that published it.'),
  h2('Independent school 11 Plus papers'),
  { type: 'table', headers: ['School', 'What is available', 'Subjects'], rows: [
    ['Manchester Grammar School', official('Past entrance exam papers, from the admissions page', 'https://www.mgs.org/admissions/'), 'Maths and English'],
    ['Latymer Upper School', official('Sample 11+ papers', 'https://www.latymer-upper.org/admissions/sample-11-papers/'), 'See the school’s page'],
    ['St Paul’s Girls’ School', official('Sample papers for 2027 entry', 'https://spgs.org/admissions/11-entry/'), 'English, maths, general comprehension'],
    ['Merchant Taylors’ School', official('Specimen papers', 'https://www.mtsn.org.uk/admissions/joining-at-11/specimen-entrance-papers/'), 'English and maths'],
    ['Solihull School', official('11+ sample papers', 'https://www.solsch.org.uk/admissions-new/samplepapers/11'), 'Maths and two English papers'],
    ['Bancroft’s School', official('2017 maths paper (PDF)', 'https://www.bancrofts.org/wp-content/uploads/2018/05/2017-11-Maths-Complete-1.pdf'), 'Maths'],
    ['Epsom College', official('Maths sample paper (PDF)', 'https://www.epsomcollege.org.uk/wp-content/uploads/2022/06/11-Maths-Sample-Paper.pdf'), 'Maths'],
    ['John Lyon School', official('Maths sample paper (PDF)', 'https://www.johnlyon.org/wp-content/uploads/11-Plus-Mathemtics-Sample-Paper.pdf'), 'Maths'],
    ['Dulwich College', official('Creative writing specimen and online familiarisation', 'https://www.dulwich.org.uk/admissions/year-7-entry'), 'English writing, online test sections'],
    ['St Paul’s School', official('11+ syllabus (PDF); no papers are sent out', 'https://www.stpaulsschool.org.uk/wp-content/uploads/2025/12/11-plus-syllabus-2026.pdf'), 'English and maths'],
  ] },
  p('Older papers are still useful for practice, but the format may have changed. Check what your school tests now before you set one under timed conditions.'),
  h2('Grammar school sample papers'),
  { type: 'table', headers: ['School', 'What is available', 'Our guide'], rows: [
    ['Tiffin School', official('English and maths familiarisation booklets', 'https://www.questassessments.com/parent-guidance-consortium/tiffin-11-plus'), '[Tiffin 11+ guide](/schools/tiffin)'],
    ['The Latymer School', official('English samples with answers', 'https://www.latymer.co.uk/north-london-grammar-school-admissions/year-7/sample-papers'), '[Latymer 11+ guide](/schools/latymer)'],
    ['Queen Elizabeth’s School, Barnet', official('English and maths sample materials', 'https://www.qebarnet.co.uk/admissions-information/sample-test-papers/'), '[QE Boys 11+ guide](/schools/qe-boys)'],
  ] },
] };

const TITLES: Record<string, string> = {
  'best-11-plus-practice-papers-and-past-papers': '11 Plus Past Papers and Free Official Sample Papers',
  'how-many-grammar-schools-are-there-in-england': 'How Many Grammar Schools Are There in England and the UK?',
};

const DESCS: Record<string, string> = {
  'best-11-plus-practice-papers-and-past-papers': 'Free 11 Plus past papers and official samples from independent schools, grammar schools and test providers, linked at the source.',
  'how-many-grammar-schools-are-there-in-england': 'England has 163 state grammar schools and Northern Ireland has about 67. See the official source and how the count is made.',
};

const PERSONA = /fictional editorial persona/;
const fixText = (text: string) => text.replace(/ without (an|a mandatory) email gate/, ', free, after you give a name and email once');

export function applyUpdates20261230(posts: BlogPost[]): BlogPost[] {
  return posts.map((original) => {
    const post: BlogPost = {
      ...original,
      title: TITLES[original.slug] ?? original.title,
      desc: DESCS[original.slug] ?? original.desc,
      content: original.content.filter((b, i) => !('text' in b && PERSONA.test(b.text)) || OPENINGS[original.slug]?.drop?.includes(i)).map((b) => ('text' in b ? { ...b, text: fixText(b.text) } : b)),
    };
    const links = LINKS.filter(([slugs]) => slugs.includes(post.slug)).map(([, text]) => p(text));
    const opening = OPENINGS[post.slug];
    if (!links.length && !opening) return post;
    let content = post.content;
    if (opening) {
      const kept = content.filter((_, i) => !opening.drop?.includes(i));
      // Keep a post's own first paragraph on top unless the update replaces it.
      const at = opening.blocks[0].type === 'p' ? 0 : 1;
      content = [...kept.slice(0, at), ...opening.blocks, ...kept.slice(at)];
    }
    if (links.length) {
      const at = Math.min(2, content.length);
      content = [...content.slice(0, at), ...links, ...content.slice(at)];
    }
    return { ...post, ...(opening ? { updatedAt: '2026-12-30' } : {}), content };
  });
}
