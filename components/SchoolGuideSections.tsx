import Link from 'next/link';
import type { SchoolGuide } from '@/data/schoolGuides20261230';

function Text({ text }: { text: string }) {
  return <>{text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return link ? <Link key={i} className="underline" href={link[2]}>{link[1]}</Link> : <span key={i}>{part}</span>;
  })}</>;
}

export function SchoolGuideSections({ guide }: { guide: SchoolGuide }) {
  return <>
    <section id="assessment"><p className="brand-eyebrow">The test</p><h2>What does the exam involve?</h2>
      <dl className="school-detail-list">{guide.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </section>
    <section id="dates"><p className="brand-eyebrow">Key dates</p><h2>Registration, tests and offers.</h2>
      {guide.dates.map(group => <div key={group.caption} className="mt-6"><h3>{group.caption}</h3>
        <dl className="school-detail-list">{group.rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>)}
      <p>Check the school’s page before you act on a date. <Link className="underline" href="/exam-dates">See 11+ dates for other areas</Link>.</p>
    </section>
    <section id="preparation"><p className="brand-eyebrow">Plan and prepare</p>
      {guide.sections.map((section, i) => <div key={section.heading} className={i ? 'mt-8' : ''}>
        <h2>{section.heading}</h2>
        {section.paragraphs.map(p => <p key={p.slice(0, 40)}><Text text={p} /></p>)}
        {section.bullets && <ul className="list-disc space-y-2 pl-6">{section.bullets.map(b => <li key={b.slice(0, 40)}><Text text={b} /></li>)}</ul>}
      </div>)}
    </section>
    <section id="sources"><p className="brand-eyebrow">Checked 30 December 2026</p><h2>Official sources.</h2>
      <ul className="space-y-2">{guide.sources.map(s => <li key={s.href}><a className="underline" href={s.href}>{s.label}</a></li>)}</ul>
    </section>
  </>;
}
