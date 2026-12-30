import { mc, type MockQuestion, type MockTest } from './types';

const passage = { title: 'The Road to Fenn Island', until: 99, paras: [
  'There was a road to Fenn Island, but for twelve hours out of every twenty-four it was at the bottom of the sea.',
  'Hattie had known this all her life, in the way that other children know not to touch a hot stove. Twice a day the tide drew back like a curtain, and there it was: a mile of wet, gleaming sand, marked on either side by poles that leaned in all directions, as though they had been arguing. Twice a day the water returned. It did not crash or roar. It came in quietly, from three sides at once, and it did not care who was standing there.',
  '“Forty minutes to cross,” her grandmother always said. “Fifty if you dawdle. And nobody has ever dawdled twice.”',
  'On the last afternoon of October, Hattie stood at the mainland end with a paper bag held against her chest. Inside it was a small brown bottle from the chemist. On the island, in the cottage with the blue door, her grandmother had been coughing for three days, and that morning the telephone had stopped working.',
  'The tide table was nailed to a board beside the road. Hattie ran her finger down the column. High water: ten past six. Road covered from: four o’clock. The church clock behind her said twenty-five past three.',
  'She did the sum. Then, because she did not like the answer, she did it again.',
  '“You’ll never do it,” said a voice. Old Mr Pask was sitting on an upturned boat, mending a net with fingers as brown and knotted as the rope itself. “Not today. The wind’s behind the water. It’ll be early.”',
  '“She needs this,” said Hattie.',
  '“She needs you more.” He did not look up. “I went out late once. I was about your age, and a good deal cleverer than everybody else. I lost a boot, and my father’s best horse.” The needle went in and out, in and out. “The boot I don’t mind about.”',
  'Hattie looked at the sand. It lay there shining, perfectly innocent. She could see the island so clearly that she could count the chimneys. In one window of the cottage with the blue door there was a light, and while she watched it went out, and came on, and went out again.',
  '“That’s her lamp,” said Hattie. Her voice wobbled. “She’s signalling. She’s in trouble.”',
  'Mr Pask put down the net. For the first time, he seemed to be in a hurry. He shaded his eyes and watched the tiny light blinking across the grey mile, and his lips moved as he counted. Then, to Hattie’s astonishment, his whole face creased like a paper bag and he began to wheeze with laughter.',
  '“She taught me that code when we were both nine years old,” he said. “Do you know what she’s saying?”',
  'Hattie shook her head.',
  '“She’s saying, STAY PUT.” He wiped his eyes. “And then she’s saying, KETTLE ON, SIDNEY. That last part’s for me. She wants me to give you your tea.”',
  'Behind them, far out beyond the last leaning pole, a thin line of silver had appeared along the edge of the sand. It was already moving.',
  'Hattie sat down on the upturned boat, rather suddenly, and held the paper bag a little tighter. The church clock had not yet struck half past three.',
] };

type W = [string, string, string[], string, number, string?]; // topic, question, accepted answers, explanation, marks, check
const w = (id: string, [topic, q, accept, why, marks, check]: W): MockQuestion => ({ id, topic, q, accept, why, answer: 0, ...(marks > 1 ? { marks } : {}), ...(check ? { check } : {}) });
const o = (id: string, topic: string, q: string, marks: number, lines: number, guide: string[], why: string): MockQuestion => ({ id, topic, q, why, answer: 0, open: { marks, lines, guide } });
const pick = (id: string, topic: string, q: string, right: string, wrong: string[], why: string): MockQuestion => ({ ...mc(id, [[topic, q, right, wrong, why]])[0], id });

