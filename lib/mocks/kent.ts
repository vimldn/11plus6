import { mc, order, type Fig, type MockQuestion, type MockTest, type Shape } from './types';

const passage = { title: 'The Last Crossing', paras: [
  'Every evening at six, when the church clock had finished its uneven chimes, Tobias Renn untied the ferry and took her across the River Wend for the last time that day. She was a flat, stubborn boat with a bell at one end and a bench at the other, and she had belonged to his grandfather, who claimed she could find the far bank by herself if only people would stop steering.',
  'Tonight there was one passenger. She stood on the landing stage with a birdcage in one hand and nothing in the other, wearing a coat the colour of wet slate. Tobias noticed that the cage was covered with a shawl, and that whatever was beneath it made no sound at all.',
  '“How much?” she asked.',
  '“Two pence,” said Tobias. “Nothing for the bird.”',
  '“There is no bird,” said the woman, and she stepped aboard as lightly as if she had been doing so all her life.',
  'The river was high after a week of rain. It slid past the hull in long brown muscles, carrying branches, a bucket and, once, an entire garden gate. Tobias leaned on the pole and pretended not to be concerned. His grandfather had taught him that a ferryman’s face was part of the boat: if it cracked, the passengers would start looking for leaks.',
  'Halfway across, the rope that guided them gave a groan. Tobias glanced up. One of its three strands had parted, and the loose end was unravelling, quite unhurriedly, like somebody undoing a plait.',
  '“Ah,” said the woman. “I wondered if it would be tonight.” She set the cage down on the bench and drew back the shawl. Inside, coiled as neatly as a sleeping cat, lay a new rope.',
  'Tobias stared at it. Then he stared at her.',
  '“Your grandfather mended mine once,” she said, “on a night a good deal worse than this. He wouldn’t take a penny. I have been carrying that debt for thirty years, and it is heavier than it looks.” She pushed up her sleeves. “Well? Are you going to hold us steady, or shall I do both?”',
  'He held them steady.',
] };

