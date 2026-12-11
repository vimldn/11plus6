export interface SchoolPaperEvidence {
  checkedAt:string; sourceUrl:string; entryYear:number; testYears:number[];
  sourceStatus:'official-current-cycle'|'limited-source';
  format:string; cohort:string; practiceLimit:string;
}
const checkedAt='2026-10-25';
const practiceLimit='Our original practice does not reproduce this school’s complete assessment, timing, adaptive delivery, writing marking or interview. A later cycle is not confirmed by an older specimen.';
export const schoolPaperEvidence:Record<string,SchoolPaperEvidence>={
 'habs-boys':{checkedAt,sourceUrl:'https://www.habselstree.org.uk/boys/admissions/admissions-process/',entryYear:2027,testYears:[2026],sourceStatus:'official-current-cycle',format:'The current Year 7 route uses a bespoke QUEST paper-based assessment with multiple-choice and written questions: English/VR 40 minutes, Maths/NVR 45, creative comprehension 20 and creative writing 20.',cohort:'The published assessment is 20 November 2026 for September 2027 entry. January 2027 interviews are a later stage, not a relabelled 2027 written exam. A test taken in 2027 for a later entry cycle is not yet verified here.',practiceLimit},
 'cls-boys':{checkedAt,sourceUrl:'https://www.cityoflondonschool.org.uk/admissions/11-entry/',entryYear:2027,testYears:[2026],sourceStatus:'official-current-cycle',format:'The published route combines 105 minutes of online assessment with 30 minutes of creative writing. Online components include Maths, English, verbal/non-verbal reasoning, puzzles and creative comprehension.',cohort:'The main assessment date is 27 November 2026 for September 2027 entry; shortlisted interviews follow in January 2027. This does not confirm the cycle for tests taken in 2027.',practiceLimit},
 'colsg-girls':{checkedAt,sourceUrl:'https://clsg.org.uk/admissions/11-admissions/',entryYear:2027,testYears:[2026,2027],sourceStatus:'official-current-cycle',format:'Stage 1 is a one-hour Cambridge Select Insight computer assessment of numerical, verbal and non-verbal skills. Stage 2 has separate 45-minute English and Maths papers; English includes creative writing and analysis.',cohort:'September 2027 entry spans two test years: stage 1 is 13–18 November 2026; stage 2 is 6 January 2027. Later January interviews are separate. These dates do not confirm September 2028 entry.',practiceLimit},
 'spgs-girls':{checkedAt,sourceUrl:'https://spgs.org/admissions/11-entry/',entryYear:2027,testYears:[2026],sourceStatus:'official-current-cycle',format:'For the published cycle, ISEB Common Pre-Test precedes written English, Mathematics and General Comprehension. The school supplies two Maths samples but explicitly says candidates sit ONE Maths paper on the day.',cohort:'September 2027 entry: ISEB completed by 19 November 2026, written assessments 5 December 2026, interviews 16 or 24 January 2027. A sample labelled 2027 is not evidence that its written test takes place in 2027.',practiceLimit},
 'nlcs-girls':{checkedAt,sourceUrl:'https://www.nlcs.org.uk/admissions/joining-the-senior-school/',entryYear:2027,testYears:[2026],sourceStatus:'official-current-cycle',format:'The current cycle has written English and Maths papers, each 75 minutes. English includes comprehension and creative writing. The school says it does not use verbal or non-verbal reasoning tests in this process.',cohort:'The published entrance exam is 3 December 2026 for September 2027 entry; interviews are 11–22 January 2027. The later test-year 2027 cycle is not verified by those dates.',practiceLimit},
 'hch-year7-8':{checkedAt,sourceUrl:'https://www.hamptoncourthouse.co.uk/admissions/',entryYear:2027,testYears:[2027],sourceStatus:'official-current-cycle',format:'The current admissions page describes online QUEST English and Maths assessments for Years 3–10, followed by group interviews. The historical 45-minute 75-mark written Maths summary is not the current online format.',cohort:'The school explicitly lists 6 and 7 January 2027 for 11+/13+ assessments for September 2027 entry, with group interviews 26–28 January 2027. Confirm the allocated day directly with the school.',practiceLimit},
 'kcs-wimbledon':{checkedAt,sourceUrl:'https://www.kcs.org.uk/admissions/senior-school/11plus',entryYear:2027,testYears:[],sourceStatus:'limited-source',format:'The official 11+ page and registration notice were located, but the accessible page text is limited. Search results reference English/Maths specimens for a December 2026 exam; a complete cycle-specific specification was not independently readable here.',cohort:'The official notice distinguishes 11+ entry in 2027 from 13+ entry in 2029. Do not infer test-year 2027 dates or timing from either entry-year label.',practiceLimit},
 'mcs-oxford':{checkedAt,sourceUrl:'https://www.mcsoxford.org/admissions/entry-at-11/',entryYear:2027,testYears:[2027],sourceStatus:'official-current-cycle',format:'The published route combines online Maths 30 minutes, NVR 10 and VR 10; written creative writing 45; then online English 30, puzzles 15 and creative comprehension 20. Some online sections are adaptive. A historical 55-minute 18-question Maths summary is not this full assessment.',cohort:'The school lists 16 January 2027 tests for September 2027 entry, followed by shortlisted interviews 26 or 27 January 2027. Test year and entry year are both 2027 in this published cycle.',practiceLimit},
 'wycombe-abbey':{checkedAt,sourceUrl:'https://www.wycombeabbey.com/admissions/',entryYear:2027,testYears:[2026],sourceStatus:'official-current-cycle',format:'The published 11+ route has an ISEB Common Pre-Test and a November assessment day with one-hour English and one-hour Maths, interview and group activities. Selected offer-holders can take separate scholarship examinations in January.',cohort:'For September 2027 entry the main 11+ assessment process is in 2026. January scholarship papers are a distinct stage. The published recurring November rule is not a confirmed day for a future 2027 test cycle.',practiceLimit},

};

