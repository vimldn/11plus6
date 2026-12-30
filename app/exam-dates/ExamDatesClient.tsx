import Link from 'next/link';
import { SiteNav } from '@/components/SiteNav';
import { SiteFooter } from '@/components/SiteFooter';
import { Calendar, ChevronRight } from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

type Certainty = 'confirmed' | 'provisional' | 'pattern';

interface DateEntry {
  date: string;
  event: string;
  certainty: Certainty;
}

interface SchoolGroup {
  id: string;
  name: string;
  schools: string[];
  examFormat: string;
  region: string;
  accent: string; // single Tailwind colour name e.g. 'indigo'
  entryYear: '2026' | '2027';
  dates: DateEntry[];
  officialUrl: string;
  note?: string;
}

// ─── 2027 Entry (current cycle) ───────────────────────────────────────────────

const GROUPS_2027_ENTRY: SchoolGroup[] = [
  {
    id: 'qe-barnet-2027',
    name: "Queen Elizabeth's School (QE Barnet)",
    schools: ["Queen Elizabeth's School (Barnet)"],
    examFormat: 'English and Maths multiple-choice papers (one round)',
    region: 'London', accent: 'indigo', entryYear: '2027',
    dates: [
      { date: 'May 2026',     event: 'Registration expected to open',   certainty: 'pattern' },
      { date: '8 Jul 2026',   event: 'Registration closes (noon)',       certainty: 'confirmed' },
      { date: '16–17 Sep 2026', event: 'Entrance test (one allocated day)', certainty: 'confirmed' },
      { date: '31 Oct 2026',  event: 'CAF deadline (Barnet residents)',                    certainty: 'confirmed' },
      { date: '1 Mar 2027',   event: 'National Offers Day',             certainty: 'confirmed' },
    ],
    officialUrl: 'https://www.qebarnet.co.uk/admissions-information/admissions/',
  },
  {
    id: 'henrietta-barnett-2027',
    name: "The Henrietta Barnett School",
    schools: ['The Henrietta Barnett School'],
    examFormat: 'GL Assessment (2-stage)',
    region: 'London', accent: 'rose', entryYear: '2027',
    dates: [
      { date: '1 Jul 2026',      event: 'Registration deadline (5pm)',                     certainty: 'confirmed' },
      { date: '30 Jun 2026',     event: 'Open Day (Year 5: book from 3 Jun 2026)',        certainty: 'confirmed' },
      { date: '2–4 Sep 2026',    event: 'Round 1 entrance exam',                           certainty: 'confirmed' },
      { date: '28 Sep 2026',     event: 'Round 1 results; top 300 to Round 2',             certainty: 'confirmed' },
      { date: '5 Oct 2026',      event: 'Round 2 exam',                                    certainty: 'confirmed' },
      { date: '31 Oct 2026',     event: 'CAF deadline (Barnet residents)',                                    certainty: 'confirmed' },
      { date: '1 Mar 2027',      event: 'National Offers Day',                             certainty: 'confirmed' },
    ],
    officialUrl: 'https://www.hbschool.org.uk/admissions/',
  },
  {
    id: 'sutton-set-2027',
    name: "Sutton Grammar Schools (SET)",
    schools: ["Wilson's School", "Sutton Grammar School", "Wallington County Grammar School", "Nonsuch High School for Girls", "Wallington High School for Girls"],
    examFormat: "Sutton SET + Stage 2",
    region: 'London', accent: 'violet', entryYear: '2027',
    dates: [
      { date: '1 May 2026', event: 'SET registration opens', certainty: 'confirmed' },
      { date: '31 Jul 2026', event: 'SET registration closes at midnight (access requests: 12 June)', certainty: 'confirmed' },
      { date: '15 Sep 2026',  event: 'Selective Eligibility Test (SET)',      certainty: 'confirmed' },
      { date: '26 Sep 2026', event: 'Girls: shared second-stage exam', certainty: 'confirmed' },
      { date: '3 Oct 2026', event: 'Boys: shared second-stage exam', certainty: 'confirmed' },
      { date: '10 Oct 2026', event: 'Wilson’s only: optional Music and Sport aptitude assessments', certainty: 'confirmed' },
      { date: '31 Oct 2026',  event: 'CAF deadline',                         certainty: 'confirmed' },
      { date: '1 Mar 2027',   event: 'National Offers Day',                  certainty: 'confirmed' },
    ],
    officialUrl: 'https://www.wilsons.school/admissions-faqs/',
    note: 'One SET registration covers the participating grammar schools and Greenshaw High School. Academic Stage 2 tests are English and Maths; Wilson’s optional aptitude assessments are separate.',
  },
  {
    id: 'tiffin-2027',
    name: 'Tiffin School: September 2027 entry',
    schools: ['Tiffin School'],
    examFormat: 'Two-stage entrance test',
    region: 'London', accent: 'emerald', entryYear: '2027',
    dates: [
      { date: '5 Jun 2026', event: 'Registration opened', certainty: 'confirmed' },
      { date: '1 / 2 Sep 2026', event: 'Past registration deadline: school page conflicts; see note', certainty: 'provisional' },
      { date: '2 Oct 2026', event: 'Stage 1 test', certainty: 'confirmed' },
      { date: '16 Oct 2026', event: 'Stage 2 invitations', certainty: 'confirmed' },
      { date: '31 Oct 2026', event: 'Local authority application (CAF) deadline', certainty: 'confirmed' },
      { date: '12 Nov 2026', event: 'Stage 2 test for invited candidates', certainty: 'confirmed' },
      { date: 'Early Mar 2027', event: 'Offers: window listed by school', certainty: 'confirmed' },
    ],
    officialUrl: 'https://www.tiffinschool.co.uk/admissions/year-7-admissions/',
    note: 'Checked 11 November 2026. These are 2026 tests for 2027 entry. The school introduction gives 1 September at noon for registration; its key-dates table gives 2 September at noon. Both dates have passed. Ask the school about any individual application; do not use this historical deadline for 2027 tests.',
  },
  {
    id: 'tiffin-girls-2027',
    name: 'The Tiffin Girls’ School: September 2027 entry',
    schools: ['The Tiffin Girls’ School'],
    examFormat: 'Two-stage entrance test',
    region: 'London', accent: 'emerald', entryYear: '2027',
    dates: [
      { date: '2 Jun 2026', event: 'Registration opened', certainty: 'confirmed' },
      { date: '1 Sep 2026', event: 'Registration and supplementary paperwork deadline: noon', certainty: 'confirmed' },
      { date: '1–2 Oct 2026', event: 'Stage 1 tests across two days', certainty: 'confirmed' },
      { date: 'Around 14 Oct 2026', event: 'Stage 2 invitations', certainty: 'provisional' },
      { date: '31 Oct 2026', event: 'Local authority application (CAF) deadline', certainty: 'confirmed' },
      { date: '7 Nov 2026', event: 'Stage 2 test for invited candidates', certainty: 'confirmed' },
      { date: '1 Mar 2027', event: 'Local authority offers in the evening', certainty: 'confirmed' },
    ],
    officialUrl: 'https://www.tiffingirls.org/admissions/year-7/',
    note: 'Checked 11 November 2026. This is a separate school with its own timetable. Registration has closed and both tests were scheduled in 2026. These dates do not confirm the timetable for tests taken in 2027.',
  },
  {
    id: 'st-olaves-2027',
    name: "St Olave's: September 2027 entry",
    schools: ["St Olave's Grammar School"],
    examFormat: 'School SET and Stage 2',
    region: 'London', accent: 'amber', entryYear: '2027',
    dates: [
      { date: '18 Sep 2026', event: 'Stage 1 Selective Entrance Test', certainty: 'confirmed' },
      { date: 'Mid-Oct 2026', event: 'Stage 1 outcome before half term', certainty: 'provisional' },
      { date: '13 Nov 2026', event: 'Stage 2 for invited candidates', certainty: 'confirmed' },
      { date: '1 Mar 2027', event: 'National Offer Day', certainty: 'confirmed' },
    ],
    officialUrl: 'https://saintolaves.net/4205/key-dates-1',
    note: 'Checked 12 November 2026. These tests are taken in 2026 for autumn 2027 entry. Newstead Wood is a different school with a separate admissions process; this card does not cover its timetable.',
  },
  {
    id: 'latymer-2027',
    name: 'The Latymer School (Edmonton): September 2027 entry',
    schools: ['The Latymer School'],
    examFormat: 'GL maths and verbal reasoning; school-set English',
    region: 'London', accent: 'sky', entryYear: '2027',
    dates: [
      { date: '17 Mar–2 Jun 2026', event: 'Registration window (closed)', certainty: 'confirmed' },
      { date: '3, 4 or 5 Sep 2026', event: 'One allocated test day; all papers in that sitting', certainty: 'confirmed' },
      { date: 'Before end Sep 2026', event: 'Maths and verbal reasoning results', certainty: 'confirmed' },
      { date: 'Before end Oct 2026', event: 'Results including English for qualifying candidates', certainty: 'confirmed' },
    ],
    officialUrl: 'https://www.latymer.co.uk/2027admissionsyear7',
    note: 'Checked 17 November 2026 against the school’s September 2027-entry policy. These are historical 2026 tests, not the proposed 2027 assessment. Successive marking stages are not separate test appointments. School registration and the home local authority application are separate steps.',
  },
  {
    id: 'redbridge-2027',
    name: 'Redbridge Grammar Schools',
    schools: ['Ilford County High School for Boys', 'Woodford County High School for Girls'],
    examFormat: "GL Assessment",
    region: 'London', accent: 'cyan', entryYear: '2027',
    dates: [
      { date: '30 Apr 2026',   event: 'Open Evenings for both schools',    certainty: 'confirmed' },
      { date: '1 May 2026',    event: 'Registration opens',                certainty: 'confirmed' },
      { date: '15 Jun 2026',   event: 'Registration closes (5pm)',         certainty: 'confirmed' },
      { date: '18 Sep 2026',   event: '11+ test day',                      certainty: 'confirmed' },
      { date: 'Mid-Oct 2026',  event: 'Results emailed to parents',        certainty: 'confirmed' },
      { date: '31 Oct 2026',   event: 'School application deadline (now past)',                      certainty: 'confirmed' },
      { date: '1 Mar 2027',    event: 'National Offers Day',               certainty: 'confirmed' },
    ],
    officialUrl: 'https://www.redbridge.gov.uk/schools/school-admissions/redbridge-11-plus/',
    note: 'Checked 19 November 2026. This card records the 2026 test for September 2027 entry, not tests taken in 2027. Test registration did not replace the separate school application. The council’s admissions arrangements give 31 October 2026 as that application deadline.',
  },
  {
    id: 'trafford-2027',
    name: 'Trafford Grammar Schools',
    schools: ['Altrincham Grammar School for Boys', 'Altrincham Grammar School for Girls', 'Sale Grammar School', 'Stretford Grammar School', 'Urmston Grammar School'],
    examFormat: 'GL Assessment (2027 entry)',
    region: 'Manchester', accent: 'fuchsia', entryYear: '2027',
    dates: [
      { date: '23 Apr 2026',  event: 'Registration opens (noon)',       certainty: 'confirmed' },
      { date: '19 Jun 2026',  event: 'Registration closes (noon)',      certainty: 'confirmed' },
      { date: '14 Sep 2026',  event: 'Trafford 11+ test day',           certainty: 'confirmed' },
      { date: 'Oct 2026',      event: 'Results issued to parents',       certainty: 'pattern' },
      { date: '31 Oct 2026',   event: 'CAF deadline (Trafford LA)',      certainty: 'confirmed' },
      { date: '1 Mar 2027',    event: 'National Offers Day',             certainty: 'confirmed' },
    ],
    officialUrl: 'https://aggs.bright-futures.co.uk/admissions/september-2027-entry/',
    note: 'One registration covers these five consortium schools. GL applies to 2027 entry. FSCE begins with 2028 entry (test in September 2027); from 2029 entry the test moves to the latter part of the summer term of Year 5. Loreto has a separate admissions process.',
  },
  {
    id: 'king-edward-birmingham-2027',
    name: 'King Edward VI Schools (Birmingham)',
    schools: ['King Edward VI Handsworth', 'King Edward VI Aston', 'King Edward VI Camp Hill (Boys & Girls)', 'King Edward VI Five Ways'],
    examFormat: 'GL Assessment (West Midlands shared test)',
    region: 'Birmingham', accent: 'orange', entryYear: '2027',
    dates: [
      { date: '26 Jun 2026',  event: 'Registration closes (4pm)',                   certainty: 'confirmed' },
      { date: '12 Sep 2026',  event: 'Birmingham grammar entrance test',            certainty: 'confirmed' },
      { date: '31 Oct 2026',  event: 'CAF deadline (Birmingham LA)',                certainty: 'confirmed' },
      { date: '1 Mar 2027',   event: 'National Offers Day',                         certainty: 'confirmed' },
    ],
    officialUrl: 'https://kingedwardvifoundation.co.uk/the-test/',
    note: 'These grammar schools use the shared West Midlands test. KEHS is an independent school with a separate English and Mathematics entrance exam; it is not part of this test group.',
  },
  {
    id: 'reading-school-2027',
    name: 'Reading School',
    schools: ['Reading School'],
    examFormat: 'FSCE: broad KS2 application and creativity',
    region: 'Reading', accent: 'lime', entryYear: '2027',
    dates: [
      { date: '17 May 2026', event: 'Registration closes at midnight', certainty: 'confirmed' },
      { date: '15 Jul 2026', event: 'Entrance test: SEN applicants', certainty: 'confirmed' },
      { date: '16 Jul 2026', event: 'Entrance test: in-catchment day and boarding applicants', certainty: 'confirmed' },
      { date: '25 Sep 2026', event: 'Entrance test: out-of-catchment day applicants', certainty: 'confirmed' },
      { date: 'Mid-Oct 2026', event: 'Results available online', certainty: 'confirmed' },
      { date: '31 Oct 2026', event: 'CAF deadline', certainty: 'confirmed' },
      { date: '1 Mar 2027', event: 'National Offers Day', certainty: 'confirmed' },
    ],
    officialUrl: 'https://www.reading-school.co.uk/page/?pid=116',
    note: 'Reading School has its own FSCE route. Kendrick and the Slough Consortium have separate tests and registration processes. Optional sporting aptitude assessment: 12 July 2026.',
  },
  {
    id: 'kendrick-2027',
    name: 'Kendrick School',
    schools: ['Kendrick School'],
    examFormat: 'GL Assessment: English, Maths, verbal and non-verbal reasoning',
    region: 'Reading', accent: 'lime', entryYear: '2027',
    dates: [
      { date: '1 May 2026', event: 'Registration opens', certainty: 'confirmed' },
      { date: '1 Jul 2026', event: 'Registration closes at midnight', certainty: 'confirmed' },
      { date: '18 Sep 2026', event: 'Admission test: designated-area candidates', certainty: 'confirmed' },
    ],
    officialUrl: 'https://www.kendrick.reading.sch.uk/page/?pid=72&title=Admission+into+Year+7+in+September+2027',
    note: 'Two papers of approximately one hour; no creative-writing component. Outside-designated-area candidates have a later test date communicated by the school. This is not the Reading School or Slough test.',
  },
  {
    id: 'slough-consortium-2027',
    name: 'Slough Consortium of Grammar Schools',
    schools: ['Upton Court Grammar School', 'Herschel Grammar School', 'Langley Grammar School', "St Bernard's Catholic Grammar School"],
    examFormat: 'GL Assessment: shared Slough Consortium test',
    region: 'Reading', accent: 'lime', entryYear: '2027',
    dates: [
      { date: '19 Sep 2026', event: 'Slough Consortium 11+ examination', certainty: 'confirmed' },
      { date: '31 Oct 2026', event: 'CAF deadline for Slough residents', certainty: 'confirmed' },
    ],
    officialUrl: 'https://www.lgs.slough.sch.uk/page/?pid=195&title=Admission+to+Year+7+-+September+2027',
    note: 'Two papers cover English, Maths, verbal and non-verbal reasoning. These four schools share a test; scores are not shared with schools outside this consortium. Check the official key-dates document for registration and results arrangements.',
  },
  {
    id: 'colchester-2027',
    name: 'Colchester Royal Grammar School',
    schools: ['Colchester Royal Grammar School'],
    examFormat: 'CSSE (Essex shared process)',
    region: 'Essex', accent: 'teal', entryYear: '2027',
    dates: [
      { date: '12 May 2026',     event: 'Registration opens (Essex shared)',  certainty: 'confirmed' },
      { date: '19 Jun 2026',     event: 'Registration closes',               certainty: 'confirmed' },
      { date: '19 Sep 2026',     event: 'Essex 11+ test day',                certainty: 'confirmed' },
      { date: '12 Oct 2026',     event: 'Results issued',                    certainty: 'confirmed' },
      { date: '31 Oct 2026',  event: 'CAF deadline',                      certainty: 'confirmed' },
      { date: '1 Mar 2027',   event: 'National Offers Day',               certainty: 'confirmed' },
    ],
    officialUrl: 'https://csse.org.uk/examination/',
    note: 'Checked 20 November 2026 against the CSSE 2027-entry guide. These registration and test dates are historical 2026 dates, not the timetable for tests taken in 2027.',
  },
  {
    id: 'gloucestershire-2027',
    name: "Pate's & Gloucestershire Grammar Schools",
    schools: ["Pate's Grammar School", 'Plus 6 other Gloucestershire grammar schools'],
    examFormat: "GL Assessment (single test)",
    region: 'Cheltenham', accent: 'green', entryYear: '2027',
    dates: [
      { date: '18 May 2026',    event: 'Registration opens',                    certainty: 'confirmed' },
      { date: '26 Jun 2026',    event: 'Registration closes',                   certainty: 'confirmed' },
      { date: '7 Sep 2026',     event: 'Test centre info sent to parents',      certainty: 'confirmed' },
      { date: '12 Sep 2026',    event: 'Gloucestershire Grammar Entrance Test', certainty: 'confirmed' },
      { date: 'Mid-Oct 2026',   event: 'Results sent to parents',               certainty: 'confirmed' },
      { date: '31 Oct 2026',    event: 'CAF deadline',                           certainty: 'confirmed' },
      { date: '1 Mar 2027',     event: 'National Offers Day',                   certainty: 'confirmed' },
    ],
    officialUrl: 'https://www.gloucestershire.gov.uk/schooladmissions/grammar-schools/',
    note: "One registration covers all seven Gloucestershire grammar schools.",
  },
  {
    id: 'hch-2027',
    name: 'Hampton Court House',
    schools: ['Hampton Court House (Year 7/8)'],
    examFormat: 'School-set assessment + interview',
    region: 'London', accent: 'purple', entryYear: '2027',
    dates: [
      { date: 'Autumn 2026',      event: 'Registration and assessments open', certainty: 'pattern' },
      { date: 'Oct–Nov 2026',     event: 'Entrance assessments',              certainty: 'pattern' },
      { date: 'Dec 2026–Jan 2027',event: 'Offers',                            certainty: 'pattern' },
    ],
    officialUrl: 'https://www.hamptoncourthouse.co.uk/admissions',
  },
];