const english = mc('ke', [
  ['Finding details', 'When does Tobias make the last crossing of the day?', 'At six in the evening', ['At midnight', 'As soon as it rains', 'When the boat is full', 'Before the church clock strikes'], 'The first sentence says “Every evening at six”.'],
  ['Inference', 'What does the first paragraph tell you about the church clock?', 'It does not chime regularly', ['It is new', 'It has stopped working', 'It is too quiet to hear', 'It belonged to Tobias’s grandfather'], 'Its chimes are “uneven”, so they are not regular.'],
  ['Vocabulary in context', 'The boat is described as “stubborn”. What does this suggest?', 'She is hard to control', ['She is very old', 'She is fast', 'She is badly painted', 'She is too small'], 'A stubborn person will not do as they are told, so a stubborn boat is hard to steer.'],
  ['Finding details', 'What was the woman carrying when she arrived?', 'Only a covered birdcage', ['A birdcage and a suitcase', 'A bird and a shawl', 'A coil of rope over her shoulder', 'Nothing at all'], 'She had a birdcage “in one hand and nothing in the other”. The shawl was covering the cage.'],
  ['Vocabulary in context', 'What colour was the woman’s coat most likely to be?', 'Dark grey', ['Bright red', 'Pale yellow', 'White', 'Light green'], 'Slate is a grey stone, and it looks darker when it is wet.'],
  ['Inference', 'Why is “There is no bird” a surprising thing for the woman to say?', 'She is carrying a birdcage', ['Tobias has just seen the bird', 'She has already paid for the bird', 'Tobias did not mention a bird', 'She had told him that the bird was asleep'], 'You would expect a covered birdcage to have a bird in it, and so did Tobias.'],
  ['Figurative language', '“It slid past the hull in long brown muscles.” What does this description suggest about the river?', 'It is powerful', ['It is shallow', 'It is full of fish', 'It is slow and gentle', 'It is clean'], 'Muscles make us think of strength.'],
  ['Inference', 'What did Tobias’s grandfather mean by saying that a ferryman’s face was “part of the boat”?', 'He should look calm so that passengers feel safe', ['He should always face the way he is going', 'He should keep his face dry', 'He should look after the front of the boat', 'He should watch the passengers closely'], 'If the ferryman looks worried, passengers will worry too and “start looking for leaks”.'],
  ['Vocabulary in context', 'Which word is closest in meaning to “unhurriedly”?', 'slowly', ['loudly', 'suddenly', 'carelessly', 'tightly'], 'If you are not in a hurry, you do something slowly.'],
  ['Figurative language', '“like somebody undoing a plait” is an example of which technique?', 'Simile', ['Alliteration', 'Rhyme', 'Personification', 'Onomatopoeia'], 'It compares two things using the word “like”.'],
  ['Finding details', 'What was hidden under the shawl?', 'A new rope', ['A sleeping cat', 'A silent bird', 'An empty cage and nothing else', 'Two pence'], 'The rope was “coiled as neatly as a sleeping cat”. The cat is only a comparison.'],
  ['Inference', 'Why did the woman come to the ferry?', 'To repay a kindness', ['To buy the boat', 'To visit her family across the river', 'To sell Tobias a rope', 'To find out who Tobias was'], 'Tobias’s grandfather had mended her rope for nothing, and she wanted to pay back that debt.'],
  ['Inference', 'What does the woman mean when she says that the debt is “heavier than it looks”?', 'Owing a favour has weighed on her mind', ['The rope is difficult to lift', 'She owes a large amount of money', 'The birdcage is made of iron', 'She is tired from walking'], 'She is talking about a feeling, not a real weight.'],
  ['Sequencing', 'Which of these happened first?', 'The grandfather mended the woman’s rope', ['The woman uncovered the cage', 'A strand of the ferry rope broke', 'Tobias asked for two pence', 'A garden gate floated past'], 'The grandfather’s kindness was thirty years earlier.'],
  ['Inference', 'What does the final sentence show about Tobias?', 'He does his part without making a fuss', ['He is too frightened to move', 'He is angry with the woman', 'He would rather mend the rope himself', 'He has changed his mind about crossing'], 'The short, plain sentence shows him quietly doing what is needed.'],
  ['Spelling', 'Which word is spelt incorrectly?', 'seperate', ['necessary', 'beautiful', 'different', 'interest'], 'The correct spelling is “separate”. There is “a rat” in separate.'],
  ['Spelling', 'Which word is spelt incorrectly?', 'definately', ['immediately', 'completely', 'fortunately', 'desperately'], 'The correct spelling is “definitely”. It has “finite” in the middle.'],
  ['Spelling', 'Which word is spelt incorrectly?', 'recieve', ['believe', 'achieve', 'relief', 'field'], 'The correct spelling is “receive”: e before i after the soft c.'],
  ['Punctuation', 'Which sentence is punctuated correctly?', 'The twins’ bedroom was tidy.', ['The twin’s bedrooms’ was tidy.', 'The twins bedroom’ was tidy.', 'The twins bedroom was tidy.', 'The twins’s bedroom was tidy.'], 'The bedroom belongs to more than one twin, so the apostrophe goes after the s.'],
  ['Punctuation', 'Which sentence is punctuated correctly?', '“Can we go now?” asked Leah.', ['“Can we go now” asked Leah?', '“Can we go now?” Asked Leah.', 'Can we go now? “asked Leah.”', '“Can we go now,” asked Leah?'], 'The question mark goes inside the speech marks, and “asked” has a small letter.'],
  ['Punctuation', 'Which sentence uses commas correctly?', 'We packed apples, cheese, bread and juice.', ['We packed, apples cheese bread and juice.', 'We packed apples cheese, bread, and, juice.', 'We, packed apples, cheese bread and juice.', 'We packed apples, cheese, bread and, juice.'], 'Commas separate the items in a list. None is needed after “packed”.'],
  ['Grammar', 'Choose the word that completes the sentence: Neither of the boys ___ ready.', 'was', ['were', 'are', 'have', 'be'], '“Neither” means not one and not the other, so it takes a singular verb.'],
  ['Grammar', 'Choose the words that complete the sentence: By the time we arrived, the film ___.', 'had already started', ['has already started', 'already starts', 'will already start', 'is already starting'], 'The film started before another event in the past, so we use “had”.'],
  ['Word classes', 'Which word is an adverb in this sentence? “The old man carefully closed the heavy gate.”', 'carefully', ['old', 'closed', 'heavy', 'gate'], '“Carefully” tells you how he closed the gate.'],
  ['Word classes', 'Which word is a conjunction in this sentence? “I stayed inside because it was cold.”', 'because', ['stayed', 'inside', 'was', 'cold'], '“Because” joins the two parts of the sentence.'],
]);

