import type { BlogPost, BlockType } from './blogPosts';

// 30 December 2026: blog clean-up after reading every post's opening and outline.
// 1. Removes nine dated news posts (see lib/removedPosts.json and prunedRedirects.json).
// 2. Merges 24 posts that answered a question another post already answers.
// 3. Rewrites eight high-traffic guides so they open with the answer and real local figures.
// 4. Strips repeated disclaimer sentences. The site footer and post header already say questions are original.

const p = (text: string): BlockType => ({ type: 'p', text });
const h2 = (text: string): BlockType => ({ type: 'h2', text });
const h3 = (text: string): BlockType => ({ type: 'h3', text });
const ul = (...items: string[]): BlockType => ({ type: 'ul', items });
const ol = (...items: string[]): BlockType => ({ type: 'ol', items });
const table = (headers: string[], rows: string[][]): BlockType => ({ type: 'table', headers, rows });
const info = (text: string): BlockType => ({ type: 'callout', variant: 'info', text });

const GONE = [
  'skegness-2028-consultation-opens-november-2026',
  'churston-november-2026-school-tours',
  'heathfield-year-7-assessment-november-2026',
  'felsted-year-7-taster-days-november-2026',
  'secondary-school-deadline-31-october-2026',
];

// Old path to new path. Mirrors lib/prunedRedirects.json.
const MERGED: Record<string, string> = {
  'aylesbury-grammar-2028-admissions-consultation': '/blog/buckinghamshire-11-plus-guide-2027',
  'wirral-11-plus-results-october-2026': '/blog/quest-11-plus-guide-2027',
  'altrincham-girls-2028-admissions-consultation': '/schools/altrincham-girls',
  'kent-test-2027-quest-assessments': '/blog/kent-test-2027-guide',
  'what-exams-do-grammar-schools-use-gl-cem-schools-own': '/blog/how-different-are-11-plus-exams-by-region',
  'do-all-grammar-schools-use-the-same-11-plus-test': '/blog/how-different-are-11-plus-exams-by-region',
  'which-schools-use-the-11-plus-exam': '/blog/how-different-are-11-plus-exams-by-region',
  'computer-based-vs-paper-based-11-plus-tests': '/blog/11-plus-exam-format-multiple-choice-or-written',
  'how-many-papers-are-in-the-11-plus': '/blog/how-long-is-the-11-plus-exam',
  'when-are-the-11-plus-exam-dates-in-my-area': '/exam-dates',
  'what-is-the-timeline-for-grammar-school-admissions': '/blog/when-do-you-apply-for-grammar-school-places',
  'how-early-should-we-start-preparing-for-grammar-school-entry': '/blog/when-do-you-apply-for-grammar-school-places',
  'do-you-have-to-sit-the-11-plus-for-grammar-school': '/blog/how-do-you-get-into-a-grammar-school',
  'what-subjects-are-in-the-11-plus-english-maths-verbal-non-verbal': '/blog/what-is-the-11-plus-exam',
  'who-are-grammar-schools-suitable-for': '/blog/what-are-the-pros-and-cons-of-grammar-schools',
  'are-grammar-schools-better-than-other-state-schools': '/blog/what-are-the-pros-and-cons-of-grammar-schools',
  'how-important-is-catchment-area-for-grammar-schools': '/blog/how-far-can-you-live-from-a-grammar-school-and-still-get-in',
  'what-is-the-catchment-or-priority-area-map-for-my-local-grammar-schools': '/blog/how-far-can-you-live-from-a-grammar-school-and-still-get-in',
  'do-grammar-schools-charge-for-uniforms-trips-and-extras': '/blog/are-grammar-schools-free-or-private',
  'how-do-grammar-school-appeals-work': '/blog/how-to-appeal-an-11-plus-result-or-school-allocation',
  'do-grammar-schools-offer-support-for-dyslexia-adhd-or-autism': '/blog/can-children-with-sen-or-extra-time-needs-attend-grammar-schools',
  'are-mock-exams-important-for-the-11-plus': '/blog/how-many-11-plus-mock-exams-should-my-child-sit',
  'how-to-structure-an-11-plus-study-timetable': '/blog/how-to-prepare-for-the-11-plus-at-home',
  'how-much-homework-do-grammar-school-students-get': '/blog/what-is-the-typical-day-like-at-a-grammar-school',
  'do-grammar-schools-have-strong-pastoral-care-and-wellbeing-support': '/blog/are-grammar-schools-too-pressured-or-stressful-for-some-children',
  'do-grammar-schools-help-more-with-university-and-oxbridge-applications': '/blog/what-gcse-and-a-level-results-do-grammar-schools-get',
  'are-there-grammar-schools-for-boys-only-or-girls-only': '/blog/are-there-mixed-co-ed-grammar-schools',
  'difference-between-grammar-schools-and-independent-schools-11-plus': '/blog/do-independent-schools-use-the-11-plus',
};

// The parts of a merged post that its new home did not already cover.
const KEEP: Record<string, [from: string, headings: string[]][]> = {
  'how-to-appeal-an-11-plus-result-or-school-allocation': [['how-do-grammar-school-appeals-work', ['If your child has qualified', 'If your child has not qualified', 'Preparing for the hearing', 'Deadlines and late evidence', 'After the decision']]],
  'can-children-with-sen-or-extra-time-needs-attend-grammar-schools': [['do-grammar-schools-offer-support-for-dyslexia-adhd-or-autism', ['What published grammar-school provision looks like', 'Questions to ask about your child’s needs', 'Prepare the move from primary school']]],
  'how-many-11-plus-mock-exams-should-my-child-sit': [['are-mock-exams-important-for-the-11-plus', ['Choose a mock that matches the real assessment']]],
  'how-to-prepare-for-the-11-plus-at-home': [['how-to-structure-an-11-plus-study-timetable', ['An adaptable weekly timetable', 'Work backwards from the test date', 'If the timetable stops working']]],
  'what-is-the-typical-day-like-at-a-grammar-school': [['how-much-homework-do-grammar-school-students-get', ['A real published example', 'When work repeatedly takes longer than expected']]],
  'are-grammar-schools-too-pressured-or-stressful-for-some-children': [['do-grammar-schools-have-strong-pastoral-care-and-wellbeing-support', ['Understand who would help', 'Follow one concern through the system']]],
  'what-gcse-and-a-level-results-do-grammar-schools-get': [['do-grammar-schools-help-more-with-university-and-oxbridge-applications', ['What the research can and cannot settle', 'What useful application support looks like']]],
  'are-there-mixed-co-ed-grammar-schools': [['are-there-grammar-schools-for-boys-only-or-girls-only', ['Examples of boys’ and girls’ state grammar schools', 'Can a school change from single-sex to mixed?']]],
  'do-independent-schools-use-the-11-plus': [['difference-between-grammar-schools-and-independent-schools-11-plus', ['A practical comparison']]],
  'are-grammar-schools-free-or-private': [['do-grammar-schools-charge-for-uniforms-trips-and-extras', ['Uniform: check the list before shopping', 'Trips and activities: what kind of payment is it?']]],
  'how-far-can-you-live-from-a-grammar-school-and-still-get-in': [['what-is-the-catchment-or-priority-area-map-for-my-local-grammar-schools', ['Official places to start', 'What to do at a boundary']]],
  'what-are-the-pros-and-cons-of-grammar-schools': [['are-grammar-schools-better-than-other-state-schools', ['Why raw grammar-school results need context', 'What research says about university entry']]],
};

