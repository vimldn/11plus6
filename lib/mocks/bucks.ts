import { mc, type MockTest } from './types';
import { G, cd, net, nv, plan, punch, row, s } from './nvr';

const passage = { title: 'The Smallest Judge', paras: [
  'The Harrowby Village Show had been judged by Colonel Prewett for twenty-six years, and in all that time nobody had ever agreed with him. He gave first prize to wilting roses. He once awarded a silver cup to a marrow that turned out to be a draught excluder. So when he slipped on a stray onion at ten minutes to eleven, and had to be driven home with his ankle in a bag of frozen peas, there was, beneath the murmurs of sympathy, a faint but unmistakable hum of hope.',
  '“We need someone fair,” said Mrs Adeyemi, who ran the show with a clipboard and a whistle. “Someone who hasn’t entered anything, isn’t related to anybody who has, and cannot be bribed with jam.” The tent fell quiet. In Harrowby, that ruled out almost everyone.',
  'Priya Nair, who was ten, had moved to the village nine days earlier. She had come in only to get out of the rain.',
  '“You,” said Mrs Adeyemi.',
  'It was harder than it looked. Forty pairs of eyes followed Priya along the tables. She examined carrots as straight as rulers, and tomatoes so glossy that she could see her own worried face in them. Mr Lumley’s leeks had been laid out on black velvet, like jewels. Beside them, on a paper plate, sat three small potatoes with the mud still on. The label read: Arthur, aged 84. First try.',
  'Priya read the rules that were pinned to the tent pole, twice. Then she borrowed a knife and asked for a pan of boiling water.',
  '“The Colonel never cooked them,” said Mr Lumley, rather stiffly.',
  '“The rules say ‘best vegetable for the table’,” said Priya. “I can’t tell that by looking.”',
  'Nobody spoke while the pan bubbled. The leeks, when they were tasted, were handsome and had no flavour whatever. The carrots were better. But when Priya bit into the first potato she forgot, for a moment, that anybody was watching her at all.',
  'She set the winner’s card down beside the paper plate. There was a long silence. Then, at the back of the tent, an old man in a cap, who had been pretending to study the jam, began very quietly to laugh.',
  'Mr Lumley asked if there was any potato left.',
] };

