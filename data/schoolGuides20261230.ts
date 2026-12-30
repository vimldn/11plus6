// School guides rebuilt from the schools' own admissions pages on 30 December 2026.
// Dates are only given with the entry year the school attaches to them.
export interface SchoolGuide {
  title?: string;
  description?: string;
  intro: string;
  format: string;
  facts: [string, string][];
  dates: { caption: string; rows: [string, string][] }[];
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  sources: { label: string; href: string }[];
}

const SUTTON_SET = { label: 'Sutton Grammar School: shared SET dates', href: 'https://www.suttongrammar.sutton.sch.uk/admissions/selective-eligibility-test-examination/' };

export const SCHOOL_GUIDES: Record<string, SchoolGuide> = {
  tiffin: {
    title: 'Tiffin School 11+ 2027: Test Dates, Format and Papers',
    description: 'Tiffin School 11+ for tests in 2027 (September 2028 entry): the two stages, Quest papers, timings, 180 places, key dates and free official sample questions.',
    intro: 'Tiffin School is a boys’ grammar in Kingston upon Thames with 180 Year 7 places. Entry is by a two-stage test in English and maths, set by Quest Assessments. There is no verbal or non-verbal reasoning paper.',
    format: 'Two stages, English and maths only, on paper (Quest Assessments)',
    facts: [
      ['Year 7 places', '180'],
      ['Test provider', 'Quest Assessments, with a new test written each year'],
      ['Stage 1', 'English (multiple choice) and maths (mixed question types), sat in one session at the school'],
      ['Stage 2', 'By invitation. English, about 60 minutes, multiple choice and written answers. Maths, about 40 minutes, written answers'],
      ['Aptitude places', 'Up to 10% of places: 5% sport and 5% music'],
    ],
    dates: [
      { caption: 'Tests in 2027, for September 2028 entry', rows: [
        ['Registration', 'To be confirmed. Last cycle it opened on 5 June and closed at the start of September'],
        ['Stage 1 test', 'To be confirmed. Last cycle: 2 October 2026'],
        ['Results and Stage 2 invitations', 'Mid-October 2027'],
        ['Secondary school application deadline', '31 October 2027'],
        ['Stage 2 test', 'Mid-November 2027'],
        ['National Offer Day', '1 March 2028'],
      ] },
      { caption: 'Tests in 2026, for September 2027 entry (closed)', rows: [
        ['Sport and music aptitude', '8 to 14 July 2026'],
        ['Stage 1 test', '2 October 2026'],
        ['Stage 2 invitations', '16 October 2026'],
        ['Stage 2 test', '12 November 2026'],
        ['Offers', 'Early March 2027'],
      ] },
    ],
    sections: [
      { heading: 'How long is the Tiffin test?', paragraphs: [
        'Quest’s guidance gives two figures for Stage 1. One part of the page says each paper takes about 40 minutes; another says to expect about 50 minutes a paper plus instructions. Plan for a morning or afternoon session of two to three hours at the school, including the break between papers.',
        'Most answers go on a separate sheet that a machine reads: your child draws a line through the box for the chosen answer. It is an easy place to lose marks, so practise with the blank answer sheet linked above.',
      ] },
      { heading: 'Does it matter where we live?', paragraphs: [
        'Yes. Tiffin uses a Priority Area, and its September 2027 entry FAQs say that in recent years every place has gone to applicants living inside it. Check your address against the current admissions policy before you plan around this school.',
      ] },
      { heading: 'What to practise for each stage', paragraphs: [
        'Stage 1 rewards accuracy at pace in reading, vocabulary, spelling and arithmetic. Stage 2 asks for written English and maths with the working shown, so a child who has only done multiple choice will find it a different kind of test.',
      ], bullets: [
        'Reading: [finding details](/subjects/english/comprehension-retrieval), then [inference](/subjects/english/comprehension-inference).',
        'Written answers: [supporting a point with evidence](/subjects/english/using-evidence).',
        'Maths: [fractions of amounts](/subjects/maths/fractions-of-amounts), [ratio](/subjects/maths/ratio-sharing) and [multi-step word problems](/blog/11-plus-multi-step-word-problems).',
        'Then use our [maths papers](/papers/maths) and [English papers](/papers/english) for mixed practice.',
      ] },
      { heading: 'Tiffin School or Tiffin Girls’?', paragraphs: [
        'They are separate schools with separate registration, tests and dates. Registering for one does nothing for the other. See our [Tiffin Girls’ guide](/schools/tiffin-girls).',
      ] },
    ],
    sources: [
      { label: 'Tiffin School: Year 7 admissions', href: 'https://www.tiffinschool.co.uk/admissions/year-7-admissions/' },
      { label: 'Quest Assessments: Tiffin 11+ guidance', href: 'https://www.questassessments.com/parent-guidance-consortium/tiffin-11-plus' },
      { label: 'Tiffin School: FAQs for September 2027 entry (PDF)', href: 'https://www.tiffinschool.co.uk/wp-content/uploads/2026/07/FREQUENTLY-ASKED-QUESTIONS-FAQs-Entry-Sept-2027-03.07.26.pdf' },
    ],
  },
  'tiffin-girls': {
    title: 'Tiffin Girls’ School 11+ 2027: Dates and Test Stages',
    description: 'The Tiffin Girls’ School 11+: how the two stages work, the last published registration and open evening dates, and how to plan for tests in 2027.',
    intro: 'The Tiffin Girls’ School in Kingston upon Thames selects on a two-stage test. It runs its own admissions, separate from Tiffin School for boys.',
    format: 'Two-stage school entrance test in English and maths',
    facts: [
      ['Entry', 'Girls, Year 7'],
      ['Stage 1', 'Open to every girl registered by the deadline'],
      ['Stage 2', 'By invitation, based on Stage 1'],
      ['Late registration', 'Not accepted'],
    ],
    dates: [
      { caption: 'Last published cycle, for September 2027 entry (closed)', rows: [
        ['Registration opened', '2 June 2026'],
        ['Open evening', '7 July 2026, 4.30pm to 7.30pm, no booking'],
        ['Registration closed', '1 September 2026 at noon'],
        ['Stage 1 test', '1 and 2 October 2026'],
        ['Stage 2 test', '7 November 2026'],
        ['National Offer Day', '1 March 2027'],
      ] },
      { caption: 'Tests in 2027, for September 2028 entry', rows: [
        ['All dates', 'Not published when we checked. Look again in the spring, and expect registration in the summer term'],
      ] },
    ],
    sections: [
      { heading: 'The mistake to avoid', paragraphs: [
        'The registration deadline falls at the very end of the summer holidays, when the admissions office has been closed. Register before the end of term so that any problem can still be fixed.',
      ] },
      { heading: 'Preparing for two different stages', paragraphs: [
        'Build secure methods first, then speed. Work through [English reading skills](/subjects/english/comprehension-retrieval) and [maths topics](/subjects/maths), then move to written answers where your child explains the steps. Our [11+ papers](/papers) are general practice, not Tiffin Girls’ papers.',
      ] },
    ],
    sources: [{ label: 'The Tiffin Girls’ School: Year 7 admissions', href: 'https://www.tiffingirls.org/admissions/year-7/' }],
  },
  'sutton-grammar': {
    title: 'Sutton Grammar School 11+ 2027: SET and Stage 2 Dates',
    description: 'Sutton Grammar School 11+ for September 2028 entry: SET registration from 1 May 2027, expected test dates, how Stage 2 works and what to practise.',
    intro: 'Sutton Grammar School is a boys’ grammar in south London. Boys sit the shared Selective Eligibility Test (SET) first, and those who pass are invited to a second stage exam.',
    format: 'Selective Eligibility Test (SET), then a Second Stage Entrance Exam',
    facts: [
      ['Stage 1', 'The SET, shared with five other local schools'],
      ['Stage 2', 'Shared with Wilson’s School and Wallington County Grammar School'],
      ['Passing', 'Reaching the standard does not guarantee a place'],
      ['Waiting list', 'Only for boys who passed both stages and named the school on their application'],
    ],
    dates: [
      { caption: 'Tests in 2027, for September 2028 entry', rows: [
        ['SET registration opens', '1 May 2027'],
        ['SET registration closes', '31 July 2027'],
        ['SET', '14 September 2027 (expected)'],
        ['Stage 2 exam', '2 October 2027 (expected)'],
      ] },
      { caption: 'September 2027 entry (tests already taken)', rows: [
        ['SET', '15 September 2026'],
        ['Stage 2 exam', '3 October 2026'],
        ['National Offer Day', '1 March 2027'],
        ['Appeals deadline', '16 April 2027'],
      ] },
    ],
    sections: [
      { heading: 'One registration, six schools', paragraphs: [
        'A single SET registration covers Sutton Grammar, Wilson’s, Wallington County Grammar, Nonsuch, Wallington High School for Girls and Greenshaw High School. Each school then sets its own pass mark and admissions rules, so the same result can count differently from one to the next.',
        'You still have to name Sutton Grammar on your council’s Common Application Form. A pass on its own is not an application.',
      ] },
      { heading: 'What to practise', paragraphs: [
        'The SET covers English and maths, so spend your time there rather than on reasoning. Our [English papers](/papers/english) and [maths papers](/papers/maths) come with worked answers. If you are also considering [Wilson’s](/schools/wilsons), the preparation is shared.',
      ] },
    ],
    sources: [{ label: 'Sutton Grammar School: admissions', href: 'https://www.suttongrammar.sutton.sch.uk/admissions/' }, SUTTON_SET, { label: 'Sutton Grammar School: SET FAQs', href: 'https://www.suttongrammar.sutton.sch.uk/admissions/faqs/' }],
  },
  nonsuch: {
    title: 'Nonsuch High School for Girls 11+: SET and Stage 2 Guide',
    description: 'Nonsuch High School for Girls 11+: how the shared SET and the joint second stage with Wallington Girls work, last cycle’s dates and what to expect in 2027.',
    intro: 'Nonsuch is a girls’ grammar in Cheam. Its second stage exam is run jointly with Wallington High School for Girls, so girls applying to both sit one set of papers.',
    format: 'Shared SET, then a joint second stage exam with Wallington High School for Girls',
    facts: [
      ['Stage 1', 'Selective Eligibility Test (SET), shared across six Sutton schools'],
      ['Stage 2', 'Joint exam with Wallington High School for Girls'],
      ['Where Stage 2 is sat', 'At either Nonsuch or Wallington Girls'],
    ],
    dates: [
      { caption: 'Last cycle, for September 2027 entry', rows: [
        ['SET registration', '1 May to 31 July 2026'],
        ['Access arrangement requests', 'By 12 June 2026'],
        ['SET', '15 September 2026'],
        ['Joint Stage 2 exam', '26 September 2026'],
      ] },
      { caption: 'Tests in 2027, for September 2028 entry', rows: [
        ['SET registration', '1 May to 31 July 2027, as listed by Sutton Grammar for the shared test'],
        ['SET', '14 September 2027 (expected)'],
        ['Joint Stage 2 exam', 'To be confirmed'],
      ] },
    ],
    sections: [
      { heading: 'The girls’ second stage comes sooner', paragraphs: [
        'In 2026 the Nonsuch and Wallington Girls exam was 11 days after the SET. The boys’ schools held theirs a week later. There is no time to start Stage 2 preparation once SET results arrive, so cover written English and maths over the summer.',
      ] },
      { heading: 'Nonsuch or Wallington Girls?', paragraphs: [
        'The tests are shared but the admissions rules are not. Compare each school’s policy on score, distance and priority groups before you order your preferences. Our [Wallington Girls guide](/schools/wallington-girls) covers the other half of the pair.',
      ] },
    ],
    sources: [SUTTON_SET, { label: 'Nonsuch High School for Girls: admissions', href: 'https://www.nonsuchschool.org/admissions/' }],
  },
  'wallington-girls': {
    title: 'Wallington High School for Girls 11+: SET Dates 2027',
    description: 'Wallington High School for Girls 11+: SET registration for September 2028 entry, the joint second stage with Nonsuch and how to prepare in English and maths.',
    intro: 'Wallington High School for Girls takes part in the Sutton Selective Eligibility Test, followed by a second exam it shares with Nonsuch High School for Girls.',
    format: 'Shared SET, then a joint second stage exam with Nonsuch High School for Girls',
    facts: [
      ['Stage 1', 'Selective Eligibility Test (SET) in English and maths'],
      ['Stage 2', 'Joint exam with Nonsuch, for girls who pass the SET'],
      ['Registration', 'One online SET form, used by all six participating schools'],
    ],
    dates: [
      { caption: 'Tests in 2027, for September 2028 entry', rows: [
        ['SET registration opens', '1 May 2027'],
        ['SET registration closes', '31 July 2027, as listed by Sutton Grammar for the shared test'],
        ['SET', '14 September 2027 (expected)'],
        ['Stage 2 with Nonsuch', 'To be confirmed. Last cycle: 26 September 2026'],
      ] },
    ],
    sections: [
      { heading: 'Plan the school year backwards', paragraphs: [
        'With registration in May and the SET in the second full week of September, Year 5 spring is the time to find weak topics and the summer holiday is the time to practise under timed conditions. Start with one [maths topic paper](/papers/maths) and one [English topic paper](/papers/english), mark them together and let the mistakes set the plan.',
      ] },
      { heading: 'Don’t mix up the two Wallingtons', paragraphs: [
        'Wallington County Grammar School is a different school. It uses the same SET but shares its second stage with [Sutton Grammar](/schools/sutton-grammar) and [Wilson’s](/schools/wilsons), on another date.',
      ] },
    ],
    sources: [SUTTON_SET, { label: 'Wallington High School for Girls: admissions', href: 'https://www.wallingtongirls.org.uk/admissions/' }],
  },
  'altrincham-girls': {
    title: 'Altrincham Grammar School for Girls 11+: 2027 Changes',
    description: 'The Altrincham Girls and Trafford 11+ changes for tests in September 2027: a new provider, no reasoning papers, and what the two new papers will cover.',
    intro: 'Altrincham Grammar School for Girls is changing its test. Girls sitting in September 2027 will take papers from a new provider, FSCE, with no verbal or non-verbal reasoning.',
    format: 'Two FSCE papers from September 2027: English with maths, then other KS2 subjects',
    facts: [
      ['Provider from the 2027 test', 'FSCE (Future Stories Community Enterprise)'],
      ['Paper 1', 'English and maths'],
      ['Paper 2', 'Other Key Stage 2 subjects'],
      ['Content', 'The KS2 curriculum up to the end of Year 5'],
      ['Creative writing', 'None'],
      ['Same test used by', 'Altrincham Boys, Sale, Stretford and Urmston grammar schools'],
    ],
    dates: [{ caption: 'How the test is moving', rows: [
      ['September 2027 entry', 'GL Assessment, sat in September 2026'],
      ['September 2028 entry', 'FSCE, sat in September 2027'],
      ['September 2029 entry onwards', 'FSCE, moving to the later part of the summer term of Year 5'],
    ] }],
    sections: [
      { heading: 'What this means if your child is in Year 5 now', paragraphs: [
        'Older advice about Trafford, including verbal reasoning workbooks, was written for the GL test. The 2027 papers draw on ordinary school learning instead, and the second one can include subjects such as science, history or geography from Years 3 to 5. The mix may change each year.',
        'Keep up with class topics, read widely and make English and maths secure. Our [maths topic guides](/subjects/maths) and [English topic guides](/subjects/english) help with the first paper.',
      ] },
      { heading: 'What this means if your child is in Year 4', paragraphs: [
        'The test for 2029 entry moves into the summer term of Year 5, several months earlier than families are used to. Put it in the diary now.',
      ] },
    ],
    sources: [{ label: 'Altrincham Grammar School for Girls: 2028 admissions', href: 'https://aggs.bright-futures.co.uk/admissions-2028/' }],
  },
  westminster: {
    title: 'Westminster 11+ Entry 2028: Dates, Papers and Interview',
    description: 'Westminster Under School 11+ for 2028 entry: registration until 30 September 2027, ISEB pre-tests in November, January papers, interviews and offers.',
    intro: 'At 11+, children join Westminster Under School and move up to Westminster School in Year 9 without another entrance test. About 40 boys and girls join each year.',
    format: 'ISEB Common Pre-Tests, then written English and maths papers, then interview',
    facts: [
      ['Places at 11+', 'About 40 boys and girls'],
      ['Stage 1', 'ISEB Common Pre-Tests: English, maths, verbal and non-verbal reasoning'],
      ['Stage 2', 'Maths, 40 minutes, and English, 40 minutes, sat at the Under School'],
      ['Stage 3', 'Interview with two senior members of staff'],
      ['Boarding', 'None at the Under School'],
    ],
    dates: [{ caption: 'For entry in 2028', rows: [
      ['Registration', '1 September 2026 to 30 September 2027'],
      ['Open mornings', 'May and September 2027'],
      ['ISEB pre-tests', 'November 2027'],
      ['Written papers', 'January 2028'],
      ['Interviews', 'February 2028'],
      ['Offers', 'Soon after the interviews, with acceptance usually due in early March 2028'],
    ] }],
    sections: [
      { heading: 'How hard are the written papers?', paragraphs: [
        'The school expects children to have finished the KS2 maths curriculum before the January paper, and compares the level to a scaled score of 110 to 120 in KS2 SATs. The questions lean towards problem solving. English tests reading and writing and changes format from year to year: comprehension, description and continuing a passage have all been used.',
      ] },
      { heading: 'Three rules families miss', paragraphs: [], bullets: [
        'The ISEB tests can only be taken once, so there is no second attempt if the first goes badly.',
        'You cannot apply for 11+ and 13+ entry at the same time.',
        'Overseas applicants need a parent living in London, because it is a day school.',
      ] },
      { heading: 'Preparing for it', paragraphs: [
        'Start with secure methods, then unfamiliar problems. Try our [problem-solving maths paper](/papers/maths) and [story continuation guide](/blog/11-plus-story-continuation).',
      ] },
    ],
    sources: [{ label: 'Westminster: 11+ entry', href: 'https://www.westminster.org.uk/admissions/11-entry/' }, { label: 'ISEB: Common Pre-Tests for families', href: 'https://www.iseb.co.uk/assessments/common-pre-tests/for-families/' }],
  },
  eton: {
    title: 'Eton College Entry: Year 5 Deadline, ISEB and Stage 2',
    description: 'How Eton entry works: register by 31 August of Year 5, sit the ISEB pre-tests in Year 6, then an interview and online test. Boys start in Year 9.',
    intro: 'Eton has no 11+ intake. Boys start in Year 9, but selection begins years earlier: registration closes at the end of Year 5 and the first tests are in the autumn of Year 6.',
    format: 'ISEB Common Pre-Tests in Year 6, then an interview and online test, then exams in Year 8',
    facts: [
      ['Starts in', 'Year 9 (age 13)'],
      ['Register by', '31 August at the end of Year 5'],
      ['Registration fee', '£480 including VAT, non-refundable'],
      ['Stage 1', 'ISEB Common Pre-Tests, about two and a half hours, plus a head teacher’s report'],
      ['Stage 2', 'Individual interview and an online ability test'],
    ],
    dates: [{ caption: 'The timeline by school year', rows: [
      ['Year 5', 'Register by 31 August. Entry in 2029 needed registration by 31 August 2026'],
      ['Year 6, October or November', 'ISEB Common Pre-Tests'],
      ['Year 6, December', 'Stage 1 results'],
      ['Year 6, January to May', 'Stage 2, in groups by birthday, oldest boys first'],
      ['Year 6, March to July', 'Stage 2 results'],
      ['Year 7', 'Choose a boarding house'],
      ['Year 8', 'Common Entrance, Eton Entrance or King’s Scholarship exam confirms the place'],
    ] }],
    sections: [
      { heading: 'Older guides give the wrong deadline', paragraphs: [
        'Registration used to close on 30 June of Year 5. Eton has moved it to 31 August, and many tutoring sites still show the old date.',
      ] },
      { heading: 'What does a conditional place mean?', paragraphs: [
        'Boys who succeed at Stage 2 are offered a place that depends on passing exams in Year 8. Others may be offered a waiting list place and are assessed again in the summer term of Year 7.',
      ] },
      { heading: 'Missed the deadline?', paragraphs: [
        'King’s Scholarship and Music Award candidates can apply in Year 8 without having registered in Year 5. Sixth Form is a separate route.',
      ] },
      { heading: 'Preparing for the pre-tests', paragraphs: [
        'The ISEB tests cover English, maths, [verbal reasoning](/subjects/verbal-reasoning) and [non-verbal reasoning](/subjects/non-verbal-reasoning), and scores are adjusted for age. Short, regular practice in all four works better than drilling one.',
      ] },
    ],
    sources: [{ label: 'Eton College: Year 9 entry', href: 'https://www.etoncollege.com/admissions/year-9-13/' }],
  },
  'st-pauls': {
    title: 'St Paul’s 11+ Entry: ISEB, December Papers, Interview',
    description: 'St Paul’s 11+ entry explained: boys join the Prep School, sit the ISEB pre-test, then December papers in English and maths, then an interview.',
    intro: 'At 11+, boys join St Paul’s Prep School. Every candidate takes the ISEB online pre-test first, and those who pass come back for written papers in December.',
    format: 'ISEB online pre-test, then written English and maths papers, then interview',
    facts: [
      ['Joins', 'St Paul’s Prep School, not the senior school'],
      ['Stage 1', 'ISEB online pre-test in Year 6, at St Paul’s or at the boy’s own school if it is an ISEB centre'],
      ['Stage 2', 'Written English and maths papers in December, by invitation'],
      ['Stage 3', 'In-person interview with senior staff and the Head'],
      ['Past papers', 'Not sent out. The school publishes a syllabus instead'],
    ],
    dates: [{ caption: 'For entry in 2028', rows: [
      ['ISEB registration opens', 'July 2027'],
      ['Written papers', 'December of Year 6'],
      ['Interviews', 'Beginning a few weeks after the papers'],
    ] }],
    sections: [
      { heading: 'Two registrations, not one', paragraphs: [
        'You register with the school and, separately, register your son with ISEB for the pre-test. St Paul’s says there is no extra charge for the ISEB step.',
      ] },
      { heading: 'Use the syllabus as your checklist', paragraphs: [
        'Because the school will not send past papers, the published 11+ syllabus is the best guide to what is covered. Tick off each topic, then practise the gaps with our [maths papers](/papers/maths) and [English papers](/papers/english).',
      ] },
      { heading: 'If you need a bursary', paragraphs: [
        'Bursary applications start when a boy is invited to the December papers, so have your financial documents ready by the autumn of Year 6.',
      ] },
    ],
    sources: [{ label: 'St Paul’s: 11+ selection procedure', href: 'https://www.stpaulsschool.org.uk/admissions/entry-to-st-pauls-11/selection-procedure/' }, { label: 'St Paul’s: 11+ syllabus for 2026 entry (PDF)', href: 'https://www.stpaulsschool.org.uk/wp-content/uploads/2025/12/11-plus-syllabus-2026.pdf' }],
  },
  'dulwich-college': {
    title: 'Dulwich College 11+: Exam Format, Timings and Dates',
    description: 'Dulwich College 11+ in detail: the six online sections and their timings, the writing task, interview numbers, dates and when 2028 registration opens.',
    intro: 'Dulwich College publishes its 11+ format in detail: about three hours including breaks, mostly online, with a short writing task as a separate part.',
    format: 'Six online sections (105 minutes) plus a 20-minute writing task, then interview',
    facts: [
      ['Year 7 places', '90 listed by the College'],
      ['Maths', '20 minutes, adaptive'],
      ['English', '30 minutes'],
      ['Non-verbal reasoning', '10 minutes, adaptive'],
      ['Verbal reasoning', '10 minutes, adaptive'],
      ['Puzzles and problem solving', '15 minutes'],
      ['Creative comprehension', '20 minutes'],
      ['Creative writing', '20 minutes: 5 to plan, 15 to write'],
    ],
    dates: [
      { caption: 'For September 2027 entry', rows: [
        ['Entrance exam', '4 December 2026'],
        ['Interviews', '20 to 27 January 2027, for 180 boys'],
        ['Results', 'Posted 11 February 2027, emailed 12 February 2027'],
        ['Acceptance deadline', '3 March 2027 at midday'],
      ] },
      { caption: 'For September 2028 entry', rows: [['Registration opens', 'April 2027'], ['Open events', 'Booking opens in April 2027']] },
    ],
    sections: [
      { heading: 'What “adaptive” changes on the day', paragraphs: [
        'In the maths and reasoning sections the next question depends on the last answer, and a boy cannot go back. In English, puzzles and comprehension he can move backwards and forwards. Teach the difference: one careful attempt in the first group, a checking pass in the second.',
      ] },
      { heading: 'Fifteen minutes to write', paragraphs: [
        'Five minutes of planning and fifteen of writing is enough for one scene, not a whole plot. Practise with our guides to [describing a setting](/blog/11-plus-describing-settings) and [story endings](/blog/11-plus-story-endings). The College also publishes a creative writing specimen on its Year 7 page.',
      ] },
      { heading: 'Your odds after the exam', paragraphs: [
        'The College invites 180 boys to interview and lists 90 places. The decision combines the exam, the interview and a reference from the current head.',
      ] },
    ],
    sources: [{ label: 'Dulwich College: Year 7 entry', href: 'https://www.dulwich.org.uk/admissions/year-7-entry' }],
  },
};

// Guides that still repeat the same general wording. They stay live for visitors but are
// kept out of search until they carry checked details of their own. To bring one back,
// add it to SCHOOL_GUIDES and delete it here.
export const UNVERIFIED_SCHOOL_GUIDES = new Set([
  'pates-grammar', 'king-edward-vi-girls', 'guildford-high', 'habs-girls', 'tonbridge', 'godolphin-latymer',
  'highgate', 'latymer-upper', 'jags', 'sevenoaks', 'wimbledon-high', 'oxford-high', 'alleyn', 'south-hampstead',
  'notting-hill-ealing', 'whitgift', 'emmanuel-tiffin', 'brighton-college', 'withington-girls', 'manchester-grammar',
  'harrow', 'surbiton-high', 'lady-eleanor-holles',
]);
