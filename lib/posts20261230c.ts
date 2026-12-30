import type { BlogPost, BlockType } from './blogPosts';

// 30 December 2026, final pass: straight answers first, our own cover images, no hotlinked pictures.

const p = (text: string): BlockType => ({ type: 'p', text });

// Replaces the first paragraph with a direct answer.
const ANSWERS: Record<string, string> = {
  'how-to-register-my-child-for-the-11-plus': 'Register on the website of the school, council or group of schools that runs your test. For tests in September 2027, most open between April and June and close between June and July. Gloucestershire and Reading School are earlier. Children at Buckinghamshire state primaries are entered automatically. See [registration dates for your area](/exam-dates). Registering for the test does not apply for a school place: that is a separate council form, due by 31 October 2027.',
  'what-is-a-super-selective-grammar-school': 'A super-selective grammar school gives its places to the children with the highest scores, so passing the test is not enough. Queen Elizabeth’s in Barnet, St Olave’s and Wilson’s all work this way. Most other grammar schools set a pass mark, then choose by distance or catchment. “Super-selective” is a nickname and not an official type of school.',
  'do-grammar-schools-have-feeder-primary-schools': 'Some do, but many do not. Reading School, for example, gives some priority to children at named primary schools, while St Olave’s says it has no links with any. A primary that sends lots of children to a grammar school is not a feeder unless the admissions policy names it. Look for the word “feeder” or a list of schools in the policy for your year of entry.',
  'how-does-pupil-premium-priority-work-for-grammar-schools': 'Many grammar schools move children who get pupil premium or free school meals up the list for a place. Some hold a set number of places for them, and some accept a slightly lower score. Your child still has to sit the test. Wilson’s School, for example, offers up to 14 Year 7 places a year to boys who can get free school meals. You usually have to send proof by a deadline, so check the form early.',
  'do-grammar-schools-have-banding-or-lotteries': 'Banding, no. It is a way for non-selective schools to take a mix of abilities. Lotteries are rare in grammar schools and normally only settle a tie, when two children have the same score and live the same distance away. Most places go by test score, distance or both.',
  'do-grammar-schools-provide-bus-or-transport-options': 'Some run or promote their own coaches, which you pay for, and many children use ordinary buses and trains. Free council travel is not automatic. It usually applies when the school is the nearest suitable one and more than three miles away, and a grammar school further off often does not count. Check the council’s travel policy before you accept a place.',
  'how-to-appeal-an-11-plus-result-or-school-allocation': 'There are two different routes. If your child just missed the pass mark, ask whether your area offers a review, because deadlines are short. If the school turns you down for a place in March, you can appeal to an independent panel. The refusal letter tells you how and by when, and you must get at least 20 school days. The panel will want evidence that your child is working at grammar school level.',
  'are-grammar-schools-too-pressured-or-stressful-for-some-children': 'For some children, yes. The pace is quick, homework adds up, and a child who was top of the class may land in the middle. Many others love it. It depends more on the school and the child than on the word “grammar”. Children who only got in after very heavy tutoring, or who worry a lot about tests, are the ones to think hardest about.',
  'what-are-the-grammar-school-admission-criteria': 'First your child has to pass the test. Then, if more children pass than there are places, the school works down a published list. It normally starts with children in care and children whose support plan names the school. After that come things like pupil premium, brothers and sisters, catchment, distance and test score. The order differs from school to school, and it decides who gets in.',
};

// General notes that sat between the question and the answer.
const FILLER = [
  /^(Planning|Preparing) for an? [^?]*2027\?/,
  /^For families preparing for an 11 Plus exam taken in 2027/,
  /^This guide (is for families|focuses on (exams|state grammar)|concerns (England|state grammar))/,
  /^For exams taken in 2027, families will commonly/,
];

export function applyFinalPass(posts: BlogPost[]): BlogPost[] {
  return posts.map((post) => {
    const answer = ANSWERS[post.slug];
    let content = post.content;
    if (!post.subject) content = content.filter((b, i) => i === 0 || i > 6 || !('text' in b) || b.type === 'h2' || b.type === 'h3' || !FILLER.some((re) => re.test(b.text)));
    if (answer) content = [p(answer), ...content.slice(content[0]?.type === 'p' ? 1 : 0)];
    const own = post.imageUrl.startsWith('/blog-artwork/');
    return {
      ...post,
      content,
      images: post.images.filter((src) => src.startsWith('/')),
      ...(answer ? { updatedAt: '2026-12-30' } : {}),
      ...(own ? {} : { imageUrl: `/blog-artwork/cover-${post.slug}.webp`, imageAlt: `Illustrated cover for our guide: ${post.title.replace(/[?.]$/, '')}` }),
    };
  });
}