const english = mc('be', [
  ['Finding details', 'For how long had Colonel Prewett judged the show?', '26 years', ['10 years', '9 years', '40 years', '84 years'], 'The first sentence says “twenty-six years”. The other numbers belong to other people in the story.'],
  ['Inference', 'What do the wilting roses and the draught excluder tell you about Colonel Prewett?', 'He was a poor judge', ['He loved gardening', 'He was often unkind', 'He knew a great deal about vegetables', 'He was easily bribed'], 'He gave prizes to dying flowers, and to a “marrow” that was not even a vegetable.'],
  ['Finding details', 'Why did Colonel Prewett go home?', 'He had hurt his ankle', ['He had caught a cold', 'He had lost his temper', 'He had finished judging', 'He had been asked to leave'], 'He slipped on an onion and went home with his ankle in a bag of frozen peas.'],
  ['Inference', 'What does “a faint but unmistakable hum of hope” suggest about the villagers?', 'They were secretly pleased to have a new judge', ['They hoped the Colonel would soon be back', 'They were singing to cheer him up', 'They hoped that the rain would stop', 'They did not notice that he had gone'], 'They say kind things out loud, but underneath they hope for a better judge.'],
  ['Vocabulary in context', 'Which word is closest in meaning to “stray”, as it is used in “a stray onion”?', 'loose', ['rotten', 'giant', 'peeled', 'hungry'], 'The onion had got away from where it should have been, like a stray dog.'],
  ['Finding details', 'Which of these was not one of Mrs Adeyemi’s rules for a new judge?', 'They must live in the village', ['They must be fair', 'They must not have entered anything', 'They must not be related to someone who has entered', 'They must not be open to bribes'], 'She never says that the judge must be from the village.'],
  ['Inference', 'What does “In Harrowby, that ruled out almost everyone” tell you?', 'Most people had a reason to favour someone', ['Most people were too busy to help', 'Most people had stayed at home', 'Most people disliked jam', 'Most people were afraid of Mrs Adeyemi'], 'Nearly everybody had entered, was related to someone who had, or could be bribed with jam.'],
  ['Finding details', 'Why had Priya gone into the tent?', 'To keep dry', ['To enter some vegetables', 'To look for Arthur', 'To help Mrs Adeyemi', 'To buy some jam'], 'She had come in “only to get out of the rain”.'],
  ['Inference', 'How did Priya feel as she walked along the tables?', 'Nervous', ['Bored', 'Proud', 'Angry', 'Sleepy'], 'She sees “her own worried face” in the tomatoes, and forty people are watching her.'],
  ['Figurative language', '“laid out on black velvet, like jewels” is an example of which technique?', 'Simile', ['Metaphor', 'Alliteration', 'Onomatopoeia', 'Rhyme'], 'It compares the leeks with jewels using the word “like”.'],
  ['Inference', 'What does the black velvet suggest about Mr Lumley?', 'He is very proud of his leeks', ['He sells jewellery', 'He forgot to bring a plate', 'He does not expect to win', 'He wants to hide something'], 'Velvet is used to show off precious things. He thinks his leeks are special.'],
  ['Vocabulary in context', 'Mr Lumley speaks “rather stiffly”. How does he sound?', 'Cold and a little offended', ['Tired and sleepy', 'Loud and cheerful', 'Quiet and shy', 'Fast and excited'], 'To speak stiffly is to be polite but unfriendly. He does not like what Priya is doing.'],
  ['Inference', 'Why did Priya decide to cook the vegetables?', 'The rules were about how good they were to eat', ['She was hungry after the walk', 'Mrs Adeyemi told her to', 'The Colonel had always done it', 'She wanted to annoy Mr Lumley'], 'The prize was for the best vegetable “for the table”, so she had to taste them.'],
  ['Inference', 'Who is the old man in the cap most likely to be?', 'Arthur', ['Mr Lumley', 'Colonel Prewett', 'Priya’s grandfather', 'Mrs Adeyemi’s husband'], 'He laughs when the potatoes win, and only their owner would be so pleased. The label says that Arthur is 84.'],
  ['Inference', 'What does the last sentence show about Mr Lumley?', 'He is ready to admit that the potatoes might be good', ['He is still too angry to speak', 'He wants to throw the potatoes away', 'He thinks that Priya has cheated', 'He has decided to go home'], 'He wants to try the winner for himself, so his mood has softened.'],
  ['Spelling', 'Which word is spelt incorrectly?', 'begining', ['running', 'stopped', 'planned', 'swimming'], 'The correct spelling is “beginning”, with a double n in the middle.'],
  ['Spelling', 'Which word is spelt incorrectly?', 'embarassed', ['address', 'possess', 'committee', 'excellent'], 'The correct spelling is “embarrassed”, with double r and double s.'],
  ['Spelling', 'Which word is spelt incorrectly?', 'libary', ['history', 'factory', 'mystery', 'memory'], 'The correct spelling is “library”. It is easy to miss the first r when you say it.'],
  ['Punctuation', 'Which sentence is punctuated correctly?', 'The dog wagged its tail because it’s happy.', ['The dog wagged it’s tail because it’s happy.', 'The dog wagged its tail because its happy.', 'The dog wagged it’s tail because its happy.', 'The dog wagged its’ tail because it’s happy.'], '“It’s” is short for “it is”. The tail belongs to the dog, so that “its” has no apostrophe.'],
  ['Punctuation', 'Which sentence is punctuated correctly?', 'You will need three things: flour, eggs and milk.', ['You will need: three things flour, eggs and milk.', 'You will need three things flour: eggs, and milk.', 'You will need three things; flour; eggs and milk.', 'You will need, three things, flour eggs and milk.'], 'A colon comes after a full sentence and introduces the list.'],
  ['Punctuation', 'Which sentence is punctuated correctly?', 'My uncle, who lives in Leeds, is a baker.', ['My uncle who lives, in Leeds, is a baker.', 'My uncle, who lives in Leeds is a baker.', 'My, uncle who lives in Leeds, is a baker.', 'My uncle who lives in Leeds is, a baker.'], 'The extra information needs a comma on both sides.'],
  ['Grammar', 'Choose the word that completes the sentence: Somebody has ___ all the biscuits.', 'eaten', ['ate', 'eat', 'eated', 'eating'], 'After “has” we use “eaten”. “Ate” is used on its own: “Somebody ate them.”'],
  ['Grammar', 'Choose the words that complete the sentence: This puzzle is ___ than the last one.', 'more difficult', ['difficulter', 'most difficult', 'more difficulter', 'difficult'], 'We compare two things. Long adjectives use “more”, not “-er”.'],
  ['Word classes', 'Which word is a preposition in this sentence? “The cat slept quietly under our table.”', 'under', ['cat', 'slept', 'quietly', 'our'], '“Under” tells you where the cat was compared with the table.'],
  ['Word classes', 'Which word is a pronoun in this sentence? “Sam lost the key, but Leah found it quickly.”', 'it', ['key', 'but', 'found', 'quickly'], '“It” stands in for “the key”.'],
]);

