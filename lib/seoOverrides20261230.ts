import type { SeoOverride } from './seoOverrides20261220';

// Shorter search titles for posts whose own titles ran past 60 characters.
// Posts already on page one keep their wording and only lose the site-name suffix.
const TITLES: Record<string, string> = {
  '11-plus-ie-ei-spelling': 'Ie or Ei? The Spelling Rule and Its Exceptions (11+)',
  '11-plus-doubling-consonants': 'Doubling Consonants Before Suffixes: 11+ Spelling Rule',
  '11-plus-word-classes-context': '11+ Word Classes in Context: Examples and Practice',
  '11-plus-persuasive-paragraphs': '11+ Persuasive Writing: How to Build a Paragraph',
  '11-plus-algebra-basics': '11+ Algebra Basics: Equations and Worked Answers',
  '11-plus-fractions-decimals-percentages-conversions': '11+ Fractions, Decimals and Percentages: Conversions',
  'when-are-the-11-plus-exam-dates-in-my-area': '11 Plus Exam Dates 2027: Find Your Local Timetable',
  'which-schools-use-the-11-plus-exam': 'Which Schools Use the 11 Plus? A Guide for 2027',
  'do-independent-schools-use-the-11-plus': 'Do Independent Schools Use the 11 Plus?',
  'what-level-of-ks2-is-needed-for-the-11-plus': 'What KS2 Level Is Needed for the 11 Plus?',
  'are-mock-exams-important-for-the-11-plus': 'Are 11 Plus Mock Exams Worth It? Benefits and Limits',
  'common-11-plus-maths-mistakes-to-avoid': 'Common 11 Plus Maths Mistakes and How to Fix Them',
  'are-grammar-schools-better-than-other-state-schools': 'Are Grammar Schools Better? What the Evidence Shows',
  'who-are-grammar-schools-suitable-for': 'Who Are Grammar Schools Suitable For?',
  'how-do-you-get-into-a-grammar-school': 'How to Get Into a Grammar School: 2027 Guide',
  'what-exams-do-grammar-schools-use-gl-cem-schools-own': 'Which 11 Plus Exam Do Grammar Schools Use? (2027)',
  'how-competitive-are-grammar-school-places': 'How Competitive Are Grammar School Places?',
  'what-are-the-grammar-school-admission-criteria': 'Grammar School Admission Criteria Explained',
  'how-do-i-register-my-child-for-the-grammar-school-entry-test': 'How to Register for a Grammar School Entry Test',
  'how-do-grammar-school-appeals-work': 'How Do Grammar School Appeals Work?',
  'what-is-the-catchment-or-priority-area-map-for-my-local-grammar-schools': 'Grammar School Catchment Areas: How to Find Your Map',
  'how-much-homework-do-grammar-school-students-get': 'How Much Homework Do Grammar School Pupils Get?',
  'what-questions-should-i-ask-on-a-grammar-school-open-day': 'Grammar School Open Day: Questions to Ask',
};

export const SEO_OVERRIDES_20261230: Record<string, Partial<SeoOverride>> = {
  ...Object.fromEntries(Object.entries(TITLES).map(([slug, title]) => [slug, { title }])),
  'do-grammar-schools-have-strong-pastoral-care-and-wellbeing-support': {
    description: 'How to judge grammar school pastoral care: named contacts, bullying procedures, SEND support, counselling and help with the move to Year 7.',
  },
};
