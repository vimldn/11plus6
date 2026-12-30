import { mc, type Fig, type MockTest, type Shape } from './types';
import { cd, nv, row, s } from './nvr';

const passage = { title: 'Dancing in the Dark', paras: [
  'Imagine that you have found the best cake shop in the world. You want to tell your sisters how to get there, but you cannot speak, draw a map or point. It is also completely dark. What would you do? If you were a honeybee, you would dance.',
  'A bee that finds a good patch of flowers flies home to the hive and walks about on the upright surface of the honeycomb in a tight figure of eight. Each time she reaches the middle, she runs in a straight line, shaking her body from side to side so fast that she becomes a blur. This is called the waggle dance. Her sisters crowd round, touching her with their antennae, because in the gloom of the hive they must feel the dance rather than watch it.',
  'The dance is not a celebration. It is a set of directions. If the dancer waggles straight up the comb, the flowers lie towards the sun. If she waggles to the right of that line, the flowers lie the same angle to the right of the sun. The longer each waggle lasts, the further her sisters must fly. A dancer who has found something really good repeats the run again and again, while one who has found something ordinary soon loses interest, and so does her audience.',
  'For a long time, people noticed the dancing, but nobody could say what it was for. The puzzle was solved by an Austrian scientist, Karl von Frisch, who spent many patient summers putting spots of paint on bees’ backs, setting out dishes of sugar water, and watching who turned up. Some scientists thought that the idea was absurd. An insect, they said, could not possibly have a language. Von Frisch kept counting. In 1973 he was awarded a share of a Nobel Prize.',
  'There is one more surprise. The sun moves across the sky during the day, and a bee may go on dancing for a long time inside a hive with no windows. Yet she slowly changes the angle of her dance to keep up with it, as if she carried a tiny clock. That is not bad for a creature whose brain is about the size of a sesame seed.',
] };