const verbal = mc('bv', [
  ['Codes', 'The code for TRAIN is USBJO. What is the code for PLANE?', 'QMBOF', ['QMBNF', 'OKZMD', 'QNBOF', 'QMAOF'], 'Each letter moves on by one place.', 'enc:PLANE:1'],
  ['Codes', 'The code for WINTER is UGLRCP. What does the code QNPGLE mean?', 'SPRING', ['STRING', 'SPRAIN', 'SPIRAL', 'AUTUMN'], 'Each code letter is two places before the real one, so move forward by two.', 'enc:QNPGLE:2'],
  ['Codes', 'In a mirror code, A is Z, B is Y, C is X and so on. CAT is written XZG. How is GOLD written?', 'TLOW', ['TLOX', 'HPME', 'TKOW', 'DLOG'], 'Count each letter from the other end of the alphabet: G is T, O is L, L is O and D is W.', "mirror('GOLD')"],
  ['Letter sequences', 'Which pair of letters comes next? BD, EG, HJ, KM, …', 'NP', ['NO', 'MP', 'LN', 'NQ'], 'Both letters move on by three places each time.', "shift('KM',3)"],
  ['Letter sequences', 'Which pair of letters comes next? AZ, CX, EV, GT, …', 'IR', ['HS', 'IS', 'JR', 'IQ'], 'The first letter goes forward two. The second goes back two.', "shift('G',2)+shift('T',-2)"],
  ['Number sequences', 'What is the next number? 5, 6, 8, 11, 15, …', '20', ['19', '21', '18', '16'], 'The gaps are 1, 2, 3 and 4, so add 5.', '15+5'],
  ['Number sequences', 'What is the next number? 3, 12, 6, 15, 9, …', '18', ['3', '12', '21', '24'], 'The pattern is add 9, then take away 6. 9 + 9 = 18.', '9+9'],
  ['Number puzzles', 'Which number makes both sides equal? 8 × 6 − 10 = 19 × ?', '2', ['3', '1', '4', '5'], 'The left side is 48 − 10 = 38, and 19 × 2 = 38.', '(8*6-10)/19'],
  ['Number puzzles', 'If A = 2, B = 4, C = 6, D = 10 and E = 20, what is E ÷ D × A? Give the answer as a letter.', 'B', ['A', 'C', 'D', 'E'], '20 ÷ 10 = 2, then 2 × 2 = 4, which is B.', "({2:'A',4:'B',6:'C',10:'D',20:'E'})[20/10*2]"],
  ['Number puzzles', 'The numbers in each set go together in the same way. What is missing? 4 [20] 5, 7 [42] 6, 9 [ ? ] 3', '27', ['12', '6', '18', '39'], 'Multiply the outside numbers: 4 × 5 = 20, 7 × 6 = 42 and 9 × 3 = 27.', '9*3'],
  ['Number puzzles', 'The numbers in each set go together in the same way. What is missing? 18 [6] 12, 25 [9] 16, 31 [ ? ] 14', '17', ['45', '15', '7', '27'], 'Take the last number from the first: 31 − 14 = 17.', '31-14'],
  ['Closest meaning', 'Which word is closest in meaning to “hinder”?', 'obstruct', ['assist', 'follow', 'hurry', 'remind'], 'To hinder someone is to get in their way.'],
  ['Closest meaning', 'Which word is closest in meaning to “frugal”?', 'thrifty', ['fragile', 'wasteful', 'hungry', 'quick'], 'A frugal person is careful not to waste money. “Wasteful” is the opposite.'],
  ['Closest meaning', 'Which word is closest in meaning to “peculiar”?', 'odd', ['popular', 'private', 'sharp', 'usual'], 'Something peculiar is strange. “Usual” is the opposite.'],
  ['Opposite meaning', 'Which word is most opposite in meaning to “cautious”?', 'reckless', ['careful', 'nervous', 'caught', 'gentle'], 'A cautious person takes care. A reckless person does not think about danger.'],
  ['Opposite meaning', 'Which word is most opposite in meaning to “temporary”?', 'permanent', ['modern', 'brief', 'sudden', 'early'], 'Temporary things last for a short time. Permanent things stay.'],
  ['Opposite meaning', 'Which word is most opposite in meaning to “fertile”?', 'barren', ['muddy', 'green', 'fruitful', 'steep'], 'Plants grow well in fertile soil. Nothing grows in barren soil.'],
  ['Compound words', 'Which one word can go before all of these? _light _break _dream', 'day', ['moon', 'night', 'sun', 'out'], 'daylight, daybreak and daydream.'],
  ['Compound words', 'Which one word can go after all of these? black_ card_ skate_', 'board', ['bird', 'box', 'ball', 'top'], 'blackboard, cardboard and skateboard.'],
  ['Hidden words', 'A four-letter word is hidden across two words: “We saw a swan down the river.” Which hidden word can you find?', 'wand', ['send', 'near', 'oven', 'wind'], 'sWAN Down hides “wand”.', 'hid:swan down:wand'],
  ['Hidden words', 'A four-letter word is hidden across two words: “Dad left early for work.” Which hidden word can you find?', 'tear', ['late', 'fear', 'dust', 'fork'], 'lefT EARly hides “tear”.', 'hid:left early:tear'],
  ['Missing letters', 'Three letters are missing from the word in capitals. They spell a short word on their own: “One BUT _ _ _ fell off his shirt.” Which letters?', 'TON', ['TEN', 'TAN', 'HEN', 'LET'], 'BUT + TON = BUTTON.'],
  ['Missing letters', 'The same letter ends the first word and starts the second: STAR ( ? ) RAIN. Which letter?', 'T', ['D', 'E', 'S', 'K'], 'START and TRAIN. “Stare”, “stars” and “stark” are words, but “erain”, “srain” and “krain” are not.'],
  ['Missing letters', 'Move one letter from PLANT to AIR to make two new words. The other letters stay in order. Which letter moves?', 'L', ['P', 'A', 'N', 'T'], 'PLANT becomes PANT, and AIR becomes LAIR. Moving P makes PAIR, but leaves “lant”, which is not a word.'],
  ['Logic', 'Tom, Ravi, Mia and Zoe swam a race. Tom beat Mia. Zoe finished after Mia. Ravi finished between Tom and Mia. Who came third?', 'Mia', ['Tom', 'Ravi', 'Zoe', 'You cannot tell'], 'The order is Tom, Ravi, Mia, Zoe.'],
]);

