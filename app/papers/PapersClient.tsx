'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';
import { officialSchoolPapers, schoolPaperEvidence } from '@/data/schoolPaperEvidence';
import { useSearchParams } from 'next/navigation';
import {
  Search, GraduationCap, Building2, ChevronRight, Rocket,
  BookOpen, MapPin, ClipboardList,
} from 'lucide-react';
import { PracticeResourceCatalogue } from '@/components/PracticeResourceCatalogue';
import { TOPIC_PAPERS } from '@/lib/topicPapersList';
import { PRINTABLE_PRACTICE } from '@/lib/printablePractice';
import { practiceSessionHref, type PracticeSubject } from '@/lib/practiceSessionLinks';
import { SiteNav } from '@/components/SiteNav';
import { SiteFooter } from '@/components/SiteFooter';

// ─── Types ────────────────────────────────────────────────────────────────────

interface SchoolEntry {
  id: string;
  name: string;
  shortName: string;
  category: 'grammar' | 'private';
  examFormat: string;
  location: { city: string; area: string };
  gender: 'boys' | 'girls' | 'mixed';
  subjects: string[];
  officialAdmissionsUrl?: string;
  note?: string;
}

// ─── School data (sourced from schools.catalog.json + admissions URLs) ────────
// Location format: { city, area }, same as catalog so compare page never crashes.
// Subject IDs use 'verbal' / 'nonverbal' (short form) so quiz routing works correctly.

