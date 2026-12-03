import type { BlogPost, BlockType } from './blogPosts';

const p = (text: string): BlockType => ({ type: 'p', text });
const h = (text: string): BlockType => ({ type: 'h2', text });
const ul = (...items: string[]): BlockType => ({ type: 'ul', items });
const table = (headers: string[], rows: string[][]): BlockType => ({ type: 'table', headers, rows });
const persona = p('Written in the voice of Lisa, our fictional editorial persona. Lisa is not a verified former headteacher; this is independent, source-checked guidance, not a claim of personal professional or parenting experience.');

const papers: BlockType[] = [
  p('You have found a paper with the right school name on the front. Before you print it — or pay for a bundle — I would check one thing: who says it is an official paper? A matching title tells you what a resource is aimed at. It does not tell you who wrote it, whether children ever sat it, or whether it fits the next assessment.'),
  persona,
  p('I would start with the school’s own admissions page and keep it open beside the download. That small check helps you choose a useful task for your child instead of collecting another folder of papers you cannot confidently mark.'),
  h('“Official” describes the source; “past” describes its history'),
  p('These are two separate questions. An official sample can be newly written. A commercially sold paper can be original practice rather than a previous exam. Price does not settle either question: free does not mean unofficial, and paying does not make a paper authentic.'),
  table(['What the source calls it', 'What I would check', 'How I would use it'], [
    ['Past paper', 'Does the issuing school or consortium identify a previous sitting or entry cycle?', 'Explore those historical tasks, then compare the current instructions.'],
    ['Sample, specimen or familiarisation', 'Which parts of the assessment does the issuer say it illustrates?', 'Learn the stated question styles and instructions without assuming a full rehearsal.'],
    ['Practice paper', 'Who wrote it, what skills does it cover, and what answer support comes with it?', 'Practise the specified skills; do not turn its score into an admissions prediction.'],
  ]),
  p('A publisher may make perfectly useful practice without setting the school’s test. I would judge the questions and explanations on their merits, while keeping that distinction clear. A claim such as “in the style of” is not school endorsement.'),
  h('A school example: open the English booklet as well as the questions'),
  p('The [Merchant Taylors’ School, Northwood specimen page](https://www.mtsn.org.uk/admissions/joining-at-11/specimen-entrance-papers/) links an English question paper, a separate reading booklet and a Maths specimen. The English instructions refer pupils to that separate booklet. Downloading only the questions leaves out part of the task.'),
  ul(
    '[Official English questions — school-hosted PDF](https://www.mtsn.org.uk/wp-content/uploads/2026/05/MTS-11-Specimen-English.pdf) together with the [required English reading booklet — school-hosted PDF](https://www.mtsn.org.uk/wp-content/uploads/2026/05/MTS-11-Specimen-English-Booklet.pdf).',
    '[Official Maths specimen — school-hosted PDF](https://www.mtsn.org.uk/wp-content/uploads/2026/05/MTS-11-Specimen-Maths.pdf).',
  ),
  p('These are specimens, not a verified archive of past sittings. The school says it will not publish a General Paper specimen. I would not fill that gap with a third-party paper and call it official. The three links above are not official answer booklets, and we have not reproduced the school’s questions here.'),
  p('For a child preparing for an exam taken in 2027, these can be starting material. Their availability does not confirm the future exam date, timing or format. Check the school’s instructions for the intended entry year before planning a timed rehearsal.'),
  h('A provider example: free and paid can come from the same source'),
  p('[GL Assessment’s free-materials page](https://11plus.gl-assessment.co.uk/pages/free-materials) offers familiarisation downloads and explains its separately sold printed practice books. It warns that local timings and question counts can differ. It also says the numbers on its practice books do not indicate increasing difficulty. I would therefore check the actual resource description rather than assume “Book 3” is the next level.'),
  h('An answer sheet is not necessarily an answer key'),
  p('A blank answer sheet is where your child records responses. An answer key gives the answers. A worked solution explains the method. For written English, marking guidance may describe acceptable ideas rather than one sentence to copy. Before choosing a paper, open whatever answer support is supplied and check that it belongs to that exact version.'),
  p('If an official sample has no published answers, it can still help you explore the task. I would discuss the reasoning, but I would not invent an official mark scheme or announce a school-standard score. A separate practice set with explanations may be better when your immediate aim is independent checking.'),
  h('My download-or-buy decision card'),
  ul(
    'Purpose: are we learning one method, meeting a new answer format, or rehearsing a confirmed test?',
    'Fit: do the subjects, response style and instructions match what the school currently says?',
    'Completeness: do we have the passage, diagrams or other companion material?',
    'Feedback: can we check the answers and understand errors without guessing the marking rules?',
    'Added value: what does this give us that the free material already available does not?'
  ),
  p('Suppose your child can divide accurately but misses questions asking for the remainder. Another expensive mixed bundle may not address that particular problem. I would first use a short explained task and ask the child to identify what the final answer must represent. If the difficulty is handling a separate answer sheet, I would instead start with the relevant official familiarisation.'),
  h('Start with one complete free question-and-answer pair'),
  p('Our [free paper library](/papers) separates original practice from official sources. You can open the [original maths questions](/papers/maths-practice.pdf) and their [worked answers](/papers/maths-worked-answers.pdf) without an email gate. These are our teaching materials, not Merchant Taylors’ or GL papers and not a school-specific simulation.'),
  p('Choose one useful correction after marking, using the [maths mistakes guide](/blog/common-11-plus-maths-mistakes-to-avoid) or a [subject lesson](/subjects). Use [original online mocks](/mock-exams) for further practice when appropriate. For a wider starting list, see [free resources](/blog/free-11-plus-resources-and-websites). The next step is a better-matched task, not necessarily a purchase.'),
  h('Source check'),
  p('Official GL and Merchant Taylors’ pages and the three school PDFs checked on 3 December 2026. Links go to the issuers; the files are not rehosted here. Our examples and recommendations are independent editorial guidance. No school or provider endorsement is claimed.'),
];