const maths = mc('km', [
  ['Calculation', 'What is 4,306 − 1,879?', '2,427', ['2,573', '3,427', '2,437', '2,527'], '4,306 − 1,900 = 2,406. You took away 21 too many, so add it back: 2,427.', '4306-1879'],
  ['Calculation', 'What is 36 × 25?', '900', ['800', '750', '861', '1,000'], '36 × 100 = 3,600, and 25 is a quarter of 100. 3,600 ÷ 4 = 900.', '36*25'],
  ['Fractions', 'What is ⅜ of 56?', '21', ['7', '24', '18', '35'], '56 ÷ 8 = 7, then 7 × 3 = 21.', '56/8*3'],
  ['Rounding', 'Round 48,652 to the nearest thousand.', '49,000', ['48,000', '48,700', '50,000', '48,650'], 'The hundreds digit is 6, so round up.', 'Math.round(48652/1000)*1000'],
  ['Decimals', 'What is 0.7 × 0.4?', '0.28', ['2.8', '0.028', '1.1', '28'], '7 × 4 = 28. There are two decimal places in the question, so the answer has two.', '0.7*0.4'],
  ['Percentages', 'What is 15% of £60?', '£9', ['£6', '£15', '£4', '£12'], '10% is £6 and 5% is £3.', '60*0.15'],
  ['Fractions, decimals and percentages', 'Which of these is the largest?', '⅝', ['0.6', '62%', '0.615', '7/12'], '⅝ = 0.625. The others are 0.6, 0.62, 0.615 and about 0.583.', '5/8>Math.max(.6,.62,.615,7/12)'],
  ['Time', 'A bus leaves at 13:48 and arrives at 14:35. How long is the journey?', '47 minutes', ['87 minutes', '53 minutes', '37 minutes', '1 hour 13 minutes'], '12 minutes to 14:00, then 35 more.', '(14*60+35)-(13*60+48)'],
  ['Area and perimeter', 'A rectangle has a perimeter of 34cm. Its length is 11cm. What is its area?', '66cm²', ['23cm²', '132cm²', '374cm²', '253cm²'], 'Length + width = 17cm, so the width is 6cm. 11 × 6 = 66.', '11*(34/2-11)'],
  ['Angles', 'Two angles in a triangle are 47° and 68°. What is the third angle?', '65°', ['75°', '55°', '115°', '245°'], 'Angles in a triangle add up to 180°. 180 − 47 − 68 = 65.', '180-47-68'],
  ['Sequences', 'What is the next number? 7, 11, 19, 35, …', '67', ['51', '59', '70', '63'], 'The gaps are 4, 8 and 16. They double, so add 32.', '35+32'],
  ['Ratio', 'A bag has red and blue counters in the ratio 3 : 5. There are 40 counters. How many are red?', '15', ['24', '25', '8', '12'], '3 + 5 = 8 parts. 40 ÷ 8 = 5, and 3 × 5 = 15.', '40/8*3'],
  ['Averages', 'The mean of five numbers is 9. Four of them are 6, 9, 12 and 5. What is the fifth?', '13', ['9', '8', '32', '11'], 'The total must be 5 × 9 = 45. 45 − 32 = 13.', '45-(6+9+12+5)'],
  ['Algebra', 'If 5n − 4 = 31, what is n?', '7', ['6', '5.4', '35', '9'], 'Add 4 to get 5n = 35, then divide by 5.', '(31+4)/5'],
  ['Probability', 'A bag has 4 green, 6 yellow and 2 white balls. One is taken without looking. What is the probability that it is not yellow?', '½', ['⅓', '1/6', '⅔', '¼'], '6 of the 12 balls are not yellow. 6/12 = ½.', '(4+2)/(4+6+2)'],
  ['Speed', 'A train travels 90km in 1 hour 15 minutes. What is its average speed?', '72km/h', ['75km/h', '78km/h', '112km/h', '60km/h'], '15 minutes is 18km (90 ÷ 5), so in 60 minutes it goes 18 × 4 = 72km.', '90/1.25'],
  ['Word problems', 'Three pens and two rulers cost £3.30. A pen costs 70p. How much is one ruler?', '60p', ['£1.20', '65p', '55p', '£2.60'], 'Three pens cost £2.10. £3.30 − £2.10 = £1.20 for two rulers.', '(330-210)/2'],
  ['Volume', 'How many 2cm cubes fit exactly in a box measuring 12cm by 6cm by 4cm?', '36', ['144', '72', '288', '48'], '6 fit along, 3 across and 2 high. 6 × 3 × 2 = 36.', '(12/2)*(6/2)*(4/2)'],
  ['Factors and multiples', 'How many factors does 36 have?', '9', ['8', '6', '10', '4'], '1, 2, 3, 4, 6, 9, 12, 18 and 36.', '[...Array(36)].filter((_,i)=>36%(i+1)==0).length'],
  ['Scale', 'A map has a scale of 1 : 25,000. Two villages are 6cm apart on the map. How far apart are they really?', '1.5km', ['15km', '150m', '4.2km', '2.5km'], '6 × 25,000 = 150,000cm. That is 1,500m, or 1.5km.', '6*25000/100000'],
  ['Ratio', 'A recipe for 4 people uses 300g of flour. How much flour is needed for 10 people?', '750g', ['700g', '600g', '3,000g', '900g'], '300 ÷ 4 = 75g for each person. 75 × 10 = 750.', '300/4*10'],
  ['Negative numbers', 'The temperature is −4°C. It rises by 11 degrees, then falls by 9 degrees. What is it now?', '−2°C', ['2°C', '−6°C', '−24°C', '6°C'], '−4 + 11 = 7, then 7 − 9 = −2.', '-4+11-9'],
  ['Fractions', 'What is 5/6 − ¼?', '7/12', ['4/2', '1/2', '4/6', '5/24'], 'Use twelfths: 10/12 − 3/12 = 7/12.', '5/6-1/4'],
  ['Coordinates', 'The point (−3, 4) is reflected in the y-axis. Where does it land?', '(3, 4)', ['(−3, −4)', '(3, −4)', '(4, −3)', '(−4, 3)'], 'Reflecting in the y-axis changes the sign of the first number only.'],
  ['Word problems', 'A theatre has 28 rows of 36 seats. It is three quarters full. How many people are there?', '756', ['1,008', '252', '765', '336'], '28 × 36 = 1,008. A quarter is 252, and three quarters is 756.', '28*36*3/4'],
]);