const reading: MockQuestion[] = [
  w('xe-1', ['Finding details', 'For how many hours in every twenty-four is the road under water?', ['12', '12 hours', 'twelve', 'twelve hours'], 'The first sentence says “twelve hours out of every twenty-four”.', 1]),
  w('xe-2', ['Vocabulary in context', 'Find and copy one word from the second paragraph that means “shining”.', ['gleaming'], 'The sand is described as “wet, gleaming”.', 1]),
  o('xe-3', 'Inference', 'How does the writer make the returning tide seem dangerous in the second paragraph? Give two ways.', 2, 5, ['It is quiet, so you may not notice it: “It did not crash or roar” or “came in quietly”.', 'It surrounds you: “from three sides at once”.', 'It has no feelings: “it did not care who was standing there”.', 'It is compared with something that hurts you: the hot stove.'], 'Give 1 mark for each different way, up to 2. A quotation on its own needs a few words to say why it is dangerous.'),
  pick('xe-4', 'Figurative language', '“The tide drew back like a curtain.” Which technique is this?', 'Simile', ['Metaphor', 'Alliteration', 'Rhyme', 'Onomatopoeia'], 'It compares the tide with a curtain, using the word “like”.'),
  w('xe-5', ['Vocabulary in context', 'Find and copy one word from the third paragraph that means “to move too slowly”.', ['dawdle', 'dawdled'], 'Grandmother says “Fifty if you dawdle”.', 1]),
  o('xe-6', 'Inference', '“And nobody has ever dawdled twice.” What does Hattie’s grandmother mean?', 2, 4, ['Someone who is too slow is caught by the sea.', 'They would drown, or be so frightened that they would never do it again.'], 'Give 1 mark for saying that slow people get caught by the tide. Give the second for explaining “twice”: they do not survive, or have learnt their lesson.'),
  w('xe-7', ['Finding details', 'What colour is the door of the grandmother’s cottage?', ['blue'], 'It is “the cottage with the blue door”.', 1]),
  o('xe-8', 'Inference', 'Give two reasons why Hattie wanted to cross that afternoon.', 2, 4, ['Her grandmother had been ill, or coughing, for three days and needed the medicine.', 'The telephone had stopped working, so Hattie could not find out how she was.'], 'Give 1 mark for each reason.'),
  w('xe-9', ['Finding details', 'At what time is high water?', ['6:10', 'ten past six', '6.10', '6:10pm', '6.10pm', '18:10', '18.10', '6:10 pm', '6.10 pm', 'ten past 6'], 'The tide table says “High water: ten past six”.', 1]),
  o('xe-10', 'Time', 'If Hattie had set off straight away and taken forty minutes, at what time would she have arrived? Explain what that means for her.', 2, 4, ['Five past four (4:05).', 'The road is covered from four o’clock, so she would still have been on it when the sea came in.'], 'Give 1 mark for the time and 1 for the danger. 3:25 and 40 minutes makes 4:05.'),
  o('xe-11', 'Inference', '“Then, because she did not like the answer, she did it again.” What does this tell you about how Hattie was feeling?', 2, 4, ['She was worried, or did not want to believe it.', 'She was hoping that she had made a mistake, because the answer showed that she could not cross in time.'], 'Give 1 mark for a sensible feeling, and 1 for explaining it from the story.'),
  w('xe-12', ['Finding details', 'What was Mr Pask mending?', ['a net', 'net', 'his net', 'the net', 'a fishing net'], 'He was “mending a net” on an upturned boat.', 1]),
  o('xe-13', 'Inference', '“The boot I don’t mind about.” What does this suggest about Mr Pask? Explain your answer.', 2, 5, ['He still feels sad, sorry or guilty about losing the horse.', 'By saying that he does not mind about the boot, he lets us know that he does mind about something much more important.'], 'Give 1 mark for the feeling and 1 for the explanation.'),
  pick('xe-14', 'Vocabulary in context', 'The sand looked “perfectly innocent”. What does the writer mean?', 'It looked harmless, although it was not', ['It looked very clean', 'Nobody had ever walked on it', 'It looked guilty', 'It was easy to see'], 'The writer describes the sand as if it were a person who is hiding something.'),
  o('xe-15', 'Inference', 'What does Hattie think the lamp means, and what does it really mean?', 2, 4, ['Hattie thinks that her grandmother is in trouble and is asking for help.', 'Her grandmother is really telling her to stay where she is (and asking Mr Pask to give her tea).'], 'Give 1 mark for each part.'),
  pick('xe-16', 'Vocabulary in context', 'Which phrase is closest in meaning to “astonishment”?', 'great surprise', ['deep anger', 'sudden fear', 'mild interest', 'quiet joy'], 'She did not expect him to laugh when she was so frightened.'),
  w('xe-17', ['Finding details', 'How old was Mr Pask when he learned the code?', ['9', 'nine', 'nine years old', '9 years old', '9 years'], 'He says “when we were both nine years old”.', 1]),
  o('xe-18', 'Inference', 'How can you tell that Mr Pask and Hattie’s grandmother are old friends? Give two pieces of evidence.', 2, 5, ['They have known each other since they were nine.', 'They share a code.', 'She uses his first name, Sidney.', 'She trusts him to look after Hattie, or knows that he will be there.', 'He laughs fondly at her message.'], 'Give 1 mark for each piece of evidence, up to 2.'),
  w('xe-19', ['Finding details', 'Which two words did the lamp say first?', ['stay put', '“stay put”', '"stay put"'], 'Mr Pask reads the message out: “STAY PUT”.', 1]),
  pick('xe-20', 'Inference', 'What is the “thin line of silver” near the end of the story?', 'The sea coming in', ['A boat on its way to help', 'The light from the lamp', 'Another row of poles', 'The moon rising'], 'It is at the edge of the sand and “already moving”. The tide is early, as Mr Pask said it would be.'),
  o('xe-21', 'Inference', 'What impression do you get of Mr Pask? Use evidence from the story to support your answer.', 3, 7, ['Wise or experienced: he knows that the wind will bring the tide in early.', 'Kind or caring: he tells Hattie “She needs you more”, and stops her going.', 'Honest about his mistakes: he tells her about the horse.', 'Calm, or slow to show his feelings: he goes on mending and does not look up.', 'Good-humoured: he laughs at the message.'], 'For 3 marks, look for two different points, with evidence for at least one of them. One point with evidence is worth 2. One point on its own is worth 1.'),
  o('xe-22', 'Inference', 'How do Hattie’s feelings change from the moment she reads the tide table to the end of the story? Use evidence.', 3, 7, ['At first she is worried but determined: she does the sum twice and says “She needs this”.', 'When she sees the lamp she is frightened: “Her voice wobbled”.', 'At the end she is shocked, or realises how close she came to danger: she sits down “rather suddenly” and holds the bag tighter.'], 'Give 1 mark for each stage, up to 3. To earn all 3 there must be some evidence from the story.'),
  o('xe-23', 'Inference', 'How does the last part of the story, from “Behind them” to the end, show that Mr Pask was right?', 3, 6, ['The sea is already coming in, and it is moving.', 'It is not yet half past three, so the tide is more than half an hour early.', 'Hattie would have been out on the sand if she had set off.', 'Hattie sits down suddenly because she understands this.'], 'Give 1 mark for each clear point, up to 3.'),
  o('xe-24', 'Writing choices', 'The writer tells us about the tide in the first two paragraphs, before anything happens. Why is this a good way to begin? Explain your ideas.', 3, 6, ['We know how dangerous the road is, so we worry when Hattie wants to cross.', 'It creates tension, or makes us want to read on.', 'It surprises the reader: a road at the bottom of the sea is a strange idea.', 'We need to know about the tide in order to understand the rest of the story.'], 'Give 1 mark for each sensible reason, up to 3. A reason with a good explanation can earn 2.'),
];