const mathsIntro: BlockType[] = [
  p('Your child gets the calculation right on scrap paper, then loses the mark on the practice sheet. It is tempting to say, “You know this — just be more careful.” I would pause there. Which part went wrong: understanding the task, choosing the method, carrying it out, or recording the answer? Those are different problems, and another full paper may hide the difference.'),
  persona,
  p('Being good at maths is not one single skill. The [national mathematics curriculum](https://www.gov.uk/government/publications/national-curriculum-in-england-mathematics-programmes-of-study/national-curriculum-in-england-mathematics-programmes-of-study) connects fluency, reasoning and problem solving. It is a useful foundation, not a specification for every 11 Plus. My aim here is to help you notice the step that needs practice without turning an error into a judgement about your child.'),
  h('Look for the first wrong step, not just the final wrong answer'),
  p('Take one missed question while it is still manageable to discuss. Ask your child to explain what the question wants before showing the answer. If they can explain it and solve it without a timer, that suggests a different next step from being unable to start even with time. One example is a clue, not a diagnosis: check the pattern on a fresh question.'),
  table(['What you notice', 'A question I would ask', 'What to try next'], [
    ['The calculation is correct but answers a different question', 'What must the final number tell us?', 'Write the target in words before calculating.'],
    ['The method works until one arithmetic line', 'Can you check that line another way?', 'Use an estimate or inverse operation, then practise that operation.'],
    ['The answer changes when units change', 'Are both quantities measured in the same unit?', 'Convert first and label the final answer.'],
    ['A blank under time pressure', 'Can you explain a first step now?', 'Compare a fresh untimed task with a later timed attempt.'],
    ['Correct work but a different answer selected', 'Do the question number and answer row match?', 'Practise the actual answer format using its instructions.'],
  ]),
  h('A small example of answering the wrong question'),
  p('Imagine a £48 coat reduced by 25%. A child finds £12 correctly and stops. That answers “How much is taken off?”, not “What is the sale price?” I would ask them to finish the sentence “The customer pays …” before calculating again. The complete answer is £36. This is a made-up teaching example, not evidence that a particular school uses that question.'),
  h('Check the response format before promising marks for working'),
  p('Working helps you see the method, but it does not automatically earn marks in every test. In the [Merchant Taylors’ Maths specimen](https://www.mtsn.org.uk/wp-content/uploads/2026/05/MTS-11-Specimen-Maths.pdf), some tasks explicitly request an explanation or method. Follow those instructions. For a multiple-choice task, follow the stated answer-sheet rules instead. Do not assume that a marker will inspect every calculation in a question booklet.'),
  h('Try these eight original examples without the clock first'),
  p('Write an answer and explain it before opening each solution. These are teaching checks, not a pass predictor or a measured list of the most frequent national errors. For exams taken in 2027, confirm your school’s current content and format separately.'),
];