const verbal = mc('kv', [
  ['Codes', 'The code for LAMP is NCOR. What is the code for DESK?', 'FGUM', ['FHUM', 'BCQI', 'EFTL', 'FGTM'], 'Each letter moves on by two places.', 'enc:DESK:2'],
  ['Codes', 'The code for STONE is RSNMD. What does the code CQHUD mean?', 'DRIVE', ['DRINK', 'BPGTC', 'DRONE', 'CRIME'], 'Each code letter is one place before the real one, so move forward by one.', 'enc:CQHUD:1'],
  ['Codes', 'If A = 1, B = 2, C = 3 and so on, what is the total for the word FACE?', '15', ['14', '16', '12', '18'], 'F = 6, A = 1, C = 3 and E = 5. 6 + 1 + 3 + 5 = 15.', 'sum:FACE'],
  ['Codes', 'The code for COLD is DNOZ if the letters move +1, −1, +3, −4. Using the same rule, what is the code for WARM?', 'XZUI', ['XZTI', 'VBUI', 'XBUI', 'XZUJ'], 'W + 1 = X. A − 1 goes back round to Z. R + 3 = U. M − 4 = I.', 'enc4:WARM:1,-1,3,-4'],
  ['Closest meaning', 'Which word is closest in meaning to “reluctant”?', 'unwilling', ['relaxed', 'curious', 'certain', 'careless'], 'A reluctant person does not want to do something.'],
  ['Closest meaning', 'Which word is closest in meaning to “vacant”?', 'empty', ['distant', 'modern', 'hidden', 'broken'], 'A vacant seat has nobody in it.'],
  ['Closest meaning', 'Which word is closest in meaning to “conceal”?', 'hide', ['reveal', 'agree', 'freeze', 'decide'], 'To conceal something is to hide it. “Reveal” is the opposite.'],
  ['Closest meaning', 'Which word is closest in meaning to “abundant”?', 'plentiful', ['abandoned', 'scarce', 'jumpy', 'heavy'], 'Abundant means there is lots of it.'],
  ['Opposite meaning', 'Which word is most opposite in meaning to “expand”?', 'shrink', ['stretch', 'explain', 'grow', 'open'], 'To expand is to get bigger. To shrink is to get smaller.'],
  ['Opposite meaning', 'Which word is most opposite in meaning to “ancient”?', 'modern', ['antique', 'historic', 'broken', 'small'], 'Ancient means very old.'],
  ['Opposite meaning', 'Which word is most opposite in meaning to “generous”?', 'mean', ['kind', 'wealthy', 'gentle', 'poor'], 'A generous person gives freely. A mean person does not. Poor people can be generous.'],
  ['Compound words', 'Which word can go after “sun” to make a new word?', 'flower', ['garden', 'plant', 'petal', 'grass'], 'sun + flower = sunflower.'],
  ['Compound words', 'Which one word can go before all of these? _book _paper _worthy', 'note', ['hand', 'text', 'news', 'cook'], 'notebook, notepaper and noteworthy. The others only fit one or two.'],
  ['Compound words', 'Which one word can go after all of these? rain_ over_ waist_', 'coat', ['fall', 'line', 'come', 'bow'], 'raincoat, overcoat and waistcoat.'],
  ['Number sequences', 'What is the next number? 3, 8, 6, 11, 9, 14, …', '12', ['17', '19', '16', '10'], 'The pattern is add 5, then take away 2. 14 − 2 = 12.', '14-2'],
  ['Number sequences', 'What is the next number? 2, 3, 5, 9, 17, …', '33', ['25', '34', '31', '26'], 'The gaps double: 1, 2, 4, 8, then 16.', '17+16'],
  ['Number sequences', 'What is the next number? 81, 64, 49, 36, …', '25', ['24', '23', '27', '16'], 'These are square numbers going down: 9², 8², 7², 6², then 5².', '5*5'],
  ['Hidden words', 'A four-letter word is hidden across two words: “The team ended the game early.” Which hidden word can you find?', 'mend', ['tend', 'gear', 'them', 'meal'], 'teaM ENDed hides “mend”.', 'hid:team ended:mend'],
  ['Hidden words', 'A four-letter word is hidden across two words: “The cook made artichoke soup.” Which hidden word can you find?', 'dear', ['mead', 'hoes', 'arti', 'cook'], 'maDE ARtichoke hides “dear”.', 'hid:made artichoke:dear'],
  ['Hidden words', 'A four-letter word is hidden across two words: “Please stop using my pen.” Which hidden word can you find?', 'opus', ['sing', 'plea', 'pump', 'stop'], 'stOP USing hides “opus”, which is a piece of music.', 'hid:stop using:opus'],
  ['Missing letters', 'The same three letters finish both words: ST _ _ _ and CH _ _ _. Which letters?', 'AIR', ['ONE', 'ALE', 'EEL', 'EAM'], 'STAIR and CHAIR. The others only work for ST: stone, stale, steel and steam.'],
  ['Missing letters', 'Three letters are missing from the word in capitals. They spell a short word on their own: “The farmer planted a CAR _ _ _ in the field.” Which letters?', 'ROT', ['PET', 'TON', 'AGE', 'BON'], 'CAR + ROT = CARROT. The other letters make real words, but they do not fit the sentence.'],
  ['Logic', 'Amir is taller than Beth. Cara is shorter than Beth. Dev is taller than Amir. Who is the second tallest?', 'Amir', ['Dev', 'Beth', 'Cara', 'You cannot tell'], 'From tallest to shortest: Dev, Amir, Beth, Cara.'],
  ['Logic', 'If the day after tomorrow is Friday, what day was it yesterday?', 'Tuesday', ['Wednesday', 'Monday', 'Thursday', 'Sunday'], 'Today is Wednesday, so yesterday was Tuesday.'],
  ['Logic', 'All of the oak trees in the park are over 100 years old. The tree by the gate is 60 years old. Which must be true?', 'The tree by the gate is not an oak', ['The tree by the gate is an oak', 'There are no oaks by the gate path', 'All old trees are oaks', 'The tree by the gate will become an oak'], 'If it were an oak in the park, it would be over 100.'],
]);

