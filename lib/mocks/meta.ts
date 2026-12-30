// Page wording for each full mock. Formats checked against the organisers' own pages on 30 December 2026.
export type MockMeta = {
  title: string; description: string; h1: string; intro: string; guide: { href: string; label: string };
  match: string[]; differ: string[]; faqs: [string, string][]; sources: { label: string; href: string }[];
  links: { href: string; label: string }[];
};
export const MOCK_META: Record<string, MockMeta> = {
  'kent-test': {
    title: 'Free Kent Test Mock Exam 2027: 95 Questions, Answers',
    description: 'A free full Kent Test mock: English, maths, verbal and non-verbal reasoning. 95 original questions with timers, worked answers and a printable version.',
    h1: 'Free Kent Test mock exam',
    intro: 'A full practice run in the shape of the Kent Test: English and maths in Paper 1, verbal and non-verbal reasoning in Paper 2. There are 95 questions, each with a worked answer. No sign-up.',
    guide: { href: '/blog/kent-test-2027-guide', label: 'Kent Test 2027 guide' },
    match: ['Paper 1 has English and maths, 25 minutes each, the same as the real test.', 'English has a reading passage, then spelling, punctuation and grammar.', 'Paper 2 has verbal and non-verbal reasoning. The non-verbal part is split into short sections with their own clocks.', 'Every question is multiple choice.'],
    differ: ['Kent does not publish how many questions there are, so the number in each section is our choice.', 'The real test starts each section with a short practice exercise.', 'The real test is on paper with a separate answer sheet. Print our version to practise that.'],
    faqs: [
      ['What score is a pass in this mock?', 'There isn’t one. The real test turns marks into a standardised score, and a practice mark cannot be converted. For the test taken in 2026, a child needed 345 in total, with at least 111 in each of the three parts. Use this mock to find weak topics.'],
      ['Is this a real Kent Test paper?', 'No. The council does not release past papers. We wrote every question ourselves to match the published format.'],
      ['Does it fit the new Quest test?', 'Yes, in shape. Quest takes over from September 2027, and the council says the subjects, format and timing stay the same. Use Quest’s free booklet as well, to see its question style.'],
      ['When should my child take it?', 'From about Easter of Year 5, once the main topics have been covered. Do one paper on one day and the other on another day at first.'],
    ],
    sources: [{ label: 'Kent County Council: prepare for the Kent Test', href: 'https://www.kent.gov.uk/education-and-children/schools/school-places/kent-test/prepare-for-the-kent-test' }, { label: 'Quest Assessments: the Kent Test', href: 'https://www.questassessments.com/parent-guidance-consortium/the-kent-test' }],
    links: [{ href: '/blog/how-is-the-11-plus-scored-and-marked', label: 'How the 11 Plus is scored' }, { href: '/11-plus-score-calculator', label: 'Kent score calculator' }],
  },
  'sutton-set': {
    title: 'Free Sutton SET Mock Test 2027: English and Maths',
    description: 'A free full Sutton SET mock for Wilson’s, Nonsuch, Sutton Grammar and Wallington: 70 original English and maths questions with timers and worked answers.',
    h1: 'Free Sutton SET mock test',
    intro: 'A full practice run for the Selective Eligibility Test (SET) used by Sutton’s five grammar schools. One English paper and one maths paper, 45 minutes each, with 70 questions and worked answers. No sign-up.',
    guide: { href: '/blog/sutton-grammar-schools-set-guide-2027', label: 'Sutton SET guide' },
    match: ['Two papers, English and maths. No verbal or non-verbal reasoning.', 'Each real paper takes about 40 to 50 minutes. Ours are 45.', 'Multiple choice, with answers A to E.', 'The level is based on what children learn in Key Stage 2.'],
    differ: ['The schools do not say how many questions there are, so 35 a paper is our choice.', 'The real English paper has some questions with more than one right answer. Ours have one.', 'This is the first stage only. The second stage has written answers.'],
    faqs: [
      ['What is the pass mark for the SET?', 'It changes each year, and each school sets its own. Do not read a pass or fail into this mock. Use it to see which topics need work.'],
      ['Should my child guess?', 'Yes. Wilson’s School says there is no negative marking, so a guess is always better than a blank.'],
      ['Which schools use the SET?', 'Wilson’s, Sutton Grammar, Wallington County, Nonsuch, Wallington High School for Girls, and Greenshaw High School for its places by ability.'],
      ['What comes after the SET?', 'Children who do well sit longer English and maths papers with written answers, 11 to 18 days later. Practise writing full answers over the summer, not after the result.'],
    ],
    sources: [{ label: 'Wilson’s School: admissions FAQs', href: 'https://www.wilsons.school/admissions-faqs/' }, { label: 'Sutton Grammar School: the shared SET', href: 'https://www.suttongrammar.sutton.sch.uk/admissions/selective-eligibility-test-examination/' }],
    links: [{ href: '/schools/wilsons', label: 'Wilson’s School' }, { href: '/schools/nonsuch', label: 'Nonsuch' }, { href: '/schools/sutton-grammar', label: 'Sutton Grammar' }, { href: '/schools/wallington-girls', label: 'Wallington High for Girls' }],
  },
  fsce: {
    title: 'Free FSCE 11 Plus Mock Test 2027: 68 Questions',
    description: 'A free FSCE-style 11 Plus mock for Gloucestershire, Trafford and other areas: English, maths and other school subjects, with timers and worked answers.',
    h1: 'Free FSCE 11 Plus mock test',
    intro: 'Practice for the new FSCE test used in Gloucestershire, Trafford, Shropshire and Wolverhampton. Three short papers cover English, maths and other school subjects, with 68 questions and worked answers. No sign-up.',
    guide: { href: '/blog/fsce-11-plus-guide-2027', label: 'FSCE guide' },
    match: ['Our first paper is English and maths with multiple-choice answers, like Adventure.', 'The second is English and maths with short written answers, like Beacon.', 'The third covers subjects such as science, history and computing, like Compass.', 'Questions ask your child to work things out, not to remember facts.'],
    differ: ['FSCE does not publish the number of questions or the timings, so those are our choice.', 'Not every area uses all three papers. Trafford has two, and Gloucestershire has three.', 'FSCE says it has not approved any practice papers. That includes this one. It is our own work.'],
    faqs: [
      ['Is this an official FSCE paper?', 'No. There are no official past papers, and FSCE does not approve practice papers from anyone. We wrote this from its free guide for children, to practise the same kind of thinking.'],
      ['Which areas use FSCE in 2027?', 'Gloucestershire tests on 3 July 2027. Trafford, Shropshire and Wolverhampton test in September 2027. Reading School and several others use it too.'],
      ['Does it lose marks for wrong answers?', 'No. The official guide for children says wrong answers do not lose marks, so your child should have a go at everything.'],
      ['How do you revise for the “other subjects” paper?', 'Keep up with science, history, geography and computing at school, read non-fiction, and ask “how do you know?” It tests thinking more than facts.'],
    ],
    sources: [{ label: 'FSCE guide for children (Gloucestershire)', href: 'https://strschool.co.uk/uploads/FSCE_Familiarisation_Guide_Information_for_Children_Gloucestershire_ff30bcc9f7.pdf' }, { label: 'Altrincham Grammar School for Girls: the new Trafford test', href: 'https://aggs.bright-futures.co.uk/admissions-2028/' }],
    links: [{ href: '/blog/gloucestershire-11-plus-guide-2027', label: 'Gloucestershire guide' }, { href: '/blog/trafford-11-plus-guide-2027', label: 'Trafford guide' }, { href: '/schools/reading-school', label: 'Reading School' }],
  },
};
// Where to go next for each topic in the results.
export const TOPIC_LINKS: Record<string, string> = {
  'Finding details': '/subjects/english/comprehension-retrieval', Inference: '/subjects/english/comprehension-inference', Reading: '/subjects/english/comprehension-inference',
  'Vocabulary in context': '/blog/11-plus-vocabulary-in-context', Vocabulary: '/blog/11-plus-vocabulary-list', 'Word meanings': '/blog/11-plus-prefixes-suffixes', Prefixes: '/blog/11-plus-prefixes-suffixes',
  'Figurative language': '/blog/11-plus-similes-metaphors-personification', Sequencing: '/blog/11-plus-summarising-main-ideas', Summarising: '/blog/11-plus-summarising-main-ideas',
  Spelling: '/blog/common-11-plus-english-mistakes-to-avoid', Punctuation: '/blog/11-plus-apostrophes', Grammar: '/blog/11-plus-tense-consistency', 'Word classes': '/blog/11-plus-word-classes-context', 'Sentence structure': '/blog/11-plus-sentence-structure', 'Writing choices': '/blog/11-plus-formal-informal-language',
  'Closest meaning': '/blog/11-plus-synonyms-antonyms', 'Opposite meaning': '/blog/11-plus-synonyms-antonyms', 'Compound words': '/blog/11-plus-vocabulary-list', 'Hidden words': '/blog/what-is-11-plus-verbal-reasoning', 'Missing letters': '/blog/what-is-11-plus-verbal-reasoning', Codes: '/subjects/verbal-reasoning', Logic: '/blog/11-plus-working-backwards',
  'Number sequences': '/blog/11-plus-number-sequences', Sequences: '/blog/11-plus-number-sequences', Calculation: '/blog/how-to-improve-11-plus-mental-maths', Fractions: '/blog/11-plus-adding-subtracting-fractions', 'Fractions, decimals and percentages': '/blog/11-plus-fractions-decimals-percentages-conversions', Decimals: '/blog/11-plus-decimal-arithmetic', Percentages: '/subjects/maths/percentages-of-amounts', Rounding: '/blog/11-plus-rounding-estimation', Estimating: '/blog/11-plus-rounding-estimation', 'Place value': '/blog/11-plus-decimal-arithmetic',
  Time: '/blog/11-plus-time-timetables', 'Area and perimeter': '/blog/11-plus-area-perimeter', Shape: '/blog/11-plus-area-perimeter', Angles: '/blog/11-plus-missing-angles', Ratio: '/subjects/maths/ratio-sharing', Averages: '/blog/11-plus-averages', Algebra: '/blog/11-plus-algebra-basics', Probability: '/blog/11-plus-probability', Speed: '/blog/11-plus-speed-distance-time', 'Word problems': '/blog/11-plus-multi-step-word-problems', Volume: '/blog/11-plus-volume-capacity', Measures: '/blog/11-plus-unit-conversions', 'Factors and multiples': '/blog/11-plus-factors-multiples-primes', Scale: '/blog/11-plus-scale-drawings-maps', 'Negative numbers': '/blog/11-plus-negative-numbers', Coordinates: '/blog/11-plus-coordinates', 'Order of operations': '/blog/11-plus-order-of-operations', 'Squares and cubes': '/blog/11-plus-square-cube-numbers', Money: '/blog/11-plus-money-best-value', Data: '/blog/11-plus-data-interpretation',
  'Odd one out': '/subjects/non-verbal-reasoning', Series: '/subjects/non-verbal-reasoning', Analogies: '/subjects/non-verbal-reasoning',
};
