// Topic practice paper definitions. Kept free of blog imports so client pages can use it.
// Questions are assembled in lib/topicPapers.ts and PDFs built by scripts/build-topic-papers.py.

export type TopicPaperSubject = 'maths' | 'english' | 'verbal';

export type TopicPaper = {
  id: string;
  subject: TopicPaperSubject;
  title: string;
  scope: string;
  perSource: number;
  sources: string[];
};

export const TOPIC_PAPERS: TopicPaper[] = [
  {
    id: 'maths-number',
    subject: 'maths',
    title: 'Maths paper: number and calculation',
    scope: 'Order of operations, factors and primes, negative numbers, square and cube numbers, divisibility, Roman numerals, rounding, long multiplication and division, decimals and sequences.',
    perSource: 3,
    sources: [
      '11-plus-order-of-operations', '11-plus-factors-multiples-primes', '11-plus-negative-numbers',
      '11-plus-square-cube-numbers', '11-plus-divisibility-rules', '11-plus-roman-numerals',
      '11-plus-rounding-estimation', '11-plus-long-multiplication', '11-plus-long-division-remainders',
      '11-plus-decimal-arithmetic', '11-plus-number-sequences',
    ],
  },
  {
    id: 'maths-fractions-percentages',
    subject: 'maths',
    title: 'Maths paper: fractions, decimals, percentages and money',
    scope: 'Adding, subtracting, multiplying and dividing fractions, converting between fractions, decimals and percentages, percentage change, recipe scaling, best value and currency.',
    perSource: 4,
    sources: [
      '11-plus-adding-subtracting-fractions', '11-plus-multiplying-dividing-fractions',
      '11-plus-fractions-decimals-percentages-conversions', '11-plus-percentage-increase-decrease',
      '11-plus-recipe-scaling', '11-plus-money-best-value', '11-plus-currency-exchange',
    ],
  },
  {
    id: 'maths-geometry-measures',
    subject: 'maths',
    title: 'Maths paper: geometry and measures',
    scope: 'Area and perimeter, missing angles, triangles, quadrilaterals, 3D shapes, coordinates, scale drawings, volume and capacity, and unit conversions.',
    perSource: 3,
    sources: [
      '11-plus-area-perimeter', '11-plus-missing-angles', '11-plus-triangle-properties',
      '11-plus-quadrilaterals', '11-plus-3d-shape-properties', '11-plus-coordinates',
      '11-plus-scale-drawings-maps', '11-plus-volume-capacity', '11-plus-unit-conversions',
    ],
  },
  {
    id: 'maths-problem-solving',
    subject: 'maths',
    title: 'Maths paper: problem solving, algebra and data',
    scope: 'Multi-step word problems, algebra, working backwards, systematic listing, missing digits, speed, time and timetables, averages, probability, charts, Venn and Carroll diagrams and two-way tables.',
    perSource: 3,
    sources: [
      '11-plus-multi-step-word-problems', '11-plus-algebra-basics', '11-plus-working-backwards',
      '11-plus-systematic-listing', '11-plus-missing-digit-column-puzzles', '11-plus-speed-distance-time',
      '11-plus-time-timetables', '11-plus-averages', '11-plus-probability', '11-plus-data-interpretation',
      '11-plus-venn-carroll-diagrams', '11-plus-two-way-tables',
    ],
  },
  {
    id: 'english-spelling',
    subject: 'english',
    title: 'English paper: spelling patterns',
    scope: 'tion, sion and cian; cious and tious; cial and tial; able and ible; ant and ent; silent letters; ough words; plurals; ie and ei; doubling consonants; homophones; prefixes and suffixes.',
    perSource: 3,
    sources: [
      '11-plus-tion-sion-cian', '11-plus-cious-tious', '11-plus-cial-tial', '11-plus-able-ible',
      '11-plus-ant-ent', '11-plus-silent-letters', '11-plus-ough-spelling', '11-plus-plural-spellings',
      '11-plus-ie-ei-spelling', '11-plus-doubling-consonants', '11-plus-homophones', '11-plus-prefixes-suffixes',
    ],
  },
  {
    id: 'english-grammar',
    subject: 'english',
    title: 'English paper: grammar',
    scope: 'Word classes, prepositions, conjunctions, determiners, modal verbs, comparatives and superlatives, pronouns, adverbials, tense, active and passive voice, subject-verb agreement, relative clauses and sentence structure.',
    perSource: 2,
    sources: [
      '11-plus-word-classes-context', '11-plus-prepositions', '11-plus-conjunctions',
      '11-plus-determiners-articles', '11-plus-modal-verbs', '11-plus-comparative-superlative-adjectives',
      '11-plus-pronouns', '11-plus-adverbs-adverbials', '11-plus-tense-consistency',
      '11-plus-active-passive-voice', '11-plus-subject-verb-agreement', '11-plus-relative-clauses',
      '11-plus-sentence-structure',
    ],
  },
  {
    id: 'english-punctuation-2',
    subject: 'english',
    title: 'English paper: commas, colons, dashes and reported speech',
    scope: 'Commas, apostrophes, colons and semicolons, hyphens and dashes, ellipsis and reported speech.',
    perSource: 4,
    sources: [
      '11-plus-commas', '11-plus-apostrophes', '11-plus-colons-semicolons',
      '11-plus-hyphens-dashes', '11-plus-ellipsis', '11-plus-reported-speech',
    ],
  },
  {
    id: 'english-vocabulary-reading',
    subject: 'english',
    title: 'English paper: vocabulary and reading skills',
    scope: 'Synonyms and antonyms, vocabulary in context, figurative language, formal and informal language, summarising, the writer’s purpose and fact versus opinion.',
    perSource: 3,
    sources: [
      '11-plus-synonyms-antonyms', '11-plus-vocabulary-in-context', '11-plus-similes-metaphors-personification',
      '11-plus-formal-informal-language', '11-plus-summarising-main-ideas', '11-plus-writers-purpose',
      '11-plus-fact-opinion',
    ],
  },
  {
    id: 'verbal-reasoning-paper-2',
    subject: 'verbal',
    title: 'Verbal reasoning paper 2: codes, analogies, classifications and sequences',
    scope: 'Six questions each on letter codes, word analogies, odd-one-out classifications and constant-step sequences, all multiple choice with four options.',
    perSource: 6,
    sources: ['codes', 'analogies', 'classifications', 'sequences'],
  },
];