const KENT = 'https://www.kent.gov.uk/education-and-children/schools/school-places/kent-test/kent-test-results';
const KENT_PREP = 'https://www.kent.gov.uk/education-and-children/schools/school-places/kent-test/prepare-for-the-kent-test';
const KENTONLINE = 'https://www.kentonline.co.uk/kent/news/kent-test-2026-results-which-parts-of-the-county-had-the-hi-346378/';
const BUCKS = 'https://www.buckinghamshire.gov.uk/schools-libraries-and-parks/school-admissions-and-appeals/guides-and-policies/guide-to-grammar-schools-and-the-secondary-school-transfer-test-11-plus/marking-the-secondary-transfer-test/';
const BUCKS_DATES = 'https://www.buckinghamshire.gov.uk/schools-libraries-and-parks/school-admissions-and-appeals/grammar-schools-and-transfer-testing-11/timeline-for-following-year/';
const BEXLEY = 'https://www.csgrammar.com/admissions/admissions-year-7';
const KEVI = 'https://kingedwardvifoundation.co.uk/results-and-offers/';
const HERSCHEL = 'https://www.herschel.slough.sch.uk/year-7-admissions-2028/';
const STRETFORD = 'https://www.stretfordgrammar.com/page/?title=Admissions&pid=151';
const CSSE = 'https://csse.org.uk/storage/2026/03/CSSE-Information-Guide-2027-Entry.pdf';
const APPLY = 'https://www.gov.uk/schools-admissions/how-to-apply';