const maths = mc('bm', [
  ['Calculation', 'What is 3,050 − 1,476?', '1,574', ['1,584', '2,574', '1,674', '2,426'], '3,050 − 1,500 = 1,550. You took away 24 too many, so add it back: 1,574.', '3050-1476'],
  ['Calculation', 'What is 408 × 7?', '2,856', ['2,806', '2,876', '2,456', '3,256'], '400 × 7 = 2,800 and 8 × 7 = 56.', '408*7'],
  ['Calculation', 'What is 936 ÷ 12?', '78', ['76', '68', '87', '708'], '12 × 70 = 840, which leaves 96. 96 ÷ 12 = 8.', '936/12'],
  ['Fractions', 'What is ⅖ of 65?', '26', ['13', '32', '130', '24'], '65 ÷ 5 = 13, then 13 × 2 = 26.', '65/5*2'],
  ['Percentages', 'What is 45% of 160?', '72', ['64', '45', '80', '88'], '10% is 16, so 40% is 64. 5% is 8. 64 + 8 = 72.', '160*0.45'],
  ['Decimals', 'Which number is the smallest?', '0.053', ['0.305', '0.35', '0.5', '0.33'], 'It is the only one with nothing in the tenths column.', '0.053<Math.min(.305,.35,.5,.33)'],
  ['Time', 'A film starts at 17:45 and lasts 1 hour 50 minutes. When does it end?', '19:35', ['19:45', '19:25', '18:35', '19:05'], 'Two hours later is 19:45. Take off ten minutes.', '(17*60+45+110)-(19*60+35)'],
  ['Area and perimeter', 'A square has a perimeter of 36cm. What is its area?', '81cm²', ['36cm²', '324cm²', '18cm²', '72cm²'], 'Each side is 36 ÷ 4 = 9cm. 9 × 9 = 81.', '(36/4)**2'],
  ['Angles', 'A triangle has two equal angles. The third angle is 40°. How big is each of the equal angles?', '70°', ['140°', '50°', '60°', '40°'], '180 − 40 = 140, shared between two is 70.', '(180-40)/2'],
  ['Ratio', 'Ada and Joe share £48 in the ratio 5 : 3. How much does Ada get?', '£30', ['£18', '£24', '£6', '£40'], '5 + 3 = 8 parts. 48 ÷ 8 = £6, and 5 × £6 = £30.', '48/8*5'],
  ['Averages', 'What is the mean of 12, 15, 9 and 20?', '14', ['13', '15', '56', '11'], 'The total is 56. 56 ÷ 4 = 14.', '(12+15+9+20)/4'],
  ['Algebra', 'If 3x + 5 = 26, what is x?', '7', ['8', '9', '21', '6'], 'Take away 5 to get 3x = 21, then divide by 3.', '(26-5)/3'],
  ['Factors and multiples', 'What is the highest common factor of 24 and 60?', '12', ['6', '8', '120', '4'], '12 goes into 24 twice and into 60 five times. No larger number goes into both.', 'Math.max(...[...Array(24)].map((_,i)=>i+1).filter(n=>24%n==0&&60%n==0))'],
  ['Word problems', 'Five identical books weigh 2.25kg. How much do eight of them weigh?', '3.6kg', ['3.2kg', '3.25kg', '18kg', '4.5kg'], 'One book weighs 2.25 ÷ 5 = 0.45kg. 0.45 × 8 = 3.6.', '2.25/5*8'],
  ['Volume', 'A box is 8cm long and 5cm wide. Its volume is 120cm³. How tall is it?', '3cm', ['4cm', '13cm', '15cm', '107cm'], '8 × 5 = 40, and 120 ÷ 40 = 3.', '120/(8*5)'],
  ['Coordinates', 'Three corners of a rectangle are (2, 1), (7, 1) and (7, 5). Where is the fourth corner?', '(2, 5)', ['(5, 2)', '(1, 5)', '(7, 2)', '(2, 7)'], 'It is above (2, 1) and level with (7, 5).', "true"],
  ['Fractions', 'What is ⅔ + ¼?', '11/12', ['3/7', '3/12', '7/12', '5/6'], 'Use twelfths: 8/12 + 3/12 = 11/12.', '2/3+1/4'],
  ['Money', 'A £60 coat is reduced by 20%. Then a voucher takes off another £5. What is the final price?', '£43', ['£35', '£48', '£44', '£53'], '20% of £60 is £12, which leaves £48. £48 − £5 = £43.', '60*0.8-5'],
  ['Sequences', 'A sequence begins 1, 4, 9, 16, … What is the 12th number?', '144', ['121', '24', '48', '122'], 'These are square numbers. 12 × 12 = 144.', '12*12'],
  ['Word problems', 'A tank holds 45 litres when full. It is ⅔ full, and then 12 litres are used. How much is left?', '18 litres', ['30 litres', '22 litres', '33 litres', '3 litres'], '⅔ of 45 is 30. 30 − 12 = 18.', '45*2/3-12'],
]);