const mathsEnd: BlockType[] = [
  h('Turn the correction into one useful next session'),
  p('I would keep a tiny review note: the question, the first step that went wrong, the correction, and a fresh example to try later. “Check units before subtracting” gives a child something to do. “Stop making silly mistakes” does not.'),
  p('After the rope example, for instance, try a 3.1 m ribbon with 85 cm cut off. Converting first gives 310 − 85 = 225 cm. Then ask why subtracting 85 directly from 3.1 would be meaningless. If the explanation is secure, move on; there is no need to repeat a whole worksheet just to fill a session.'),
  p('Use the [maths hub](/subjects/maths) to choose the relevant method, or pair our [original maths paper](/papers/maths-practice.pdf) with its [worked answers](/papers/maths-worked-answers.pdf). The [paper comparison guide](/blog/best-11-plus-practice-papers-and-past-papers) helps you decide when official familiarisation is the better next step. These free resources require no email and are not endorsed by a school.'),
  p('Sources checked 3 December 2026: the DfE mathematics programme and the school-hosted Merchant Taylors’ specimen linked above. All eight retained teaching questions and the additional ribbon example were recalculated for this update. No professional review or improvement in exam scores is claimed.'),
];

const admissions: BlockType[] = [
  p('The result says your child has qualified. You are relieved — and then you notice that it does not name a school offering a place. I would keep those two pieces of news separate: meeting an academic standard and receiving an offer are different decisions. Understanding that now helps you make a realistic shortlist without taking anything away from your child’s achievement.'),
  persona,
  p('This guide concerns state grammar-school admissions in England. Independent-school offers and admissions elsewhere in the UK follow different processes. For exams taken in 2027, check the intended entry year on each official policy; do not treat a page headed “2027 entry” as a timetable for a test taken in 2027.'),
  h('Three questions sit between a result and an offer'),
  table(['Question', 'What to check', 'What it does not settle'], [
    ['Is my child academically eligible?', 'The result and the school’s qualification rules.', 'Whether there are enough places for every eligible applicant.'],
    ['Where does the application rank?', 'The published oversubscription criteria and relevant evidence.', 'Which of several possible offers your family would prefer.'],
    ['Which available place will be offered?', 'Your local authority’s coordinated application process and preference order.', 'A guarantee that your first preference has a place available.'],
  ]),
  p('I would read the admission rules in their published order. Do not assume that distance always wins, that the highest score always wins, or that a sibling automatically gives priority. Record what the particular school says and the entry year it applies to. If a condition is unclear, ask the admissions authority before relying on it.'),
  h('A concrete distinction: qualification is not always score ranking'),
  p('[Buckinghamshire Council’s grammar-school guidance](https://www.buckinghamshire.gov.uk/schools-libraries-parks/school-admissions/grammar-schools-and-transfer-testing-11/apply-for-a-grammar-school-place/) says that once a child is qualified, a higher test score gives no further priority: each school’s admission rules determine allocation. That is a specific local rule, not a rule to transfer to every grammar school. Qualification does not guarantee a Buckinghamshire grammar-school place.'),
  p('This is why I would resist setting a universal “safe score” from another parent’s experience. A previous offer may reflect a different school, priority category, address or cohort. For the distinction between test scores and allocation, see our [qualifying-score guide](/blog/what-score-do-you-need-to-get-into-a-grammar-school).'),
  h('Putting a school first does not manufacture a place'),
  p('Buckinghamshire’s [equal-preference explanation](https://www.buckinghamshire.gov.uk/schools-libraries-parks/school-admissions/guides-and-policies/guide-to-moving-up-to-secondary-school/getting-the-order-of-your-preferences-right/) says each preference is assessed against that school’s admission rules. If more than one school can offer, the council uses the family’s preference order. List schools in your genuine order of preference and read your home authority’s instructions.'),
  p('Here is a fictional example to make the distinction clear. These are invented schools, not a prediction for any child:'),
  table(['Your preference', 'Hypothetical outcome under its rules', 'Result of this example'], [
    ['1. School A', 'Child qualifies, but ranks below the available places.', 'No offer from A.'],
    ['2. School B', 'A place can be offered.', 'B is the highest available preference.'],
    ['3. School C', 'A place can also be offered.', 'The family receives B rather than C.'],
  ]),
  p('The lesson is not to place a less-preferred school first to try to make it “safer”. It is to include realistic options you would accept, while understanding that no preference is guaranteed. Check the correct school name and any separate forms: similarly named schools can be easy to confuse.'),
  h('Before applying: make a one-page evidence sheet'),
  ul(
    'School and entry year: copy these from the official policy, not a search snippet.',
    'Test registration: record whether a separate registration or supplementary form is required.',
    'Allocation: note the relevant priority category, evidence and any distance or score rule.',
    'Practical fit: record the daily journey, support needs and what your child thought after visiting.',
    'Application: check the home authority’s process, deadline and confirmation of submission.'
  ),
  p('I would keep qualification and school-place application on separate lines. A test result is not a substitute for applying. [GOV.UK’s school-choice guidance](https://www.gov.uk/schools-admissions/choosing-schools) explains the starting point for England and directs families to their local council. Our [school directory](/schools) can help you find a school’s official admissions source.'),
  h('If the offer has already arrived and it is not your first choice'),
  p('First read the refusal and offer information carefully, including the response deadline. I would not give up an available place on the assumption that a waiting list or appeal must succeed. Ask the authority how accepting the offered place interacts with the options you want to pursue, and follow its instructions.'),
  p('For a waiting list, [GOV.UK says to contact the school or council](https://www.gov.uk/schools-admissions/school-waiting-lists). Check how to join, whether you must renew your request, and how priority is decided. Do not assume that joining earlier permanently fixes your position. Our [waiting-list guide](/blog/how-do-waiting-lists-work-for-grammar-schools) explains the questions to ask.'),
  p('An appeal is a separate route following refusal. [GOV.UK’s appeals guidance](https://www.gov.uk/schools-admissions/appealing-a-schools-decision) says the decision letter explains how to appeal, and each rejection requires a separate appeal. Read the actual reason for refusal and the evidence requirements; passing a test alone does not settle an oversubscription appeal. Our [appeals guide](/blog/how-do-grammar-school-appeals-work) provides further context.'),
  h('What I would say to a child'),
  p('Keep the conversation about the process, not their worth: “You met the test standard. The places are allocated using other rules too, and we are checking our options.” There is no need to compare their score with classmates or promise that a particular school will eventually offer. Make room to discuss what they might enjoy at the realistic alternatives.'),
  h('A useful next step for 2027 preparation'),
  p('Before choosing another paper, use the [school guides](/schools) to check the assessment route and entry year. Then choose suitable [free papers and worked answers](/papers), with [original mocks](/mock-exams) where useful for practice. Our materials teach skills; their results cannot establish admission eligibility or predict an offer.'),
  p('Official sources linked above checked on 3 December 2026. The allocation example is fictional. This update does not confirm any unannounced 2027 test dates or promise a school place.'),
];