const english = mc('k2e', [
  ['Writing choices', 'Why does the writer begin by asking you to imagine a cake shop?', 'To help you understand the bee’s problem', ['To show that bees like cake', 'To make you feel hungry', 'To explain where bees live', 'To prove that dancing is fun'], 'The cake shop stands for the flowers. You have good news to share and no easy way to share it, just like the bee.'],
  ['Finding details', 'Where does the bee dance?', 'On the honeycomb inside the hive', ['On a patch of flowers', 'On the roof of the hive', 'In the air above the hive', 'On a dish of sugar water'], 'She “flies home to the hive” and dances on “the upright surface of the honeycomb”.'],
  ['Vocabulary in context', 'What does “she becomes a blur” tell you about the bee?', 'She moves too fast to be seen clearly', ['She disappears', 'She is covered in dust', 'She falls asleep', 'She changes colour'], 'A blur is something that you cannot see sharply, often because it is moving quickly.'],
  ['Finding details', 'Why do the other bees touch the dancer?', 'It is too dark to see her well', ['They want to stop her dancing', 'They are cleaning her', 'They want to steal her food', 'They are trying to keep warm'], '“In the gloom of the hive they must feel the dance rather than watch it.”'],
  ['Vocabulary in context', 'Which word is closest in meaning to “gloom”?', 'darkness', ['warmth', 'noise', 'sadness', 'silence'], '“Gloom” can mean sadness, but here it is about the lack of light in the hive.'],
  ['Finding details', 'A bee waggles straight up the comb. Where are the flowers?', 'In the direction of the sun', ['Directly above the hive', 'Behind the hive', 'To the right of the sun', 'Very far away'], 'The third paragraph says that straight up means “towards the sun”.'],
  ['Inference', 'One bee’s waggle is short. Another bee’s waggle is long. What does this tell you?', 'The first bee’s flowers are closer', ['The first bee’s flowers are better', 'The first bee is more tired', 'The first bee is younger', 'The first bee’s flowers are nearer to the sun'], 'The longer each waggle lasts, the further away the flowers are, so a short one means that they are near.'],
  ['Inference', 'How could you tell that a dancer had found very good flowers?', 'She would repeat her run many times', ['She would dance outside', 'She would dance more slowly', 'She would dance alone', 'She would stop as soon as she could'], 'A bee with good news goes on “again and again”. One with ordinary news soon stops.'],
  ['Inference', 'Why did von Frisch put spots of paint on the bees?', 'So that he could tell which bee was which', ['To make them easier to catch', 'To attract other insects', 'To keep them warm', 'To help them find the sugar water'], 'He was “watching who turned up”, so he needed to be able to recognise each bee.'],
  ['Vocabulary in context', 'Which word is closest in meaning to “absurd”?', 'ridiculous', ['clever', 'dangerous', 'famous', 'boring'], 'They thought that it was silly to say an insect had a language.'],
  ['Inference', 'What does “Von Frisch kept counting” suggest about him?', 'He did not give up when others doubted him', ['He was not very good at maths', 'He had not heard what they said', 'He wanted to become rich', 'He agreed with the other scientists'], 'The short sentence comes just after the doubts. He carried on with his work anyway.'],
  ['Finding details', 'What happened in 1973?', 'Von Frisch shared a Nobel Prize', ['Von Frisch began to study bees', 'The waggle dance was first seen', 'Scientists taught a bee to dance', 'Von Frisch moved to Austria'], 'He was given “a share of a Nobel Prize”.'],
  ['Inference', 'Why does a bee need to change the angle of her dance during the day?', 'The sun has moved but the flowers have not', ['The flowers have moved', 'She has become tired', 'The hive has turned round', 'It has become too dark to dance'], 'The directions are measured from the sun. When the sun moves, the directions must change too.'],
  ['Figurative language', '“As if she carried a tiny clock” means that the bee:', 'seems to know how much time has passed', ['is wearing something on her back', 'makes a ticking noise', 'is always early', 'can see the sun through the wall'], 'She cannot see the sun, but she still keeps up with it, so she must be able to sense time.'],
  ['Inference', 'What does the writer feel about honeybees?', 'Impressed by how clever they are', ['Afraid of being stung', 'Worried that they are dying out', 'Annoyed by their dancing', 'Sorry for them because they are small'], '“That is not bad for a creature whose brain is about the size of a sesame seed” is a playful way to show admiration.'],
  ['Spelling', 'Which word is spelt incorrectly?', 'tommorow', ['borrow', 'follow', 'narrow', 'sorrow'], 'The correct spelling is “tomorrow”, with one m and double r.'],
  ['Spelling', 'Which word is spelt incorrectly?', 'neccessary', ['successful', 'possible', 'accurate', 'impossible'], 'The correct spelling is “necessary”: one collar (c) and two socks (s).'],
  ['Spelling', 'Which word is spelt incorrectly?', 'wierd', ['fierce', 'pierce', 'neighbour', 'chief'], 'The correct spelling is “weird”. It does not follow the usual rule.'],
  ['Punctuation', 'Which sentence is punctuated correctly?', 'The children’s coats were wet.', ['The childrens’ coats were wet.', 'The childrens coats were wet.', 'The children’s coat’s were wet.', 'The childrens coat’s were wet.'], '“Children” is already plural, so the apostrophe goes before the s. The coats do not own anything.'],
  ['Punctuation', 'Which sentence is punctuated correctly?', '“I’m hungry,” said Omar.', ['“I’m hungry” said, Omar.', '“I’m hungry”, Said Omar.', '“Im hungry,” said Omar.', 'I’m hungry, “said Omar.”'], 'The comma goes inside the speech marks, and “I’m” needs an apostrophe because letters are missing.'],
  ['Punctuation', 'Which sentence is punctuated correctly?', 'After lunch, we walked to the river.', ['After, lunch we walked to the river.', 'After lunch we, walked to the river.', 'After lunch we walked, to the river.', 'After lunch; we walked to the river.'], 'The comma comes after the opening phrase that tells you when.'],
  ['Grammar', 'Choose the word that completes the sentence: The box of old photographs ___ on the shelf.', 'is', ['are', 'were', 'be', 'have'], 'The verb goes with “box”, not with “photographs”. There is only one box.'],
  ['Grammar', 'Choose the words that complete the sentence: Dad gave the tickets to my sister and ___.', 'me', ['I', 'myself', 'mine', 'my'], 'Take away “my sister and”. You would say “Dad gave the tickets to me”.'],
  ['Word classes', 'Which word is an adjective in this sentence? “The hungry fox crept slowly towards the farm.”', 'hungry', ['fox', 'crept', 'slowly', 'towards'], '“Hungry” describes the fox. “Slowly” is an adverb.'],
  ['Word classes', 'Which word is a verb in this sentence? “A loud noise suddenly woke the baby.”', 'woke', ['loud', 'noise', 'suddenly', 'baby'], '“Woke” is what the noise did.'],
]);