// ─── Regions ──────────────────────────────────────────────────────────────────


// ─── Page ─────────────────────────────────────────────────────────────────────

const TESTS_2027 = [
  { name: 'Lincolnshire (14 schools)', href: '/blog/lincolnshire-11-plus-guide-2027', registration: '6 January to 31 March 2027', test: 'September 2027, to be confirmed', note: 'Two reasoning tests, a week apart. Caistor runs its own' },
  { name: 'Gloucestershire (seven schools)', href: '/blog/gloucestershire-11-plus-guide-2027', registration: '8 February to 19 March 2027, noon to noon', test: '3 July 2027', note: 'In Year 5. New FSCE papers' },
  { name: 'Reading School', href: '/schools/reading-school', registration: 'Mid-March to 16 May 2027', test: '15 July 2027 (catchment and boarding)', note: 'Special needs 16 July. Outside catchment online, 24 September' },
  { name: 'Sutton schools (SET)', href: '/schools/sutton-grammar', registration: '1 May to 31 July 2027', test: '14 September 2027 (expected)', note: 'Boys’ second stage expected 2 October 2027' },
  { name: 'St Olave’s', href: '/schools/st-olaves', registration: '7 June, 9am, to 28 June 2027, midday', test: '17 September 2027', note: 'Second stage 12 November 2027' },
  { name: 'Tiffin School', href: '/schools/tiffin', registration: 'To be confirmed', test: 'To be confirmed', note: 'Results mid-October, second stage mid-November 2027' },
  { name: 'Kent Test', href: '/blog/kent-test-2027-guide', registration: 'To be confirmed. Last cycle: 1 June to 1 July', test: 'September 2027', note: 'Test date due to be announced in March. New provider: Quest' },
  { name: 'Buckinghamshire', href: '/blog/buckinghamshire-11-plus-guide-2027', registration: 'Expected May to June 2027', test: 'September 2027, to be confirmed', note: 'Children at Buckinghamshire state primaries are entered automatically' },
  { name: 'CSSE (Essex and Southend)', href: '/blog/csse-11-plus-essex-guide-2027', registration: 'Opens May 2027', test: 'September 2027, to be confirmed', note: 'Full dates due by Easter 2027' },
  { name: 'Birmingham and West Midlands', href: '/blog/birmingham-west-midlands-11-plus-guide-2027', registration: 'Expected May to June 2027', test: 'September 2027, to be confirmed', note: 'Shared GL test. Three schools leave it this year' },
  { name: 'Warwickshire (six schools)', href: '/blog/warwickshire-11-plus-guide-2027', registration: '7 May to 30 June 2027', test: 'September 2027, to be confirmed', note: 'Shares the Birmingham test' },
  { name: 'Medway Test', href: '/blog/medway-test-guide-2027', registration: 'To be confirmed. Last cycle: 18 May to 12 June', test: 'September 2027', note: 'Separate from the Kent Test' },
  { name: 'Wirral (four schools)', href: '/blog/wirral-11-plus-guide-2027', registration: '1 to 31 May 2027', test: 'September 2027, to be confirmed', note: 'Quest papers. Two Catholic schools test separately' },
  { name: 'Redbridge (Ilford and Woodford)', href: '/blog/redbridge-11-plus-guide-2027', registration: 'To be confirmed. Last cycle: 1 May to 15 June', test: 'September 2027, to be confirmed', note: 'GL papers. Catchment comes before score' },
  { name: 'Lancashire (four schools)', href: '/blog/lancashire-11-plus-guide-2027', registration: 'To be confirmed. Last cycle: April or June to early September', test: 'Late September 2027, to be confirmed', note: 'Each school has its own form' },
  { name: 'Yorkshire (six schools)', href: '/blog/yorkshire-11-plus-guide-2027', registration: 'To be confirmed. Last cycle closed between 22 June and 31 August', test: 'September 2027, to be confirmed', note: 'Five separate tests' },
  { name: 'Shropshire and Wolverhampton (three schools)', href: '/blog/fsce-11-plus-guide-2027', registration: 'To be confirmed', test: 'September 2027', note: 'New FSCE test, separate from Birmingham' },
  { name: 'Slough consortium', href: '/blog/quest-11-plus-guide-2027', registration: 'Opens May 2027', test: 'September 2027', note: 'New provider: Quest. Results mid-October' },
  { name: 'Dorset consortium', href: '/blog/quest-11-plus-guide-2027', registration: 'Opens April 2027', test: 'September 2027', note: 'New provider: Quest. No non-verbal reasoning' },
  { name: 'The Latymer School', href: '/schools/latymer', registration: 'March to June 2027, days to be confirmed', test: 'September 2027', note: 'Move to Quest proposed. Decision due by 28 February' },
  { name: 'Wandsworth Year 6 Test', href: '/blog/wandsworth-test-guide-2027', registration: 'To be confirmed. Last cycle closed 3 September', test: 'To be confirmed, likely late September', note: 'Four schools, verbal and non-verbal reasoning' },
  { name: 'Trafford (five schools)', href: '/schools/altrincham-girls', registration: 'To be confirmed', test: 'September 2027', note: 'New FSCE papers, no reasoning tests' },
  { name: 'Westminster Under School', href: '/schools/westminster', registration: 'Open until 30 September 2027', test: 'ISEB November 2027, papers January 2028', note: 'Interviews February 2028' },
  { name: 'St Paul’s (Prep, 11+)', href: '/schools/st-pauls', registration: 'ISEB registration from July 2027', test: 'ISEB in Year 6, then December papers', note: 'Interviews follow a few weeks later' },
  { name: 'Dulwich College', href: '/schools/dulwich-college', registration: 'Opens April 2027', test: 'To be confirmed. Last cycle: 4 December 2026', note: 'Open event booking also opens in April 2027' },
];