// Full replacements.
const REWRITES: Record<string, Partial<BlogPost> & { content: BlockType[] }> = {
  'how-many-children-pass-the-11-plus-pass-rate': {
    title: '11 Plus Pass Rate by Area: What Percentage of Children Pass?',
    desc: '11 Plus pass rates by area with real figures: Kent 54%, Buckinghamshire about 37%, Bexley 35%. Plus how many who pass actually get a grammar school place.',
    readTime: '5 min read',
    content: [
      p('In the areas that publish figures, between about 35% and 54% of children who sit the 11 Plus reach the pass mark. There is no national figure, because every area sets its own test. Passing is not the same as getting a place, and in some areas fewer than half of the children who pass are offered one. To check a mark, use our [11 Plus score calculator](/11-plus-score-calculator).'),
      h2('11 Plus pass rates by area'),
      table(['Area', 'Pass rate', 'Passed', 'Sat the test'], [
        [`Kent, 2026 test ([source](${KENTONLINE}))`, '54%', '8,820', '16,462'],
        ['Kent: children living in Kent', '47%', 'About 5,200', '11,102'],
        ['Kent: children living outside Kent', '68%', '3,620', '5,360'],
        [`Medway, 2026 test: Medway children ([source](${KENTONLINE}))`, '47%', '995', '2,113'],
        [`Buckinghamshire ([council](${BUCKS}))`, 'About 37% expected', 'Varies', 'Varies'],
        [`Bexley, 2025 test ([source](${BEXLEY}))`, '35%', '2,070', '5,866'],
        [`Slough ([consortium](${HERSCHEL}))`, 'About the top 35%', 'Set by rank', 'Varies'],
      ]),
      p('These rates only count children who took the test. Most children in England never sit it, so none of these figures means that half of all children would pass.'),
      h2('Why is Kent’s pass rate so high?'),
      p('Because a third of the children who sit the Kent Test come from outside the county, and they pass at a much higher rate. Families who travel to a test have usually prepared for it. Among children who live in Kent, the rate is 47%.'),
      p('It also depends on where you live. Among pupils at Kent state schools in 2026, about 60% passed in Tunbridge Wells and 33% in Dover. At private schools in Kent it was 73%.'),
      h2('How many children who pass get a place?'),
      p('Fewer than you might expect. In Bexley, 2,070 children passed for the 2026 intake, and the four grammar schools have 818 places between them. That is about five children who passed for every two places.'),
      table(['What the letter says', 'What it means'], [
        ['Qualified, selective or suitable', 'Your child can be considered for a grammar school'],
        ['Offered a place', 'Your child has a school. This comes on 1 March, not in October'],
      ]),
      p('After the test, schools fill places using their own rules, such as distance, brothers and sisters at the school, or the highest scores. Read [what happens if your child passes but does not get a place](/blog/what-happens-if-my-child-passes-the-11-plus-but-doesnt-get-a-place).'),
      h2('Does a high pass rate mean an easier test?'),
      p('No. The pass mark is set so that roughly the number of children the schools want will reach it. If one year’s children score higher, the mark can go up. Kent’s went from 332 to 345 between 2025 and 2026.'),
      h2('What are my own child’s chances?'),
      p('A pass rate cannot tell you that. Three things will tell you more:'),
      ul(
        'How your child does on [practice papers](/papers) they have not seen before, in the time allowed.',
        'The [pass mark in your area](/blog/what-score-do-you-need-to-get-into-a-grammar-school).',
        'How far you live from the school, compared with the furthest child offered a place last year. See [how distance works](/blog/how-far-can-you-live-from-a-grammar-school-and-still-get-in).',
      ),
      h2('Common questions'),
      h3('What percentage pass the 11 Plus nationally?'),
      p('Nobody publishes an official figure. Some websites quote a national percentage, but there is no single exam behind it. Use your own area’s number.'),
      h3('Do tutored children pass more often?'),
      p('No area publishes pass rates for tutored and untutored children. If a tutor advertises a success rate, ask how many children were counted and whether any were left out.'),
      h3('What if my child does not pass?'),
      p('Some areas review borderline results, and every area has other good schools. See [what to do if your child does not pass](/blog/what-happens-if-my-child-fails-the-11-plus).'),
      h2('Sources'),
      p(`Checked on 30 December 2026: [KentOnline’s report of the council’s 2026 figures](${KENTONLINE}), [Kent County Council](${KENT}), [Buckinghamshire Council](${BUCKS}) and [Chislehurst and Sidcup Grammar School](${BEXLEY}).`),
    ],
  },
  'what-score-do-you-need-to-get-into-a-grammar-school': {
    title: 'What 11 Plus Score Do You Need? Pass Marks by Area',
    desc: '11 Plus pass marks by area for 2027 entry: Kent 345, Buckinghamshire 121, Birmingham 205, Trafford 334, Slough 111 and more, and what gets a place.',
    readTime: '5 min read',
    content: [
      p('It depends on the area. For children starting in September 2027, the pass mark was 345 in Kent, 121 in Buckinghamshire, 205 in Birmingham and 111 in Slough. Each area uses its own scale, so you cannot compare one number with another. Use our [score calculator](/11-plus-score-calculator) for Kent and Buckinghamshire, and [free practice papers](/papers) to see where your child is now.'),
      h2('11 Plus pass marks by area'),
      table(['Area', 'Pass mark for 2027 entry', 'Good to know'], [
        [`Kent ([council](${KENT}))`, '345 in total', 'Out of 423, with at least 111 in each of three tests'],
        ['Medway', '478', 'English and maths count double'],
        [`Buckinghamshire ([council](${BUCKS}))`, '121', 'Scores run from 60 to 170. A higher score gives no extra priority'],
        [`Birmingham ([foundation](${KEVI}))`, '205', 'A score of 224 gives priority at the King Edward VI schools'],
        [`Trafford ([consortium](${STRETFORD}))`, '334', 'A new test starts in September 2027, so expect a new mark'],
        [`Slough ([consortium](${HERSCHEL}))`, '111', 'About the top 35% of children who sit it. Stays at 111 for 2028'],
        [`Essex, CSSE ([guide](${CSSE}))`, '303 minimum', 'Most schools need more than this in practice'],
        ['Lincolnshire', '220', 'Two papers added together'],
      ]),
      p('Bexley, Wirral, Gloucestershire and Warwickshire decide the mark after each test. For 2028 entry, Kent and Medway will set new figures in October 2027.'),
      h2('Is the pass mark enough to get a place?'),
      p('Not always. It depends on which kind of school you are applying to:'),
      table(['Type of school', 'How places are given', 'What your child needs'], [
        ['Pass mark, then distance', 'Everyone who passes is considered. Brothers and sisters, catchment and distance decide', 'The pass mark, and to live close enough'],
        ['Highest scores first', 'Children are ranked by score until the places run out', 'Often well above the pass mark'],
        ['A mix of both', 'Some places by score, some by distance', 'Check which group your child is in'],
      ]),
      p('Buckinghamshire is the first kind: 121 and 150 are treated the same. Queen Elizabeth’s School in Barnet is the second. Birmingham is a mix. Our guide to [distance or score first](/blog/do-grammar-schools-offer-places-based-on-distance-or-score-first) has worked examples.'),
      h2('How to find last year’s real cut-off'),
      ol(
        'Go to the school’s admissions page and look for “allocation”, “offers” or “cut-off”.',
        'Find the row that matches your child: in or out of catchment, Pupil Premium or not.',
        'Check whether the score is for offers made on 1 March or later from the waiting list. Later ones are often lower.',
        'Look at three years, not one. Cut-offs move.',
      ),
      p(`Birmingham publishes a clear example on its [results and offers page](${KEVI}).`),
      h2('What should my child score on practice papers?'),
      p('No practice percentage converts to a real score, because the real one is adjusted against every other child who sat the test, and usually for age. Use practice marks to find weak topics. As a rough guide of our own, a child who gets four in five right on new papers, inside the time limit, is on solid ground. One who gets there only without a clock needs work on speed.'),
      h2('Common questions'),
      h3('Is 111 a good 11 Plus score?'),
      p('In Slough, it is the pass mark. In Kent, it is the lowest you can get in any one test, and you still need 345 in total. On most scales 100 is average, so 111 is above average.'),
      h3('Does being young in the year matter?'),
      p('Most tests adjust for age in months, so a summer-born child needs slightly fewer correct answers for the same score. See [how the 11 Plus is scored](/blog/how-is-the-11-plus-scored-and-marked).'),
      h3('My child missed by one or two marks. What now?'),
      p('Some areas, including Buckinghamshire, will review a borderline result. Deadlines are short, often at the end of October. See [how to appeal or ask for a review](/blog/how-to-appeal-an-11-plus-result-or-school-allocation).'),
      h3('How many children reach the pass mark?'),
      p('Between about 35% and 54% of those who sit it, in the areas that publish figures. See [pass rates by area](/blog/how-many-children-pass-the-11-plus-pass-rate).'),
      p('Checked on 30 December 2026. The marks above are for tests taken in 2026.'),
    ],
  },
  'how-different-are-11-plus-exams-by-region': {
    title: 'Which 11 Plus Test Does Each Area Use? 2027 Guide',
    desc: 'Find your area’s 11 Plus test for 2027: who sets it, which subjects are tested and when it takes place, from Kent and Bucks to Trafford and Birmingham.',
    readTime: '5 min read',
    content: [
      p('There is no single 11 Plus. Each area picks its own test, so the subjects your child needs depend on where you apply. Find your area in the table, then check [2027 exam dates](/exam-dates) and start with our [free practice papers](/papers).'),
      h2('11 Plus tests by area for 2027'),
      table(['Area', 'Set by', 'Subjects', 'When in 2027'], [
        ['[Kent](/blog/kent-test-2027-guide)', 'Quest (new)', 'English, maths, verbal and non-verbal reasoning, writing', 'September'],
        ['Medway', 'GL', 'English, maths, reasoning', 'September'],
        ['[Buckinghamshire](/blog/buckinghamshire-11-plus-guide-2027)', 'GL', 'Verbal, non-verbal and maths skills', 'Early September'],
        ['[Essex and Southend](/blog/csse-11-plus-essex-guide-2027)', 'CSSE', 'Written English and maths', 'September'],
        ['[Birmingham](/blog/birmingham-west-midlands-11-plus-guide-2027)', 'GL', 'English comprehension, verbal reasoning, maths, non-verbal reasoning', 'September'],
        ['[Gloucestershire](/blog/gloucestershire-11-plus-guide-2027)', 'FSCE (new)', 'English, maths and other school subjects', '3 July'],
        ['[Trafford](/blog/fsce-11-plus-guide-2027)', 'FSCE (new)', 'English, maths and other school subjects', 'September'],
        ['[Shropshire and Wolverhampton](/blog/fsce-11-plus-guide-2027)', 'FSCE (new)', 'Primary school subjects', 'September'],
        ['[Reading School](/schools/reading-school)', 'FSCE', 'English, maths and other school subjects', '15 July'],
        ['[Slough](/blog/quest-11-plus-guide-2027)', 'Quest (new)', 'English, maths, verbal and non-verbal reasoning', 'September'],
        ['[Dorset](/blog/quest-11-plus-guide-2027)', 'Quest (new)', 'Maths, English, verbal reasoning', 'September'],
        ['[Wirral](/blog/quest-11-plus-guide-2027)', 'Quest', 'Verbal reasoning, non-verbal reasoning, maths', 'September'],
        ['[Bexley](/blog/quest-11-plus-guide-2027)', 'Quest', 'Verbal ability, comprehension, numerical and non-verbal reasoning', 'September'],
        ['[Sutton](/schools/sutton-grammar)', 'Its own test (SET)', 'English and maths', 'Mid-September'],
        ['Lincolnshire', 'GL', 'Verbal and non-verbal reasoning', 'September'],
      ]),
      p('“New” means the provider changes for tests taken in 2027. Older books and past advice for those areas may no longer fit. Exact September dates are still to be confirmed in most areas.'),
      info('A test taken in 2027 is for children starting Year 7 in September 2028. A school page headed “2027 entry” describes the test already taken in 2026.'),
      h2('Who are GL, Quest, FSCE and CSSE?'),
      ul(
        '**GL Assessment** is the longest-running provider. Mostly multiple choice, often with reasoning papers.',
        '**Quest Assessments** is growing quickly. Also mostly multiple choice, on paper. See our [Quest guide](/blog/quest-11-plus-guide-2027).',
        '**FSCE** is based on primary school subjects, with no separate reasoning papers. See our [FSCE guide](/blog/fsce-11-plus-guide-2027).',
        '**CSSE** is the Essex schools’ own group. Children write their answers.',
        '**CEM** used to set many tests. Almost no grammar school area uses it now, so be careful with “CEM-style” books. See [GL vs CEM](/guides/gl-vs-cem).',
      ),
      h2('Can one test count for several schools?'),
      p('Yes, within a group. One Birmingham test covers all eight Birmingham grammar schools, and one Gloucestershire test covers seven schools. When you register, you often have to tick which schools should see the result. If you miss one, you may not be able to add it later.'),
      p('Results do not carry between groups. A Kent result will not count in Bexley, and a Slough result will not count in Kent, even though Quest sets all three.'),
      h2('Applying in two areas? How to plan'),
      ol(
        'List the subjects for both tests. Practise what they share first, which is nearly always maths and English.',
        'Check the dates do not clash. If they do, contact both organisers early.',
        'Register for each one separately. Deadlines can be months apart.',
        'Keep reasoning practice only if one of the tests includes it.',
      ),
      h2('What about London grammar schools?'),
      p('Most run their own test or share one with a neighbour. See our guides to [Queen Elizabeth’s](/schools/qe-boys), [Henrietta Barnett](/schools/henrietta-barnett), [Tiffin](/schools/tiffin), [Latymer](/schools/latymer), [St Olave’s](/schools/st-olaves) and [Newstead Wood](/schools/newstead-wood). In Wandsworth, four schools use [a different kind of test](/blog/wandsworth-test-guide-2027).'),
      h2('Do private schools use the same tests?'),
      p('No. Private schools set their own, and some use a computer test called the ISEB Common Pre-Test. See [do independent schools use the 11 Plus?](/blog/do-independent-schools-use-the-11-plus)'),
      p('Checked on 30 December 2026 against the council, consortium and school pages linked in each area guide.'),
    ],
  },
  'how-long-is-the-11-plus-exam': {
    title: 'How Long Is the 11 Plus Exam? Timings and Papers by Area',
    desc: 'Most 11 Plus tests have two papers of 45 to 60 minutes, taken on one morning. See exact timings for Kent, Buckinghamshire, Essex and other areas.',
    readTime: '4 min read',
    content: [
      p('Most 11 Plus tests have two papers of about 45 to 60 minutes each, taken on the same morning with a break. Allow two to three hours at the test centre. Kent adds a 40-minute writing task, and Gloucestershire has three papers. To practise at the right pace, try a [timed mock exam](/mock-exams) or our [free papers](/papers).'),
      h2('11 Plus timings by area'),
      table(['Test', 'Papers', 'Time'], [
        [`Kent Test ([council](${KENT_PREP}))`, 'Two tests and a writing task', 'About 1 hour each, plus 40 minutes for writing'],
        ['Buckinghamshire', 'Two', 'About 1 hour each, of which 45 minutes is answering questions'],
        ['Essex, CSSE', 'Two', 'English 70 minutes, including 10 for reading. Maths 60 minutes'],
        ['Birmingham', 'Two', 'About 1 hour each, in short timed sections'],
        ['Gloucestershire', 'Three', 'About 45 to 60 minutes each'],
        ['Bexley', 'Two', 'About 50 minutes each, plus instructions'],
        ['Slough', 'Two', 'About 50 to 60 minutes each'],
        ['Dorset', 'Three', 'About 40 minutes each'],
        ['Wandsworth Year 6 Test', 'Two', '55 minutes and 50 minutes'],
      ]),
      p('These are the latest published timings. Some areas change provider in 2027, so check your area’s guide in the summer. See [which test each area uses](/blog/how-different-are-11-plus-exams-by-region).'),
      h2('How many questions are there?'),
      p('It varies by area, and many papers have 50 or more. The Wandsworth verbal reasoning paper has 80 questions in 50 minutes, which is under 40 seconds each. Reading and written papers have fewer questions, with longer to answer them.'),
      h2('What does “separately timed sections” mean?'),
      p('Many papers are split into short sections, each with its own start and stop. If your child finishes one early, they cannot go on to the next or back to the last. This surprises children who have only practised whole papers, so try it at home: set a timer for each section and say “stop” when it rings.'),
      h2('How long should you allow on the day?'),
      ul(
        'Arrive when the letter says. Many centres have a set time for each group.',
        'Add time for registration, instructions and practice questions. These are often on top of the paper times.',
        'Expect a break between papers. Pack water and a snack if the letter allows it.',
        'Ask what time to collect. It is usually on the invitation.',
      ),
      p('Our [exam-day checklist](/blog/11-plus-exam-day-checklist-what-to-bring) covers what to take.'),
      h2('How to build up to full length'),
      ol(
        'Start with 10 to 15 minutes on one topic, with no clock.',
        'Move to one timed section of 10 to 20 minutes.',
        'Then one full paper, with time to go through it afterwards.',
        'Only do two papers back to back in the last few weeks, once or twice.',
      ),
      h2('Common questions'),
      h3('Is the 11 Plus all on one day?'),
      p('Usually. Some schools have a second stage weeks later for children who do well in the first, such as Tiffin and the Sutton schools.'),
      h3('Can my child have extra time?'),
      p('Yes, if the organiser agrees and you apply by its deadline, which can be in spring. See [extra time in the 11 Plus](/blog/can-my-child-get-extra-time-in-the-11-plus-sen).'),
      h3('My child never finishes. What helps?'),
      p('Find out why first. If they get the last questions right when given more time, practise speed. If not, it is the topic that needs work. We explain how to tell in [questions or time limit?](/blog/11-plus-time-management-strategies-in-the-exam)'),
      p('Checked on 30 December 2026.'),
    ],
  },
  'when-do-you-apply-for-grammar-school-places': {
    title: 'When to Apply for Grammar School: 2027 Dates and Timeline',
    desc: 'Register for the 11 Plus between February and July 2027, then apply to your council by 31 October 2027. A month-by-month timeline for September 2028 entry.',
    readTime: '5 min read',
    content: [
      p('You do two things, months apart. First, register for the 11 Plus, usually between spring and early summer of Year 5. Then apply for school places through your council by 31 October of Year 6. If your child is in Year 5 now, that means registering between February and July 2027 and applying by 31 October 2027. See [registration and test dates by area](/exam-dates).'),
      h2('Timeline for September 2028 entry'),
      table(['When', 'What to do'], [
        ['January 2027', 'List the schools you like. Check the test, the distance rules and open days for each'],
        ['8 February to 19 March 2027', 'Register for [Gloucestershire](/blog/gloucestershire-11-plus-guide-2027)'],
        ['March 2027', 'Bexley usually opens for March only. Reading School opens mid-month'],
        ['April to July 2027', 'Most other areas register. Kent is usually open in June'],
        ['July 2027', '[Gloucestershire and Reading School tests](/blog/11-plus-tests-moving-to-july-2027)'],
        ['September 2027', 'Most 11 Plus tests. Council applications open on 1 September'],
        ['Mid-October 2027', 'Most results arrive'],
        ['31 October 2027', 'Deadline to apply to your council'],
        ['1 March 2028', 'School places are offered'],
        ['Spring 2028', 'Accept the place, join waiting lists and appeal if you need to'],
        ['September 2028', 'Your child starts Year 7'],
      ]),
      p(`The council dates come from [GOV.UK](${APPLY}) and are the same across England.`),
      info('Registering for the test does not apply for a school. Passing the test does not either. If you do not send the council form, your child cannot be offered a grammar school place.'),
      h2('What if results come after you apply?'),
      p('They normally arrive about two weeks before the deadline, so you can wait for them. Fill the form in early and change it once you know the result. If a result is late, or there is a second stage in November, apply on time anyway.'),
      h2('How to fill in the council form'),
      ol(
        'Apply to the council where you live, even if the school is in another area.',
        'Put schools in the order you really want them. Schools are not told where you ranked them.',
        'You will be offered the highest school on your list that has a place for your child. Putting a grammar school first does not hurt your chances elsewhere.',
        'Always include at least one school your child is very likely to get into.',
        'Check whether a school wants its own extra form as well.',
        'Submit it, and keep the confirmation email.',
      ),
      h2('When should you start looking?'),
      p('Autumn of Year 5 at the latest, because some registration opens in February. Autumn of Year 4 is better if you are considering Gloucestershire or Reading School, or [Trafford from 2029](/blog/11-plus-tests-moving-to-july-2027). Open days run mostly from April to July and in early autumn. See [how to choose between grammar schools](/blog/how-do-i-choose-between-several-grammar-schools).'),
      h2('Common questions'),
      h3('What if I miss the test registration deadline?'),
      p('Contact the organiser that day. Some areas run a late test for families who have just moved. Others, such as Bexley, accept no late entries at all.'),
      h3('What if I miss the 31 October deadline?'),
      p('Apply anyway, as soon as you can. Late applications are usually looked at after all the others, so popular schools will probably be full.'),
      h3('Can I apply to a grammar school outside my area?'),
      p('Yes. You still use your own council’s form. Your child must sit that area’s test, and the school may give priority to local children.'),
      h3('How many schools can I list?'),
      p('It depends on your council, from three to six in most places.'),
      p('Next, see [how to register for the 11 Plus](/blog/how-to-register-my-child-for-the-11-plus). Checked on 30 December 2026.'),
    ],
  },
  'what-is-the-11-plus-exam': {
    title: 'What Is the 11 Plus Exam? A Simple Guide for Parents',
    desc: 'The 11 Plus is the test children take in Year 5 or 6 to get into a grammar school. See the subjects, example questions, dates, pass marks and how to start.',
    readTime: '5 min read',
    content: [
      p('The 11 Plus is a test children take at age 10 or 11 to get into a grammar school. Grammar schools are free state schools that choose pupils by ability. It is optional: only children applying to these schools sit it. Some private schools also call their entrance exam the 11+. You can see the kind of questions in our [free practice papers](/papers) or try an [online mock exam](/mock-exams).'),
      h2('The 11 Plus in one minute'),
      table(['Question', 'Answer'], [
        ['Who takes it?', 'Children in Year 6, or at the end of Year 5 in a few areas'],
        ['When is it?', 'Mostly September. [Eight schools test in July 2027](/blog/11-plus-tests-moving-to-july-2027)'],
        ['What does it cost?', 'State grammar school tests are free'],
        ['What is tested?', 'A mix of English, maths, verbal reasoning and non-verbal reasoning'],
        ['How long is it?', '[Usually two papers of 45 to 60 minutes](/blog/how-long-is-the-11-plus-exam)'],
        ['Who sets it?', '[It depends on your area](/blog/how-different-are-11-plus-exams-by-region)'],
        ['What is the pass mark?', '[Different in each area](/blog/what-score-do-you-need-to-get-into-a-grammar-school)'],
        ['When do results come?', 'Mid-October for most areas'],
      ]),
      h2('What subjects are in the 11 Plus?'),
      p('There are four main subjects. Many areas test only some of them.'),
      table(['Subject', 'What children do', 'Example', 'Practise'], [
        ['English', 'Read a passage and answer questions, spell and punctuate', 'What does “reluctant” mean here? Unwilling', '[English topics](/blog/what-topics-are-in-11-plus-english)'],
        ['Maths', 'Year 5 and 6 maths, often in word problems', 'What is ¾ of 28? 21', '[Maths topics](/blog/what-topics-are-in-11-plus-maths)'],
        ['Verbal reasoning', 'Solve puzzles with words and letters', 'If each letter moves on three places, HOUSE becomes KRXVH', '[Verbal reasoning](/blog/what-is-11-plus-verbal-reasoning)'],
        ['Non-verbal reasoning', 'Spot patterns in shapes', 'Which shape comes next?', '[Non-verbal reasoning](/blog/what-is-11-plus-non-verbal-reasoning)'],
      ]),
      p('Some schools add a [short piece of writing](/blog/what-is-covered-in-11-plus-creative-writing). From 2027, a newer test called [FSCE](/blog/fsce-11-plus-guide-2027) also asks about subjects such as science and history.'),
      h2('Where in the country is the 11 Plus used?'),
      p('Only in some areas. England has [163 grammar schools](/blog/how-many-grammar-schools-are-there-in-england). Kent, Buckinghamshire, Lincolnshire and Trafford have many of them, and lots of places have none. Northern Ireland has its own transfer test, run by a group called SEAG. Scotland and Wales have no state grammar schools.'),
      h2('Does passing mean my child gets a place?'),
      p('No. Passing means your child can be considered. If more children pass than there are places, the school uses rules such as distance or the highest scores. Between [about 35% and 54%](/blog/how-many-children-pass-the-11-plus-pass-rate) of children pass in the areas that publish figures.'),
      h2('How to get started'),
      ol(
        'Find out if there is a grammar school your child could travel to every day.',
        'Check [which test it uses](/blog/how-different-are-11-plus-exams-by-region) and when [registration](/exam-dates) opens.',
        'Try a short [practice paper](/papers) with no timer, to see what your child already knows.',
        'Work on one weak topic at a time. Two or three short sessions a week is plenty to begin with.',
        'Apply for school places through your council by 31 October in Year 6.',
      ),
      h2('Common questions'),
      h3('Is the 11 Plus the same as SATs?'),
      p('No. Every child in a state primary takes SATs in May of Year 6, and they do not affect secondary school places. The 11 Plus is optional and comes earlier.'),
      h3('Is the 11 Plus hard?'),
      p('Some questions go beyond classroom work, and the time limit is tight. See [how hard is the 11 Plus?](/blog/how-hard-is-the-11-plus-exam)'),
      h3('Do we need a tutor?'),
      p('No school requires one. Many families [prepare at home](/blog/how-to-prepare-for-the-11-plus-at-home) with free papers.'),
      p('Checked on 30 December 2026.'),
    ],
  },
  'how-do-you-get-into-a-grammar-school': {
    title: 'How to Get Into a Grammar School: 7 Steps for 2027',
    desc: 'How to get into a grammar school in seven steps: check the rules, register for the 11 Plus, pass the test and apply to your council by 31 October 2027.',
    readTime: '4 min read',
    content: [
      p('To get into a grammar school, your child needs to pass its entrance test, usually the 11 Plus, and then be offered a place under the school’s rules. You register for the test in Year 5 and apply to your council in Year 6. Start by checking [test dates in your area](/exam-dates) and trying a [free practice paper](/papers).'),
      h2('The seven steps'),
      ol(
        '**Find schools in reach.** Work out the real journey, there and back. Our [school guides](/schools) cover popular ones.',
        '**Read the admissions rules.** Look for the catchment area, distance and what happens if too many children pass.',
        '**Check the test.** [Each area uses a different one](/blog/how-different-are-11-plus-exams-by-region).',
        '**Register on time.** Some close as early as March of Year 5. See [how to register](/blog/how-to-register-my-child-for-the-11-plus).',
        '**Prepare.** Cover the right subjects, then practise under time. See [preparing at home](/blog/how-to-prepare-for-the-11-plus-at-home).',
        '**Sit the test.** Usually September of Year 6, with results in October.',
        '**Apply to your council by 31 October.** Offers come on 1 March.',
      ),
      info('Steps 4 and 7 are separate forms. Families miss out every year because they passed the test and did not list the school on the council form.'),
      h2('What decides who gets a place?'),
      table(['Rule', 'What it means for you'], [
        ['Passing the test', 'Nearly always essential. See [pass marks by area](/blog/what-score-do-you-need-to-get-into-a-grammar-school)'],
        ['Highest scores', 'Some schools take children in score order'],
        ['Distance or catchment', 'Some give places to those who live nearest. See [how far is too far](/blog/how-far-can-you-live-from-a-grammar-school-and-still-get-in)'],
        ['Brothers and sisters', 'Helps at some schools. See [sibling priority](/blog/do-grammar-schools-give-priority-to-siblings)'],
        ['Pupil Premium', 'Can mean a lower pass mark or a higher place in the queue. See [how it works](/blog/how-does-pupil-premium-priority-work-for-grammar-schools)'],
      ]),
      h2('Can you get in without the 11 Plus?'),
      p('Rarely, for Year 7. Every fully selective grammar school tests children in some way. There are a few other routes:'),
      ul(
        'An education, health and care plan (EHCP) that names the school. The school still has to be suitable for the child.',
        'A headteacher review or appeal, if your child just missed the mark.',
        'Joining later, in [Year 8 or above](/blog/can-my-child-join-a-grammar-school-in-year-8-or-later), which usually means another test.',
        'Sixth form, where GCSE grades count and there is no 11 Plus.',
      ),
      h2('How can you improve your child’s chances?'),
      ul(
        'Apply where you meet the rules. A strong score cannot help if the school only reaches children two miles away.',
        'Start with maths and reading. Nearly every test includes both.',
        'Use the free official sample from your area’s test. Our [past papers list](/blog/best-11-plus-practice-papers-and-past-papers) links to them.',
        'Sit more than one area’s test if the dates allow.',
        'Put a school you would be happy with, and are likely to get, on the form too.',
      ),
      h2('Common questions'),
      h3('Are there interviews?'),
      p('State grammar schools cannot interview children to decide who gets a Year 7 place. Private schools often do.'),
      h3('Do primary school reports or SATs count?'),
      p('Not in the test itself. A school report can be used as evidence in a review or appeal.'),
      h3('Is it worth trying if we are not sure?'),
      p('The test is free for state grammars and you can turn down a place. Weigh up the preparation and how your child would feel about either result. Our [pros and cons](/blog/what-are-the-pros-and-cons-of-grammar-schools) may help.'),
      p('Checked on 30 December 2026.'),
    ],
  },
};