const maths = mc('k2m', [
  ['Calculation', 'What is 7,204 − 2,568?', '4,636', ['5,364', '4,736', '4,646', '5,636'], '7,204 − 2,600 = 4,604. You took away 32 too many, so add it back.', '7204-2568'],
  ['Calculation', 'What is 48 × 15?', '720', ['620', '480', '700', '288'], '48 × 10 = 480, and half of that is 240. 480 + 240 = 720.', '48*15'],
  ['Calculation', 'What is 2,016 ÷ 6?', '336', ['306', '326', '361', '346'], '1,800 ÷ 6 = 300 and 216 ÷ 6 = 36.', '2016/6'],
  ['Fractions', 'What is ¾ of 92?', '69', ['23', '46', '72', '66'], '92 ÷ 4 = 23, then 23 × 3 = 69.', '92*3/4'],
  ['Fractions', 'What is ⅖ + 3/10?', '7/10', ['5/15', '1/2', '5/10', '6/50'], '⅖ is the same as 4/10. 4/10 + 3/10 = 7/10.', '2/5+3/10'],
  ['Decimals', 'What is 6.3 − 2.75?', '3.55', ['4.45', '3.65', '4.55', '3.45'], 'Write 6.3 as 6.30, then take away 2.75.', '6.3-2.75'],
  ['Percentages', 'A jacket costs £85. It is reduced by 20%. What is the new price?', '£68', ['£17', '£65', '£70', '£102'], '10% is £8.50, so 20% is £17. £85 − £17 = £68.', '85*0.8'],
  ['Place value', 'What is the value of the 7 in 3.472?', '7 hundredths', ['7 tenths', '7 thousandths', '7 tens', '7 units'], 'The first place after the point is tenths, and the second is hundredths.'],
  ['Rounding', 'A number is 6,000 when rounded to the nearest hundred. Which of these could it be?', '5,962', ['5,949', '6,050', '6,099', '5,900'], 'It must be at least 5,950 and less than 6,050.', '5962>=5950&&5962<6050&&[5949,6050,6099,5900].every(n=>n<5950||n>=6050)'],
  ['Time', 'A cake must bake for 95 minutes. It goes in at 10:40. When should it come out?', '12:15', ['12:35', '11:35', '12:05', '11:45'], '95 minutes is 1 hour 35 minutes. An hour later is 11:40, and 35 more makes 12:15.', '(10*60+40+95)-(12*60+15)'],
  ['Area and perimeter', 'A rectangle is 15cm long and has an area of 90cm². What is its perimeter?', '42cm', ['6cm', '21cm', '105cm', '36cm'], 'The width is 90 ÷ 15 = 6cm. 2 × (15 + 6) = 42.', '2*(15+90/15)'],
  ['Area and perimeter', 'A triangle has a base of 12cm and a height of 7cm. What is its area?', '42cm²', ['84cm²', '19cm²', '38cm²', '21cm²'], 'Half of 12 × 7. 12 × 7 = 84, and half of 84 is 42.', '12*7/2'],
  ['Angles', 'Two equal angles and an angle of 112° make a straight line. How big is each of the equal angles?', '34°', ['68°', '56°', '44°', '36°'], 'Angles on a straight line add up to 180°. 180 − 112 = 68, shared between two is 34.', '(180-112)/2'],
  ['Ratio', 'In a class there are 4 girls for every 3 boys. There are 12 boys. How many children are in the class?', '28', ['16', '21', '24', '19'], '12 boys is 4 groups of 3, so there are 4 × 4 = 16 girls. 12 + 16 = 28.', '12+12/3*4'],
  ['Ratio', 'Six notebooks cost £8.10. How much do four cost?', '£5.40', ['£5.20', '£6.10', '£4.05', '£1.35'], 'One costs £1.35. 4 × £1.35 = £5.40.', '8.1/6*4'],
  ['Averages', 'Mia scored 14, 18 and 13 in three games. What must she score in the fourth game to have a mean of 16?', '19', ['16', '15', '17', '64'], 'The total must be 4 × 16 = 64. She has 45 so far, and 64 − 45 = 19.', '4*16-(14+18+13)'],
  ['Algebra', 'I think of a number, double it and add 9. The answer is 41. What was my number?', '16', ['25', '32', '20', '14'], 'Work backwards: 41 − 9 = 32, and 32 ÷ 2 = 16.', '(41-9)/2'],
  ['Order of operations', 'What is 20 − 12 ÷ 4?', '17', ['2', '8', '5', '12'], 'Divide first: 12 ÷ 4 = 3. Then 20 − 3 = 17.', '20-12/4'],
  ['Sequences', 'What is the missing number? 80, 73, 66, …, 52', '59', ['58', '60', '61', '56'], 'The numbers go down in sevens.', '66-7'],
  ['Factors and multiples', 'Which of these is a prime number?', '43', ['39', '51', '57', '49'], '39 = 3 × 13, 51 = 3 × 17, 57 = 3 × 19 and 49 = 7 × 7.', '[...Array(43)].every((_,k)=>k<2||43%k!==0)&&[39,51,57,49].every(n=>[3,7].some(d=>n%d===0))'],
  ['Probability', 'A spinner has eight equal parts: 3 red, 1 blue and 4 green. What is the probability of red?', '⅜', ['⅝', '1/3', '½', '3/5'], '3 of the 8 equal parts are red.', '3/8'],
  ['Volume', 'A cube has edges of 4cm. What is its volume?', '64cm³', ['16cm³', '12cm³', '48cm³', '96cm³'], '4 × 4 × 4 = 64. (96 is the area of all its faces.)', '4**3'],
  ['Measures', 'A jug holds 1.5 litres. How many 250ml glasses can be filled from it?', '6', ['4', '5', '8', '60'], '1.5 litres is 1,500ml. 1,500 ÷ 250 = 6.', '1500/250'],
  ['Money', 'Sam buys three rolls at 65p each and a drink for £1.20. How much change does he get from £5?', '£1.85', ['£3.15', '£1.95', '£2.85', '£1.75'], '3 × 65p = £1.95. £1.95 + £1.20 = £3.15. £5 − £3.15 = £1.85.', '5-(3*.65+1.2)'],
  ['Word problems', 'A school hires coaches that each hold 52 people. How many coaches are needed for 230 people?', '5', ['4', '6', '3', '7'], '4 coaches hold 208 people. The other 22 still need a seat, so it takes 5.', 'Math.ceil(230/52)'],
]);