const EXTRA_NOTES: { id: string; title: string; body: React.ReactNode }[] = [
  { id: 'st-olaves-2028', title: 'St Olave’s', body: <>Register from 7 June 2027 at 9am to 28 June at midday. Stage 1 is on 17 September and Stage 2 on 12 November 2027. Stage 2 falls after the council form is due, so list the school before you know the final result. <a className="underline" href="https://saintolaves.net/4205/key-dates-1">School dates</a></> },
  { id: 'csse-2027-tests', title: 'Essex and Southend (CSSE)', body: <>Registration opens in May 2027. The <a className="underline" href="https://csse.org.uk/">consortium</a> says full dates will be out by Easter 2027.</> },
  { id: 'latymer-2027-tests', title: 'The Latymer School', body: <>The school has proposed a new Quest test in maths and English. It will decide by 28 February 2027. Its open afternoon is on 29 April 2027. <a className="underline" href="https://www.latymer.co.uk/2028admissionsyear7">School consultation</a></> },
  { id: 'newstead-2027-tests', title: 'Newstead Wood', body: <>Registration opens in the summer term and the test is in September. Exact days are not out yet. The Year 7 open morning is on 26 June 2027. <a className="underline" href="https://www.newsteadwood.co.uk/admissions/open-events">School open events</a></> },
  { id: 'redbridge-2027-tests', title: 'Redbridge (Ilford and Woodford)', body: <>Dates for 2027 are not out yet. Last cycle, registration ran from 1 May to 15 June and the test was on 18 September. See our <Link className="underline" href="/blog/redbridge-11-plus-guide-2027">Redbridge guide</Link>. <a className="underline" href="https://www.redbridge.gov.uk/schools/school-admissions/redbridge-11-plus/">Council page</a></> },
  { id: 'tests-in-2027', title: 'Tiffin School and Tiffin Girls’', body: <>These are two schools with two registrations. Tiffin School lists Stage 2 for mid-November 2027. Tiffin Girls’ has not published its 2027 dates yet. See our <Link className="underline" href="/schools/tiffin">Tiffin</Link> and <Link className="underline" href="/schools/tiffin-girls">Tiffin Girls’</Link> guides.</> },
];