export function applyEditorial20261203(post: BlogPost): BlogPost {
  const slug = post.slug;
  const common = { updatedAt: '2026-12-03', editorial: true, images: [] };
  if (slug === 'best-11-plus-practice-papers-and-past-papers') return { ...post, ...common, title: "Official Past Papers vs Commercial Practice Papers: What's the Difference?", desc: 'Check who issued an 11 Plus paper, pair school English questions with their reading booklet, and choose useful free practice with answers.', readTime: '6 min read', imageUrl: `/blog-artwork/${slug}.webp`, imageAlt: 'Editorial illustration of hands comparing a specimen sheet and reading booklet with an unbranded practice book.', content: papers };
  if (slug === 'common-11-plus-maths-mistakes-to-avoid') {
    const first = post.content.findIndex(b => b.type === 'h2' && b.text.startsWith('1. Comparing'));
    const lastQuestion = post.content.reduce((last, b, i) => b.type === 'question' ? i : last, -1);
    return { ...post, ...common, subject: 'maths', title: 'Why Children Who Are Good at Maths Still Lose Marks in the 11 Plus', desc: 'Find the step behind a lost maths mark, try eight original worked examples, and choose a focused correction instead of another full paper.', readTime: '8 min read', imageUrl: `/blog-artwork/${slug}.webp`, imageAlt: 'Editorial illustration of a child tracing a missed step on a worksheet beside counters, an eraser and a magnifying glass.', content: [...mathsIntro, ...post.content.slice(first, lastQuestion + 1), ...mathsEnd] };
  }
  if (slug === 'what-happens-if-my-child-passes-the-11-plus-but-doesnt-get-a-place') return { ...post, ...common, title: "Why Passing the 11 Plus Doesn't Always Mean Getting Your First-Choice School", desc: 'Understand qualification, oversubscription and preference order, with a fictional allocation example and practical steps before and after offers.', readTime: '6 min read', imageUrl: `/blog-artwork/${slug}.webp`, imageAlt: 'Editorial illustration of a parent and child looking at alternative routes to fictional schools on a map.', content: admissions };
  return post;
}