const verbal = mc('k2v', [
  ['Codes', 'The code for HOUSE is KRXVH. What is the code for TABLE?', 'WDEOH', ['WDEPH', 'VCDNG', 'WCEOH', 'QXYIB'], 'Each letter moves on by three places.', 'enc:TABLE:3'],
  ['Codes', 'The code for GREEN is FQDDM. What does the code BKNTC mean?', 'CLOUD', ['CLOWN', 'BLOOD', 'CLOTH', 'PROUD'], 'Each code letter is one place before the real one, so move forward by one.', 'enc:BKNTC:1'],
  ['Codes', 'If the code for STEAM is 53142, which word has the code 3142?', 'TEAM', ['MEAT', 'SEAT', 'MATE', 'TAME'], 'S is 5, T is 3, E is 1, A is 4 and M is 2. So 3, 1, 4, 2 spells TEAM.', "[3,1,4,2].map(n=>({5:'S',3:'T',1:'E',4:'A',2:'M'})[n]).join('')"],
  ['Letter sequences', 'Which pair of letters comes next? AC, DF, GI, JL, …', 'MO', ['MN', 'NP', 'LN', 'KM'], 'Both letters move on by three places each time.', "shift('JL',3)"],
  ['Letter sequences', 'What is the next letter? B, C, E, H, L, …', 'Q', ['P', 'O', 'R', 'M'], 'Move on 1, then 2, then 3, then 4, and then 5. Five after L is Q.', "shift('L',5)"],
  ['Closest meaning', 'Which word is closest in meaning to “timid”?', 'shy', ['tiny', 'bold', 'early', 'tired'], 'A timid animal is easily frightened. “Bold” is the opposite.'],
  ['Closest meaning', 'Which word is closest in meaning to “assist”?', 'help', ['resist', 'attend', 'harm', 'sit'], 'To assist someone is to help them.'],
  ['Closest meaning', 'Which word is closest in meaning to “fatigue”?', 'tiredness', ['fitness', 'sadness', 'illness', 'energy'], 'Fatigue is the feeling of being worn out.'],
  ['Closest meaning', 'Which word is closest in meaning to “genuine”?', 'real', ['clever', 'fake', 'gentle', 'costly'], 'A genuine signature is not a copy. “Fake” is the opposite.'],
  ['Opposite meaning', 'Which word is most opposite in meaning to “arrive”?', 'depart', ['reach', 'travel', 'return', 'wait'], 'Trains arrive at a station and then depart from it.'],
  ['Opposite meaning', 'Which word is most opposite in meaning to “rough”?', 'smooth', ['bumpy', 'tough', 'round', 'quiet'], 'Sandpaper is rough and glass is smooth.'],
  ['Opposite meaning', 'Which word is most opposite in meaning to “humble”?', 'boastful', ['modest', 'poor', 'honest', 'crumbly'], 'A humble person does not show off. “Modest” means nearly the same as humble.'],
  ['Compound words', 'Which one word can go before all of these? _fall _proof _colour', 'water', ['rain', 'fire', 'snow', 'oil'], 'waterfall, waterproof and watercolour.'],
  ['Compound words', 'Which one word can go after all of these? bed_ class_ bath_', 'room', ['time', 'mate', 'side', 'robe'], 'bedroom, classroom and bathroom.'],
  ['Word groups', 'Four of these words go together. Which one does not belong?', 'elbow', ['ankle', 'knee', 'shin', 'thigh'], 'The other four are parts of the leg.'],
  ['Word links', 'Complete the sentence in the best way: Bird is to nest as bee is to …', 'hive', ['honey', 'wing', 'flower', 'sting'], 'A bird lives in a nest, and a bee lives in a hive.'],
  ['Word links', 'Complete the sentence in the best way: Author is to book as composer is to …', 'music', ['piano', 'orchestra', 'concert', 'poem'], 'An author writes a book, and a composer writes music.'],
  ['Number sequences', 'What is the next number? 2, 6, 5, 15, 14, 42, …', '41', ['43', '126', '40', '45'], 'The pattern is multiply by 3, then take away 1. 42 − 1 = 41.', '42-1'],
  ['Number sequences', 'What is the next number? 96, 48, 24, 12, …', '6', ['8', '0', '4', '3'], 'Each number is half of the one before.', '12/2'],
  ['Number puzzles', 'The numbers in each set go together in the same way. What is missing? 12 [4] 3, 30 [5] 6, 56 [ ? ] 8', '7', ['48', '64', '6', '9'], 'Divide the first number by the last: 12 ÷ 3 = 4, 30 ÷ 6 = 5 and 56 ÷ 8 = 7.', '56/8'],
  ['Hidden words', 'A four-letter word is hidden across two words: “My brother ate a huge pizza.” Which hidden word can you find?', 'rate', ['tape', 'zoom', 'bath', 'heat'], 'brotheR ATE hides “rate”.', 'hid:brother ate:rate'],
  ['Hidden words', 'A four-letter word is hidden across two words: “I put the red ice lolly down.” Which hidden word can you find?', 'dice', ['pull', 'tidy', 'loud', 'yell'], 'reD ICE hides “dice”.', 'hid:red ice:dice'],
  ['Missing letters', 'Three letters are missing from the word in capitals. They spell a short word on their own: “We bought bread at the SUPERM _ _ _ ET.” Which letters?', 'ARK', ['ASK', 'INK', 'OAK', 'ELK'], 'SUPERM + ARK + ET = SUPERMARKET.'],
  ['Logic', 'Five friends sit in a row. Ella is in the middle. Finn is at the left-hand end. Gita is next to Finn. Hana is not at an end. Where is Isaac?', 'At the right-hand end', ['Next to Finn', 'Between Ella and Hana', 'In the middle', 'You cannot tell'], 'The order is Finn, Gita, Ella, Hana, Isaac.'],
  ['Logic', 'All of Nora’s pets have four legs. Pip has two legs. Which must be true?', 'Pip is not one of Nora’s pets', ['Pip is a bird', 'Nora does not like birds', 'Pip belongs to someone else', 'Nora has four pets'], 'If Pip were Nora’s pet, Pip would have four legs. We are not told what Pip is or who owns it.'],
]);