const FAQS: [string, string][] = [
  ['When is the 11 Plus in 2027?', 'Most grammar schools test in September 2027. Gloucestershire tests on 3 July and Reading School on 15 July. Some schools with a second stage finish in October or November.'],
  ['What year is my child in when they take it?', 'Usually the first weeks of Year 6. For a July test, they are still in Year 5. A child in Year 5 now will sit the 2027 tests and start Year 7 in September 2028.'],
  ['When do I register for the 11 Plus?', 'For most areas, between April and July 2027. Two are much earlier. Lincolnshire runs from 6 January to 31 March, and Gloucestershire from 8 February to 19 March.'],
  ['When do 11 Plus results come out?', 'For September tests, usually by mid-October. That gives you about two weeks before the council form is due on 31 October.'],
  ['What happens if I miss the registration deadline?', 'Contact the school or council the same day. Some run a late test, often for families who have just moved. Late applicants may only be considered after everyone else.'],
];

export default function ExamDatesClient() {
  return (
    <>
      <SiteNav />
      <main id="main-content" className="bg-white min-h-screen">
        <section className="index-masthead pt-14 pb-12 px-6 border-b border-slate-200">
          <div className="max-w-6xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-xs font-black uppercase tracking-widest mb-6 border border-indigo-200">
              <Calendar size={12} /> Key dates
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mb-4">11 Plus exam dates 2027</h1>
            <p className="text-lg text-slate-700 max-w-2xl leading-relaxed">
              Most 11 Plus tests are in September 2027, and most registration opens between April and June. Lincolnshire is the first to open, on 6 January, and Gloucestershire is the first to test, on 3 July. These dates are for children in Year 5 now, who start Year 7 in September 2028.
            </p>
            <p className="mt-4 text-slate-700">Find your area below, then start with our <Link className="font-semibold underline underline-offset-4" href="/papers">free 11 Plus practice papers</Link> or check <Link className="font-semibold underline underline-offset-4" href="/blog/how-different-are-11-plus-exams-by-region">which test your area uses</Link>.</p>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-10" aria-labelledby="tests-2027-table">
          <h2 id="tests-2027-table" className="text-2xl font-bold">11 Plus test and registration dates by area</h2>
          <p className="mt-4 max-w-3xl leading-relaxed">Where a date says “to be confirmed”, the school or council has not published it yet. We checked these dates in November and December 2026.</p>
          <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead className="bg-slate-100"><tr>{['Area or school', 'Registration', 'Test', 'Good to know'].map(h => <th key={h} scope="col" className="px-4 py-3 font-bold">{h}</th>)}</tr></thead>
              <tbody>{TESTS_2027.map(row => <tr key={row.name} className="border-t border-slate-200 align-top">
                <th scope="row" className="px-4 py-3 font-semibold"><Link className="underline underline-offset-4" href={row.href}>{row.name}</Link></th>
                <td className="px-4 py-3">{row.registration}</td><td className="px-4 py-3">{row.test}</td><td className="px-4 py-3">{row.note}</td></tr>)}</tbody>
            </table>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-6" aria-labelledby="year-planner">
          <h2 id="year-planner" className="text-2xl font-bold">Your 11 Plus year, month by month</h2>
          <ol className="mt-5 max-w-3xl space-y-3 leading-relaxed">
            {[
              ['January to March 2027', 'Choose schools and check their distance rules. Lincolnshire registration runs from 6 January to 31 March, and Gloucestershire from 8 February to 19 March.'],
              ['April to July 2027', 'Register. Most areas are open now, and each test needs its own form. Go to open days.'],
              ['July 2027', 'Gloucestershire tests on 3 July. Reading School tests on 15 July.'],
              ['September 2027', 'Most tests take place in the first three weeks of term. Council applications open.'],
              ['Mid-October 2027', 'Results arrive for most areas.'],
              ['31 October 2027', 'Last day to send your council’s secondary school form. Registering for a test does not do this for you.'],
              ['1 March 2028', 'School places are offered.'],
            ].map(([when, what]) => <li key={when} className="border-l-4 border-emerald-700 pl-4"><strong>{when}.</strong> {what}</li>)}
          </ol>
          <p className="mt-5">More detail: <Link className="underline underline-offset-4" href="/blog/when-do-you-apply-for-grammar-school-places">when to apply for grammar school</Link> and <Link className="underline underline-offset-4" href="/blog/how-to-register-my-child-for-the-11-plus">how to register for the 11 Plus</Link>.</p>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-6" aria-labelledby="area-notes">
          <h2 id="area-notes" className="text-2xl font-bold">Schools with more than one date to watch</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {EXTRA_NOTES.map(n => <div key={n.id} id={n.id} className="scroll-mt-24 rounded-xl border border-slate-200 p-5"><h3 className="font-bold text-slate-900">{n.title}</h3><p className="mt-2 leading-relaxed text-slate-700">{n.body}</p></div>)}
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-6" aria-labelledby="last-cycle">
          <h2 id="last-cycle" className="text-2xl font-bold">Dates from the last tests, as a guide</h2>
          <p className="mt-4 max-w-3xl leading-relaxed">These tests were in 2026 and are over. Many areas keep a similar pattern, so they help you guess when things will open. Do not book anything around them. If your child sat a test in 2026, school places are offered on 1 March 2027.</p>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {GROUPS_2027_ENTRY.map(group => (
              <details key={group.id} className="rounded-xl border border-slate-200 bg-white p-4">
                <summary className="cursor-pointer font-semibold text-slate-900">{group.name.replace(': September 2027 entry', '')}</summary>
                <ul className="mt-3 space-y-1.5 text-sm leading-6 text-slate-700">
                  {group.dates.filter(d => !/CAF|National Offers? Day|Local authority|School application/i.test(d.event)).map((d, i) => <li key={i}><strong>{d.date}:</strong> {d.event}</li>)}
                </ul>
                <a className="mt-3 inline-block text-sm font-semibold underline underline-offset-4" href={group.officialUrl} target="_blank" rel="noopener noreferrer">Official page</a>
              </details>
            ))}
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-8" aria-labelledby="date-questions">
          <h2 id="date-questions" className="text-2xl font-bold">Common questions about 11 Plus dates</h2>
          <div className="mt-4 max-w-3xl">{FAQS.map(([q, a]) => <div key={q} className="border-t border-slate-200 py-5"><h3 className="text-lg font-bold text-slate-900">{q}</h3><p className="mt-2 leading-relaxed text-slate-700">{a}</p></div>)}</div>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">Schools and councils can change dates, so check their page before you act.</p>
        </section>

        <section className="bg-indigo-50 border-t border-indigo-100 py-14 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-black text-slate-900 mb-3">Know your date? Start with one paper</h2>
            <p className="text-slate-700 mb-6">Every paper is free and comes with worked answers.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/papers" className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-black bg-indigo-600 text-white hover:bg-indigo-700 transition-colors">Free practice papers <ChevronRight size={18} /></Link>
              <Link href="/schools" className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-black bg-white text-slate-700 border border-slate-200 hover:border-slate-300 transition-colors">Browse school guides</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