const SCHOOLS: SchoolEntry[] = [
  // ── GRAMMAR SCHOOLS ───────────────────────────────────────────────────────
  {
    id: 'qe-boys', name: "Queen Elizabeth's School (Barnet)", shortName: 'QE Barnet',
    category: 'grammar', examFormat: 'English and Maths (one round)',
    location: { city: 'London', area: 'Barnet, North London' }, gender: 'boys',
    subjects: ['maths', 'english'],
    officialAdmissionsUrl: 'https://www.qebarnet.co.uk/admissions-information/admissions/',
  },
  {
    id: 'henrietta-barnett', name: 'The Henrietta Barnett School', shortName: 'HBS',
    category: 'grammar', examFormat: 'GL Assessment (two-stage)',
    location: { city: 'London', area: 'Hampstead Garden Suburb, North London' }, gender: 'girls',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.hbschool.org.uk/admissions/',
  },
  {
    id: 'wilsons', name: "Wilson's School", shortName: "Wilson's",
    category: 'grammar', examFormat: 'Sutton SET (two-stage)',
    location: { city: 'London', area: 'Wallington, Sutton' }, gender: 'boys',
    subjects: ['maths', 'english'],
    officialAdmissionsUrl: 'https://www.wilsons.school/admissions/',
  },
  {
    id: 'tiffin-girls', name: "Tiffin Girls' School", shortName: 'Tiffin Girls',
    category: 'grammar', examFormat: 'GL Assessment (two-stage)',
    location: { city: 'London', area: 'Kingston upon Thames' }, gender: 'girls',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.tiffingirls.org/admissions/year-7/',
    note: 'Tiffin Girls sets its own papers. Stage 2 is not released publicly.',
  },
  {
    id: 'tiffin', name: 'Tiffin School', shortName: 'Tiffin',
    category: 'grammar', examFormat: 'GL Assessment (two-stage)',
    location: { city: 'London', area: 'Kingston upon Thames' }, gender: 'boys',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.tiffinschool.co.uk/admissions/year-7-admissions/',
  },
  {
    id: 'st-olaves', name: "St Olave's Grammar School", shortName: "St Olave's",
    category: 'grammar', examFormat: "St Olave's SET (two-stage)",
    location: { city: 'London', area: 'Orpington, Bromley' }, gender: 'boys',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.saintolaves.net/admissions',
  },
  {
    id: 'latymer', name: 'The Latymer School', shortName: 'Latymer',
    category: 'grammar', examFormat: 'GL Assessment',
    location: { city: 'London', area: 'Edmonton, North London' }, gender: 'mixed',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.latymer.co.uk/admissions/',
  },
  {
    id: 'nonsuch', name: 'Nonsuch High School for Girls', shortName: 'Nonsuch',
    category: 'grammar', examFormat: 'Sutton SET (two-stage)',
    location: { city: 'London', area: 'Cheam, Sutton' }, gender: 'girls',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.nonsuchschool.org/admissions/',
  },
  {
    id: 'wallington-girls', name: 'Wallington High School for Girls', shortName: 'Wallington Girls',
    category: 'grammar', examFormat: 'Sutton SET (two-stage)',
    location: { city: 'London', area: 'Wallington, Sutton' }, gender: 'girls',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.wallingtongirls.org.uk/admissions/',
  },
  {
    id: 'sutton-grammar', name: 'Sutton Grammar School', shortName: 'Sutton Grammar',
    category: 'grammar', examFormat: 'Sutton SET (two-stage)',
    location: { city: 'London', area: 'Sutton' }, gender: 'boys',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.suttongrammar.sutton.sch.uk/admissions/',
  },
  {
    id: 'colchester-rgs', name: 'Colchester Royal Grammar School', shortName: 'CRGS',
    category: 'grammar', examFormat: 'CSSE (Essex)',
    location: { city: 'Colchester', area: 'Essex' }, gender: 'boys',
    subjects: ['maths', 'english'],
    officialAdmissionsUrl: 'https://www.crgs.co.uk/admissions/',
    note: 'CRGS uses CSSE (Consortium of Selective Schools in Essex) papers.',
  },
  {
    id: 'altrincham-girls', name: 'Altrincham Grammar School for Girls', shortName: 'AGSF',
    category: 'grammar', examFormat: 'Trafford: GL for 2027 entry; FSCE from 2028 entry',
    location: { city: 'Manchester', area: 'Altrincham, Greater Manchester' }, gender: 'girls',
    subjects: ['maths', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://aggs.bright-futures.co.uk/admissions-2028/',
  },
  {
    id: 'pates-grammar', name: "Pate's Grammar School", shortName: "Pate's",
    category: 'grammar', examFormat: 'GL Assessment',
    location: { city: 'Cheltenham', area: 'Gloucestershire' }, gender: 'mixed',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.pates.gloucs.sch.uk/admissions/',
  },
  {
    id: 'king-edward-vi-girls', name: 'King Edward VI High School for Girls (Birmingham)', shortName: 'KEHS',
    category: 'private', examFormat: 'KEHS own papers (Maths and English)',
    location: { city: 'Birmingham', area: 'Edgbaston, Birmingham' }, gender: 'girls',
    subjects: ['maths', 'english'],
    officialAdmissionsUrl: 'https://kehs.org.uk/admissions/',
  },
  {
    id: 'reading-school', name: 'Reading School', shortName: 'Reading School',
    category: 'grammar', examFormat: 'FSCE: broad KS2 and creativity; practice below covers selected skills only',
    location: { city: 'Reading', area: 'Berkshire' }, gender: 'boys',
    subjects: ['maths', 'english'],
    officialAdmissionsUrl: 'https://www.reading-school.co.uk/page/?pid=116',
  },
  {
    id: 'newstead-wood', name: 'Newstead Wood School', shortName: 'Newstead Wood',
    category: 'grammar', examFormat: 'GL Assessment (two-stage)',
    location: { city: 'London', area: 'Orpington, Bromley' }, gender: 'girls',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.newsteadwood.co.uk/admissions/',
  },

  // ── INDEPENDENT SCHOOLS ───────────────────────────────────────────────────
  {
    id: 'spgs-girls', name: "St Paul's Girls' School", shortName: 'SPGS',
    category: 'private', examFormat: 'SPGS own papers (Maths, English + interview)',
    location: { city: 'London', area: 'Hammersmith, West London' }, gender: 'girls',
    subjects: ['maths', 'english'],
    officialAdmissionsUrl: 'https://www.spgs.org/admissions/',
  },
  {
    id: 'guildford-high', name: 'Guildford High School', shortName: 'GHS',
    category: 'private', examFormat: 'Own papers (3 subjects + General paper + interview)',
    location: { city: 'Guildford', area: 'Surrey' }, gender: 'girls',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.guildfordhigh.co.uk/admissions/',
  },
  {
    id: 'st-pauls', name: "St Paul's School", shortName: 'SPS',
    category: 'private', examFormat: 'Own papers (Maths, English, Reasoning + interview)',
    location: { city: 'London', area: 'Barnes, West London' }, gender: 'boys',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.stpaulsschool.org.uk/admissions/',
  },
  {
    id: 'nlcs-girls', name: 'North London Collegiate School', shortName: 'NLCS',
    category: 'private', examFormat: 'NLCS own papers (Maths, English + interview)',
    location: { city: 'London', area: 'Edgware, North London' }, gender: 'girls',
    subjects: ['maths', 'english'],
    officialAdmissionsUrl: 'https://www.nlcs.org.uk/admissions/',
  },
  {
    id: 'kcs-wimbledon', name: "King's College School (Wimbledon)", shortName: 'KCS',
    category: 'private', examFormat: 'KCS own papers (Maths, English, Reasoning + interview)',
    location: { city: 'London', area: 'Wimbledon, South West London' }, gender: 'boys',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.kcs.org.uk/admissions/',
  },
  {
    id: 'colsg-girls', name: 'City of London School for Girls', shortName: 'CLSG',
    category: 'private', examFormat: 'ISEB Pre-Test or own papers',
    location: { city: 'London', area: 'Barbican, City of London' }, gender: 'girls',
    subjects: ['maths', 'english'],
    officialAdmissionsUrl: 'https://www.clsg.org.uk/admissions/',
  },
  {
    id: 'westminster', name: 'Westminster School', shortName: 'Westminster',
    category: 'private', examFormat: 'ISEB Pre-Test + own papers + interview',
    location: { city: 'London', area: 'Westminster, Central London' }, gender: 'mixed',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.westminster.org.uk/admissions/11-entry/',
  },
  {
    id: 'mcs-oxford', name: 'Magdalen College School (Oxford)', shortName: 'MCS Oxford',
    category: 'private', examFormat: 'MCS own papers (Maths, English + interview)',
    location: { city: 'Oxford', area: 'Oxfordshire' }, gender: 'boys',
    subjects: ['maths', 'english'],
    officialAdmissionsUrl: 'https://www.mcsoxford.org/admissions/',
  },
  {
    id: 'cls-boys', name: 'City of London School', shortName: 'CLS',
    category: 'private', examFormat: 'CLS own papers (Maths, English)',
    location: { city: 'London', area: 'City of London' }, gender: 'boys',
    subjects: ['maths', 'english'],
    officialAdmissionsUrl: 'https://www.clsb.org.uk/admissions/',
  },
  {
    id: 'habs-boys', name: "Haberdashers' Boys' School", shortName: 'Habs Boys',
    category: 'private', examFormat: 'Own papers (Maths, English, Reasoning)',
    location: { city: 'London', area: 'Borehamwood, Hertfordshire' }, gender: 'boys',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.habsboys.org.uk/admissions/',
  },
  {
    id: 'habs-girls', name: "Haberdashers' Girls' School", shortName: 'Habs Girls',
    category: 'private', examFormat: 'Own papers (Maths, English, Reasoning)',
    location: { city: 'London', area: 'Borehamwood, Hertfordshire' }, gender: 'girls',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.habsgirls.org.uk/admissions/',
  },
  {
    id: 'wycombe-abbey', name: 'Wycombe Abbey', shortName: 'Wycombe Abbey',
    category: 'private', examFormat: 'Own papers (Maths, English + interview)',
    location: { city: 'High Wycombe', area: 'Buckinghamshire' }, gender: 'girls',
    subjects: ['maths', 'english'],
    officialAdmissionsUrl: 'https://www.wycombeabbey.com/admissions/',
  },
  {
    id: 'tonbridge', name: 'Tonbridge School', shortName: 'Tonbridge',
    category: 'private', examFormat: 'ISEB Pre-Test + own papers + interview',
    location: { city: 'Tonbridge', area: 'Kent' }, gender: 'boys',
    subjects: ['maths', 'english'],
    officialAdmissionsUrl: 'https://www.tonbridge-school.co.uk/admissions/',
  },
  {
    id: 'godolphin-latymer', name: 'Godolphin and Latymer School', shortName: 'G&L',
    category: 'private', examFormat: 'Own papers (Maths, English + interview)',
    location: { city: 'London', area: 'Hammersmith, West London' }, gender: 'girls',
    subjects: ['maths', 'english'],
    officialAdmissionsUrl: 'https://www.godolphinandlatymer.com/admissions/',
  },
  {
    id: 'highgate', name: 'Highgate School', shortName: 'Highgate',
    category: 'private', examFormat: 'ISEB Pre-Test + own papers + interview',
    location: { city: 'London', area: 'Highgate, North London' }, gender: 'mixed',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.highgateschool.org.uk/admissions/',
  },
  {
    id: 'latymer-upper', name: 'Latymer Upper School', shortName: 'Latymer Upper',
    category: 'private', examFormat: 'Own papers (Maths, English + interview)',
    location: { city: 'London', area: 'Hammersmith, West London' }, gender: 'mixed',
    subjects: ['maths', 'english'],
    officialAdmissionsUrl: 'https://www.latymer-upper.org/admissions/',
  },
  {
    id: 'jags', name: "James Allen's Girls' School", shortName: 'JAGS',
    category: 'private', examFormat: 'Own papers (Maths, English + interview)',
    location: { city: 'London', area: 'Dulwich, South London' }, gender: 'girls',
    subjects: ['maths', 'english'],
    officialAdmissionsUrl: 'https://www.jags.org.uk/admissions/',
  },
  {
    id: 'sevenoaks', name: 'Sevenoaks School', shortName: 'Sevenoaks',
    category: 'private', examFormat: 'Own papers + interview',
    location: { city: 'Sevenoaks', area: 'Kent' }, gender: 'mixed',
    subjects: ['maths', 'english'],
    officialAdmissionsUrl: 'https://www.sevenoaksschool.org/admissions/',
  },
  {
    id: 'wimbledon-high', name: 'Wimbledon High School', shortName: 'WHS',
    category: 'private', examFormat: 'GDST own papers (Maths, English, Reasoning)',
    location: { city: 'London', area: 'Wimbledon, South West London' }, gender: 'girls',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.wimbledonhigh.gdst.net/admissions/',
  },
  {
    id: 'oxford-high', name: 'Oxford High School (GDST)', shortName: 'Oxford High',
    category: 'private', examFormat: 'GDST own papers (Maths, English, Reasoning)',
    location: { city: 'Oxford', area: 'Oxfordshire' }, gender: 'girls',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.oxfordhigh.gdst.net/admissions/',
  },
  {
    id: 'dulwich-college', name: 'Dulwich College', shortName: 'Dulwich',
    category: 'private', examFormat: 'Own papers (Maths, English, Reasoning)',
    location: { city: 'London', area: 'Dulwich, South London' }, gender: 'boys',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.dulwich.org.uk/admissions/',
  },
  {
    id: 'alleyn', name: "Alleyn's School", shortName: "Alleyn's",
    category: 'private', examFormat: 'Own papers (Maths, English, Reasoning)',
    location: { city: 'London', area: 'Dulwich, South London' }, gender: 'mixed',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.alleyns.org.uk/admissions/',
  },
  {
    id: 'south-hampstead', name: 'South Hampstead High School', shortName: 'SHHS',
    category: 'private', examFormat: 'GDST own papers (Maths, English, Reasoning)',
    location: { city: 'London', area: 'South Hampstead, North London' }, gender: 'girls',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.shhs.gdst.net/admissions/',
  },
  {
    id: 'notting-hill-ealing', name: 'Notting Hill and Ealing High School', shortName: 'NHEHS',
    category: 'private', examFormat: 'GDST own papers (Maths, English, Reasoning)',
    location: { city: 'London', area: 'Ealing, West London' }, gender: 'girls',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.nhehs.gdst.net/admissions/',
  },
  {
    id: 'whitgift', name: 'Whitgift School', shortName: 'Whitgift',
    category: 'private', examFormat: 'Own papers (Maths, English, Reasoning)',
    location: { city: 'London', area: 'Croydon, South London' }, gender: 'boys',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.whitgift.co.uk/admissions/',
  },
  {
    id: 'emmanuel-tiffin', name: 'Emanuel School', shortName: 'Emanuel',
    category: 'private', examFormat: 'Own papers (Maths, English, Reasoning)',
    location: { city: 'London', area: 'Battersea, South West London' }, gender: 'mixed',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.emanuel.org.uk/admissions/',
  },
  {
    id: 'brighton-college', name: 'Brighton College', shortName: 'Brighton College',
    category: 'private', examFormat: 'Own papers + interview',
    location: { city: 'Brighton', area: 'East Sussex' }, gender: 'mixed',
    subjects: ['maths', 'english'],
    officialAdmissionsUrl: 'https://www.brightoncollege.org.uk/admissions/',
  },
  {
    id: 'withington-girls', name: "Withington Girls' School", shortName: 'WGS',
    category: 'private', examFormat: 'Own papers (Maths, English, Reasoning)',
    location: { city: 'Manchester', area: 'West Didsbury, Manchester' }, gender: 'girls',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.withington.manchester.sch.uk/admissions/',
  },
  {
    id: 'manchester-grammar', name: 'Manchester Grammar School', shortName: 'MGS',
    category: 'private', examFormat: 'Own papers (Maths, English, Reasoning + interview)',
    location: { city: 'Manchester', area: 'Greater Manchester' }, gender: 'boys',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://www.mgs.org/admissions/',
  },
  {
    id: 'hch-year7-8', name: 'Hampton Court House (Year 7/8)', shortName: 'HCH',
    category: 'private', examFormat: 'Own assessment + interview',
    location: { city: 'London', area: 'East Molesey, Surrey' }, gender: 'mixed',
    subjects: ['maths', 'english'],
    officialAdmissionsUrl: 'https://www.hamptoncourthouse.co.uk/admissions/',
  },
  {
    id: 'surbiton-high', name: 'Surbiton High School', shortName: 'Surbiton High',
    category: 'private', examFormat: 'Own papers (Maths, English + interview)',
    location: { city: 'London', area: 'Surbiton, Kingston upon Thames' }, gender: 'girls',
    subjects: ['maths', 'english'],
    officialAdmissionsUrl: 'https://www.surbitonhigh.com/admissions/',
  },
  {
    id: 'lady-eleanor-holles', name: 'Lady Eleanor Holles School', shortName: 'LEH',
    category: 'private', examFormat: 'ISEB Pre-Test + own problem-solving paper + interview',
    location: { city: 'London', area: 'Hampton, Richmond upon Thames' }, gender: 'girls',
    subjects: ['maths', 'english', 'verbal', 'nonverbal'],
    officialAdmissionsUrl: 'https://lehs.org.uk/admissions/',
  },
];

const SUBJECT_LABELS: Record<string, string> = {
  maths: 'Maths',
  english: 'English',
  verbal: 'Verbal Reasoning',
  nonverbal: 'Non-Verbal Reasoning',
};

// ─── School Card ──────────────────────────────────────────────────────────────

function SchoolCard({ school, highlighted }: { school: SchoolEntry; highlighted: boolean }) {
  const isGrammar = school.category === 'grammar';
  const cardRef = useRef<HTMLDivElement>(null);
  const [isPulsing, setIsPulsing] = useState(false);

  useEffect(() => {
    if (!highlighted) return;
    const t1 = setTimeout(() => setIsPulsing(true), 300);
    const t2 = setTimeout(() => setIsPulsing(false), 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [highlighted]);

  const locationLabel = `${school.location.area} · ${school.gender === 'boys' ? 'Boys' : school.gender === 'girls' ? 'Girls' : 'Mixed'}`;

  return (
    <div
      ref={cardRef}
      className={`bg-white rounded-2xl border overflow-hidden transition-all duration-500 hover:shadow-md ${
        isGrammar ? 'border-slate-200 hover:border-indigo-200' : 'border-slate-200 hover:border-emerald-200'
      } ${isPulsing ? 'ring-4 ring-indigo-400 ring-offset-2 shadow-xl shadow-indigo-200 scale-[1.01]' : 'ring-0'}`}
    >
      {/* Card header */}
      <div className={`p-4 border-b ${isGrammar ? 'bg-indigo-50 border-indigo-100' : 'bg-emerald-50 border-emerald-100'}`}>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-black text-slate-900 text-sm leading-snug"><Link className="underline underline-offset-4" href={`/schools/${school.id}`}>{school.name}</Link></h3>
            <div className="flex items-center gap-1 mt-1 text-xs text-slate-500">
              <MapPin size={10} className="shrink-0" />
              {locationLabel}
            </div>
          </div>
          <Link
              href={`/schools/${school.id}#sources`}
              className={`shrink-0 text-[10px] font-bold flex items-center gap-0.5 px-2 py-1 rounded-lg border transition-colors ${
                isGrammar
                  ? 'text-indigo-600 border-indigo-200 hover:bg-indigo-100'
                  : 'text-emerald-800 border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              Official sources →
            </Link>
        </div>
        {schoolPaperEvidence[school.id] && <div className={`mt-2 inline-flex items-center gap-1 px-2.5 py-1 bg-white border rounded-lg text-[11px] font-medium ${
          isGrammar ? 'border-indigo-100 text-indigo-700' : 'border-emerald-100 text-emerald-700'
        }`}>
          <BookOpen size={10} />
          {`Assessment source checked ${schoolPaperEvidence[school.id].checkedAt}`}
        </div>}
      </div>

      {/* Mock exam buttons */}
      <div className="p-4">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1">
          <ClipboardList size={10} /> Our general skill practice
        </p>
        <div className="flex flex-wrap gap-2">
          {school.subjects.map((subjectId) => (
            <Link
              key={subjectId}
              href={practiceSessionHref(subjectId as PracticeSubject)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border-2 transition-all hover:scale-[1.02] active:scale-[0.98] ${
                isGrammar
                  ? 'border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 hover:border-indigo-400'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 hover:border-emerald-400'
              }`}
            >
              <Rocket size={11} />
              {SUBJECT_LABELS[subjectId] || subjectId}
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

function PapersPageInner() {
  const searchParams = useSearchParams();
  const highlightId = searchParams.get('highlight') || '';

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'grammar' | 'private'>('all');

  // Refs map: schoolId -> div element, used for scroll-to on highlight
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // When highlight param is present, scroll to that card after mount
  useEffect(() => {
    if (!highlightId) return;
    const el = cardRefs.current[highlightId];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [highlightId]);

  const filtered = useMemo(() => {
    return SCHOOLS.filter((s) => {
      const q = search.toLowerCase();
      const locationStr = `${s.location.area} ${s.location.city}`.toLowerCase();
      const matchesSearch =
        s.name.toLowerCase().includes(q) ||
        s.shortName.toLowerCase().includes(q) ||
        locationStr.includes(q);
      const matchesFilter = filter === 'all' || s.category === filter;
      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  const [schoolLookup, setSchoolLookup] = useState('');
  const lookup = schoolLookup.trim().toLowerCase();
  const schoolMatches = lookup ? SCHOOLS.filter(s =>
    [s.name, s.shortName, s.location.area, s.location.city].some(value => value.toLowerCase().includes(lookup))
  ).slice(0, 6) : [];

  const grammarSchools = filtered.filter((s) => s.category === 'grammar');
  const privateSchools = filtered.filter((s) => s.category === 'private');

  return (
    <>
      <SiteNav />

      <main id="main-content" className="bg-white min-h-screen">

        {/* ── Hero ── */}
        <section className="index-masthead pt-14 pb-12 px-6 border-b border-slate-200">
          <div className="max-w-6xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-xs font-black uppercase tracking-widest mb-6 border border-indigo-200">
              <ClipboardList size={12} /> Original practice & official sources
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mb-4">
              Free 11+ practice papers and answers
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-slate-700">
              Download a question booklet and its worked answers. All four sets are free to print without signing up.
            </p>
            <div className="mt-5 max-w-xl rounded-xl border border-emerald-900/15 bg-emerald-50 p-4">
              <label htmlFor="paper-school-lookup" className="block font-bold text-emerald-950">Find free resources for your school</label>
              <input id="paper-school-lookup" type="search" value={schoolLookup} onChange={e => setSchoolLookup(e.target.value)} placeholder="Search by school or town, e.g. Tiffin" className="mt-2 w-full rounded-lg border border-slate-400 bg-white px-3 py-2 text-base" />
              {lookup && (schoolMatches.length ? <ul aria-label="Matching school guides" className="mt-2 grid gap-1">
                {schoolMatches.map(s => <li key={s.id}><Link className="inline-block py-1 font-semibold text-emerald-950 underline underline-offset-4" href={`/schools/${s.id}#school-papers`}>{s.name}</Link></li>)}
              </ul> : <p className="mt-2 text-sm" role="status">No matches. Try the school’s town or a shorter name.</p>)}
              <Link href="/schools" className="mt-2 inline-block text-sm font-semibold underline underline-offset-4">Browse all school guides</Link>
            </div>
            <div id="official-school-papers" className="mt-5 scroll-mt-24">
              <h2 className="text-lg font-bold">Official papers by school</h2>
              <p className="mt-1 text-sm">Start with the school’s own published samples. These are separate from the general practice below.</p>
              <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                {Object.entries(officialSchoolPapers).map(([id, school]) => <li key={id}><Link className="underline underline-offset-4" href={`/schools/${id}#school-papers`}>{school.name} sample papers</Link></li>)}
                <li><Link className="underline underline-offset-4" href="/schools/tiffin#school-papers">Tiffin School sample papers</Link></li>
                <li><Link className="underline underline-offset-4" href="/schools/qe-boys#school-papers">Queen Elizabeth’s School sample materials</Link></li>
              </ul>
            </div>
            <h2 id="free-papers-by-subject" className="mt-7 scroll-mt-24 text-xl font-bold">General practice by subject</h2>
            <p className="mt-3 max-w-3xl leading-7 text-slate-700">
              Thirteen free printable papers, each with a separate worked-answers booklet. Browse all{' '}
              <Link className="font-semibold underline underline-offset-4" href="/papers/maths">11+ maths practice papers</Link> and{' '}
              <Link className="font-semibold underline underline-offset-4" href="/papers/english">11+ English practice papers</Link>, or start with the four starter sets below.
            </p>
            <ul aria-label="Download free 11+ papers by subject" className="mt-6 grid max-w-4xl gap-3 sm:grid-cols-2">
              {PRINTABLE_PRACTICE.map(paper => {
                const label = paper.id === 'english' ? 'English punctuation' : paper.title;
                return (
                  <li key={paper.id} className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="font-bold text-slate-900">{label}<span className="ml-2 text-sm font-normal text-slate-600">· {paper.count} questions</span></p>
                    <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-emerald-900">
                      <a href={`/papers/${paper.id}-practice.pdf`} aria-label={`${label} questions PDF`} className="underline underline-offset-4">Questions PDF</a>
                      <a href={`/papers/${paper.id}-worked-answers.pdf`} aria-label={`${label} worked answers PDF`} className="underline underline-offset-4">Worked answers PDF</a>
                    </div>
                  </li>
                );
              })}
            </ul>
            <h3 className="mt-7 text-lg font-bold">Topic papers</h3>
            <ul aria-label="Download free 11+ topic papers" className="mt-4 grid max-w-4xl gap-3 sm:grid-cols-2">
              {TOPIC_PAPERS.map(paper => (
                <li key={paper.id} className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="font-bold text-slate-900">{paper.title}</p>
                  <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-emerald-900">
                    <a href={`/papers/${paper.id}-practice.pdf`} aria-label={`${paper.title} questions PDF`} className="underline underline-offset-4">Questions PDF</a>
                    <a href={`/papers/${paper.id}-worked-answers.pdf`} aria-label={`${paper.title} worked answers PDF`} className="underline underline-offset-4">Worked answers PDF</a>
                    <Link href={paper.subject === 'verbal' ? '/subjects/verbal-reasoning' : `/papers/${paper.subject}`} className="underline underline-offset-4">{paper.subject === 'verbal' ? 'Learn the methods' : 'Preview'}</Link>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-2xl text-sm leading-6 text-slate-700"><Link className="font-semibold underline underline-offset-4" href="/blog/what-to-do-with-a-practice-paper-after-marking">Marked a paper? Choose what to teach or practise next.</Link></p>
            <nav className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-emerald-900" aria-label="More ways to practise">
              <a className="underline underline-offset-4" href="#printable-papers">Preview the questions</a>
              <Link className="underline underline-offset-4" href="/subjects/english/comprehension-retrieval#practice">Practise reading comprehension</Link>
              <a className="underline underline-offset-4" href="#official-materials">Find official materials</a>
              <a className="underline underline-offset-4" href="#school-guides">Find your school</a>
            </nav>
          </div>
        </section>

        <PracticeResourceCatalogue />
        <section id="topic-practice" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-10" aria-labelledby="online-skills-title">
          <p className="brand-eyebrow">Keep learning</p><h2 id="online-skills-title" className="mt-3 text-3xl font-bold">Learn a method. Try it for yourself.</h2><p className="mt-4 max-w-3xl leading-7 text-slate-600">The subject hubs bring together worked examples, focused practice and the next skill to revisit. Start untimed, review the explanation and retry what you missed.</p>
          <div className="mt-7 grid gap-6 sm:grid-cols-2">
            <article className="border-t border-stone-200 py-5"><h3 className="text-xl font-bold">Maths</h3><p className="mt-3 leading-7 text-slate-600">Choose a single skill, explore its worked guide and try a focused 10-question set.</p><Link className="mt-4 inline-block font-semibold text-emerald-900 underline underline-offset-4" href="/subjects/maths#topic-practice">Explore maths learning and practice →</Link></article>
            <article className="border-t border-stone-200 py-5"><h3 className="text-xl font-bold">English</h3><p className="mt-3 leading-7 text-slate-600">Read an original passage, write a supported answer and compare it with a model.</p><Link className="mt-4 inline-block font-semibold text-emerald-900 underline underline-offset-4" href="/subjects/english#topic-practice">Explore English learning and practice →</Link></article>
            <article id="verbal-practice" className="scroll-mt-24 border-t border-stone-200 py-5"><h3 className="text-xl font-bold">Verbal reasoning</h3><p className="mt-3 leading-7 text-slate-600">Learn letter codes, analogies, classifications and constant-step sequences with worked starters.</p><Link className="mt-4 inline-block font-semibold text-emerald-900 underline underline-offset-4" href="/subjects/verbal-reasoning#verbal-practice">Explore verbal reasoning methods →</Link></article>
            <article id="visual-practice" className="scroll-mt-24 border-t border-stone-200 py-5"><h3 className="text-xl font-bold">Non-verbal reasoning</h3><p className="mt-3 leading-7 text-slate-600">Follow original diagrams through rotations, reflections, sequences and matrices.</p><Link className="mt-4 inline-block font-semibold text-emerald-900 underline underline-offset-4" href="/subjects/non-verbal-reasoning#visual-practice">Explore worked visual examples →</Link></article>
          </div>
        </section>

        {/* ── Search & Filter ── */}
        <section id="school-guides" className="max-w-6xl mx-auto scroll-mt-24 px-4 py-8" aria-labelledby="school-guides-title">
          <p className="brand-eyebrow">Know the assessment</p><h2 id="school-guides-title" className="mt-3 text-3xl font-bold">Find your school’s guidance.</h2><p className="mt-4 mb-7 max-w-3xl leading-7 text-slate-600">Research the subjects, entry year and official sources before choosing practice. The skill links below open our general practice; they are not school-specific papers or a verified list of each school’s requirements.</p>
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                aria-label="Search school guides by name or location"
                placeholder="Search by school name or location…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
              />
            </div>
            <div className="flex gap-2">
              {(['all', 'grammar', 'private'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-bold capitalize transition-all border ${
                    filter === f
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {f === 'all' ? 'All Schools' : f === 'grammar' ? 'Grammar' : 'Independent'}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-slate-400">
              <Search size={32} className="mx-auto mb-3 opacity-30" />
              <p className="font-semibold">No schools found for &ldquo;{search}&rdquo;</p>
            </div>
          )}
        </section>

        {/* ── Grammar Schools ── */}
        {grammarSchools.length > 0 && (
          <section className="max-w-6xl mx-auto px-4 pb-10">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
                <GraduationCap size={16} className="text-indigo-600" />
              </div>
              <h2 className="text-xl font-black text-slate-900">Grammar Schools</h2>
              <span className="px-2.5 py-0.5 text-xs font-bold bg-indigo-100 text-indigo-700 rounded-full">{grammarSchools.length}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {grammarSchools.map((school) => (
                <div key={school.id} ref={(el) => { cardRefs.current[school.id] = el; }}>
                  <SchoolCard school={school} highlighted={school.id === highlightId} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Independent Schools ── */}
        {privateSchools.length > 0 && (
          <section className="max-w-6xl mx-auto px-4 pb-20">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                <Building2 size={16} className="text-emerald-600" />
              </div>
              <h2 className="text-xl font-black text-slate-900">Independent Schools</h2>
              <span className="px-2.5 py-0.5 text-xs font-bold bg-emerald-100 text-emerald-700 rounded-full">{privateSchools.length}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {privateSchools.map((school) => (
                <div key={school.id} ref={(el) => { cardRefs.current[school.id] = el; }}>
                  <SchoolCard school={school} highlighted={school.id === highlightId} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── CTA ── */}
        <section className="bg-indigo-50 border-t border-indigo-100 py-14 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-black text-slate-900 mb-3">
              Prefer to practise online?
            </h2>
            <p className="text-slate-500 mb-6">
              Choose a subject, try a focused session and review the worked answers. Timers are optional.
            </p>
            <Link
              href="/mock-exams"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-black bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200"
            >
              Choose an online session <ChevronRight size={18} />
            </Link>
          </div>
        </section>

      </main>

      <SiteFooter />
    </>
  );
}

import { Suspense } from 'react';
export default function PapersClient() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <PapersPageInner />
    </Suspense>
  );
}