const writing: MockQuestion[] = [
  o('xw-1', 'Continuous writing', 'Write about a time when somebody had to make a difficult choice. It can be a true story or one that you make up. Write at least 12 sentences.', 20, 34, ['Ideas (up to 5): the choice is clear, it matters to somebody, and the reader wants to know what happens.', 'Order (up to 5): there is a beginning, a middle and an end. Paragraphs change at sensible places.', 'Sentences and punctuation (up to 5): sentences are complete and varied, with full stops, capital letters, commas and speech marks in the right places.', 'Words and spelling (up to 5): words are chosen with care, and most are spelt correctly.'], 'Use the four parts of the mark guide and add them up. This is our own guide, not the official mark scheme. The CSSE has a sample mark scheme for continuous writing on its website.'),
];

const u = (n: string, unit: string) => [n + unit, n, `${n} ${unit}`];
const gbp = (n: string) => [`£${n}`, n];
const maths: MockQuestion[] = ([
  ['Calculation', 'Work out 4,073 + 2,958.', ['7,031'], 'Add 3,000 to get 7,073, then take away 42.', 2, '4073+2958'],
  ['Calculation', 'Work out 5,002 − 1,647.', ['3,355'], 'Count up: 353 to 2,000, and then 3,002 more.', 2, '5002-1647'],
  ['Calculation', 'Work out 36 × 47.', ['1,692'], '36 × 40 = 1,440 and 36 × 7 = 252. 1,440 + 252 = 1,692.', 2, '36*47'],
  ['Calculation', 'Work out 1,872 ÷ 8.', ['234'], '1,600 ÷ 8 = 200, and 272 ÷ 8 = 34.', 2, '1872/8'],
  ['Decimals', 'Work out 0.6 × 0.35.', ['0.21', '.21', '0.210'], '6 × 35 = 210. There are three decimal places in the question, so the answer is 0.210, or 0.21.', 2, '0.6*0.35'],
  ['Fractions', 'Work out ¾ − ⅖. Write your answer as a fraction, like this: 1/2.', ['7/20'], 'Use twentieths: 15/20 − 8/20 = 7/20.', 2, '3/4-2/5'],
  ['Fractions', 'What is 5/6 of 90?', ['75'], '90 ÷ 6 = 15, then 15 × 5 = 75.', 2, '90/6*5'],
  ['Percentages', 'What is 17.5% of £80?', gbp('14'), '10% is £8, 5% is £4 and 2.5% is £2. Together they make £14.', 2, '80*0.175'],
  ['Fractions, decimals and percentages', 'Write 0.36 as a fraction in its simplest form, like this: 1/2.', ['9/25'], '0.36 = 36/100. Divide both numbers by 4.', 2, '0.36'],
  ['Decimals', 'What number is halfway between 3.4 and 4.2?', ['3.8', '3.80'], 'Add them and halve: 7.6 ÷ 2 = 3.8.', 2, '(3.4+4.2)/2'],
  ['Order of operations', 'Work out 7 + 3 × (10 − 6)².', ['55'], 'Brackets first: 4. Then 4² = 16, then 3 × 16 = 48, then add 7.', 2, '7+3*(10-6)**2'],
  ['Factors and multiples', 'What is the largest prime number that divides exactly into 84?', ['7'], '84 = 2 × 2 × 3 × 7.', 2, '[...Array(84)].map((_,i)=>i+1).filter(n=>n>1&&84%n===0&&[...Array(n)].every((_,k)=>k<2||n%k!==0)).pop()'],
  ['Factors and multiples', 'What is the highest common factor of 36 and 60?', ['12'], '12 goes into 36 three times and into 60 five times.', 2, 'Math.max(...[...Array(36)].map((_,i)=>i+1).filter(n=>36%n===0&&60%n===0))'],
  ['Factors and multiples', 'One bell rings every 6 minutes and another every 10 minutes. They ring together at 9:00. At what time do they next ring together?', ['9:30', '9.30', '9:30am', '9.30am', '09:30', '09.30', '9:30 am', 'half past nine', 'half past 9'], 'The smallest number in both the 6 and 10 times tables is 30.', 2, '[...Array(99)].map((_,i)=>i+1).find(n=>n%6===0&&n%10===0)===30'],
  ['Algebra', 'If 6y − 9 = 33, what is y?', ['7', 'y=7', 'y = 7'], 'Add 9 to get 6y = 42, then divide by 6.', 2, '(33+9)/6'],
  ['Sequences', 'A sequence starts at 5 and goes up in sixes: 5, 11, 17, 23, … What is the 20th number?', ['119'], 'There are 19 jumps of six: 19 × 6 = 114. 5 + 114 = 119.', 2, '5+19*6'],
  ['Angles', 'The angles in a triangle are in the ratio 1 : 2 : 3. How many degrees is the largest angle?', u('90', '°'), '1 + 2 + 3 = 6 parts. 180 ÷ 6 = 30, and 3 × 30 = 90.', 2, '180/6*3'],
  ['Angles', 'Three angles of a four-sided shape are 85°, 110° and 72°. How many degrees is the fourth angle?', u('93', '°'), 'Angles in a four-sided shape add up to 360°. 360 − 267 = 93.', 2, '360-85-110-72'],
  ['Area and perimeter', 'A triangle has a base of 14cm and a height of 9cm. What is its area in cm²?', [...u('63', 'cm²'), '63cm2', '63 cm2'], 'Half of 14 × 9. 14 × 9 = 126, and half of that is 63.', 2, '14*9/2'],
  ['Area and perimeter', 'A 5cm by 4cm rectangle is cut from one corner of a 12cm by 8cm rectangle. What is the perimeter, in cm, of the shape that is left?', u('40', 'cm'), 'The two new edges are the same length as the two that were cut away. The perimeter is still 2 × (12 + 8) = 40.', 2, '(12-5)+4+5+(8-4)+12+8'],
  ['Volume', 'A fish tank is 50cm long, 30cm wide and 20cm tall. How many litres does it hold? (1 litre is 1,000cm³.)', [...u('30', ' litres'), '30l'], '50 × 30 × 20 = 30,000cm³. Divide by 1,000.', 2, '50*30*20/1000'],
  ['Speed', 'A car travels 156km in 2 hours 24 minutes. What is its average speed in km/h?', u('65', 'km/h'), '2 hours 24 minutes is 2.4 hours. 156 ÷ 2.4 = 65.', 2, '156/2.4'],
  ['Ratio', 'Red and yellow paint are mixed in the ratio 2 : 3 to make 750ml of orange. How many millilitres of yellow are needed?', u('450', 'ml'), '2 + 3 = 5 parts. 750 ÷ 5 = 150, and 3 × 150 = 450.', 2, '750/5*3'],
  ['Scale', 'A map has a scale of 1 : 50,000. Two farms are 7cm apart on the map. How many kilometres apart are they really?', u('3.5', 'km'), '7 × 50,000 = 350,000cm. That is 3,500m, or 3.5km.', 2, '7*50000/100000'],
  ['Averages', 'The mean of six numbers is 15. One number is taken away, and the mean of the other five is 14. Which number was taken away?', ['20'], 'The six add up to 90 and the five add up to 70. 90 − 70 = 20.', 2, '6*15-5*14'],
  ['Percentages', 'A bag costs £36 after a 20% reduction. How much did it cost before?', gbp('45'), '£36 is 80% of the old price, so 10% is £4.50 and 100% is £45.', 2, '36/0.8'],
  ['Word problems', 'Jo spends ⅓ of her money on a book, and ¼ of what is left on a drink. She has £9 left. How much did she start with?', gbp('18'), 'After the book she has ⅔. After the drink she has ¾ of that, which is ½. So £9 is half of what she started with.', 2, '9/(2/3*3/4)'],
  ['Time', 'A concert begins at 18:50 and lasts 2 hours 35 minutes. At what time does it end? Use the 24-hour clock.', ['21:25', '21.25', '2125'], 'Two hours later is 20:50. Ten minutes takes you to 21:00, and there are 25 more.', 2, '(18*60+50+155)-(21*60+25)'],
  ['Word problems', 'Max has 3 shirts, 4 pairs of trousers and 2 hats. How many different outfits of one shirt, one pair of trousers and one hat can he make?', ['24'], 'Each shirt goes with 4 pairs of trousers, and each of those with 2 hats. 3 × 4 × 2 = 24.', 2, '3*4*2'],
  ['Word problems', 'Five whole numbers in a row add up to 135. What is the largest of them?', ['29'], 'The middle number is 135 ÷ 5 = 27, so the largest is 29.', 2, '135/5+2'],
] as W[]).map((r, i) => w(`xm-${i + 1}`, r));

export const ESSEX_MOCK: MockTest = { slug: 'essex-csse', name: 'Essex CSSE', short: 'Essex', optionCount: 5, sections: [
  { id: 'reading', paper: 'Paper 1, English', name: 'Reading (40 marks)', minutes: 45, intro: 'Spend the first ten minutes reading the story. Then answer the questions. The number of marks tells you how much to write.', passage, questions: reading },
  { id: 'writing', paper: 'Paper 1, English', name: 'Continuous writing (20 marks)', minutes: 25, intro: 'Plan for about five minutes, write for fifteen, and check for five. The real test is on paper, so it is best to write this by hand.', questions: writing },
  { id: 'maths', paper: 'Paper 2', name: 'Maths (60 marks)', minutes: 60, intro: 'No calculator. Show your working on paper. Each question is worth 2 marks. If you use the printed version, a grown-up can give 1 mark for the right method with a small slip.', questions: maths },
] };