// New openings for posts that made readers wait for the answer. drop = how many old blocks to remove first.
const OPEN: Record<string, { drop: number; blocks: BlockType[] }> = {
  'how-many-hours-a-week-should-my-child-study-for-11-plus': { drop: 0, blocks: [
    p('For most children in Year 5, two to four short sessions a week is enough: about one to two hours in total. In the last three months, three to four hours a week is plenty, including going over mistakes. This is our suggestion, not an official figure. If your child is tired, tearful or getting worse, do less. Our [practice papers](/papers) are split into short topics to fit this.'),
    table(['When', 'A sensible week', 'What to do'], [
      ['Year 4', 'No set hours', 'Read every day and learn times tables'],
      ['Autumn and spring of Year 5', '2 to 3 sessions of 20 to 30 minutes', 'One topic at a time, no clock'],
      ['Summer term of Year 5', '3 to 4 sessions of 30 minutes', 'Mixed questions and short timed sections'],
      ['Summer holidays before a September test', '4 to 5 short sessions, with whole weeks off', 'One full paper a week, then go over it'],
      ['Last two weeks', '10 to 20 minutes a day at most', 'Easy wins, early nights'],
    ]),
    h2('How to tell when it is too much'),
  ] },
  'how-early-should-we-start-11-plus-preparation': { drop: 0, blocks: [
    p('For a September test, the start of Year 5 is early enough for most children. That gives you about a year. If your child will sit a July test, such as Gloucestershire, begin gently in the summer before Year 5. Before that, daily reading and times tables are the best preparation. This is our suggestion, as no test provider sets a start date. Try a [free paper](/papers) untimed to see where your child is now.'),
    table(['Start', 'Good for', 'Watch out for'], [
      ['Year 4', 'Reading, times tables, enjoying puzzles', 'Boredom and burnout if you use exam papers'],
      ['September of Year 5', 'Most children', 'Checking registration dates, as some are in February'],
      ['Easter of Year 5', 'Children already strong in maths and reading', 'Leaving too little time for reasoning, if it is tested'],
      ['Summer before Year 6', 'Learning the format only', 'Trying to teach every topic in six weeks'],
    ]),
  ] },
  'how-many-11-plus-mock-exams-should-my-child-sit': { drop: 0, blocks: [
    p('Three to five full mock exams is enough for most children, spread over the last three months. One should be somewhere unfamiliar if you can manage it. More than that rarely helps, because children learn from going over mistakes and not from sitting another paper. This is our suggestion, not an official number. You can sit a [free mock exam online](/mock-exams) today.'),
    table(['When', 'Mocks', 'Why'], [
      ['Before the summer of Year 5', 'None', 'Teach the topics first'],
      ['June or July', '1', 'To see what to work on in the holidays'],
      ['August', '1 or 2', 'To practise pace'],
      ['Early September', '1, at least a week before', 'To rehearse the day'],
    ]),
    h2('Are mock exams worth it?'),
    p('Yes, if you do something with the result. A good mock matches your area’s subjects and answer sheet, and gives you marks by topic. Without that, a child has spent two hours to get a number.'),
  ] },
  'are-there-mixed-co-ed-grammar-schools': { drop: 1, blocks: [
    p('Yes. England has mixed grammar schools, boys’ grammar schools and girls’ grammar schools, and all three are common. Many single-sex schools also take both boys and girls in the sixth form, so check the rule for Year 7. Browse our [grammar school guides](/schools) or see [which test each area uses](/blog/how-different-are-11-plus-exams-by-region).'),
  ] },
  'what-are-the-pros-and-cons-of-grammar-schools': { drop: 1, blocks: [
    p('The main advantages of a grammar school are strong results, classmates who like learning and no fees. The main drawbacks are the entrance test, no promise of a place even if your child passes, and often a longer journey. Whether it is better depends on your child and on the other schools near you. See how it compares in [grammar vs comprehensive](/blog/what-is-the-difference-between-grammar-and-comprehensive-schools).'),
    h2('Pros and cons at a glance'),
    table(['Advantages', 'Drawbacks'], [
      ['High GCSE and A level results', 'Much of that is because pupils start with high marks'],
      ['Free, unlike private school', 'Travel, uniform and trips can still add up'],
      ['Faster pace and more stretch', 'Can feel tough for a child used to being top'],
      ['Classmates who value study', 'Friends from primary may go elsewhere'],
      ['Often a wide choice of academic subjects', 'Sometimes fewer practical or vocational ones'],
      ['', 'Months of preparation, with no certain result'],
    ]),
    h2('Who does a grammar school suit?'),
    table(['It may suit your child if', 'Think twice if'], [
      ['They enjoy learning and pick things up quickly', 'They would need heavy tutoring just to pass'],
      ['They can cope with not being the best in class', 'They are very anxious about tests'],
      ['The journey is manageable every day', 'It would take over an hour each way'],
      ['They like the school itself', 'You like the name more than they like the school'],
    ]),
  ] },
  'do-grammar-schools-give-priority-to-siblings': { drop: 0, blocks: [
    p('Many grammar schools do, but not all. Where there is sibling priority, your younger child still has to pass the 11 Plus. It then moves them up the queue ahead of other children who passed. Schools that take the highest scores first often give siblings no priority at all. Check your [school’s guide](/schools), and see [how places are given out](/blog/do-grammar-schools-offer-places-based-on-distance-or-score-first).'),
    table(['Question', 'Short answer'], [
      ['Does my younger child still need to pass?', 'Yes, at every selective grammar school'],
      ['Do step and half siblings count?', 'Usually, if they live at the same address'],
      ['Does a brother or sister in the sixth form count?', 'Often not. Check the wording'],
      ['Do siblings at a linked school count?', 'Only if the policy says so'],
      ['Is it automatic?', 'No. You normally have to give the sibling’s details on the form'],
    ]),
  ] },
  'can-my-child-get-extra-time-in-the-11-plus-sen': { drop: 0, blocks: [
    p('Yes, many children do. Extra time is usually 25%, but it is not automatic. You need to ask the test organiser, send evidence and do it by the deadline, which can be months before the test. A diagnosis helps, but what counts most is proof that your child already gets extra time at school. Check [registration dates](/exam-dates) now, and see how it adds up in [how long is the 11 Plus?](/blog/how-long-is-the-11-plus-exam)'),
    table(['What to send', 'Why it helps'], [
      ['A letter from the school’s SENCO', 'Shows what support your child has every day'],
      ['Test or assessment results', 'Reading speed, processing or handwriting scores'],
      ['Any diagnosis or EHCP', 'Gives the background, though it is rarely enough alone'],
      ['Examples of support in school tests', 'Shows it is their normal way of working'],
    ]),
  ] },
  'can-my-child-retake-the-11-plus': { drop: 0, blocks: [
    p('No, not the same test in the same year. Each child can sit a given area’s 11 Plus once. You can sit another area’s test, ask for a review if your child just missed the mark, or try again for entry in Year 8, Year 9 or sixth form. See [which areas run separate tests](/blog/how-different-are-11-plus-exams-by-region).'),
    table(['Option', 'Possible?'], [
      ['Resit the same test this year', 'No'],
      ['Sit a different area’s test', 'Yes, if you registered in time'],
      ['A later date because of illness', 'Usually, if you tell the organiser before the test'],
      ['A review or appeal', 'Yes, in many areas. [How appeals work](/blog/how-to-appeal-an-11-plus-result-or-school-allocation)'],
      ['Test for Year 8 or 9', 'At some schools, if there is a space. [Joining later](/blog/can-my-child-join-a-grammar-school-in-year-8-or-later)'],
    ]),
  ] },
  'how-hard-is-the-11-plus-exam': { drop: 0, blocks: [
    p('The 11 Plus is harder than normal Year 6 work. In the areas that publish figures, [between about 35% and 54%](/blog/how-many-children-pass-the-11-plus-pass-rate) of children who sit it pass. The questions are not impossible. What makes it hard is the speed, a few topics children have not met yet, and reasoning puzzles that primary schools do not teach. Try a [free paper](/papers) to judge for yourself.'),
    table(['What makes it hard', 'What helps'], [
      ['Time: often under a minute per question', 'Short timed sections, then skipping and coming back'],
      ['Maths from the end of Year 6', 'Teach [those topics](/blog/what-topics-are-in-11-plus-maths) early'],
      ['Reasoning puzzles', 'Learn each type once, slowly'],
      ['Harder vocabulary', 'Daily reading and a [word list](/blog/11-plus-vocabulary-list)'],
      ['Competing with other children', 'Pick schools whose rules suit you'],
    ]),
  ] },
  'free-11-plus-resources-and-websites': { drop: 0, blocks: [
    p('Yes, you can prepare for the 11 Plus using only free resources. You need three things: the official sample for your area, practice by topic, and a couple of timed mocks. All three are free if you know where to look.'),
    table(['What you need', 'Where to get it free'], [
      ['Official sample papers', 'GL, Quest, CSSE and some schools. See our [list with links](/blog/best-11-plus-practice-papers-and-past-papers)'],
      ['Practice papers with answers', 'Our [20 free papers](/papers), after you give a name and email once'],
      ['Topic practice online', '[Maths](/subjects/maths), [English](/subjects/english), [verbal](/subjects/verbal-reasoning) and [non-verbal reasoning](/subjects/non-verbal-reasoning)'],
      ['Timed mock exams', '[Free online mocks](/mock-exams)'],
      ['Vocabulary', 'Our [word list](/blog/11-plus-vocabulary-list) and [Quest’s free booklets](https://www.questassessments.com/parent-guidance)'],
      ['Books', 'Your local library'],
    ]),
  ] },
  'what-level-of-ks2-is-needed-for-the-11-plus': { drop: 0, blocks: [
    p('Your child should be confident with everything taught up to the end of Year 5, and with much of the Year 6 maths, by the time they sit the test. There is no official KS2 level or SATs score for the 11 Plus. As a rough guide, children who are working above the expected standard in reading and maths are in a good position to start. See our [maths checklist](/blog/what-topics-are-in-11-plus-maths) and [English checklist](/blog/what-topics-are-in-11-plus-english).'),
  ] },
  'how-competitive-are-grammar-school-places': { drop: 0, blocks: [
    p('Very, at the most popular schools. In Bexley, 2,070 children passed the test for 2026 entry and there were 818 grammar places: about five for every two places. In Kent, 8,820 passed the 2026 test. It is less tight at schools that only take local children. See [pass rates by area](/blog/how-many-children-pass-the-11-plus-pass-rate).'),
  ] },
  '11-plus-exam-format-multiple-choice-or-written': { drop: 0, blocks: [
    p('Most 11 Plus tests are multiple choice and on paper, with a separate answer sheet marked by computer. The main exceptions are Essex (CSSE), where children write their answers, and schools using FSCE, which mix both. Few state grammar schools test on a computer, though many private schools do. See [the test in your area](/blog/how-different-are-11-plus-exams-by-region).'),
    table(['Format', 'Who uses it', 'What to practise'], [
      ['Multiple choice on paper', 'Kent, Buckinghamshire, Birmingham, Slough, Wirral, Bexley', 'Filling in an answer sheet without losing your place'],
      ['Written answers', 'Essex, and second stages at some London schools', 'Showing working and writing full sentences'],
      ['A mix', 'Gloucestershire and other FSCE schools', 'Both'],
      ['On a computer', 'Many private schools, and Reading School’s September test', 'Reading on a screen, with no going back'],
    ]),
  ] },
  'what-happens-if-my-child-fails-the-11-plus': { drop: 0, blocks: [
    p('Your child will go to a non-selective secondary school, and you still choose which ones to apply for. Results come before the 31 October deadline, so you have time to change your list. If your child just missed the mark, check at once whether your area offers a review: the deadline can be only two or three weeks away. Then look at [your other options](/blog/are-there-alternatives-if-my-child-doesnt-go-to-a-grammar-school).'),
  ] },
  'how-do-waiting-lists-work-for-grammar-schools': { drop: 0, blocks: [
    p('A waiting list is ranked by the school’s rules, not by who joined first. Your child can go up or down it at any time. Only children who passed the 11 Plus can be on a grammar school’s list. Most movement happens between March and September, when families turn places down. Accept another school’s offer while you wait, because it does not affect your position. You can [appeal](/blog/how-to-appeal-an-11-plus-result-or-school-allocation) at the same time.'),
  ] },
  'how-far-can-you-live-from-a-grammar-school-and-still-get-in': { drop: 1, blocks: [
    p('It depends on the school. Some grammar schools only reach children a mile or two away, some have a catchment area, and some take the highest scores from anywhere. There is no national limit. What you need is the distance of the last child offered a place at your school, for each of the last three years. Our [school guides](/schools) show who uses which rule.'),
    table(['Type of school', 'Does distance matter?', 'Example'], [
      ['Catchment area', 'A lot. Children inside come first', 'Altrincham Girls: an eight-mile radius'],
      ['Nearest first', 'It decides who gets in', 'Many Kent and Buckinghamshire schools'],
      ['Highest score first', 'Only to split a tie', 'Queen Elizabeth’s, Barnet'],
    ]),
  ] },
};