export type OfficialSchoolPapers = {
  name: string;
  sourceUrl: string;
  note: string;
  groups: { label: string; links: { label: string; href: string }[] }[];
};

// Direct school-hosted downloads verified on 11 December 2026.
export const officialSchoolPapers: Record<string, OfficialSchoolPapers> = {
  "latymer": {
    "name": "The Latymer School",
    "sourceUrl": "https://www.latymer.co.uk/north-london-grammar-school-admissions/year-7/sample-papers",
    "note": "English specimens and worked materials published by the school. These examples are not a confirmed blueprint for the proposed September 2027 Quest assessment.",
    "groups": [
      {
        "label": "The Long Winter",
        "links": [
          {
            "label": "The Long Winter: extract (PDF)",
            "href": "https://www.latymer.co.uk/attachments/download.asp?file=132&type=pdf"
          },
          {
            "label": "The Long Winter: questions (PDF)",
            "href": "https://www.latymer.co.uk/attachments/download.asp?file=133&type=pdf"
          },
          {
            "label": "The Long Winter: answers (PDF)",
            "href": "https://www.latymer.co.uk/attachments/download.asp?file=131&type=pdf"
          }
        ]
      },
      {
        "label": "Great Expectations",
        "links": [
          {
            "label": "Great Expectations: extract (PDF)",
            "href": "https://www.latymer.co.uk/attachments/download.asp?file=135&type=pdf"
          },
          {
            "label": "Great Expectations: questions (PDF)",
            "href": "https://www.latymer.co.uk/attachments/download.asp?file=136&type=pdf"
          },
          {
            "label": "Great Expectations: answers (PDF)",
            "href": "https://www.latymer.co.uk/attachments/download.asp?file=134&type=pdf"
          }
        ]
      },
      {
        "label": "Writing",
        "links": [
          {
            "label": "Writing mark scheme (PDF)",
            "href": "https://www.latymer.co.uk/attachments/download.asp?file=24&type=pdf"
          }
        ]
      }
    ]
  },
  "spgs-girls": {
    "name": "St Paul’s Girls’ School",
    "sourceUrl": "https://spgs.org/admissions/11-entry/",
    "note": "The school labels these samples for 2027 entry. They are examples, not released past exams or a guarantee of a future format. The school published two maths samples, but candidates sat one maths paper.",
    "groups": [
      {
        "label": "English",
        "links": [
          {
            "label": "English sample paper (PDF)",
            "href": "https://spgs.org/wp-content/uploads/2026/06/11-English-Sample-Paper-2027-3.pdf"
          },
          {
            "label": "English reading passage (PDF)",
            "href": "https://spgs.org/wp-content/uploads/2026/06/11-English-Sample-Reading-Passage-2027.pdf"
          }
        ]
      },
      {
        "label": "Maths",
        "links": [
          {
            "label": "Maths sample paper 1 (PDF)",
            "href": "https://spgs.org/wp-content/uploads/2026/06/11-Mathematics-Sample-Paper-1-2027-1.pdf"
          },
          {
            "label": "Maths sample paper 2 (PDF)",
            "href": "https://spgs.org/wp-content/uploads/2026/06/11-Mathematics-Sample-Paper-2-2027-1.pdf"
          }
        ]
      },
      {
        "label": "General comprehension",
        "links": [
          {
            "label": "General comprehension sample paper (PDF)",
            "href": "https://spgs.org/wp-content/uploads/2026/06/11-General-Comprension-Sample-Paper-2027-1.pdf"
          },
          {
            "label": "General comprehension resource booklet (PDF)",
            "href": "https://spgs.org/wp-content/uploads/2026/06/11-General-Comprension-Sample-resource-booklet-2027-1.pdf"
          }
        ]
      }
    ]
  }
};