const oddText = 'Four of these figures follow the same rule. Which one is the odd one out?';
const at = (deg: number, d: number) => { const a = (deg * Math.PI) / 180; return { x: Math.round(d * Math.sin(a)), y: Math.round(-d * Math.cos(a)) }; };
const pointer = (rot: number, side: 90 | 270): Fig => [s('arrow', { r: 32, rot }), s('circle', { ...at(rot + side, 32), r: 7, fill: 'black' })];
const pairRows = (b: number, w: number): Fig => [...row(b, 'circle', -18, 'black', 7), ...row(w, 'circle', 18, 'none', 7)];
const nest = (a: Shape['k'], b: Shape['k'], fa: Shape['fill'] = 'none', fb: Shape['fill'] = 'none'): Fig => [s(a, { r: 38, fill: fa }), s(b, { r: 15, fill: fb })];
const col = (t: Shape['k'][], grey: number[]): Fig => t.map((k, i) => s(k, { r: 12, y: -30 + i * 30, fill: grey.includes(i) ? 'grey' : 'none' }));
const odd = [
  nv('k2n1-1', 'Odd one out', oddText, undefined, pointer(0, 270), [pointer(0, 90), pointer(90, 90), pointer(180, 90), pointer(270, 90)], 'Imagine that you are the arrow. In the other four, the dot is on your right. Here it is on your left.'),
  nv('k2n1-2', 'Odd one out', oddText, undefined, pairRows(3, 3), [pairRows(2, 1), pairRows(3, 2), pairRows(4, 3), pairRows(5, 4)], 'The other four have one more black circle than white. This one has the same number of each.'),
  nv('k2n1-3', 'Odd one out', oddText, undefined, nest('tri', 'hex'), [nest('hex', 'tri'), nest('pent', 'square'), nest('hex', 'pent'), nest('square', 'tri')], 'In the other four, the outside shape has more sides than the inside one. Here it has fewer.'),
  nv('k2n1-4', 'Odd one out', oddText, undefined, col(['pent', 'circle', 'tri'], [0, 1]), [col(['circle', 'square', 'tri'], [1]), col(['star', 'hex', 'circle'], [0]), col(['tri', 'star', 'square'], [2]), col(['square', 'pent', 'hex'], [1])], 'The other four have one grey shape. This one has two.'),
  nv('k2n1-5', 'Odd one out', oddText, undefined, [s('star', { r: 30, x: -8, y: 8 }), s('circle', { r: 7, x: 33, y: -33, fill: 'black' })], (['circle', 'square', 'hex', 'pent'] as const).map((k) => [s(k, { r: 36 }), s('circle', { r: 7, fill: 'black' })]), 'In the other four, the black dot is inside the shape. Here it is outside.'),
];
const nextText = 'Which figure comes next in the series?';
const bar = (rot: number, f: Shape['fill']): Fig => [s('bar', { r: 40, rot }), s('circle', { r: 11, fill: f })];
const updown = (i: number, n: number): Fig => [s('arrow', { r: 20, y: -18, rot: i % 2 ? 180 : 0 }), ...row(n, 'square', 28, 'black', 6)];
const ring: [number, number][] = [[-28, -28], [0, -28], [28, -28], [28, 0], [28, 28], [0, 28], [-28, 28], [-28, 0]];
const place = (i: number): Fig => [s('rect', { w: 84, h: 84 }), s('circle', { x: ring[i][0], y: ring[i][1], r: 9, fill: 'black' })];
const dotted = (k: Shape['k'], n: number): Fig => [s(k, { r: 24, y: -14 }), ...row(n, 'circle', 30, 'black', 6)];
const series = [
  nv('k2n2-1', 'Series', nextText, { kind: 'row', figs: [bar(0, 'none'), bar(135, 'grey'), bar(90, 'black'), bar(45, 'none'), null] }, bar(0, 'grey'), [bar(0, 'black'), bar(0, 'none'), bar(90, 'grey'), bar(135, 'grey')], 'The bar turns 45° anticlockwise each time, so next it is upright again. The circle goes white, grey, black, white, so next is grey.'),
  nv('k2n2-2', 'Series', nextText, { kind: 'row', figs: [updown(0, 5), updown(1, 4), updown(0, 3), updown(1, 2), null] }, updown(0, 1), [updown(1, 1), updown(0, 2), updown(1, 3), updown(0, 5)], 'The arrow points up, down, up, down, so next it points up. One square disappears each time, so one is left.'),
  nv('k2n2-3', 'Series', nextText, { kind: 'row', figs: [place(0), place(3), place(6), place(1), null] }, place(4), [place(2), place(5), place(7), place(0)], 'There are eight places round the edge. The dot moves three places clockwise each time. From the top middle, that takes it to the bottom right corner.'),
  nv('k2n2-4', 'Series', nextText, { kind: 'row', figs: [dotted('star', 1), dotted('hex', 1), dotted('star', 2), dotted('hex', 2), null] }, dotted('star', 3), [dotted('hex', 3), dotted('star', 2), dotted('hex', 2), dotted('star', 4)], 'The star and the hexagon take turns, so a star is next. Each star has one more dot than the star before, so it has three.'),
  nv('k2n2-5', 'Series', nextText, { kind: 'row', figs: [...[8, 15, 22, 29].map((r, i): Fig => [s('square', { r, rot: i % 2 ? 45 : 0 })]), null] }, [s('square', { r: 36 })], [[s('square', { r: 36, rot: 45 })], [s('square', { r: 15 })], [s('square', { r: 36, fill: 'black' })], [s('square', { r: 22, rot: 45 })]], 'The square grows each time. It also changes between flat and standing on its corner, so next it is large and flat.'),
];
const anText = 'The first figure changes to make the second. Change the third figure in the same way. Which one do you get?';
const turned = (k: Shape['k'], rot: number, n: number): Fig => [s(k, { r: 22, y: -14, rot }), ...row(n, 'circle', 30, 'black', 6)];
const tower = (a: Shape['k'], b: Shape['k'], fa: Shape['fill'], fb: Shape['fill']): Fig => [s(a, { r: 17, y: -22, fill: fa }), s(b, { r: 17, y: 22, fill: fb })];
const an = [
  nv('k2n3-1', 'Analogies', anText, { kind: 'pairs', figs: [nest('square', 'circle', 'black', 'none'), nest('square', 'circle', 'none', 'black'), nest('hex', 'tri', 'black', 'none'), null] }, nest('hex', 'tri', 'none', 'black'), [nest('tri', 'hex', 'none', 'black'), nest('hex', 'tri', 'none', 'none'), nest('hex', 'tri', 'none', 'grey'), nest('tri', 'hex', 'black', 'none')], 'The shapes stay where they are and the colours swap.'),
  nv('k2n3-2', 'Analogies', anText, { kind: 'pairs', figs: [turned('ell', 0, 2), turned('ell', 90, 3), turned('flag', 0, 3), null] }, turned('flag', 90, 4), [turned('flag', 90, 3), turned('flag', 270, 4), turned('flag', 180, 4), turned('flag', 90, 2)], 'The shape makes a quarter turn clockwise, and one more dot appears.'),
  nv('k2n3-3', 'Analogies', anText, { kind: 'pairs', figs: [[s('tri', { r: 34, fill: 'grey' })], [s('square', { r: 34, fill: 'grey' })], [s('pent', { r: 34, fill: 'black' })], null] }, [s('hex', { r: 34, fill: 'black' })], [[s('hex', { r: 34, fill: 'grey' })], [s('square', { r: 34, fill: 'black' })], [s('pent', { r: 34, fill: 'grey' })], [s('tri', { r: 34, fill: 'black' })]], 'The new shape has one more side, and the colour stays the same. A pentagon has five sides, so the answer has six.'),
  nv('k2n3-4', 'Analogies', anText, { kind: 'pairs', figs: [tower('circle', 'square', 'black', 'none'), tower('square', 'circle', 'none', 'black'), tower('star', 'tri', 'black', 'none'), null] }, tower('tri', 'star', 'none', 'black'), [tower('tri', 'star', 'black', 'none'), tower('star', 'tri', 'none', 'black'), tower('tri', 'star', 'none', 'none'), tower('star', 'star', 'none', 'black')], 'The two shapes swap places, and each keeps its own colour.'),
  nv('k2n3-5', 'Analogies', anText, { kind: 'pairs', figs: [row(4, 'circle', 0, 'none', 8), row(2, 'circle', 0, 'none', 16), row(6, 'square', 0, 'none', 6), null] }, row(3, 'square', 0, 'none', 13), [row(3, 'square', 0, 'none', 6), row(2, 'square', 0, 'none', 13), row(3, 'circle', 0, 'none', 13), row(3, 'square', 0, 'black', 13)], 'There are half as many shapes, and they are larger.'),
];
const codes = [
  cd('k2n4-1', [[s('pent', { r: 36 })], [s('pent', { r: 36, fill: 'grey' })], [s('tri', { r: 36, fill: 'grey' })], [s('tri', { r: 36 })]], ['BF', 'BT', 'CT'], 'CF', ['BT', 'CT', 'FC', 'BF'], 'B is a pentagon and C is a triangle. F is white and T is grey.'),
  cd('k2n4-2', [[s('flag', { r: 34 })], [s('flag', { r: 34, flip: true })], [s('ell', { r: 34, flip: true })], [s('ell', { r: 34 })]], ['LP', 'LQ', 'MQ'], 'MP', ['MQ', 'LP', 'LQ', 'PM'], 'L is a flag and M is an L shape. P faces right and Q faces left.'),
  cd('k2n4-3', [row(2, 'circle', 0, 'black', 11), row(4, 'circle', 0, 'black', 9), row(4, 'hex', 0, 'black', 9), row(2, 'hex', 0, 'black', 11)], ['GS', 'GN', 'RN'], 'RS', ['RN', 'GN', 'GS', 'SR'], 'G is circles and R is hexagons. S means two and N means four.'),
  cd('k2n4-4', [nest('hex', 'circle'), nest('hex', 'square'), nest('circle', 'square'), nest('circle', 'circle')], ['DW', 'DZ', 'EZ'], 'EW', ['EZ', 'DW', 'DZ', 'WE'], 'D has a hexagon outside and E has a circle outside. W has a circle inside and Z has a square inside.'),
  cd('k2n4-5', [tower('square', 'square', 'black', 'none'), tower('square', 'square', 'none', 'black'), tower('star', 'star', 'none', 'black'), tower('star', 'star', 'black', 'none')], ['YA', 'YH', 'KH'], 'KA', ['YA', 'KH', 'YH', 'AK'], 'Y is squares and K is stars. A has the black one at the top and H has it at the bottom.'),
];

