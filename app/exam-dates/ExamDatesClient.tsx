'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SiteNav } from '@/components/SiteNav';
import { SiteFooter } from '@/components/SiteFooter';
import {
  Calendar, Clock, AlertCircle, CheckCircle, ChevronRight,
  ExternalLink, Info, ChevronDown, Search, X, MapPin,
} from 'lucide-react';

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

// ─── Helpers ─────────────────────────────────────────────────────────────────

function accentClasses(accent: string) {
  const map: Record<string, { border: string; tag: string; dot: string }> = {
    indigo: { border: 'border-indigo-300', tag: 'bg-indigo-100 text-indigo-700', dot: 'bg-indigo-500' },
    rose:   { border: 'border-rose-300',   tag: 'bg-rose-100 text-rose-700',     dot: 'bg-rose-500'   },
    violet: { border: 'border-violet-300', tag: 'bg-violet-100 text-violet-700', dot: 'bg-violet-500' },
    emerald:{ border: 'border-emerald-300',tag: 'bg-emerald-100 text-emerald-700',dot: 'bg-emerald-500'},
    amber:  { border: 'border-amber-300',  tag: 'bg-amber-100 text-amber-700',   dot: 'bg-amber-500'  },
    sky:    { border: 'border-sky-300',    tag: 'bg-sky-100 text-sky-700',       dot: 'bg-sky-500'    },
    cyan:   { border: 'border-cyan-300',   tag: 'bg-cyan-100 text-cyan-700',     dot: 'bg-cyan-500'   },
    fuchsia:{ border: 'border-fuchsia-300',tag: 'bg-fuchsia-100 text-fuchsia-700',dot:'bg-fuchsia-500' },
    pink:   { border: 'border-pink-300',   tag: 'bg-pink-100 text-pink-700',     dot: 'bg-pink-500'   },
    orange: { border: 'border-orange-300', tag: 'bg-orange-100 text-orange-700', dot: 'bg-orange-500' },
    lime:   { border: 'border-lime-300',   tag: 'bg-lime-100 text-lime-700',     dot: 'bg-lime-500'   },
    teal:   { border: 'border-teal-300',   tag: 'bg-teal-100 text-teal-700',     dot: 'bg-teal-500'   },
    green:  { border: 'border-green-300',  tag: 'bg-green-100 text-green-700',   dot: 'bg-green-500'  },
    blue:   { border: 'border-blue-300',   tag: 'bg-blue-100 text-blue-700',     dot: 'bg-blue-500'   },
    yellow: { border: 'border-yellow-300', tag: 'bg-yellow-100 text-yellow-700', dot: 'bg-yellow-500' },
    slate:  { border: 'border-slate-300',  tag: 'bg-slate-100 text-slate-600',   dot: 'bg-slate-400'  },
    purple: { border: 'border-purple-300', tag: 'bg-purple-100 text-purple-700', dot: 'bg-purple-500' },
  };
  return map[accent] ?? map['slate'];
}

// ─── 2026 Entry (archived) ────────────────────────────────────────────────────

