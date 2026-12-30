import type { SchoolGuide } from './schoolGuides20261230';

// The last eight school guides, 30 December 2026. Dates were read on each school's own admissions pages,
// except where a source line says otherwise.

const LAST = 'Last cycle, for September 2027 entry';
const NEXT = 'For September 2028 entry';
const TBC = 'To be confirmed';

const ISEB_PREP = {
  heading: 'Preparing for the ISEB pre-test',
  paragraphs: ['The ISEB pre-test is four online tests: English, maths, verbal reasoning and non-verbal reasoning. Questions get harder or easier as your child answers, so meeting some they cannot do is normal. One sitting counts for every school that asks for it. Our [ISEB pre-test guide](/blog/iseb-pre-test-guide) has the timings.'],
  bullets: ['English and maths: secure Year 5 topics with our [maths](/papers/maths) and [English papers](/papers/english).', 'Reasoning: short, regular practice in [verbal](/subjects/verbal-reasoning) and [non-verbal](/subjects/non-verbal-reasoning).', 'Interview: talk about books, news and hobbies at home. See our [interview questions](/blog/11-plus-interview-questions).'],
};
const QUEST_PREP = (paragraph: string) => ({
  heading: 'How to prepare',
  paragraphs: [paragraph],
  bullets: ['Maths: [multi-step problems](/blog/11-plus-multi-step-word-problems) and [ratio](/subjects/maths/ratio-sharing).', 'English: [finding details](/subjects/english/comprehension-retrieval), then [inference](/subjects/english/comprehension-inference).', 'Writing: one timed piece a week from our [creative writing topics](/blog/11-plus-creative-writing-topics).'],
});