const HEADS: Record<string, Partial<BlogPost>> = {
  'are-there-mixed-co-ed-grammar-schools': { title: 'Are grammar schools mixed or single-sex?', desc: 'England has mixed, boys’ and girls’ grammar schools. See examples of each, how sixth forms differ and what to check before you apply.' },
  'what-are-the-pros-and-cons-of-grammar-schools': { title: 'Pros and cons of grammar schools: are they better?', desc: 'The advantages and disadvantages of grammar schools side by side, who they suit, and what the evidence says about results.' },
  'how-many-11-plus-mock-exams-should-my-child-sit': { desc: 'Three to five full 11 Plus mock exams is enough for most children. See when to take them, how to pick a good one and what to do with the result.' },
  'how-to-prepare-for-the-11-plus-at-home': { desc: 'How to prepare for the 11 Plus at home: find the gaps, follow a simple weekly timetable, use short sessions and know when to add timed papers.' },
  'are-grammar-schools-free-or-private': { desc: 'State grammar schools are free: there are no tuition fees. See the extras to budget for, from uniform and trips to travel, and how private schools differ.' },
};

// Sections that repeated the new opening or only told readers to go and check.
const CUT: Record<string, string[]> = {
  'what-are-the-pros-and-cons-of-grammar-schools': ['Potential benefits, and what to check', 'Potential drawbacks, and ways to investigate them', 'Consider support without using stereotypes', 'A decision process for exams taken in 2027'],
  'are-there-mixed-co-ed-grammar-schools': ['Do mixed grammar schools still use the 11 Plus?', 'How to build a useful mixed-school shortlist'],
  'how-many-hours-a-week-should-my-child-study-for-11-plus': ['Use official materials for the right purpose'],
  'how-competitive-are-grammar-school-places': ['Build a short evidence record for each school'],
  'how-early-should-we-start-11-plus-preparation': ['Check the year before planning backwards', 'Sources and review'],
};