// ── Non-verbal reasoning ─────────────────────────────────────────────────────
const s = (k: Shape['k'], o: Partial<Shape> = {}): Shape => ({ k, ...o });
function nv(id: string, topic: string, text: string, stem: MockQuestion['stem'], right: Fig, wrong: Fig[], why: string): MockQuestion {
  const all = [right, ...wrong]; const o = order(all.length, id + why);
  return { id, topic, q: text, stem, figOptions: o.map((i) => all[i]), answer: o.indexOf(0), why };
}
const oddText = 'Four of these figures follow the same rule. Which one is the odd one out?';
const odd = [
  nv('kn1-1', 'Odd one out', oddText, undefined, [s('square', { r: 34 }), s('circle', { r: 9, fill: 'black' })], [[s('tri', { r: 36 }), s('tri', { r: 9, fill: 'black' })], [s('hex', { r: 34 }), s('hex', { r: 9, fill: 'black' })], [s('pent', { r: 34 }), s('pent', { r: 9, fill: 'black' })], [s('circle', { r: 32 }), s('circle', { r: 9, fill: 'black' })]], 'In the other four, the small black shape is the same as the big shape around it.'),
  nv('kn1-2', 'Odd one out', oddText, undefined, [s('ell', { r: 30, flip: true, rot: 90 })], [[s('ell', { r: 30 })], [s('ell', { r: 30, rot: 90 })], [s('ell', { r: 30, rot: 180 })], [s('ell', { r: 30, rot: 270 })]], 'The other four are the same shape turned round. This one has been flipped over, like a mirror image.'),
  nv('kn1-3', 'Odd one out', oddText, undefined, [0, 1, 2].map((i) => s('circle', { x: -26 + i * 26, y: -20, r: 8, fill: 'black' as const })).concat([s('circle', { x: 0, y: 18, r: 8 })]), [
    [s('square', { x: -18, y: -20, r: 10, fill: 'black' }), s('square', { x: 18, y: -20, r: 10, fill: 'black' }), s('square', { x: -18, y: 18, r: 10 }), s('square', { x: 18, y: 18, r: 10 })],
    [s('tri', { x: -18, y: -20, r: 11, fill: 'black' }), s('tri', { x: 18, y: -20, r: 11 }), s('tri', { x: -18, y: 18, r: 11 }), s('tri', { x: 18, y: 18, r: 11, fill: 'black' })],
    [s('hex', { x: -18, y: -20, r: 10 }), s('hex', { x: 18, y: -20, r: 10 }), s('hex', { x: -18, y: 18, r: 10, fill: 'black' }), s('hex', { x: 18, y: 18, r: 10, fill: 'black' })],
    [s('star', { x: -18, y: -20, r: 12, fill: 'black' }), s('star', { x: 18, y: -20, r: 12 }), s('star', { x: -18, y: 18, r: 12, fill: 'black' }), s('star', { x: 18, y: 18, r: 12 })]], 'The other four have two black shapes and two white ones. This has three black and one white.'),
  nv('kn1-4', 'Odd one out', oddText, undefined, [s('arrow', { r: 26, rot: 90 }), s('circle', { x: -34, y: 0, r: 7, fill: 'black' })], [0, 90, 180, 270].map((rot) => { const a = (rot * Math.PI) / 180; return [s('arrow', { r: 26, rot }), s('circle', { x: Math.round(38 * Math.sin(a)), y: Math.round(-38 * Math.cos(a)), r: 7, fill: 'black' as const })]; }), 'In the other four, the arrow points at the black dot. Here it points away from it.'),
  nv('kn1-5', 'Odd one out', oddText, undefined, [s('circle', { r: 34 }), s('square', { r: 20 }), s('circle', { r: 8, fill: 'grey' })], [[s('square', { r: 34 }), s('circle', { r: 20 }), s('tri', { r: 9, fill: 'grey' })], [s('hex', { r: 36 }), s('tri', { r: 22 }), s('circle', { r: 7, fill: 'grey' })], [s('circle', { r: 34 }), s('hex', { r: 21 }), s('square', { r: 8, fill: 'grey' })], [s('pent', { r: 36 }), s('square', { r: 18 }), s('tri', { r: 9, fill: 'grey' })]], 'The other four are made of three different shapes. This one uses a circle twice.'),
];
const serText = 'Which figure comes next in the series?';
const corners: [number, number][] = [[-34, -34], [34, -34], [34, 34], [-34, 34]];
const seriesB = Array.from({ length: 6 }, (_, i): Fig => [s('square', { r: 40 }), s('circle', { x: corners[i % 4][0] * 0.6, y: corners[i % 4][1] * 0.6, r: 8, fill: i % 2 ? 'black' : 'none' })]);
const row = (n: number, k: Shape['k'], y: number, fill: Shape['fill'] = 'none', r = 6): Shape[] => Array.from({ length: n }, (_, i) => s(k, { x: Math.round((i - (n - 1) / 2) * (2 * r + 3)), y, r, fill }));
const ser = [
  nv('kn2-1', 'Series', serText, { kind: 'row', figs: [...[0, 45, 90, 135].map((rot): Fig => [s('arrow', { r: 24, rot })]), null] }, [s('arrow', { r: 24, rot: 180 })], [135, 225, 90, 270].map((rot) => [s('arrow', { r: 24, rot })]), 'The arrow turns 45° clockwise each time. It has reached 135°, so next it points straight down.'),
  nv('kn2-2', 'Series', serText, { kind: 'row', figs: [...seriesB.slice(0, 4), null] }, seriesB[4], [seriesB[5], seriesB[2], seriesB[3], [s('square', { r: 40 }), s('circle', { x: corners[0][0] * 0.6, y: corners[0][1] * 0.6, r: 8, fill: 'black' })]], 'The circle moves one corner clockwise each time, and changes between white and black. Next it is back in the top left corner, and white.'),
  nv('kn2-3', 'Series', serText, { kind: 'row', figs: [...[1, 2, 3, 4].map((n): Fig => [...row(n, 'circle', -16, 'black'), ...row(6 - n, 'square', 18)]), null] }, [...row(5, 'circle', -16, 'black'), ...row(1, 'square', 18)], [[...row(5, 'circle', -16, 'black'), ...row(2, 'square', 18)], [...row(4, 'circle', -16, 'black'), ...row(1, 'square', 18)], [...row(5, 'circle', -16), ...row(1, 'square', 18, 'black')], [...row(1, 'circle', -16, 'black'), ...row(5, 'square', 18)]], 'One more black circle and one fewer white square each time.'),
  nv('kn2-4', 'Series', serText, { kind: 'row', figs: [...(['tri', 'square', 'pent'] as const).map((k): Fig => [s(k, { r: 32 }), s('circle', { r: 7, fill: k === 'square' ? 'black' : 'none' })]), null] }, [s('hex', { r: 32 }), s('circle', { r: 7, fill: 'black' })], [[s('hex', { r: 32 }), s('circle', { r: 7 })], [s('pent', { r: 32 }), s('circle', { r: 7, fill: 'black' })], [s('tri', { r: 32 }), s('circle', { r: 7, fill: 'black' })], [s('hex', { r: 32, fill: 'grey' }), s('circle', { r: 7 })]], 'The big shape gains one side each time (3, 4, 5, then 6). The dot goes white, black, white, then black.'),
  nv('kn2-5', 'Series', serText, { kind: 'row', figs: [...[0, 1, 2, 3].map((i): Fig => [s('flag', { r: 26, rot: (360 - i * 90) % 360, fill: i % 2 ? 'grey' : 'none' })]), null] }, [s('flag', { r: 26, rot: 0 })], [[s('flag', { r: 26, rot: 0, fill: 'grey' })], [s('flag', { r: 26, rot: 90 })], [s('flag', { r: 26, rot: 180 })], [s('flag', { r: 26, rot: 0, flip: true })]], 'The flag turns 90° anticlockwise each time and changes between white and grey. After four turns it is back where it began, and white.'),
];
const anText = 'The first figure changes to make the second. Change the third figure in the same way. Which one do you get?';
const an = [
  nv('kn3-1', 'Analogies', anText, { kind: 'pairs', figs: [[s('square', { r: 32 }), s('circle', { r: 12, fill: 'black' })], [s('circle', { r: 32 }), s('square', { r: 12, fill: 'black' })], [s('tri', { r: 34 }), s('hex', { r: 12, fill: 'black' })], null] }, [s('hex', { r: 34 }), s('tri', { r: 12, fill: 'black' })], [[s('hex', { r: 34, fill: 'black' }), s('tri', { r: 12, fill: 'none' })], [s('tri', { r: 34 }), s('hex', { r: 12 })], [s('hex', { r: 34 }), s('tri', { r: 12 })], [s('hex', { r: 34 }), s('circle', { r: 12, fill: 'black' })]], 'The inside and outside shapes swap places. The inside one stays black.'),
  nv('kn3-2', 'Analogies', anText, { kind: 'pairs', figs: [[s('flag', { r: 28 })], [s('flag', { r: 28, rot: 90 })], [s('ell', { r: 28 })], null] }, [s('ell', { r: 28, rot: 90 })], [[s('ell', { r: 28, rot: 270 })], [s('ell', { r: 28, rot: 180 })], [s('ell', { r: 28, flip: true })], [s('flag', { r: 28, rot: 180 })]], 'The figure turns 90° clockwise.'),
  nv('kn3-3', 'Analogies', anText, { kind: 'pairs', figs: [[s('pent', { r: 30 })], [s('pent', { r: 15, fill: 'black' })], [s('star', { r: 32 })], null] }, [s('star', { r: 16, fill: 'black' })], [[s('star', { r: 32, fill: 'black' })], [s('star', { r: 16 })], [s('pent', { r: 16, fill: 'black' })], [s('star', { r: 16, fill: 'grey' })]], 'The shape gets smaller and turns from white to black.'),
  nv('kn3-4', 'Analogies', anText, { kind: 'pairs', figs: [[s('ell', { r: 28 })], [s('ell', { r: 28, flip: true })], [s('flag', { r: 28 })], null] }, [s('flag', { r: 28, flip: true })], [[s('flag', { r: 28, rot: 180 })], [s('flag', { r: 28, rot: 90 })], [s('flag', { r: 28, flip: true, rot: 180 })], [s('flag', { r: 28, flip: true, fill: 'black' })]], 'The figure is reflected left to right, as if a mirror stood beside it.'),
  nv('kn3-5', 'Analogies', anText, { kind: 'pairs', figs: [row(2, 'circle', 0, 'black', 6), row(4, 'circle', 0, 'none', 6), row(3, 'square', 0, 'black', 6), null] }, row(6, 'square', 0, 'none', 6), [row(6, 'square', 0, 'black', 6), row(5, 'square', 0, 'none', 6), row(3, 'square', 0, 'none', 6), row(6, 'circle', 0, 'none', 6)], 'The number of shapes doubles and they turn from black to white.'),
];
const cdText = 'The letters are a code for each figure. Work out what each letter stands for. What is the code for the last figure?';
const cd = (id: string, figs: Fig[], labels: string[], right: string, wrong: string[], why: string): MockQuestion => { const all = [right, ...wrong]; const o = order(5, id); return { id, topic: 'Codes', q: cdText, stem: { kind: 'codes', figs, labels: [...labels, '?'] }, options: o.map((i) => all[i]), answer: o.indexOf(0), why }; };
const codes = [
  cd('kn4-1', [[s('circle', { r: 28, fill: 'black' })], [s('circle', { r: 28 })], [s('square', { r: 28, fill: 'black' })], [s('square', { r: 28 })]], ['AX', 'AY', 'BX'], 'BY', ['BX', 'AY', 'XB', 'AX'], 'A is a circle and B is a square. X is black and Y is white.'),
  cd('kn4-2', [[s('tri', { r: 32 })], [s('tri', { r: 16 })], [s('hex', { r: 32 })], [s('hex', { r: 16 })]], ['FM', 'FN', 'GM'], 'GN', ['GM', 'FN', 'FM', 'NG'], 'F is a triangle and G is a hexagon. M is large and N is small.'),
  cd('kn4-3', [[s('arrow', { r: 28 })], [s('arrow', { r: 28, rot: 90 })], [s('arrow', { r: 28, fill: 'black' })], [s('arrow', { r: 28, rot: 90, fill: 'black' })]], ['PR', 'QR', 'PS'], 'QS', ['QR', 'PS', 'PR', 'SQ'], 'P points up and Q points right. R is white and S is black.'),
  cd('kn4-4', [[s('square', { r: 36 }), s('circle', { r: 9 })], [s('circle', { r: 34 }), s('circle', { r: 9 })], [s('circle', { r: 34 }), s('tri', { r: 11 })], [s('square', { r: 36 }), s('tri', { r: 11 })]], ['JC', 'KC', 'KD'], 'JD', ['KD', 'JC', 'KC', 'DJ'], 'J is a square outside and K is a circle outside. C has a circle inside and D has a triangle inside.'),
  cd('kn4-5', [[...row(2, 'star', 0, 'none', 11)], [...row(3, 'star', 0, 'none', 9)], [...row(3, 'star', 0, 'black', 9)], [...row(2, 'star', 0, 'black', 11)]], ['HV', 'LV', 'LW'], 'HW', ['LW', 'HV', 'LV', 'WH'], 'H has two stars and L has three. V is white and W is black.'),
];

