// Export topic paper questions to tmp/pdfs/topic-papers.json for build-topic-papers.py.
// Run: npx tsx --tsconfig tsconfig.json scripts/export-topic-papers.ts
import fs from 'node:fs';
import path from 'node:path';
import { TOPIC_PAPERS, topicPaperQuestions } from '../lib/topicPapers';

const out = TOPIC_PAPERS.map((p) => ({ ...p, questions: topicPaperQuestions(p) }));
fs.mkdirSync(path.join(__dirname, '..', 'tmp/pdfs'), { recursive: true });
fs.writeFileSync(path.join(__dirname, '..', 'tmp/pdfs/topic-papers.json'), JSON.stringify(out, null, 2));
for (const p of out) console.log(p.id, p.questions.length);