// Short links to guides that lost their only link in the merge.
const EXTRA: [string[], string][] = [
  [['what-topics-are-in-11-plus-maths', 'how-to-improve-11-plus-mental-maths', '11-plus-exam-day-checklist-what-to-bring'], 'Most tests are done without a calculator: see [are calculators allowed in the 11 Plus?](/blog/are-calculators-allowed-in-the-11-plus)'],
  [['what-is-a-grammar-school', 'what-are-the-pros-and-cons-of-grammar-schools', 'are-grammar-schools-too-pressured-or-stressful-for-some-children'], 'For a feel of everyday life, see [a typical day and homework at a grammar school](/blog/what-is-the-typical-day-like-at-a-grammar-school).'],
  [['what-is-a-super-selective-grammar-school', 'how-competitive-are-grammar-school-places', 'what-gcse-and-a-level-results-do-grammar-schools-get', 'how-many-grammar-schools-are-there-in-england', 'how-do-i-choose-between-several-grammar-schools', 'what-is-a-grammar-school'], 'See the latest results in our list of the [best grammar schools in the UK](/blog/best-grammar-schools-in-the-uk).'],
  [['do-independent-schools-use-the-11-plus', 'what-is-11-plus-verbal-reasoning', 'what-is-11-plus-non-verbal-reasoning', 'how-is-the-11-plus-scored-and-marked', 'what-is-the-11-plus-exam'], 'Some schools use a different reasoning test called CAT4: see [the CAT4 test explained](/blog/cat4-test-explained).'],
];