const likeText = 'The first three figures follow the same rule. Which figure below follows it too?';
const dots = (n: number) => row(n, 'circle', 30, 'black', 5);
const sides = [['tri', 3], ['square', 4], ['pent', 5]] as const;
const ptr = (rot: number, front: 'none' | 'black', back: 'none' | 'black') => { const a = (rot * Math.PI) / 180; const x = Math.round(38 * Math.sin(a)), y = Math.round(-38 * Math.cos(a)); return [s('arrow', { r: 24, rot }), s('circle', { x, y, r: 7, fill: front }), s('square', { x: -x, y: -y, r: 8, fill: back })]; };
const like = [
  nv('bn1-1', 'Similarities', likeText, { kind: 'row', figs: sides.map(([k, n]) => [s(k, { r: 24, y: -14 }), ...dots(n)]) }, [s('hex', { r: 24, y: -14 }), ...dots(6)], [[s('hex', { r: 24, y: -14 }), ...dots(5)], [s('tri', { r: 24, y: -14 }), ...dots(4)], [s('square', { r: 24, y: -14 }), ...dots(3)], [s('pent', { r: 24, y: -14 }), ...dots(6)]], 'The number of dots is the same as the number of sides. A hexagon has six.'),
  nv('bn1-2', 'Similarities', likeText, { kind: 'row', figs: [0, 90, 180].map((r) => ptr(r, 'none', 'black')) }, ptr(270, 'none', 'black'), [ptr(270, 'black', 'none'), ptr(270, 'black', 'black'), ptr(90, 'none', 'none'), [s('arrow', { r: 24, rot: 90 }), s('circle', { x: -38, y: 0, r: 7 }), s('square', { x: 38, y: 0, r: 8, fill: 'black' })]], 'The arrow always points at a white circle and has a black square behind it.'),
  nv('bn1-3', 'Similarities', likeText, { kind: 'row', figs: (['tri', 'hex', 'star'] as const).map((k) => [s(k, { r: 24, x: -14, y: -12, fill: 'grey' }), s(k, { r: 11, x: 27, y: 28 })]) }, [s('pent', { r: 24, x: -14, y: -12, fill: 'grey' }), s('pent', { r: 11, x: 27, y: 28 })], [[s('pent', { r: 24, x: -14, y: -12 }), s('pent', { r: 11, x: 27, y: 28, fill: 'grey' })], [s('pent', { r: 24, x: -14, y: -12, fill: 'grey' }), s('square', { r: 11, x: 27, y: 28 })], [s('square', { r: 24, x: -14, y: -12, fill: 'grey' }), s('square', { r: 11, x: 27, y: 28, fill: 'grey' })], [s('hex', { r: 24, x: -14, y: -12, fill: 'black' }), s('hex', { r: 11, x: 27, y: 28 })]], 'There are two of the same shape. The large one is grey and the small one is white.'),
  nv('bn1-4', 'Similarities', likeText, { kind: 'row', figs: [['circle', 'square', 'tri'], ['star', 'circle', 'hex'], ['square', 'tri', 'circle']].map((t) => t.map((k, i) => s(k as 'tri', { r: 12, y: -30 + i * 30, fill: i === 2 ? 'black' as const : 'none' as const }))) }, [s('hex', { r: 12, y: -30 }), s('star', { r: 12 }), s('square', { r: 12, y: 30, fill: 'black' })], [[s('hex', { r: 12, y: -30, fill: 'black' }), s('star', { r: 12 }), s('square', { r: 12, y: 30 })], [s('tri', { r: 12, y: -30 }), s('star', { r: 12, fill: 'black' }), s('circle', { r: 12, y: 30, fill: 'black' })], [s('circle', { r: 12, y: -30 }), s('hex', { r: 12, fill: 'black' }), s('tri', { r: 12, y: 30 })], [s('square', { r: 12, y: -30 }), s('hex', { r: 12 }), s('square', { r: 12, y: 30, fill: 'black' })]], 'Three different shapes are in a column, and only the bottom one is black. The option with two squares does not have three different shapes.'),
];
const nextText = 'Which figure comes next in the series?';
const bar = (rot: number, f: 'none' | 'black') => [s('bar', { r: 38, rot }), s('circle', { r: 9, fill: f })];
const corner = [[-24, 24], [24, 24], [24, -24], [-24, -24]];
const mv = (i: number, k: 'square' | 'circle') => [s('rect', { w: 84, h: 84 }), s(k, { x: corner[i % 4][0], y: corner[i % 4][1], r: 11, fill: 'grey' })];
const fills = ['none', 'grey', 'black'] as const;
const series = [
  nv('bn2-1', 'Series', nextText, { kind: 'row', figs: [...[0, 1, 2, 3].map((i) => bar(i * 30, i % 2 ? 'black' : 'none')), null] }, bar(120, 'none'), [bar(120, 'black'), bar(90, 'none'), bar(150, 'none'), bar(60, 'none')], 'The bar turns 30° clockwise each time, and the circle changes between white and black. Next the bar is at 120° and the circle is white.'),
  nv('bn2-2', 'Series', nextText, { kind: 'row', figs: [...[0, 1, 2, 3].map((i) => [s('tri', { r: 22, y: -14, rot: i * 90 }), ...dots(i + 1)]), null] }, [s('tri', { r: 22, y: -14 }), ...dots(5)], [[s('tri', { r: 22, y: -14, rot: 90 }), ...dots(5)], [s('tri', { r: 22, y: -14 }), ...dots(4)], [s('tri', { r: 22, y: -14, rot: 180 }), ...dots(5)], [s('tri', { r: 22, y: -14, rot: 270 }), ...dots(6)]], 'The triangle makes a quarter turn each time, so next it points up again. One dot is added each time, so there are five.'),
  nv('bn2-3', 'Series', nextText, { kind: 'row', figs: [...[0, 1, 2, 3].map((i) => mv(i, i % 2 ? 'circle' : 'square')), null] }, mv(4, 'square'), [mv(4, 'circle'), mv(1, 'square'), mv(3, 'square'), mv(2, 'square')], 'The small shape moves one corner anticlockwise each time and changes between a square and a circle. Next it is a square, back in the bottom left corner.'),
  nv('bn2-4', 'Series', nextText, { kind: 'row', figs: [...[0, 1, 2, 3].map((i) => [s('arrow', { r: 34, rot: i * 90, fill: fills[i % 3] })]), null] }, [s('arrow', { r: 34, rot: 0, fill: 'grey' })], [[s('arrow', { r: 34, rot: 0, fill: 'black' })], [s('arrow', { r: 34, rot: 0 })], [s('arrow', { r: 34, rot: 90, fill: 'grey' })], [s('arrow', { r: 34, rot: 180, fill: 'grey' })]], 'The arrow makes a quarter turn each time, so next it points up. The colours go white, grey, black, white, so next is grey.'),
];
const codes = [
  cd('bn3-1', [[s('hex', { r: 34, fill: 'grey' })], [s('hex', { r: 34, fill: 'black' })], [s('star', { r: 36, fill: 'black' })], [s('star', { r: 36, fill: 'grey' })]], ['TR', 'TL', 'WL'], 'WR', ['TR', 'WL', 'RW', 'TL'], 'T is a hexagon and W is a star. R is grey and L is black.'),
  cd('bn3-2', [row(1, 'square', 0, 'none', 10), row(3, 'square', 0, 'none', 10), row(3, 'tri', 0, 'none', 10), row(1, 'tri', 0, 'none', 10)], ['PB', 'PD', 'SD'], 'SB', ['PB', 'SD', 'PD', 'BS'], 'P is a square and S is a triangle. B means one shape and D means three.'),
  cd('bn3-3', [[s('flag', { r: 32 })], [s('flag', { r: 32, rot: 180 })], [s('ell', { r: 32, rot: 180 })], [s('ell', { r: 32 })]], ['GK', 'GM', 'FM'], 'FK', ['GK', 'FM', 'GM', 'KF'], 'G is a flag and F is an L shape. K is the right way up and M is upside down.'),
  cd('bn3-4', [[s('circle', { r: 36 }), s('star', { r: 18, fill: 'black' })], [s('pent', { r: 38 }), s('star', { r: 18, fill: 'black' })], [s('pent', { r: 38 }), s('star', { r: 18 })], [s('circle', { r: 36 }), s('star', { r: 18 })]], ['XN', 'YN', 'YE'], 'XE', ['YE', 'XN', 'YN', 'EX'], 'X has a circle outside and Y has a pentagon. N has a black star inside and E has a white one.'),
];
const spatial = [
  net('bn4-1', G('.X..', 'XXXX', '..X.'), [G('XX..', 'XXXX'), G('XXX', 'XXX'), G('XXXXXX'), G('.X..', '.X..', 'XXXX').slice(0, 6)], 'Fold the row of four round to make the sides. The square above and the square below become the lid and the base. In the others, two squares land on the same face.'),
  net('bn4-2', G('XX..', '.XX.', '..XX'), [G('XXX.', '.XXX').slice(0, 6), G('XX..', 'XX..', '.XX.').slice(0, 6), G('XXXXX', 'X....'), G('X..X', 'XXXX')], 'The staircase shape folds up with no gaps and no overlaps. In the others, two squares land on the same face.'),
  plan('bn4-3', [[3, 2, 1], [1, 1, 0]], [G('XXX', 'X..'), G('XXX', 'XXX'), G('XXX', '.X.'), G('XX.', '.XX')], 'From above you cannot see how tall each pile is. You see one square for every pile: three at the back and two in front.'),
  plan('bn4-4', [[2, 2, 1], [2, 0, 0], [1, 0, 0]], [G('XXX', 'X..'), G('XXX', 'X..', 'XX.'), G('XXX', '.X.', '.X.'), G('XXXX', 'X...')], 'There are five piles, in an L shape with two equal arms.'),
  plan('bn4-5', [[3, 1, 1], [2, 1, 1], [1, 0, 0]], [G('XXX', 'XXX'), G('XXX', 'XX.', 'X..'), G('XXX', 'XXX', '.X.'), G('XXX', 'XXX', 'XX.')], 'There are two full rows of three piles, and one more pile at the end of the front.'),
  punch('bn4-6', 1, [[-27, -22]], [[[-27, -22]], [[-27, -22], [11, -22]], [[-27, -22], [-27, 22]], [[-27, -22], [27, 22]]], 'The fold works like a mirror. A hole near the left edge gives another hole near the right edge, at the same height.'),
  punch('bn4-7', 1, [[-10, -24], [-28, 20]], [[[-10, -24], [-28, 20], [28, -24], [10, 20]], [[-10, -24], [-28, 20]], [[-10, -24], [10, -24], [-28, 20]], [[-28, -24], [28, -24], [-10, 20], [10, 20]]], 'Each hole gets a partner the same distance from the fold. The top pair are close together and the bottom pair are far apart.'),
  punch('bn4-8', 2, [[-28, -10]], [[[-28, -10], [28, -10]], [[-28, -28], [28, -28], [-28, 28], [28, 28]], [[-10, -28], [10, -28], [-10, 28], [10, 28]], [[-28, -10], [28, -10], [-28, 28], [28, 28]]], 'There are four layers, so one punch makes four holes. They are close to the middle line across, and close to the left and right edges.'),
];

export const BUCKS_MOCK: MockTest = { slug: 'buckinghamshire', name: 'Buckinghamshire', short: 'Buckinghamshire', optionCount: 5, sections: [
  { id: 'english', paper: 'Paper 1', name: 'English', minutes: 25, intro: 'Read the story, then answer questions 1 to 15 about it. Questions 16 to 25 are about spelling, punctuation and grammar.', passage, questions: english },
  { id: 'verbal', paper: 'Paper 1', name: 'Verbal reasoning', minutes: 20, intro: 'For the code questions it helps to write out the alphabet first.', questions: verbal },
  { id: 'maths', paper: 'Paper 2', name: 'Maths', minutes: 20, intro: 'No calculator. Have a pencil and paper beside you for working out.', questions: maths },
  { id: 'nvr', paper: 'Paper 2', name: 'Non-verbal and spatial reasoning', minutes: 20, intro: 'Look for what changes and what stays the same. The last eight questions are about cubes, blocks and folded paper.', questions: [...like, ...series, ...codes, ...spatial] },
] };