export const KENT_MOCK: MockTest = { slug: 'kent-test', name: 'Kent Test', short: 'Kent', optionCount: 5, sections: [
  { id: 'english', paper: 'Paper 1', name: 'English', minutes: 25, intro: 'Read the story, then answer questions 1 to 15 about it. Questions 16 to 25 are about spelling, punctuation and grammar.', passage, questions: english },
  { id: 'maths', paper: 'Paper 1', name: 'Maths', minutes: 25, intro: 'No calculator. Have a pencil and paper beside you for working out.', questions: maths },
  { id: 'verbal', paper: 'Paper 2', name: 'Verbal reasoning', minutes: 25, intro: 'For the code questions it helps to write out the alphabet first.', questions: verbal },
  { id: 'nvr-odd', paper: 'Paper 2', name: 'Non-verbal reasoning, part 1', minutes: 5, intro: 'Find the odd one out.', questions: odd },
  { id: 'nvr-series', paper: 'Paper 2', name: 'Non-verbal reasoning, part 2', minutes: 5, intro: 'Find the next figure in the series.', questions: ser },
  { id: 'nvr-analogies', paper: 'Paper 2', name: 'Non-verbal reasoning, part 3', minutes: 5, intro: 'Work out how the first pair changes, then do the same to the third figure.', questions: an },
  { id: 'nvr-codes', paper: 'Paper 2', name: 'Non-verbal reasoning, part 4', minutes: 5, intro: 'Crack the code.', questions: codes },
], writing: { minutes: 40, prompts: ['Write a story that begins: “The bell rang, but nobody was there.”', 'Describe a journey across water.'] } };