// Repeated disclaimers. They said the same thing on up to 30 posts.
const NOISE = [
  /^(These|This) original [^.]*exams taken in 2027[^.]*\.$/,
  /^Original (learning material|skill practice) for families[^.]*\.$/,
  /^These original (exercises|examples)[^.]*exams taken in 2027[^.]*\.$/,
  /^These examples are (original preparation|not official exam questions)[^.]*\.$/,
  /^(They are|It is|This is) not (an )?official [^.]*\.$/,
  /^It teaches a transferable [^.]*\.$/,
  /^Check your target school’s (current )?guidance( and try each question before opening the explanation)?\.$/,
  /^No (official affiliation|educator endorsement|external educator)[^.]*\.$/,
  /^(All )?([Ee]xamples|[Pp]assages)[^.]*(are|is) original[^.]*\.$/,
  /^The examples(,| and) questions[^.]*are original[^.]*\.$/,
  /^This guide supports preparation for tests taken in 2027\.$/,
  /^Exam year and school-entry year are different: a test in autumn 2027[^.]*\.$/,
  /^Other schools have different calendars\.$/,
  /^Check the specific admissions cycle before using any dates or rules\.$/,
  /^This curriculum reference does not confirm [^.]*\.$/,
  /^Practice is independent; [^.]*\.$/,
];
const SOURCE_HEAD = /^(Sources? and scope|Source and scope|Source and answer checks|Source check)$/;