const GROUPS_2026_ENTRY: SchoolGroup[] = [
  {
    id: 'qe-barnet-2026',
    name: "Queen Elizabeth's School (QE Barnet)",
    schools: ["Queen Elizabeth's School (Barnet)"],
    examFormat: 'GL Assessment (2-stage)',
    region: 'London', accent: 'indigo', entryYear: '2026',
    dates: [
      { date: '1 May 2025',            event: 'Registration opens',                certainty: 'confirmed' },
      { date: '11 July 2025',          event: 'Registration closes (noon)',         certainty: 'confirmed' },
      { date: '17–18 Sep 2025',        event: 'Stage 1 entrance exams',            certainty: 'confirmed' },
      { date: 'Early Oct 2025',        event: 'Stage 1 results issued',            certainty: 'confirmed' },
      { date: '31 Oct 2025',           event: 'CAF deadline',                      certainty: 'confirmed' },
      { date: '2 Mar 2026',            event: 'National Offers Day',               certainty: 'confirmed' },
    ],
    officialUrl: 'https://www.qebarnet.co.uk/admissions-information/admissions/',
  },
  {
    id: 'henrietta-barnett-2026',
    name: "The Henrietta Barnett School",
    schools: ['The Henrietta Barnett School'],
    examFormat: 'GL Assessment (2-stage)',
    region: 'London', accent: 'rose', entryYear: '2026',
    dates: [
      { date: '1 Apr 2025',      event: 'Registration opens',                          certainty: 'confirmed' },
      { date: '11 Jul 2025',     event: 'Registration closes (5pm)',                    certainty: 'confirmed' },
      { date: 'Early Sep 2025',  event: 'Round 1 exam (GL Assessment)',                 certainty: 'confirmed' },
      { date: 'Late Sep 2025',   event: 'Round 1 results; top 300 to Round 2',          certainty: 'confirmed' },
      { date: '6 Oct 2025',      event: 'Round 2 exam (Maths & English)',               certainty: 'confirmed' },
      { date: '31 Oct 2025',     event: 'CAF deadline',                                 certainty: 'confirmed' },
      { date: '2 Mar 2026',      event: 'National Offers Day',                          certainty: 'confirmed' },
    ],
    officialUrl: 'https://www.hbschool.org.uk/admissions/',
    note: 'Round 2 past papers are not released publicly.',
  },
  {
    id: 'sutton-set-2026',
    name: "Sutton Grammar Schools (SET)",
    schools: ["Wilson's School", "Sutton Grammar School", "Wallington County Grammar School", "Nonsuch High School for Girls", "Wallington High School for Girls"],
    examFormat: "Sutton Selective Eligibility Test (SET) + Stage 2",
    region: 'London', accent: 'violet', entryYear: '2026',
    dates: [
      { date: '1 May 2025',        event: 'SET registration opens',                certainty: 'confirmed' },
      { date: '1 Aug 2025',        event: 'SET registration closes (midnight)',     certainty: 'confirmed' },
      { date: '15 Sep 2025',       event: 'Selective Eligibility Test (SET)',       certainty: 'confirmed' },
      { date: '3 Oct 2025',        event: "Stage 2 exams",                          certainty: 'confirmed' },
      { date: '31 Oct 2025',       event: 'CAF deadline',                           certainty: 'confirmed' },
      { date: '2 Mar 2026',        event: 'National Offers Day',                    certainty: 'confirmed' },
    ],
    officialUrl: 'https://www.suttongrammar.sutton.sch.uk/admissions/selective-eligibility-test-examination/',
    note: 'One SET registration covers all five Sutton grammar schools.',
  },
  {
    id: 'tiffin-2026',
    name: 'Tiffin School & Tiffin Girls',
    schools: ["Tiffin School", "Tiffin Girls' School"],
    examFormat: "School own papers (2-stage)",
    region: 'London', accent: 'emerald', entryYear: '2026',
    dates: [
      { date: '3–4 Jun 2025',    event: 'Stage 1 registration opens',             certainty: 'confirmed' },
      { date: '1–3 Sep 2025',    event: 'Stage 1 registration closes',            certainty: 'confirmed' },
      { date: '2–3 Oct 2025',    event: 'Stage 1 exams',                          certainty: 'confirmed' },
      { date: '15 Oct 2025',     event: 'Stage 1 results; shortlist to Stage 2',  certainty: 'confirmed' },
      { date: 'Nov 2025',        event: 'Stage 2 exams',                          certainty: 'confirmed' },
      { date: '31 Oct 2025',     event: 'CAF deadline',                           certainty: 'confirmed' },
      { date: '2 Mar 2026',      event: 'National Offers Day',                    certainty: 'confirmed' },
    ],
    officialUrl: 'https://www.tiffinschool.co.uk/admissions/year-7-admissions/',
  },
  {
    id: 'st-olaves-2026',
    name: "St Olave's & Newstead Wood",
    schools: ["St Olave's Grammar School", "Newstead Wood School"],
    examFormat: "SET + Stage 2 / GL Assessment (2-stage)",
    region: 'London', accent: 'amber', entryYear: '2026',
    dates: [
      { date: '9 Jul 2025',       event: "St Olave's registration closes",        certainty: 'confirmed' },
      { date: '19 Sep 2025',      event: "St Olave's Stage 1 exam",               certainty: 'confirmed' },
      { date: '14 Nov 2025',      event: "St Olave's Stage 2 exam",               certainty: 'confirmed' },
      { date: '31 Oct 2025',      event: 'CAF deadline',                          certainty: 'confirmed' },
      { date: '2 Mar 2026',       event: 'National Offers Day',                   certainty: 'confirmed' },
    ],
    officialUrl: 'https://www.saintolaves.net/admissions',
  },
];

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
    id: 'withington-mgsc-2027',
    name: 'Withington Girls & Manchester Grammar',
    schools: ["Withington Girls' School", 'Manchester Grammar School'],
    examFormat: 'School-set papers (independent)',
    region: 'Manchester', accent: 'pink', entryYear: '2027',
    dates: [
      { date: 'Autumn 2026',     event: 'Registration and assessments open',           certainty: 'pattern' },
      { date: 'Oct–Nov 2026',    event: 'Entrance exams (Maths, English, Reasoning)',  certainty: 'pattern' },
      { date: 'Nov–Dec 2026',    event: 'Interviews (shortlisted candidates)',          certainty: 'pattern' },
      { date: 'Jan 2027',        event: 'Offers sent',                                  certainty: 'pattern' },
    ],
    officialUrl: 'https://www.wgs.org/admissions',
    note: "MGS and WGS are independent schools: check each school's admissions page for exact dates.",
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
    id: 'oxford-independent-2027',
    name: 'Oxford Independent Schools',
    schools: ['Magdalen College School (Oxford)', 'Oxford High School (GDST)'],
    examFormat: 'School-set papers + interview',
    region: 'Oxford', accent: 'blue', entryYear: '2027',
    dates: [
      { date: 'Sep–Oct 2026',   event: 'Registration and assessments open',          certainty: 'pattern' },
      { date: 'Oct–Nov 2026',   event: 'Entrance exams (Maths, English, Reasoning)', certainty: 'pattern' },
      { date: 'Nov–Dec 2026',   event: 'Interviews (shortlisted candidates)',         certainty: 'pattern' },
      { date: 'Jan 2027',       event: 'Offers sent',                                 certainty: 'pattern' },
    ],
    officialUrl: 'https://www.mcsoxford.org/admissions',
    note: "Check each school's admissions page for exact dates.",
  },
  {
    id: 'guildford-high-2027',
    name: 'Guildford High School',
    schools: ['Guildford High School'],
    examFormat: 'School-set papers (independent)',
    region: 'Guildford', accent: 'yellow', entryYear: '2027',
    dates: [
      { date: 'Sep–Oct 2026',  event: 'Registration opens',                    certainty: 'pattern' },
      { date: 'Oct 2026',      event: 'Entrance assessments (Maths & English)', certainty: 'pattern' },
      { date: 'Nov 2026',      event: 'Interviews for shortlisted candidates',  certainty: 'pattern' },
      { date: 'Dec 2026',      event: 'Offers sent',                            certainty: 'pattern' },
    ],
    officialUrl: 'https://www.guildfordhigh.surrey.sch.uk/admissions',
  },
  {
    id: 'london-top-independents-2027',
    name: 'Top London Independent Schools',
    schools: ["St Paul's Girls' School", "St Paul's School", "North London Collegiate School", "King's College School (Wimbledon)", "City of London School", "City of London School for Girls", "Westminster School", "Haberdashers' Boys' School", "Haberdashers' Girls' School", "Highgate School", "Latymer Upper School", "James Allen's Girls' School", "Dulwich College", "Alleyn's School", "South Hampstead High School", "Notting Hill and Ealing High School", "Wimbledon High School", "Whitgift School", "Emanuel School", "Surbiton High School", "Lady Eleanor Holles School", "Godolphin and Latymer School"],
    examFormat: 'School-set papers + interview (some via ISEB Pre-Test)',
    region: 'London', accent: 'slate', entryYear: '2027',
    dates: [
      { date: 'Sep–Oct 2026',    event: 'Registration opens for most schools',         certainty: 'pattern' },
      { date: 'Oct 2026',        event: 'ISEB Pre-Test (for schools that use it)',     certainty: 'pattern' },
      { date: 'Oct–Nov 2026',    event: 'Entrance exams (Maths, English, Reasoning)',  certainty: 'pattern' },
      { date: 'Nov–Dec 2026',    event: 'Interviews (shortlisted candidates)',          certainty: 'pattern' },
      { date: 'Jan 2027',        event: 'Offers sent to successful candidates',         certainty: 'pattern' },
      { date: 'Feb–Mar 2027',    event: 'Bursary / scholarship assessments',           certainty: 'pattern' },
    ],
    officialUrl: 'https://www.spgs.org/admissions',
    note: "Each school has its own registration timeline. Some use ISEB Pre-Test; others set their own papers. Always check the individual school's admissions page. Popular schools fill quickly, register early.",
  },
  {
    id: 'boarding-national-2027',
    name: 'Leading Boarding Schools',
    schools: ['Eton College', 'Harrow School', 'Wycombe Abbey', 'Tonbridge School', 'Sevenoaks School', 'Brighton College'],
    examFormat: 'Pre-test + Common Entrance / school-set papers',
    region: 'National', accent: 'indigo', entryYear: '2027',
    dates: [
      { date: 'Year 6 (age 10–11)', event: 'Register for Year 9 entry (2 years ahead)',     certainty: 'pattern' },
      { date: 'Autumn 2026',        event: 'Pre-test assessments (ISEB or school-set)',      certainty: 'pattern' },
      { date: 'Nov–Dec 2026',       event: 'Interviews (shortlisted candidates)',             certainty: 'pattern' },
      { date: 'Jan 2027',           event: 'Conditional offers (pending Common Entrance)',   certainty: 'pattern' },
    ],
    officialUrl: 'https://www.etoncollege.com/admissions',
    note: 'Most leading boarding schools admit at 13+ (Year 9) via Common Entrance, with registration 2 years in advance. Eton and Harrow are highly oversubscribed, register by age 10. Brighton College and Sevenoaks also offer 11+ entry.',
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

const REGIONS = ['All', 'London', 'Manchester', 'Birmingham', 'Reading', 'Essex', 'Cheltenham', 'Oxford', 'Guildford', 'National'];

// ─── Page ─────────────────────────────────────────────────────────────────────

const TESTS_2027 = [
  { name: 'Gloucestershire (seven schools)', href: '/blog/gloucestershire-11-plus-guide-2027', registration: '8 February to 19 March 2027, noon to noon', test: '3 July 2027', note: 'In Year 5. New FSCE papers' },
  { name: 'Reading School', href: '/schools/reading-school', registration: 'Mid-March to 16 May 2027', test: '15 July 2027 (catchment and boarding)', note: 'Special needs 16 July. Outside catchment online, 24 September' },
  { name: 'Sutton schools (SET)', href: '/schools/sutton-grammar', registration: '1 May to 31 July 2027', test: '14 September 2027 (expected)', note: 'Boys’ second stage expected 2 October 2027' },
  { name: 'St Olave’s', href: '/schools/st-olaves', registration: '7 June, 9am, to 28 June 2027, midday', test: '17 September 2027', note: 'Second stage 12 November 2027' },
  { name: 'Tiffin School', href: '/schools/tiffin', registration: 'To be confirmed', test: 'To be confirmed', note: 'Results mid-October, second stage mid-November 2027' },
  { name: 'Kent Test', href: '/blog/kent-test-2027-guide', registration: 'To be confirmed. Last cycle: 1 June to 1 July', test: 'September 2027', note: 'Test date due to be announced in March. New provider: Quest' },
  { name: 'Buckinghamshire', href: '/blog/buckinghamshire-11-plus-guide-2027', registration: 'Expected May to June 2027', test: 'September 2027, to be confirmed', note: 'Children at Buckinghamshire state primaries are entered automatically' },
  { name: 'CSSE (Essex and Southend)', href: '/blog/csse-11-plus-essex-guide-2027', registration: 'Opens May 2027', test: 'September 2027, to be confirmed', note: 'Full dates due by Easter 2027' },
  { name: 'Birmingham and West Midlands', href: '/blog/birmingham-west-midlands-11-plus-guide-2027', registration: 'Expected May to June 2027', test: 'September 2027, to be confirmed', note: 'Shared GL test. Three schools leave it this year' },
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

export default function ExamDatesClient() {
  const [show2026, setShow2026] = useState(false);
  const [activeRegion, setActiveRegion] = useState('All');
  const [search, setSearch] = useState('');


  const filtered2027 = GROUPS_2027_ENTRY.filter((g) => {
    const matchRegion = activeRegion === 'All' || g.region === activeRegion;
    const q = search.toLowerCase();
    const matchSearch = !q || g.name.toLowerCase().includes(q) || g.schools.some((s) => s.toLowerCase().includes(q));
    return matchRegion && matchSearch;
  });

  return (
    <>
      <SiteNav />

      <main id="main-content" className="bg-white min-h-screen">

        {/* ── Hero ── */}
        <section className="index-masthead pt-14 pb-12 px-6 border-b border-slate-200">
          <div className="max-w-6xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-xs font-black uppercase tracking-widest mb-6 border border-indigo-200">
              <Calendar size={12} /> Key Dates
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mb-4">
              11+ Exam Dates: Test Year and Entry Year
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl leading-relaxed mb-6">
              Registration deadlines, test dates and results timelines for grammar and independent school entrance exams across England.
              <strong className="text-slate-700">Tests in 2027, for September 2028 entry,</strong> come first. The cards further down cover September 2027 entry, where most tests have already been taken. Dated source checks below cover selected schools, including Redbridge on 19 November 2026 and Latymer on 17 November 2026. Other calendar groups have not all been rechecked; confirm their current arrangements with the named authority.
            </p>
            <div className="flex flex-wrap gap-4">
              {[
                { color: 'bg-emerald-500', label: 'Officially confirmed by school or authority' },
                { color: 'bg-amber-400',   label: 'Provisional / partially confirmed' },
                { color: 'bg-slate-300',   label: 'Expected based on annual pattern: verify with school' },
              ].map((l) => (
                <div key={l.label} className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${l.color}`} />
                  <span className="text-xs text-slate-500">{l.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-8" aria-labelledby="tests-2027-table">
          <h2 id="tests-2027-table" className="text-2xl font-bold">11 Plus dates for tests in 2027 (September 2028 entry)</h2>
          <p className="mt-4 max-w-3xl leading-relaxed">For children in Year 5 now. Many areas have not set exact days yet, so this table shows what each one has said so far and when to look again. Checked 30 December 2026 unless the row links to an earlier check.</p>
          <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead className="bg-slate-100"><tr>{['Area or school', 'Registration', 'Test', 'Good to know'].map(h => <th key={h} scope="col" className="px-4 py-3 font-bold">{h}</th>)}</tr></thead>
              <tbody>{TESTS_2027.map(row => <tr key={row.name} className="border-t border-slate-200 align-top">
                <th scope="row" className="px-4 py-3 font-semibold"><Link className="underline underline-offset-4" href={row.href}>{row.name}</Link></th>
                <td className="px-4 py-3">{row.registration}</td><td className="px-4 py-3">{row.test}</td><td className="px-4 py-3">{row.note}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="mt-4 max-w-3xl leading-relaxed"><strong>Two dates that apply to every state school in England:</strong> send your council’s secondary application by 31 October 2027, and expect an offer on 1 March 2028. Registering for a test does not do this for you.</p>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-8" aria-labelledby="csse-2027-tests">
          <h2 id="csse-2027-tests" className="text-2xl font-bold">CSSE: May 2027 registration for September 2028 entry</h2>
          <p className="mt-4 leading-relaxed">The <a className="underline" href="https://csse.org.uk/">consortium’s current notice</a> gives May 2027 for registration opening and says detailed dates will be available by Easter 2027. Exact registration and test days remain unconfirmed here. The Colchester card below instead records the past 2026 cycle from the <a className="underline" href="https://csse.org.uk/storage/2026/03/CSSE-Information-Guide-2027-Entry.pdf">September 2027-entry guide</a>.</p>
          <p className="mt-4 leading-relaxed">Read our <Link className="underline" href="/schools/colchester-rgs">Colchester Royal Grammar School assessment and preparation guide</Link> for official familiarisation and relevant English and maths practice. Registering for a test does not submit a school-place application. Sources checked 20 November 2026.</p>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-8" aria-labelledby="redbridge-2027-tests">
          <h2 id="redbridge-2027-tests" className="text-2xl font-bold">Redbridge: distinguish 2027 tests from September 2027 entry</h2>
          <p className="mt-4 leading-relaxed">Preparing for a test taken in 2027 means planning for September 2028 entry. The <a className="underline" href="https://www.redbridge.gov.uk/schools/school-admissions/redbridge-11-plus/">council’s current 11 plus page</a> still gives the previous cycle: registration from 1 May to 15 June 2026 at 5pm, and a test on 18 September 2026 for September 2027 entry. Exact 2027 registration and test dates, and the format for that cohort, remain unconfirmed here. Do not move the old dates forward by a year.</p>
          <p className="mt-4 leading-relaxed">For the previous cycle, the separate school application deadline was 31 October 2026, now past, as stated in the <a className="underline" href="https://www.redbridge.gov.uk/media/223ce0bg/determined-admissions-arrangements-for-2027-2028.pdf">council’s 2027–28 admissions arrangements</a>. Registering for the test did not submit a school application. Redbridge residents should use the <a className="underline" href="https://www.redbridge.gov.uk/schools/school-admissions/apply-to-start-secondary-school/">council’s secondary application guidance</a>; families living elsewhere should check their home authority’s process.</p>
          <p className="mt-4 leading-relaxed">For 2027 preparation, revisit the council’s timetable and use <Link className="underline" href="/papers">original subject practice with worked answers</Link> to identify skills to develop. These resources are not official Redbridge papers or a confirmed 2027 test simulation. Sources checked 19 November 2026.</p>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-8" aria-labelledby="latymer-2027-tests">
          <h2 id="latymer-2027-tests" className="text-2xl font-bold">Latymer: 2027 tests and the 2028-entry consultation</h2>
          <p className="mt-4 leading-relaxed">The Edmonton school is consulting on a proposed change to Quest maths and English comprehension/writing for September 2027 tests, leading to September 2028 entry. Consultation closed on 22 December 2026; the decision is due by 28 February 2027. Read the <a className="underline" href="https://www.latymer.co.uk/2028admissionsyear7">school’s dated consultation and response instructions</a>. The format is not treated as final here.</p>
          <p className="mt-4 leading-relaxed"><a className="underline" href="https://www.questassessments.com/parent-guidance-consortium/the-latymer-school-assessment">The provider’s planning guide</a> indicates March–June registration and September testing in 2027, without exact days. Keep those dates unconfirmed until final arrangements appear. The school’s 29 April 2027 open afternoon is a separate visit.</p>
          <p className="mt-4 leading-relaxed">The September 2027-entry card below instead records tests taken in 2026, checked against the <a className="underline" href="https://www.latymer.co.uk/_site/data/files/documents/5-admissions/399D0278C3C28C2E4E753C53C8FA5AD8.pdf">school’s previous-cycle policy</a>. Read our <Link className="underline" href="/schools/latymer">Latymer assessment and preparation guide</Link> for the source distinction and relevant English and maths practice. Checked 17 November 2026.</p>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-8" aria-labelledby="newstead-2027-tests">
          <h2 id="newstead-2027-tests" className="text-2xl font-bold">Newstead Wood: plan for 2027 tests, keep dates unconfirmed</h2>
          <p className="mt-4 leading-relaxed">For September 2028 entry, the school’s annual sequence points to a test in September 2027. Exact registration and test dates remain unconfirmed here. Its <a className="underline" href="https://www.newsteadwood.co.uk/admissions/year-7-admissions">admissions overview</a> says the registration form opens in the summer term, date to be confirmed. Do not copy St Olave’s dates or move the previous cycle forward by a year.</p>
          <p className="mt-4 leading-relaxed">A visit is separate: the <a className="underline" href="https://www.newsteadwood.co.uk/admissions/open-events">Year 7 open morning</a> is listed for 26 June 2027; check for booking information from early March. Read our <Link className="underline" href="/schools/newstead-wood">Newstead reasoning and preparation guide</Link> for the current test scope and practice links. Sources checked 13 November 2026.</p>
        </section>
        <section className="max-w-6xl mx-auto px-6 py-8" aria-labelledby="st-olaves-2028">
          <h2 id="st-olaves-2028" className="text-2xl font-bold">St Olave’s: confirmed 2027 tests for autumn 2028 entry</h2>
          <p className="mt-4 leading-relaxed">The school’s timetable lists test registration from 7 June 2027 at 9am until 28 June at midday. Stage 1 is on 17 September 2027; Stage 2, for invited candidates, is on 12 November 2027. Stage 1 outcomes are listed only as mid-October before half term.</p>
          <p className="mt-4 leading-relaxed">These are different from the 2026 tests in the September 2027-entry cards below. Read the <a className="underline" href="https://saintolaves.net/4205/key-dates-1">school’s key dates</a> and <Link className="underline" href="/schools/st-olaves">St Olave’s assessment and preparation guide</Link>. Checked 12 November 2026; confirm any later school updates before acting.</p>
        </section>
        <section className="max-w-6xl mx-auto px-6 py-8" aria-labelledby="tests-in-2027">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8">
            <h2 id="tests-in-2027" className="text-2xl font-bold">Planning for an exam taken in 2027?</h2>
            <p className="mt-4 leading-relaxed">Start with the school-entry year. Tiffin School’s provider guidance for the 2027 assessment points to offers in March 2028, not entry in September 2027. Its registration deadline and Stage 1 date remain unconfirmed; Stage 2 is listed only as mid-November 2027. Do not shift last year’s dates forward by a year.</p>
            <p className="mt-4 leading-relaxed">The Tiffin Girls’ School has a separate admissions process. Its linked page currently gives September 2027-entry dates; we have not verified its 2027-test timetable here. Check the relevant school before booking or applying.</p>
            <p className="mt-4 leading-relaxed"><a className="underline" href="https://www.questassessments.com/parent-guidance-consortium/tiffin-11-plus">Tiffin School and Quest: 2027 assessment guidance</a> · <a className="underline" href="https://www.tiffingirls.org/admissions/year-7/">The Tiffin Girls’ School: admissions</a>. Sources checked 11 November 2026.</p>
            <p className="mt-4 leading-relaxed"><Link className="underline" href="/schools/tiffin">Read the Tiffin School source and preparation guide</Link>, then use <Link className="underline" href="/papers">original practice papers with worked answers</Link> to identify skills to revisit.</p>
          </div>
        </section>
        <section className="max-w-6xl mx-auto px-6 py-8" aria-labelledby="november-nine-news">
          <h2 id="november-nine-news" className="text-2xl font-bold">Consultation and school visits: 9 November 2026</h2>
          <p className="mt-2">Two dated developments for families planning ahead. Future test dates and entry policies still need their own official confirmation.</p>
          <ul className="mt-3 space-y-3">
            <li><Link className="underline" href="/blog/skegness-2028-consultation-opens-november-2026">Skegness opens its September 2028 admissions consultation</Link><p>Responses close 31 December 2026. The proposed local review is not an adopted admissions change.</p></li>
            <li><Link className="underline" href="/blog/churston-november-2026-school-tours">Churston’s November 2026 school visits: dated report</Link><p>The advertised 9, 10, 12 and 13 November 2026 sessions are now past. For families planning ahead, the <a className="underline" href="https://www.churstongrammar.com/open-events">school’s open-events page</a> lists an Open Day on 24 June 2027, with booking due to open in spring 2027. This is a visit, not a test date or test-registration deadline. Checked 18 November 2026; exact 2027 test dates remain unconfirmed here.</p></li>
          </ul>
        </section>
        <section className="max-w-6xl mx-auto px-6 py-8" aria-labelledby="independent-november-news">
          <h2 id="independent-november-news" className="text-2xl font-bold">Independent school admissions: November 2026 reports</h2>
          <p className="mt-2">6 November 2026 · Year 7 entry in September 2027</p>
          <ul className="mt-3 space-y-2 underline">
            <li><a href="/blog/heathfield-year-7-assessment-november-2026">Heathfield: the November assessment window and offer timetable</a></li>
            <li><a href="/blog/felsted-year-7-taster-days-november-2026">Felsted: taster visits and the separate entrance assessment</a></li>
          </ul>
        </section>
        <section className="max-w-6xl mx-auto px-6 py-8" aria-labelledby="kent-news-heading">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">Admissions news · 22 October 2026</p>
            <h2 id="kent-news-heading" className="mt-3 text-2xl font-bold text-slate-900"><Link className="underline decoration-emerald-400 underline-offset-4" href="/blog/kent-test-2027-quest-assessments">Kent Test 2027: what the new provider means for parents</Link></h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">Kent has appointed Quest Assessments for tests taken from 2027, for September 2028 entry. Read what the council has confirmed and which dates still need checking. Existing calendar entries below retain their stated entry years.</p>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-8" aria-labelledby="wirral-results-news"><p className="text-xs font-bold uppercase tracking-widest text-emerald-800">Checked 27 October 2026</p><h2 id="wirral-results-news" className="mt-3 text-3xl"><Link className="underline" href="/blog/wirral-11-plus-results-october-2026">Wirral’s 21 October results milestone: applications remain separate</Link></h2><p className="mt-4 leading-relaxed">The council timetable concerns September 2027 entry. Our report also distinguishes its published timeline for tests taken in 2027 and September 2028 entry.</p></section>
        <section className="max-w-6xl mx-auto px-6 py-8" aria-labelledby="aylesbury-consultation-news"><p className="text-xs font-bold uppercase tracking-widest text-emerald-800">Checked 25 October 2026</p><h2 id="aylesbury-consultation-news" className="mt-3 text-3xl"><Link className="underline" href="/blog/aylesbury-grammar-2028-admissions-consultation">Aylesbury Grammar: 2028 admissions consultation</Link></h2><p className="mt-4 leading-relaxed">Consultation opened 20 October and closes 1 December 2026. A draft for September 2028 entry, relevant to families preparing for tests taken in 2027.</p></section>
        <section className="max-w-6xl mx-auto px-6 py-8" aria-labelledby="october-admissions-news">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">Checked 24 October 2026</p>
          <h2 id="october-admissions-news" className="mt-3 text-3xl">Dated admissions reports: October 2026</h2>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2">
            <li className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6"><Link className="text-xl font-bold underline underline-offset-4" href="/blog/altrincham-girls-2028-admissions-consultation">Altrincham Girls consults on 2028 admissions priority</Link><p className="mt-4 leading-relaxed">An active proposal, not a settled rule. Consultation closes 14 December 2026; relevant to September 2028 entry.</p></li>
            <li className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6"><Link className="text-xl font-bold underline underline-offset-4" href="/blog/secondary-school-deadline-31-october-2026">Secondary applications: the 31 October 2026 deadline</Link><p className="mt-4 leading-relaxed">This deadline is now past. The linked report concerns September 2027 entry, not registration for exams taken in 2027. Contact your home local authority for its current late-application process; do not assume a school visit or test registration submits a school-place application.</p></li>
          </ul>
        </section>

        {/* ── Disclaimer ── */}
        <div className="max-w-6xl mx-auto px-4 pt-8 pb-2">
          <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-2xl">
            <AlertCircle size={18} className="text-amber-600 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800 leading-relaxed">
              <strong>Always verify dates with the school directly.</strong> Check the official admissions page before acting on any date listed here. Test registration and council applications can have different deadlines and late-application rules.
            </p>
          </div>
        </div>

        {/* ── 2027 Entry ── */}
        <section className="max-w-6xl mx-auto px-4 py-10">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-2xl font-black text-slate-900">September 2027 Entry</h2>
            <span className="px-3 py-1 bg-indigo-600 text-white text-xs font-black rounded-full uppercase tracking-wide">Current cycle</span>
          </div>
          <p className="text-slate-500 text-sm mb-6">
            Calendar entries below concern September 2027 school entry, not necessarily tests taken in 2027. Click a card to inspect its dates and source.
          </p>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <div className="flex flex-wrap gap-1.5">
              {REGIONS.map((r) => (
                <button
                  key={r}
                  onClick={() => setActiveRegion(r)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
                    activeRegion === r ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
            <div className="relative sm:ml-auto">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search school…"
                className="pl-8 pr-8 py-1.5 rounded-full border border-slate-200 text-sm font-medium outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 w-full sm:w-48"
              />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  <X size={13} />
                </button>
              )}
            </div>
          </div>

          {filtered2027.length === 0 ? (
            <div className="text-center py-12 text-slate-400 font-medium">No schools match your filter.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered2027.map((group) => (
                <SchoolCard key={group.id} group={group} />
              ))}
            </div>
          )}
        </section>

        {/* ── 2026 Entry (archived) ── */}
        <section className="max-w-6xl mx-auto px-4 pb-16">
          <button
            onClick={() => setShow2026(!show2026)}
            className="flex items-center gap-3 w-full text-left group mb-2"
          >
            <h2 className="text-lg font-black text-slate-400 group-hover:text-slate-600 transition-colors">September 2026 Entry</h2>
            <span className="px-3 py-1 bg-slate-100 text-slate-400 text-xs font-black rounded-full uppercase tracking-wide">Archive: offers 2 Mar 2026</span>
            <ChevronDown size={18} className={`text-slate-400 transition-transform duration-200 ml-auto ${show2026 ? 'rotate-180' : ''}`} />
          </button>
          <p className="text-slate-400 text-sm mb-5">Exams for this cycle took place in September–November 2025. Shown for reference only.</p>

          {show2026 && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 opacity-75">
              {GROUPS_2026_ENTRY.map((group) => (
                <SchoolCard key={group.id} group={group} />
              ))}
            </div>
          )}
        </section>

        {/* ── CTA ── */}
        <section className="bg-indigo-50 border-t border-indigo-100 py-14 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-black text-slate-900 mb-3">Start preparing now</h2>
            <p className="text-slate-500 mb-6">
              Check the school’s timetable for your intended entry year first. Build subject skills, try a practice paper and review the worked answers before adding timed practice.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/mock-exams" className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-black bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200">
                Try a free mock exam <ChevronRight size={18} />
              </Link>
              <Link href="/schools" className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-black bg-white text-slate-700 border border-slate-200 hover:border-slate-300 transition-colors">
                Browse school profiles
              </Link>
            </div>
          </div>
        </section>

      </main>

      <SiteFooter />
    </>
  );
}

// ─── SchoolCard ───────────────────────────────────────────────────────────────
// Always-open: all dates visible immediately in the grid, no click needed.

function SchoolCard({ group }: { group: SchoolGroup }) {
  const { border, tag } = accentClasses(group.accent);

  return (
    <div className={`rounded-2xl border-2 ${border} bg-white flex flex-col overflow-hidden shadow-sm hover:shadow-md transition-shadow`}>
      {/* Header */}
      <div className="p-4 flex flex-col gap-2.5">
        <div>
          <h3 className="font-black text-slate-900 text-sm leading-snug">{group.name}</h3>
          <div className="flex items-center gap-1.5 flex-wrap mt-1.5">
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold ${tag}`}>
              <MapPin size={9} /> {group.region}
            </span>
            <span className="px-2 py-0.5 bg-slate-100 text-slate-500 text-[11px] font-medium rounded-full">
              {group.examFormat}
            </span>
          </div>
        </div>

        {/* School name pills, max 3 shown */}
        <div className="flex flex-wrap gap-1">
          {group.schools.slice(0, 3).map((s) => (
            <span key={s} className="px-2 py-0.5 bg-slate-50 border border-slate-100 text-slate-600 text-[11px] font-medium rounded-full">{s}</span>
          ))}
          {group.schools.length > 3 && (
            <span className="px-2 py-0.5 bg-slate-50 border border-slate-100 text-slate-400 text-[11px] font-medium rounded-full">+{group.schools.length - 3} more</span>
          )}
        </div>
      </div>

      {/* Dates, always visible */}
      <div className="border-t border-slate-100 flex-1">
        <div className="divide-y divide-slate-50">
          {group.dates.map((d, i) => (
            <div key={i} className="flex items-start gap-2 px-4 py-2">
              <div className="w-24 shrink-0 pt-0.5">
                <span className="text-[11px] font-bold text-slate-700 leading-tight block">{d.date}</span>
              </div>
              <div className="flex-1 min-w-0 pt-0.5">
                <span className="text-[11px] text-slate-600 leading-snug">{d.event}</span>
              </div>
              <div className="shrink-0">
                <CertaintyDot certainty={d.certainty} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-slate-100 bg-slate-50 flex items-center justify-between gap-2 flex-wrap">
        {group.note && (
          <p className="text-[11px] text-slate-400 italic leading-snug flex-1 min-w-0 pr-2">{group.note}</p>
        )}
        <a
          href={group.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:text-indigo-800 shrink-0 ml-auto"
        >
          Official site <ExternalLink size={10} />
        </a>
      </div>
    </div>
  );
}

// Compact coloured dot used inside the always-open date rows
function CertaintyDot({ certainty }: { certainty: Certainty }) {
  if (certainty === 'confirmed') return <span title="Confirmed" className="mt-1 block w-2 h-2 rounded-full bg-emerald-500" />;
  if (certainty === 'provisional') return <span title="Provisional" className="mt-1 block w-2 h-2 rounded-full bg-amber-400" />;
  return <span title="Based on annual pattern" className="mt-1 block w-2 h-2 rounded-full bg-slate-300" />;
}

// ─── CertaintyBadge ───────────────────────────────────────────────────────────

function CertaintyBadge({ certainty }: { certainty: Certainty }) {
  if (certainty === 'confirmed') {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-100 border border-emerald-200 px-1.5 py-0.5 rounded-full shrink-0">
        <CheckCircle size={8} /> Confirmed
      </span>
    );
  }
  if (certainty === 'provisional') {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-700 bg-amber-100 border border-amber-200 px-1.5 py-0.5 rounded-full shrink-0">
        <Info size={8} /> Provisional
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-500 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded-full shrink-0">
      <Clock size={8} /> Pattern
    </span>
  );
}