export const KENT_MOCK_2: MockTest = { slug: 'kent-test-2', name: 'Kent Test 2', short: 'Kent 2', optionCount: 5, sections: [
  { id: 'english', paper: 'Paper 1', name: 'English', minutes: 25, intro: 'Read the passage about bees, then answer questions 1 to 15 about it. Questions 16 to 25 are about spelling, punctuation and grammar.', passage, questions: english },
  { id: 'maths', paper: 'Paper 1', name: 'Maths', minutes: 25, intro: 'No calculator. Have a pencil and paper beside you for working out.', questions: maths },
  { id: 'verbal', paper: 'Paper 2', name: 'Verbal reasoning', minutes: 25, intro: 'For the code questions it helps to write out the alphabet first.', questions: verbal },
  { id: 'nvr-odd', paper: 'Paper 2', name: 'Non-verbal reasoning, part 1', minutes: 5, intro: 'Find the odd one out.', questions: odd },
  { id: 'nvr-series', paper: 'Paper 2', name: 'Non-verbal reasoning, part 2', minutes: 5, intro: 'Find the next figure in the series.', questions: series },
  { id: 'nvr-analogies', paper: 'Paper 2', name: 'Non-verbal reasoning, part 3', minutes: 5, intro: 'Work out how the first pair changes, then do the same to the third figure.', questions: an },
  { id: 'nvr-codes', paper: 'Paper 2', name: 'Non-verbal reasoning, part 4', minutes: 5, intro: 'Crack the code.', questions: codes },
], writing: { minutes: 40, prompts: ['Write a story in which somebody finds something that does not belong to them.', 'Write a letter to a new pupil, explaining what your school is really like.'] } };