function clean(text: string) {
  return text.split(/(?<=[.!?])\s+(?=[A-Z“[])/).filter((s) => !NOISE.some((re) => re.test(s.trim()))).join(' ').trim();
}

function tidy(post: BlogPost): BlockType[] {
  const out: BlockType[] = [];
  let inSource = false;
  post.content.forEach((b, i) => {
    if (b.type === 'h2') inSource = SOURCE_HEAD.test(b.text);
    if (inSource) {
      // Keep onward links to our own practice, drop the curriculum boilerplate.
      if (b.type === 'p' && b.text.includes('](/')) { const t = clean(b.text); if (t) out.push({ ...b, text: t }); }
      return;
    }
    if (b.type === 'p' || b.type === 'callout') {
      if (i === 0 && b.text === post.desc) return;
      const t = clean(b.text);
      if (t) out.push({ ...b, text: t });
      return;
    }
    out.push(b);
  });
  // Drop any heading left with nothing under it.
  return out.filter((b, i) => !(b.type === 'h2' && (i === out.length - 1 || out[i + 1].type === 'h2')));
}

function sections(post: BlogPost | undefined, headings: string[]): BlockType[] {
  const out: BlockType[] = [];
  let take = false;
  for (const b of post?.content ?? []) {
    if (b.type === 'h2') take = headings.includes(b.text);
    if (take) out.push(b);
  }
  return out;
}

const PATHS = Object.entries(MERGED).sort((a, b) => b[0].length - a[0].length);
const unlink = (t: string) => GONE.reduce((s, slug) => s.replace(new RegExp(`\\[([^\\]]+)\\]\\(/blog/${slug}[^)]*\\)`, 'g'), '$1'), t);
const relink = (t: string) => unlink(PATHS.reduce((s, [slug, to]) => s.split(`/blog/${slug}`).join(to), t));
function relinkBlock(b: BlockType): BlockType {
  if (b.type === 'question') return b;
  if ('text' in b) return { ...b, text: relink(b.text) };
  if ('items' in b) return { ...b, items: b.items.map(relink) };
  if (b.type === 'table') return { ...b, headers: b.headers.map(relink), rows: b.rows.map((r) => r.map(relink)) };
  return b;
}

// A merge can leave a paragraph that only points at the page it is on.
const pointsHere = (b: BlockType, slug: string) => b.type === 'p' && b.text.length < 260 && b.text.includes(`](/blog/${slug})`);

export function applyBlogCleanup20261230(posts: BlogPost[]): BlogPost[] {
  const bySlug = new Map(posts.map((x) => [x.slug, x]));
  const removed = new Set([...GONE, ...Object.keys(MERGED)]);
  return posts.filter((x) => !removed.has(x.slug)).map((original) => {
    const slug = original.slug;
    const rewrite = REWRITES[slug];
    if (rewrite) return { ...original, ...rewrite, updatedAt: '2026-12-30', content: rewrite.content.map(relinkBlock) };
    const cut = new Set(CUT[slug] ?? []);
    let skipping = false;
    let content = tidy(original).filter((b) => {
      if (b.type === 'h2') skipping = cut.has(b.text);
      return !skipping;
    });
    let touched = false;
    const open = OPEN[slug];
    if (open) { content = [...open.blocks, ...content.slice(open.drop)]; touched = true; }
    for (const [from, headings] of KEEP[slug] ?? []) {
      const extra = sections(bySlug.get(from), headings);
      const at = content.findIndex((b) => b.type === 'h2' && /^(Sources|Official sources)/.test(b.text));
      const i = at === -1 ? content.length : at;
      content = [...content.slice(0, i), ...extra, ...content.slice(i)];
      touched = true;
    }
    const extra = EXTRA.filter(([slugs]) => slugs.includes(slug)).map(([, text]) => p(text));
    if (extra.length) content = [...content.slice(0, 1), ...extra, ...content.slice(1)];
    const self = new RegExp(`\\[([^\\]]+)\\]\\(/blog/${slug}[^)]*\\)`, 'g');
    content = content.map(relinkBlock).filter((b) => !pointsHere(b, slug)).map((b) => (b.type === 'p' ? { ...b, text: b.text.replace(self, '$1') } : b));
    return { ...original, ...HEADS[slug], ...(touched ? { updatedAt: '2026-12-30' } : {}), content };
  });
}
