import type { BlogPost, BlockType } from './blogPosts';
const p=(text:string):BlockType=>({type:'p',text});
const h=(text:string):BlockType=>({type:'h2',text});
const q=(text:string,answer:string,explanation:string):BlockType=>({type:'question',text,answer,explanation});
const persona=p('Written in the voice of Lisa, our fictional editorial persona. Lisa is not a verified former headteacher; no personal professional or parenting experience is claimed.');
const vocabulary='how-to-improve-11-plus-vocabulary-quickly';
const openDay='what-questions-should-i-ask-on-a-grammar-school-open-day';

export function applyEditorial20261207(post:BlogPost):BlogPost {
 if(post.slug===vocabulary) return {...post,
  title:"Why Using Bigger Words Doesn't Necessarily Make a Story Better",
  desc:'Help your child choose words for meaning, mood and character, with original sentence comparisons, explained answers and a practical vocabulary routine.',
  updatedAt:'2026-12-07',readTime:'6 min read',editorial:true,
  imageUrl:`/blog-artwork/${vocabulary}.webp`,images:[],
  imageAlt:'Editorial illustration of a child revising a notebook beside a robin at the window and decorative paper feathers.',
  content:[
   p('Your child replaces “went” with a word from a thesaurus, looks pleased, and hands the story back. The new word is longer. But has it made the action clearer? That is the question I would ask before praising the change.'),persona,
   p('I want children to enjoy discovering words. I also want them to know what those words let a reader see, hear or understand. A familiar word used deliberately can do a better job than an unfamiliar one chosen mainly to look impressive. The aim is a wider choice, followed by a sensible choice.'),
   h('Compare the picture, not the number of syllables'),
   p('Here are three original versions of the same moment: “The bird went across the lawn.” “The bird locomoted across the verdant expanse.” “The robin hopped across the wet lawn.”'),
   p('The first leaves the movement vague. The second uses conspicuous wording but still does not tell me exactly how the bird moved; it also sounds more technical than this small garden scene needs. The third names the bird and the action. “Wet” adds a detail the reader can picture. Those choices are useful because of what they communicate, not because every short word is better.'),
   p('If the bird were injured and dragging a wing, “hopped” might be wrong. If the narrator were a comic scientist, deliberately technical wording might serve the voice. I would ask your child what they intend before offering a replacement. Precision depends on the scene.'),
   h('What the published guidance actually supports'),
   p('The [CSSE sample writing criteria](https://csse.org.uk/storage/2020/05/ECW-Sample-Mark-Scheme.pdf) value ambitious vocabulary when it communicates effectively and warn against elaborate wording that obscures meaning. That is evidence from one published sample rubric, not a universal marking rule or confirmation of a 2027 test format.'),
   p('The [DfE English curriculum](https://www.gov.uk/government/publications/national-curriculum-in-england-english-programmes-of-study/national-curriculum-in-england-english-programmes-of-study) asks pupils in Years 5 and 6 to consider how vocabulary choices affect meaning. I would use that as a learning goal: explain why the word fits. I would not promise extra entrance-exam marks for a particular word, a fixed number of adjectives or a longer sentence.'),
   h('Three questions before keeping a replacement'),
   {type:'ol',items:['Does it mean what you intend here? Check the whole sentence, not just the dictionary heading.','Does it suit the speaker and situation? A frightened child and a formal narrator may express the same idea differently.','What does it add? Keep a useful distinction; remove a word that repeats the same information or makes the action harder to follow.']},
   p('“Said” can quietly identify a speaker while the dialogue carries the meaning. “Whispered” adds something when low volume matters. “Muttered” suggests low, indistinct speech and can suggest a mood in context, but it does not prove that a character is angry. I would not replace every “said” simply to avoid repetition.'),
   h('Try three original editing choices'),
   q('Leo leaned towards Sam so the sleeping baby would not hear. “The key is under the mat,” he ___. Which fits best here: whispered, bellowed or announced?', 'Whispered.', 'The sentence gives a reason for speaking quietly. Bellowed conflicts with that purpose. Announced describes making something known but does not supply the low volume that matters here.'),
   q('Asha agreed to carry the box but wished someone else would do it. Is “reluctant” or “delighted” the better description? What would change if she were delighted?', 'Reluctant fits; delighted would suggest she was very pleased.', 'Her agreement does not mean enthusiasm. Changing the adjective would change her attitude, not merely make the sentence sound different.'),
   q('“The gate was old, ancient and very aged.” Suggest one revision that gives the reader a more useful picture.', 'One possible revision: “Rust flaked from the gate as Arun pushed it open.”', 'The original repeats the idea of age. The revision offers a visible detail and an action. It adds imagined information, so it is a creative revision, not a factual inference from the original sentence. Other clear revisions can work.'),
   h('Keep learning words, but learn their uses'),
   p('A word bank is a starting point. I would choose a few unfamiliar words from reading or relevant practice, check their meaning, then ask for a fresh sentence. A thesaurus offers possibilities; it cannot decide which sense belongs in your story. For example, “bright” in “a bright light” and “a bright idea” does different work.'),
   ...post.content.slice(2,8),
   h('Check meaning before using it in a story'),
   ...post.content.slice(10,14),
   h('Make the next revision small enough to explain'),
   p('Take one paragraph your child has already written. Ask them to keep one word that works, replace one that is vague, and explain both decisions. Read the paragraph aloud afterwards. Has the intended scene become clearer, or has attention shifted to a word that feels out of place? Do not turn every sentence into a correction exercise.'),
   p('When a new word remains uncertain, return to it in another context rather than adding a long list. The [EEF literacy guidance](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/literacy-ks2) supports teaching words explicitly, meeting them repeatedly and having opportunities to use them. This is a practical learning routine, not a promise of rapid score improvement.'),
   p('For exams taken in 2027, check the chosen school’s current task instructions; not every assessment includes a story. Use our [English hub](/subjects/english), [synonyms and antonyms guide](/blog/11-plus-synonyms-antonyms) and [free papers with answers](/papers) for relevant practice. Our exercises are original independent practice, not official school questions or an endorsed 2027 paper.'),
   p('Sources and original answers checked on 7 December 2026. The six answer panels include possible creative responses where more than one revision can work.')
  ]};
 if(post.slug===openDay) return {...post,
  title:'What to Look for at a Grammar School Open Day Beyond the Exam Results',
  desc:'Use a practical visit record to compare teaching, support, travel and activities, separating what you saw from what still needs checking.',
  updatedAt:'2026-12-07',readTime:'6 min read',editorial:true,
  imageUrl:`/blog-artwork/${openDay}.webp`,images:[],
  imageAlt:'Editorial illustration of a parent and child talking with a welcoming adult at a classroom doorway during a school visit.',
  content:[
   p('The science demonstration was lively, the pupils were welcoming and the results slide looked impressive. Then you get home and realise you still do not know what would happen if your child struggled with homework. I would use an open day to answer that kind of ordinary question as well as enjoying the tour.'),persona,
   p('Results are worth examining, but they cannot tell you on their own how your child would experience a school. Nor can a single visit show you everything. A useful visit leaves you with specific observations, answers you can check and a short list of unresolved questions.'),
   h('Choose the questions that could change your decision'),
   p('Before booking, ask your child what they want to find out. Then write down a few practical priorities together. These might be getting help without embarrassment, finding somewhere calm at lunchtime, joining an activity or managing the journey. Your priorities do not have to match another family’s.'),
   p('For each priority, decide who can answer it. A pupil can describe what happened to them. A subject teacher can explain classroom routines. The special educational needs coordinator, or SENCO, can discuss support needs. Admissions staff can point you towards the published arrangements. I would avoid treating one friendly answer as evidence for every part of school life.'),
   h('Use a three-part visit record'),
   {type:'table',headers:['Evidence to record','Example to write down','What still needs checking'],rows:[['What I observed','A pupil asked a question and the adult explained it patiently.','Would my child know how to seek help in a normal lesson? One exchange is only a small sample.'],['What someone told me','A pupil guide said they attend a lunchtime club.','Can Year 7 pupils join, how are places allocated, and what happens if it is full?'],['What a published document says','The school’s current support information names a contact role.','How would that process apply to my child, and is the document current?']]},
   p('Add the date and the staff role or document link. “Everyone seemed happy” is an impression worth discussing, but it is different from a description of what happens after a child reports a problem. This record helps you see gaps without pretending you can score a school objectively from one evening.'),
   h('Ask how provision works on an ordinary day'),
   ...post.content.slice(3,10).map(b=>b.type==='table'?{...b,rows:b.rows.map(row=>row.map(cell=>cell==='Pastoral care — tutor or year leader'?'Pastoral care — form teacher or year leader':cell))}:b),
   p('The [Hertfordshire Local Offer guidance](https://www.hertfordshire.gov.uk/microsites/local-offer/education-support/education-options/choosing-the-right-school.aspx) recommends considering the child’s needs, visiting settings and discussing support with appropriate staff. A private follow-up lets you describe a specific need without sharing personal information with a tour group. Ask how support would be put into practice; a general reassurance is not an individual plan.'),
   h('Test whether the attractive opportunity is usable'),
   p('A club matters differently if your child can attend it every week or cannot get home afterwards. I would check the ordinary-day timetable and the later journey separately, including waiting, changes and the final walk. If you try the journey, use a relevant time of day; an open-evening trip is not a weekday-morning trial. Check fares and eligibility with the operator or council rather than assuming a school place includes transport.'),
   p('Here is an invented comparison, not a report about real schools. School A offers an activity your child wants, but you have not established whether a late bus runs. School B has fewer activities that interest them, but one suitable club and a journey you have checked. I would leave the late-bus question visibly unresolved, rather than award A extra points for a list your child might not be able to use. A confirmed route could change that decision.'),
   p('Ask the same practical questions about equipment, trips and uniform: what is required, what is optional and where can you read the current policy? There is no universal amount to budget from this article. Request the relevant information rather than relying on another family’s spending.'),
   h('Keep the visit separate from admissions eligibility'),
   p('An open-day booking is not test registration or a school application. [GOV.UK’s choosing-schools guidance](https://www.gov.uk/schools-admissions) points families towards visits, policies, curriculum information and performance information. Use the school’s published admissions arrangements and your council’s application guidance for the formal process.'),
   p('If you are preparing for an examination taken in calendar 2027, write that test year and the intended school-entry year separately on your notes. Do not assume that a page headed “2027 entry” describes a test taken in 2027. Ask which cycle a staff answer concerns, and leave future dates or formats unconfirmed until the relevant school or consortium publishes them.'),
   h('Finish with a decision you can explain'),
   {type:'ol',items:['Ask your child what felt welcoming, difficult or surprising before giving your own verdict.','Return to your original priorities. Record what you learnt and what remains unanswered.','Follow up the important gaps with the relevant school contact; ask for a policy or practical explanation where appropriate.','Compare schools on the same needs. A strength in one area does not automatically cancel a difficulty that matters greatly to your child.']},
   p('I would rather leave a question unanswered on the page than fill it with optimism. You do not have to decide on the walk back to the car. Use our [school profiles](/schools) to organise further research and our [open-events guide](/blog/when-are-grammar-school-open-days-and-visits) for the separate job of finding and checking visit arrangements.'),
   p('Once you have a workable shortlist, visit [free papers and answers](/papers) and choose resources relevant to each school’s verified assessment. Official materials are labelled separately from our original practice; a practice score is not an admission decision. Use [mocks](/mock-exams) only where their stated subjects and settings fit the practice your child needs.'),
   p('Reviewed against the linked official guidance on 7 December 2026. This is an independent decision aid, not a school ranking, inspection or promise of a place.')
  ]};
 return post;
}