export const SCHOOL_GUIDES_C: Record<string, SchoolGuide> = {
  'lady-eleanor-holles': {
    title: 'Lady Eleanor Holles (LEH) 11+: Tests, Dates and Places',
    description: 'Lady Eleanor Holles School 11+: the ISEB pre-test, a problem-solving exam, about 80 places for new girls, and the full timetable from the last cycle.',
    intro: 'Lady Eleanor Holles is a private girls’ school in Hampton with about 120 Year 7 places. Roughly two thirds go to girls joining from other schools. Every girl sits two tests in November: the ISEB pre-test, then LEH’s own problem-solving exam.',
    format: 'ISEB pre-test and LEH’s own problem-solving exam, then an interview',
    facts: [['Year 7 places', 'About 120'], ['For girls from other schools', 'About two thirds, or around 80'], ['Test 1', 'ISEB pre-test, online: English, maths, verbal and non-verbal reasoning'], ['Test 2', 'LEH problem-solving exam: word and logic problems, with some maths and English'], ['Academic scholarships', 'Every girl who sits the tests is considered']],
    dates: [
      { caption: LAST, rows: [['Application deadline', '3 November 2026, midday'], ['ISEB pre-test', '17, 18 and 19 November 2026'], ['Problem-solving exam', '29 November 2026'], ['Test results', 'Mid-December 2026'], ['Interviews and music auditions', '26, 27 and 29 January 2027'], ['Offers', 'By 12 February 2027'], ['Accept by', 'Early March 2027']] },
      { caption: NEXT, rows: [['All dates', `${TBC}. Expect an early November deadline and tests later that month`]] },
    ],
    sections: [
      { heading: 'What is the problem-solving exam?', paragraphs: ['It is the part that sets LEH apart. Girls get unfamiliar word and logic puzzles, along with some maths and English. There is no topic list to learn, so practise explaining how you reached an answer, and get used to trying a second method when the first one fails.'], bullets: ['Try [working backwards](/blog/11-plus-working-backwards) and [listing every possibility](/blog/11-plus-systematic-listing).', 'Use [Venn and Carroll diagrams](/blog/11-plus-venn-carroll-diagrams) for sorting information.', 'Do puzzles together out loud, so the thinking is heard.'] },
      { heading: 'When should you apply?', paragraphs: ['By the first days of November in Year 6. The first test is only two weeks after the deadline, so do not leave preparation until the form is in.'] },
      ISEB_PREP,
      { heading: 'Are there sport or drama scholarships?', paragraphs: ['Not in the senior school. LEH offers music scholarships by audition, which you have to ask for on the application form, and bursaries for families who need help with fees.'] },
    ],
    sources: [{ label: 'Lady Eleanor Holles School: 11+ entry procedure', href: 'https://lehs.org.uk/admissions/entry-procedure/11-plus-entry-procedure/' }],
  },
  'oxford-high': {
    title: 'Oxford High School 11+: Admission Day, Dates and Entry',
    description: 'Oxford High School GDST 11+: how the November admission day works, the application deadline, when offers are sent and how to prepare your daughter.',
    intro: 'Oxford High is a private girls’ school in Oxford, part of the Girls’ Day School Trust. Girls spend a day at the school in November of Year 6, with lessons, tests and a meeting with the Head.',
    format: 'A day at the school: tests, taster lessons and a meeting with the Head',
    facts: [['Entry', 'Girls, Year 7'], ['The day', 'Taster lessons, entrance tests and time with other girls'], ['Interview', 'A meeting with the Head about interests and hopes'], ['Results', 'By letter in December'], ['Places', 'The school does not publish a number on its admissions page']],
    dates: [
      { caption: LAST, rows: [['Application deadline', '8 November 2026'], ['Admission day', '20 November 2026'], ['Offers', 'December 2026'], ['New joiners’ day', 'June 2027']] },
      { caption: NEXT, rows: [['All dates', `${TBC}. The deadline has been in early November`]] },
    ],
    sections: [
      { heading: 'What happens on the admission day?', paragraphs: ['Your daughter joins lessons with other applicants, sits the tests and meets the Head. The page does not list the papers, so ask the admissions team what they cover before you buy any practice books.', 'Because the day is a mix of work and meeting people, rest matters as much as revision. Keep the evening before free.'] },
      { heading: 'Offers come early', paragraphs: ['Families hear in December, about two months before many London private schools. If you are also applying elsewhere, ask how long you have to decide.'] },
      { heading: 'How to prepare', paragraphs: ['Without a published paper list, stick to the basics that every 11+ test uses.'], bullets: ['Maths and English: our free [practice papers](/papers) show which topics need work.', 'Reasoning: a few [verbal](/subjects/verbal-reasoning) and [non-verbal](/subjects/non-verbal-reasoning) questions, so the style is familiar.', 'Meeting the Head: read our [interview questions](/blog/11-plus-interview-questions) and chat through a few.'] },
      { heading: 'Also looking at boys’ or mixed schools in Oxford?', paragraphs: ['[Magdalen College School](/schools/mcs-oxford) tests in January, so a family applying to both will have dates two months apart.'] },
    ],
    sources: [{ label: 'Oxford High School: senior admissions', href: 'https://oxfordhigh.gdst.net/admissions/apply/senior-admissions/' }],
  },
  'brighton-college': {
    title: 'Brighton College 11+: Pre-Test, Orientation Day and Dates',
    description: 'Brighton College 11+ entry: the ISEB pre-test, the January orientation day with written papers and an interview, plus deadlines and scholarships.',
    intro: 'Brighton College is a mixed private school in Brighton with day and boarding places. Children applying for Year 7 sit the ISEB pre-test. Those invited back spend a day at the school in early January, with written papers and an interview.',
    format: 'ISEB pre-test, then an orientation day with English and maths papers and an interview',
    facts: [['Entry', 'Girls and boys, Year 7'], ['Stage 1', 'ISEB pre-test: English, maths, verbal and non-verbal reasoning'], ['Stage 2', 'Orientation day: activities, written English and maths, and an interview'], ['Academic scholarship', 'Everyone at the orientation day is considered'], ['Pass mark', 'Not published']],
    dates: [
      { caption: LAST, rows: [['Scholarship application deadline', '16 November 2026'], ['Orientation day', 'Early January 2027'], ['Offers', 'By the end of January 2027']] },
      { caption: NEXT, rows: [['Application deadline', 'Usually the middle of November of Year 6'], ['If you live overseas', 'Usually the start of September of Year 6'], ['Orientation day', 'Early January 2028, day to be confirmed']] },
    ],
    sections: [
      { heading: 'When should you apply?', paragraphs: ['By the middle of November in Year 6. If you miss it, contact admissions, because the school says it can look at later applications. Families living abroad have a much earlier deadline, at the beginning of September.'] },
      ISEB_PREP,
      { heading: 'Do not stop after the pre-test', paragraphs: ['The orientation day has written English and maths papers, and there are only a few weeks between the two. The pre-test is multiple choice, so written answers can get rusty. Keep one short writing task and one page of maths with full working going each week in December.'] },
    ],
    sources: [{ label: 'Brighton College: how to apply', href: 'https://www.brightoncollege.org.uk/college/join/how-to-apply' }, { label: 'Brighton College: 11+ scholarships for 2027', href: 'https://www.brightoncollege.org.uk/file/65/1723020355/brighton-college-scholarship-brochure-11-plus-2027.pdf' }],
  },
  'cls-boys': {
    title: 'City of London School 11+: Online Test, Writing and Dates',
    description: 'City of London School 11+ for boys: a 105-minute online test, a 30-minute story, interviews in January and the timetable from the last cycle.',
    intro: 'City of London School is a private boys’ school by the Thames near St Paul’s. Boys take a 105-minute online test and write a short story on the same day in late November. Those who do well are interviewed in January.',
    format: 'Online test in six parts, a 30-minute story, then an interview',
    facts: [['Online test', '105 minutes on a school computer'], ['Written task', 'A short story from a prompt, 30 minutes, usually by hand'], ['Interview', '15 to 20 minutes, plus a group activity'], ['Not allowed', 'Calculators, dictionaries and phones'], ['Help with fees', 'Bursaries can cover up to 100% of fees, based on income']],
    dates: [
      { caption: LAST, rows: [['Open events', '22 and 24 September 2026'], ['Registration deadline', '2 November 2026'], ['Tests', '27 November 2026'], ['Interviews', 'January 2027'], ['Offers', 'Mid-February 2027'], ['Accept by', 'Early March 2027']] },
      { caption: NEXT, rows: [['All dates', `${TBC}. Expect a deadline in early November`]] },
    ],
    sections: [
      { heading: 'What is in the 105-minute test?', paragraphs: ['Six short parts. Maths, verbal reasoning and non-verbal reasoning adapt, so questions get harder or easier as your son answers. The other three are the same for everyone.'], bullets: ['Maths: 20 minutes', 'English: 30 minutes', 'Non-verbal reasoning: 10 minutes', 'Verbal reasoning: 10 minutes', 'Puzzles and problem solving: 15 minutes', 'Creative comprehension: 20 minutes, using sources such as pictures or short clips'] },
      { heading: 'How is the story marked?', paragraphs: ['On ideas, vocabulary and accuracy. The prompt has nothing to do with the online test. Thirty minutes is short, so practise planning in three minutes and [ending well](/blog/11-plus-story-endings).'] },
      { heading: 'Is there a sample paper?', paragraphs: ['The school does not publish its own. It links to a free Quest familiarisation test that shows the style of the questions.'] },
      QUEST_PREP('The parts are short, so moving on from a hard question matters. The school says boys do not need a tutor, and that the skills come from the National Curriculum.'),
      { heading: 'Not the same as the girls’ school', paragraphs: ['[City of London School for Girls](/schools/colsg-girls) is a separate school in the Barbican with its own form and tests.'] },
    ],
    sources: [{ label: 'City of London School: 11+ entry', href: 'https://www.cityoflondonschool.org.uk/apply/11-entry' }],
  },
  'colsg-girls': {
    title: 'City of London School for Girls 11+: Two Stages and Dates',
    description: 'City of London School for Girls 11+: an online reasoning test in November, written papers in January, sample papers and the dates to plan around.',
    intro: 'City of London School for Girls is a private girls’ school in the Barbican. There are two stages: an online test in November, then written English and maths papers and an interview in January for girls who do well.',
    format: 'Online reasoning test, then English and maths papers and an interview',
    facts: [['Stage 1', 'About an hour online: number, verbal and non-verbal reasoning (Cambridge Select Insight, once called CEM)'], ['Stage 2', 'English and maths papers'], ['Interview', 'In January, looking for interest and ideas'], ['Sample papers', 'English and maths, free on the school’s website'], ['Fees', '£10,611 a term including VAT in 2026/27, lunches not included']],
    dates: [
      { caption: LAST, rows: [['Registration closed', '30 October 2026'], ['Stage 1', '13 to 18 November 2026'], ['Stage 2', '6 January 2027'], ['Interviews', '11 to 21 January 2027'], ['Offers', 'February 2027']] },
      { caption: NEXT, rows: [['Registration', `${TBC}. Usually closes at the end of October`], ['Stage 2', '7 January 2028'], ['Other dates', TBC]] },
    ],
    sections: [
      { heading: 'When should you register?', paragraphs: ['Before October half term in Year 6. The last deadline was 30 October, a few days earlier than many London private schools.'] },
      { heading: 'Can you prepare for the online test?', paragraphs: ['The school says it is designed so that tutoring makes little difference, and it asks parents not to overdo it. The sensible middle ground is to try the free familiarisation test, so that the screen and timer are not a surprise.'], bullets: ['Short sets of [verbal](/subjects/verbal-reasoning) and [non-verbal reasoning](/subjects/non-verbal-reasoning).', 'Quick [mental maths](/blog/how-to-improve-11-plus-mental-maths).', 'Wide reading, which helps vocabulary more than word lists do.'] },
      { heading: 'Getting ready for the January papers', paragraphs: ['Download the school’s own English and maths samples. Expect reading with written answers and maths with working. Practise [using evidence](/subjects/english/using-evidence) and [multi-step problems](/blog/11-plus-multi-step-word-problems) before Christmas, then ease off.'] },
      { heading: 'What are interviewers looking for?', paragraphs: ['Mostly curiosity. The school suggests practising how to explain an idea with reasons. Our [interview questions](/blog/11-plus-interview-questions) are good for the car or the dinner table.'] },
    ],
    sources: [{ label: 'City of London School for Girls: admissions FAQs', href: 'https://clsg.org.uk/admissions/faqs/' }, { label: 'City of London School for Girls: fees', href: 'https://clsg.org.uk/admissions/fees/' }, { label: 'Leading Tuition: CLSG dates quoted from the school’s 11+ page', href: 'https://www.leadingtuition.co.uk/11-plus/from-overseas/london-independent-schools/city-of-london-school-for-girls/' }],
  },
  'mcs-oxford': {
    title: 'Magdalen College School Oxford 11+: Tests and Dates 2027',
    description: 'Magdalen College School Oxford 11+: online tests and a 45-minute writing paper on one Saturday in January, plus the interview, fees and key dates.',
    intro: 'Magdalen College School is a private day school in Oxford. All the 11+ tests are on one Saturday in January of Year 6: two online sessions and a handwritten story or description. Interviews follow about ten days later.',
    format: 'Two online test sessions and a 45-minute writing paper, then an interview',
    facts: [['Online tests', '115 minutes in total'], ['Writing', '45 minutes, by hand'], ['Interview', 'About 30 minutes, for children picked after the tests'], ['Registration fee', '£180, or £300 from overseas. Free if your child gets pupil premium'], ['Scholarships', 'Considered automatically, with no extra form']],
    dates: [
      { caption: LAST, rows: [['Registration deadline', '31 October 2026'], ['Bursary deadline', '6 November 2026'], ['Tests', '16 January 2027'], ['Interviews', '26 or 27 January 2027'], ['Results', '4 February 2027'], ['Accept by', '1 March 2027']] },
      { caption: NEXT, rows: [['Registration deadline', '31 October 2027, as in earlier years'], ['Tests', 'January 2028, day to be confirmed']] },
    ],
    sections: [
      { heading: 'What happens on test day?', paragraphs: ['There are three sessions, so plan for several hours at the school.'], bullets: ['Session 1, online: maths 30 minutes, non-verbal reasoning 10 minutes, verbal reasoning 10 minutes. These adapt to your child’s answers.', 'Session 2, by hand: creative writing, 45 minutes.', 'Session 3, online: English 30 minutes, puzzles and problem solving 15 minutes, creative comprehension 20 minutes.'] },
      { heading: 'What is the interview like?', paragraphs: ['Friendly, but there is something to prepare. Children bring an object or photo to talk about, read a short passage or poem aloud, and may get a few quick maths questions. Let your child choose the object. They will talk better about a muddy football boot they love than a certificate they do not.'] },
      { heading: 'Is there official practice?', paragraphs: ['Yes. The school links to a free online taster test and a sample writing paper. Try both once, so that nothing on the day looks new.'] },
      QUEST_PREP('Forty-five minutes is long for an 11+ writing task. Practise planning first, then leave five minutes at the end to check.'),
      { heading: 'Can girls apply?', paragraphs: ['Ask the admissions team before you register. The school is becoming co-educational in stages, and the 11+ page does not say which year groups are open to girls.'] },
    ],
    sources: [{ label: 'Magdalen College School: entry at 11+', href: 'https://www.mcsoxford.org/admissions/entry-at-11/' }],
  },
  'wycombe-abbey': {
    title: 'Wycombe Abbey 11+: June Deadline, Tests and Dates',
    description: 'Wycombe Abbey 11+: registration closes on 1 June in Year 5, then the ISEB pre-test and a November assessment day with English and maths papers.',
    intro: 'Wycombe Abbey is a private girls’ boarding school in High Wycombe, with a small number of day places. You have to register by 1 June of Year 5, five months before most private schools close. The tests are in November.',
    format: 'ISEB pre-test, then an assessment day with English and maths papers and an interview',
    facts: [['Registration', 'By 1 June in the year before entry'], ['Registration fee', '£420, not refundable'], ['Papers', 'English and maths, one hour each'], ['Assessment day', 'An interview and small group activities'], ['Day places', 'Limited each year']],
    dates: [
      { caption: LAST, rows: [['Registration closed', '1 June 2026'], ['Assessment day', '19 November 2026'], ['ISEB pre-test', 'By 1 December 2026'], ['Offers', 'Before Christmas 2026'], ['Scholarship exams', '28 January 2027'], ['Accept by', 'Early March 2027']] },
      { caption: NEXT, rows: [['Registration closes', '1 June 2027'], ['Tests', 'November 2027, days to be confirmed']] },
    ],
    sections: [
      { heading: 'The deadline that catches people out', paragraphs: ['If your daughter is in Year 5 now, you have until 1 June 2027. Visit in the spring term. By the time autumn open days come round at other schools, this list is closed.'] },
      { heading: 'How do the stages fit together?', paragraphs: ['Girls sit the ISEB pre-test and spend a day at the school in the same month. Offers come out in December. Some girls who have an offer are then invited back in January for scholarship exams, which are harder than the entrance papers.'] },
      ISEB_PREP,
      { heading: 'Is boarding right for your daughter?', paragraphs: ['Most girls here board, so think about the week as well as the exam. Ask about weekends, phones and how new girls settle in. Let her talk to current pupils without you if you can.'] },
    ],
    sources: [{ label: 'Wycombe Abbey: registration and entry process', href: 'https://www.wycombeabbey.com/registration-form/' }],
  },
  'hch-year7-8': {
    title: 'Hampton Court House Year 7 Entry: Tests and Dates',
    description: 'Hampton Court House 11+: online English and maths tests in early January, a group interview, the application deadline and how to prepare for Year 7.',
    intro: 'Hampton Court House is a small mixed private school on the edge of Bushy Park, near East Molesey. Children applying for Year 7 take online English and maths tests in early January, then come back for an interview.',
    format: 'Online English and maths tests, then an interview',
    facts: [['Tests', 'English and maths, online (Quest)'], ['Interview', 'A group interview later in January'], ['Registration fee', '£180'], ['You will also need', 'Your child’s passport and a recent school report'], ['Overseas families', 'The test can be taken at your child’s own school']],
    dates: [
      { caption: LAST, rows: [['Application deadline', '13 November 2026'], ['Year 7 tests', '6 and 7 January 2027'], ['Group interviews', '26 to 28 January 2027']] },
      { caption: NEXT, rows: [['Year 7 open morning', '26 February 2027, 9.30am to 11.30am'], ['Tests', 'January 2028, days to be confirmed']] },
    ],
    sections: [
      { heading: 'How is this different from a grammar school test?', paragraphs: ['There is no reasoning paper listed. The tests cover English and maths, and the school also looks at reports and meets your child. If your child is also trying for [Tiffin](/schools/tiffin) or [Tiffin Girls’](/schools/tiffin-girls), English and maths work counts for all of them.'] },
      { heading: 'Not the same as Hampton School', paragraphs: ['Hampton School is a larger boys’ school close by, with its own November exam. The names are easy to mix up on forms.'] },
      { heading: 'How to prepare', paragraphs: ['Get used to reading questions on a screen, and to working out sums on paper beside it.'], bullets: ['Try one of our [online mock exams](/mock-exams) to practise with a timer.', 'Fill gaps with [maths](/papers/maths) and [English papers](/papers/english).', 'Talk through a few [interview questions](/blog/11-plus-interview-questions). In a group, listening well counts too.'] },
      { heading: 'When should you visit?', paragraphs: ['The Year 7 open morning is on 26 February 2027. For a small school, a visit tells you more than a results table.'] },
    ],
    sources: [{ label: 'Hampton Court House: admissions', href: 'https://www.hamptoncourthouse.co.uk/admissions/' }],
  },
};
