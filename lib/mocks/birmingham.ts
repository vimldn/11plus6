import { mc, type MockTest, type Shape } from './types';
import { G, cd, count, net, nv, plan, punch, row, s } from './nvr';

const passage1 = { title: 'Horsepower on the Water', paras: [
  'Long before lorries, the heaviest goods in the country moved at walking pace. Coal, iron, bricks and pottery travelled by canal in long, narrow boats, and for many years the engine of each boat had four legs.',
  'A horse walked ahead on the towpath, the flat track beside the water, pulling a long rope. On a rough road, a horse could drag only a modest cart. On still water, the same animal could move many tonnes, because a floating boat slides along with so little to hold it back. The hard part was getting it moving. After that, a steady plod was enough.',
  'Canals were not always kind to horses, however. Some tunnels were built without a towpath, to save money. When a boat reached one, the horse was unhitched and led over the top of the hill, while the crew lay on their backs and pushed the boat through the darkness by walking their feet along the tunnel walls. This was called legging. It was slow, cold and exhausting, and the horse usually had the better half of the bargain.',
  'Engineers found cleverer answers to other problems. Where the towpath swapped from one bank to the other, a horse had to cross a bridge without its rope becoming tangled. The solution was the turnover bridge. Its ramp curled round on itself, so that the horse walked up, over and back underneath without ever being untied.',
  'Steam, and later diesel, gradually took the horses’ place. Yet they left their signature behind. Look closely at the edge of an old canal bridge, and you may find deep grooves, as smooth as if they had been cut by a machine. They were made by nothing more than wet rope, dragged round the same corner, year after year after year.',
] };
const passage2 = { title: 'The Wrong Suitcase', paras: [
  'It was nine o’clock at night, and the suitcase on Idris’s bed was not his suitcase.',
  'It looked like his. It was the same tired green, with the same broken wheel that sang whenever you pulled it. But Idris’s suitcase held four T-shirts, a snorkel and half a flapjack. This one held a violin.',
  'He did not touch it at first. He had never been so close to one. It lay in folds of purple cloth with its neck to one side, like something asleep. Under the strings, in pencil so faint that he had to tilt the lamp, somebody had written a name: R. Okafor.',
  '“Somebody,” said his mother from the doorway, “is looking at your flapjack right now and weeping.” She already had the phone to her ear. The coach company was playing music at her, and had been for eleven minutes.',
  'Idris thought about the coach. There had been a girl in the seat across the aisle who had not looked out of the window once, not even for the sea. Her fingers had tapped on her knee the whole way, quick and certain, as if they were running up and down stairs. He had supposed that she was bored.',
  'He looked at the purple cloth. Tucked into one corner was a card. He hesitated, then turned it over. County Youth Orchestra, it said. Final auditions. Saturday, 9.30am.',
  'It was Friday.',
  '“Mum,” said Idris, reaching for his shoes, “hang up.”',
] };

const english1 = mc('b1e', [
  ['Inference', 'What does the writer mean by “the engine of each boat had four legs”?', 'The boats were pulled by horses', ['The engines stood on four posts', 'Two people walked beside each boat', 'The boats were very slow to build', 'The engines were made of iron'], 'It is a playful way to say that a horse did the job of an engine.'],
  ['Finding details', 'What was a towpath?', 'A flat track beside the water', ['A rope for pulling a boat', 'A bridge with a curved ramp', 'A tunnel through a hill', 'A narrow boat'], 'The second paragraph explains it: “the flat track beside the water”.'],
  ['Finding details', 'Why could a horse move more on a canal than on a road?', 'A floating boat slides along easily', ['Canal horses were bigger', 'The boats were lighter than carts', 'The water flowed the right way', 'Boats travelled faster than carts'], 'The boat has “so little to hold it back”. The passage says that the water was still.'],
  ['Finding details', 'When was the work hardest for the horse?', 'When the boat first set off', ['At the end of the journey', 'While it walked over a hill', 'When it crossed a bridge', 'When the boat was already moving'], '“The hard part was getting it moving.”'],
  ['Finding details', 'Why did some tunnels have no towpath?', 'It was cheaper to build them without one', ['Horses were afraid of the dark', 'The tunnels were very short', 'The crews preferred legging', 'The hills were too steep'], 'They were built that way “to save money”.'],
  ['Vocabulary in context', 'Which word is closest in meaning to “exhausting”?', 'tiring', ['dangerous', 'smoky', 'boring', 'secret'], 'If you are exhausted, you are very tired.'],
  ['Inference', 'What does “the horse usually had the better half of the bargain” mean?', 'The horse’s part was easier than the crew’s', ['The horse was sold for a good price', 'The horse was given extra food', 'The horse did most of the work', 'The horse was stronger than the crew'], 'The horse strolled over the hill while the crew pushed the boat through a cold, dark tunnel.'],
  ['Finding details', 'What was clever about a turnover bridge?', 'The horse could cross without being untied', ['The horse did not need a rope', 'The bridge could be lifted for tall boats', 'Two horses could cross together', 'The boat could turn round underneath'], 'The ramp curled so that the rope did not tangle, and the horse stayed tied on.'],
  ['Vocabulary in context', '“Yet they left their signature behind.” What does “signature” mean here?', 'A mark that shows they were there', ['A name written in ink', 'A letter of thanks', 'A painting on a bridge', 'A type of hoofprint'], 'The grooves in the bridges are like a name signed by the horses’ ropes.'],
  ['Summarising', 'What is the main purpose of this passage?', 'To explain how horses worked on the canals', ['To persuade people to travel by boat', 'To describe a journey through a tunnel', 'To give instructions for building a bridge', 'To compare steam with diesel'], 'Every paragraph tells you something about canal horses. The tunnels and bridges are only parts of that.'],
]);
const english2 = mc('b2e', [
  ['Finding details', 'How could Idris tell that the suitcase was not his?', 'It had different things inside', ['It was a different colour', 'It had a broken wheel', 'It had a name on the outside', 'It was heavier than his own'], 'The outside looked the same. His own case held clothes, a snorkel and half a flapjack.'],
  ['Figurative language', 'The wheel “sang whenever you pulled it”. Which technique is this?', 'Personification', ['Simile', 'Rhyme', 'Alliteration', 'Exaggeration'], 'Singing is something a person does. Here it means that the wheel squeaked.'],
  ['Inference', 'Why did Idris have to tilt the lamp?', 'The writing was hard to see', ['The lamp was broken', 'The violin was too bright', 'He wanted to hide the violin', 'His mother was standing in the light'], 'The pencil was “so faint” that he needed more light on it.'],
  ['Figurative language', 'The violin lay “like something asleep”. What does this suggest about it?', 'It was still and peaceful', ['It was old and broken', 'It was making a soft noise', 'It was dangerous to touch', 'It was dull and boring'], 'Sleeping things are quiet and still, and we take care not to disturb them.'],
  ['Inference', 'What is Idris’s mother’s mood when she talks about the flapjack?', 'She is joking', ['She is furious', 'She is frightened', 'She is heartbroken', 'She is jealous'], 'Nobody would really weep over half a flapjack. She is making light of the mix-up.'],
  ['Inference', '“The coach company was playing music at her.” What does this tell you?', 'She was waiting for someone to answer', ['She was listening to the radio', 'The coach driver was a musician', 'She was still on the coach', 'She wanted Idris to learn an instrument'], 'Companies play music while you are on hold. She had been waiting for eleven minutes.'],
  ['Inference', 'Why were the girl’s fingers really tapping on her knee?', 'She was practising her music', ['She was bored', 'She was cold', 'She was counting the stops', 'She was trying to annoy Idris'], 'Her fingers moved as if on the strings, and she had an audition the next day.'],
  ['Vocabulary in context', 'Which word is closest in meaning to “supposed”, as it is used in the passage?', 'assumed', ['hoped', 'pretended', 'forgotten', 'complained'], 'He thought it was true without knowing for certain, and he was wrong.'],
  ['Sentence structure', 'Why does the writer make “It was Friday.” a paragraph on its own?', 'To show how little time is left', ['To show that Idris likes Fridays', 'To tell us when the coach left', 'To show that the weekend will be long', 'To explain what the card says'], 'The audition is on Saturday morning. A very short paragraph makes the reader stop and notice.'],
  ['Inference', 'What does Idris want to do at the end?', 'Take the violin back at once', ['Learn to play the violin', 'Wait for the coach company to ring', 'Go to bed early', 'Buy another flapjack'], 'He is putting on his shoes and wants his mother to stop waiting on the phone.'],
]);

const verbal1 = mc('b1v', [
  ['Codes', 'The code for MUSIC is OWUKE. What is the code for DANCE?', 'FCPEG', ['FCPEF', 'BYLAC', 'FBPEG', 'ECPEG'], 'Each letter moves on by two places.', 'enc:DANCE:2'],
  ['Codes', 'The code for BRIDGE is AQHCFD. What does the code SNVDQ mean?', 'TOWER', ['TIGER', 'TOTAL', 'POWER', 'RIVER'], 'Each code letter is one place before the real one, so move forward by one.', 'enc:SNVDQ:1'],
  ['Letter sequences', 'Which pair of letters comes next? CF, DH, EJ, FL, …', 'GN', ['GM', 'HN', 'GO', 'FN'], 'The first letter goes forward one. The second goes forward two.', "shift('F',1)+shift('L',2)"],
  ['Closest meaning', 'Which word is closest in meaning to “feeble”?', 'weak', ['brave', 'noisy', 'tiny', 'faithful'], 'A feeble shout is not strong at all.'],
  ['Closest meaning', 'Which word is closest in meaning to “commence”?', 'begin', ['finish', 'comment', 'travel', 'command'], 'To commence is to start. “Finish” is the opposite.'],
  ['Opposite meaning', 'Which word is most opposite in meaning to “ascend”?', 'descend', ['climb', 'attend', 'rise', 'hover'], 'To ascend is to go up. To descend is to go down.'],
  ['Opposite meaning', 'Which word is most opposite in meaning to “hostile”?', 'friendly', ['angry', 'foreign', 'patient', 'cruel'], 'A hostile person behaves like an enemy.'],
  ['Word groups', 'Four of these words go together. Which one does not belong?', 'shout', ['whisper', 'mutter', 'murmur', 'mumble'], 'The other four are quiet ways of speaking.'],
  ['Compound words', 'Which one word can go before all of these? _work _sick _made', 'home', ['house', 'sea', 'hand', 'car'], 'homework, homesick and homemade.'],
  ['Number sequences', 'What is the next number? 4, 5, 9, 14, 23, …', '37', ['32', '28', '46', '36'], 'Add the last two numbers each time. 14 + 23 = 37.', '14+23'],
  ['Missing letters', 'The same letter ends the first word and starts the second: FOR ( ? ) NOW. Which letter?', 'K', ['D', 'M', 'T', 'E'], 'FORK and KNOW. The others make a word at the start, such as “form”, but not at the end.'],
  ['Logic', 'Ben is two years older than Kit. Kit is half Lena’s age. Lena is 16. How old is Ben?', '10', ['8', '14', '18', '6'], 'Kit is 16 ÷ 2 = 8, so Ben is 8 + 2 = 10.', '16/2+2'],
]);
const verbal2 = mc('b2v', [
  ['Codes', 'The code for PEAR is 4217. Which word has the code 7214?', 'REAP', ['REAR', 'PEER', 'RARE', 'PARE'], 'P is 4, E is 2, A is 1 and R is 7. So 7, 2, 1, 4 spells REAP.', "[7,2,1,4].map(n=>({4:'P',2:'E',1:'A',7:'R'})[n]).join('')"],
  ['Codes', 'The code for FISH is GHTG. The letters move +1, −1, +1, −1. What is the code for BIRD?', 'CHSC', ['CHSE', 'AJQE', 'CJSE', 'CHQC'], 'B + 1 = C, I − 1 = H, R + 1 = S and D − 1 = C.', "[...'BIRD'].map((c,i)=>shift(c,i%2?-1:1)).join('')"],
  ['Letter sequences', 'What is the next letter? Z, X, U, Q, …', 'L', ['M', 'K', 'N', 'P'], 'Go back 2, then 3, then 4, and then 5. Five before Q is L.', "shift('Q',-5)"],
  ['Closest meaning', 'Which word is closest in meaning to “drowsy”?', 'sleepy', ['dirty', 'soaked', 'bored', 'clumsy'], 'If you are drowsy, you are nearly asleep.'],
  ['Closest meaning', 'Which word is closest in meaning to “essential”?', 'necessary', ['extra', 'expensive', 'special', 'gentle'], 'Something essential is needed. You cannot do without it.'],
  ['Opposite meaning', 'Which word is most opposite in meaning to “victory”?', 'defeat', ['success', 'battle', 'prize', 'captain'], 'A victory is a win. A defeat is a loss.'],
  ['Opposite meaning', 'Which word is most opposite in meaning to “transparent”?', 'opaque', ['clear', 'glassy', 'fragile', 'shiny'], 'You can see through something transparent. You cannot see through something opaque.'],
  ['Word groups', 'Four of these words go together. Which one does not belong?', 'flute', ['violin', 'cello', 'guitar', 'harp'], 'The other four have strings. You blow across a flute.'],
  ['Compound words', 'Which one word can go after all of these? snow_ base_ foot_', 'ball', ['man', 'path', 'drop', 'flake'], 'snowball, baseball and football.'],
  ['Number sequences', 'What is the next number? 100, 96, 88, 76, …', '60', ['64', '62', '72', '56'], 'Take away 4, then 8, then 12, and then 16.', '76-16'],
  ['Hidden words', 'A four-letter word is hidden across two words: “We ran to the beach and swam.” Which hidden word can you find?', 'hand', ['tear', 'swan', 'felt', 'bear'], 'beacH AND hides “hand”.', 'hid:beach and:hand'],
  ['Number puzzles', 'The numbers in each set go together in the same way. What is missing? 2 [12] 3, 4 [40] 5, 3 [ ? ] 6', '36', ['18', '30', '27', '24'], 'Multiply the outside numbers, then double. 3 × 6 = 18, and 18 × 2 = 36.', '3*6*2'],
]);

const maths1 = mc('b1m', [
  ['Calculation', 'What is 2,345 + 4,876?', '7,221', ['7,121', '6,221', '7,211', '7,231'], 'Add 5,000 to get 7,345, then take away 124.', '2345+4876'],
  ['Calculation', 'What is 54 × 23?', '1,242', ['1,142', '270', '1,252', '1,062'], '54 × 20 = 1,080 and 54 × 3 = 162. 1,080 + 162 = 1,242.', '54*23'],
  ['Fractions', 'What is 7/8 of 72?', '63', ['9', '56', '64', '81'], '72 ÷ 8 = 9, then 9 × 7 = 63.', '72/8*7'],
  ['Fractions, decimals and percentages', 'Which fraction is equal to 0.45?', '9/20', ['4/5', '5/9', '9/25', '4/50'], '0.45 = 45/100. Divide both numbers by 5 to get 9/20.', '0.45'],
  ['Negative numbers', 'It is 6°C at noon and −5°C at midnight. How many degrees does the temperature fall?', '11', ['1', '10', '12', '30'], 'It is 6 degrees down to zero, then 5 more.', '6- -5'],
  ['Area and perimeter', 'A regular hexagon has a perimeter of 51cm. How long is each side?', '8.5cm', ['8cm', '9cm', '10.2cm', '7.5cm'], 'A hexagon has six equal sides. 51 ÷ 6 = 8.5.', '51/6'],
  ['Angles', 'Three angles make a straight line. Two of them are 35° and 90°. What is the third?', '55°', ['65°', '125°', '45°', '145°'], 'Angles on a straight line add up to 180°. 180 − 125 = 55.', '180-35-90'],
  ['Word problems', 'A van makes three trips of 48 miles. It uses one litre of fuel every 4 miles. How many litres does it use?', '36', ['12', '192', '144', '32'], '3 × 48 = 144 miles. 144 ÷ 4 = 36.', '3*48/4'],
  ['Percentages', '18 out of 40 children walk to school. What percentage is that?', '45%', ['18%', '40%', '22%', '55%'], '18/40 = 9/20 = 45/100.', '18/40'],
  ['Word problems', 'Pencils come in boxes of 12. How many boxes must you buy to give 150 children one pencil each?', '13', ['12', '11', '14', '10'], '12 boxes hold only 144 pencils, so you need one more box.', 'Math.ceil(150/12)'],
  ['Algebra', 'If a = 4 and b = 7, what is 3a + 2b?', '26', ['11', '29', '35', '22'], '3 × 4 = 12 and 2 × 7 = 14. 12 + 14 = 26.', '3*4+2*7'],
  ['Averages', 'The temperatures on five mornings were 3°C, −2°C, 5°C, 0°C and −1°C. What is the range?', '7°C', ['3°C', '5°C', '8°C', '1°C'], 'The range is the highest take away the lowest: 5 − (−2) = 7.', 'Math.max(3,-2,5,0,-1)-Math.min(3,-2,5,0,-1)'],
]);
const maths2 = mc('b2m', [
  ['Calculation', 'What is 6,000 − 2,384?', '3,616', ['4,616', '3,626', '3,716', '4,384'], 'Count up: 16 to 2,400, 600 to 3,000 and 3,000 to 6,000.', '6000-2384'],
  ['Calculation', 'What is 1,575 ÷ 25?', '63', ['65', '61', '53', '630'], 'There are four 25s in 100. 15 × 4 = 60, and 75 is three more.', '1575/25'],
  ['Time', 'How many minutes are there in 1¾ hours?', '105', ['175', '90', '115', '95'], '60 + 45 = 105.', '1.75*60'],
  ['Ratio', 'Four pens cost £2.60. How much do seven pens cost?', '£4.55', ['£4.20', '£5.20', '£4.95', '£18.20'], 'One pen costs 65p. 7 × 65p = £4.55.', '2.6/4*7'],
  ['Rounding', 'Round 7.483 to one decimal place.', '7.5', ['7.4', '7.48', '7.0', '8.0'], 'The hundredths digit is 8, so the 4 rounds up.', 'Math.round(74.83)/10'],
  ['Area and perimeter', 'A square with sides of 3cm is cut from the corner of a 9cm by 7cm rectangle. What area is left?', '54cm²', ['63cm²', '60cm²', '51cm²', '9cm²'], '9 × 7 = 63 and 3 × 3 = 9. 63 − 9 = 54.', '9*7-3*3'],
  ['Probability', 'You roll an ordinary dice. What is the probability of scoring more than 4?', '⅓', ['½', '⅔', '1/6', '¼'], 'Only 5 and 6 are more than 4. 2/6 = ⅓.', '2/6'],
  ['Ratio', 'Ali and Bo have 84 marbles between them. Ali has twice as many as Bo. How many does Bo have?', '28', ['42', '56', '21', '24'], 'Bo has one part and Ali has two. 84 ÷ 3 = 28.', '84/3'],
  ['Factors and multiples', 'What is the smallest number that is in both the 6 and the 8 times tables?', '24', ['48', '12', '14', '16'], '8, 16, 24. The first of these that 6 divides into is 24.', '[...Array(60)].map((_,i)=>i+1).find(n=>n%6==0&&n%8==0)'],
  ['Factors and multiples', 'Which of these is not a factor of 48?', '18', ['6', '8', '16', '24'], '18 × 2 = 36 and 18 × 3 = 54, so 18 does not go into 48.', '48%18!==0&&[6,8,16,24].every(n=>48%n===0)'],
  ['Time', 'A clock loses 5 minutes every hour. It was right at 9am. What time does it show at 3pm?', '2:30pm', ['2:55pm', '3:30pm', '2:25pm', '2:35pm'], 'Six hours have passed, so it is 6 × 5 = 30 minutes slow.', '15*60-6*5===14*60+30'],
  ['Speed', 'A train travels at 80km/h for 2½ hours. How far does it go?', '200km', ['160km', '180km', '240km', '210km'], '80 + 80 + 40 = 200.', '80*2.5'],
]);

const oddText = 'Four of these figures follow the same rule. Which one is the odd one out?';
const nextText = 'Which figure comes next in the series?';
const anText = 'The first figure changes to make the second. Change the third figure in the same way. Which one do you get?';
const stack = (k: Shape['k'], n: number, fill: Shape['fill'] = 'none') => Array.from({ length: n }, (_, i) => s(k, { r: 40 - i * 13, fill: i === n - 1 ? fill : 'none' }));
const two = (a: Shape['k'], b: Shape['k'], fa: Shape['fill'], fb: Shape['fill']) => [s(a, { r: 19, x: -22 , fill: fa }), s(b, { r: 19, x: 22, fill: fb })];
const nvr1 = [
  nv('b1n-1', 'Odd one out', oddText, undefined, [...row(2, 'circle', -18, 'black', 8), ...row(2, 'circle', 18, 'none', 8)], [[...row(3, 'circle', -18, 'black', 8), ...row(2, 'circle', 18, 'none', 8)], [...row(1, 'circle', -18, 'black', 8), ...row(4, 'circle', 18, 'none', 8)], [...row(4, 'circle', -18, 'black', 8), ...row(1, 'circle', 18, 'none', 8)], [...row(2, 'circle', -18, 'black', 8), ...row(3, 'circle', 18, 'none', 8)]], 'The other four have five circles. This one has four.'),
  nv('b1n-2', 'Odd one out', oddText, undefined, [s('flag', { r: 34, flip: true, rot: 180 })], [0, 90, 180, 270].map((rot) => [s('flag', { r: 34, rot })]), 'The other four are the same flag turned round. This one has been flipped over, like a mirror image.'),
  nv('b1n-3', 'Odd one out', oddText, undefined, two('square', 'circle', 'black', 'none'), [two('tri', 'tri', 'black', 'none'), two('hex', 'hex', 'none', 'black'), two('star', 'star', 'black', 'none'), two('pent', 'pent', 'none', 'black')], 'The other four have two of the same shape, one black and one white. Here the shapes are different.'),
  nv('b1n-4', 'Odd one out', oddText, undefined, stack('hex', 2, 'black'), [stack('circle', 3, 'black'), stack('square', 3, 'black'), stack('pent', 3, 'black'), stack('tri', 3, 'black')], 'The other four have three shapes, one inside another. This one has two.'),
  nv('b1n-5', 'Series', nextText, { kind: 'row', figs: [...[0, 1, 2, 3].map((i) => [s('ell', { r: 32, rot: (360 - i * 90) % 360, fill: i % 2 ? 'none' : 'black' })]), null] }, [s('ell', { r: 32, fill: 'black' })], [[s('ell', { r: 32 })], [s('ell', { r: 32, rot: 90, fill: 'black' })], [s('ell', { r: 32, rot: 270, fill: 'black' })], [s('ell', { r: 32, flip: true, fill: 'black' })]], 'The figure makes a quarter turn anticlockwise each time and changes between black and white. After four turns it is back at the start, and black.'),
  nv('b1n-6', 'Series', nextText, { kind: 'row', figs: [...[1, 2, 3, 4].map((n) => [...row(n, 'tri', -26, 'none', 7), ...row(n, 'square', 4, 'grey', 7), ...(n > 2 ? row(n - 2, 'circle', 32, 'black', 7) : [])]), null] }, [...row(5, 'tri', -26, 'none', 7), ...row(5, 'square', 4, 'grey', 7), ...row(3, 'circle', 32, 'black', 7)], [[...row(5, 'tri', -26, 'none', 7), ...row(5, 'square', 4, 'grey', 7), ...row(2, 'circle', 32, 'black', 7)], [...row(5, 'tri', -26, 'none', 7), ...row(4, 'square', 4, 'grey', 7), ...row(3, 'circle', 32, 'black', 7)], [...row(5, 'tri', -26, 'none', 7), ...row(5, 'square', 4, 'none', 7), ...row(3, 'circle', 32, 'black', 7)], [...row(4, 'tri', -26, 'none', 7), ...row(5, 'square', 4, 'grey', 7), ...row(4, 'circle', 32, 'black', 7)]], 'Each row grows by one. The circles start at the third figure, so next there are three of them.'),
  nv('b1n-7', 'Series', nextText, { kind: 'row', figs: [...[0, 1, 2, 3].map((i) => [s('rect', { w: 84, h: 84 }), s('arrow', { r: 16, x: -21 + i * 10.5, y: -21 + i * 10.5, rot: i * 45 })]), null] }, [s('rect', { w: 84, h: 84 }), s('arrow', { r: 16, x: 21, y: 21, rot: 180 })], [[s('rect', { w: 84, h: 84 }), s('arrow', { r: 16, x: 21, y: 21, rot: 135 })], [s('rect', { w: 84, h: 84 }), s('arrow', { r: 16, x: 21, y: -21, rot: 180 })], [s('rect', { w: 84, h: 84 }), s('arrow', { r: 16, x: 21, y: 21, rot: 0 })], [s('rect', { w: 84, h: 84 }), s('arrow', { r: 16, x: 0, y: 0, rot: 180 })]], 'The arrow slides down towards the bottom right corner and turns 45° clockwise each time. Next it points straight down.'),
  net('b1n-8', G('X...', 'XXXX', 'X...'), [G('XX..', 'XXXX'), G('XXX.', '.XX.', '.X..'), G('XXX', '..X', '.XX').slice(0, 6), G('XXXXX', '..X..')], 'Fold the row of four round to make the sides. The other two squares become the lid and the base.'),
  punch('b1n-9', 1, [[-28, -26], [-28, 0], [-10, 26]], [[[-28, -26], [28, -26], [-28, 0], [28, 0], [-28, 26], [28, 26]], [[-28, -26], [28, -26], [-10, 0], [10, 0], [-10, 26], [10, 26]], [[-28, -26], [-28, 0], [-10, 26], [10, -26], [10, 0], [28, 26]], [[-28, -26], [28, -26], [-28, 0], [-10, 26], [10, 26]]], 'Each hole gets a partner the same distance from the fold, so three punches make six holes.'),
  plan('b1n-10', [[3, 2, 1], [2, 1, 1], [1, 1, 0]], [G('XXX', 'XXX', 'XXX'), G('XXX', 'XX.', 'XX.'), G('XXX', 'XXX', 'X..'), G('XXX', '.X.', 'XXX')], 'There are eight piles. Only the front corner of a three by three square is missing.'),
];
const nvr2 = [
  nv('b2n-1', 'Analogies', anText, { kind: 'pairs', figs: [[s('hex', { r: 34 })], [s('hex', { r: 34 }), s('hex', { r: 14, fill: 'black' })], [s('star', { r: 38 })], null] }, [s('star', { r: 38 }), s('star', { r: 14, fill: 'black' })], [[s('star', { r: 38 }), s('hex', { r: 14, fill: 'black' })], [s('star', { r: 38 }), s('star', { r: 14 })], [s('star', { r: 38, fill: 'black' })], [s('star', { r: 14, fill: 'black' })]], 'A small black copy of the shape appears inside it.'),
  nv('b2n-2', 'Analogies', anText, { kind: 'pairs', figs: [[s('arrow', { r: 34 })], [s('arrow', { r: 34, rot: 180, fill: 'grey' })], [s('flag', { r: 34, rot: 90 })], null] }, [s('flag', { r: 34, rot: 270, fill: 'grey' })], [[s('flag', { r: 34, rot: 270 })], [s('flag', { r: 34, rot: 90, fill: 'grey' })], [s('flag', { r: 34, rot: 180, fill: 'grey' })], [s('flag', { r: 34, rot: 0, fill: 'grey' })]], 'The figure makes a half turn and becomes grey.'),
  nv('b2n-3', 'Analogies', anText, { kind: 'pairs', figs: [two('circle', 'square', 'black', 'none'), two('square', 'circle', 'black', 'none'), two('tri', 'pent', 'black', 'none'), null] }, two('pent', 'tri', 'black', 'none'), [two('pent', 'tri', 'none', 'black'), two('tri', 'pent', 'none', 'black'), two('pent', 'tri', 'none', 'none'), two('pent', 'pent', 'black', 'none')], 'The shapes swap places, but the black one is still on the left.'),
  nv('b2n-4', 'Analogies', anText, { kind: 'pairs', figs: [[...row(3, 'square', 0, 'grey', 9)], [...row(2, 'square', 0, 'grey', 13)], [...row(4, 'tri', 0, 'grey', 9)], null] }, [...row(3, 'tri', 0, 'grey', 13)], [[...row(3, 'tri', 0, 'grey', 9)], [...row(2, 'tri', 0, 'grey', 13)], [...row(3, 'square', 0, 'grey', 13)], [...row(3, 'tri', 0, 'black', 13)]], 'There is one shape fewer, and the shapes are larger.'),
  cd('b2n-5', [[s('square', { r: 38 }), s('tri', { r: 15, fill: 'grey' })], [s('hex', { r: 38 }), s('tri', { r: 15, fill: 'grey' })], [s('hex', { r: 38 }), s('tri', { r: 15, fill: 'black' })], [s('square', { r: 38 }), s('tri', { r: 15, fill: 'black' })]], ['AR', 'ER', 'EP'], 'AP', ['EP', 'AR', 'ER', 'PA'], 'A has a square outside and E has a hexagon. R has a grey triangle inside and P has a black one.'),
  cd('b2n-6', [[s('arrow', { r: 20 })], [s('arrow', { r: 38 })], [s('arrow', { r: 38, rot: 180 })], [s('arrow', { r: 20, rot: 180 })]], ['CV', 'CW', 'DW'], 'DV', ['DW', 'CV', 'CW', 'VD'], 'C points up and D points down. V is small and W is large.'),
  cd('b2n-7', [two('circle', 'circle', 'black', 'none'), two('circle', 'circle', 'none', 'black'), two('tri', 'tri', 'none', 'black'), two('tri', 'tri', 'black', 'none')], ['MJ', 'MK', 'NK'], 'NJ', ['NK', 'MJ', 'MK', 'JN'], 'M is a pair of circles and N is a pair of triangles. J has the black one on the left and K has it on the right.'),
  net('b2n-8', G('XXX..', '..XXX'), [G('XXX', 'X.X', '..X').slice(0, 6), G('XXXX', '.XX.'), G('X....', 'XXXXX'), G('XX.', 'XXX', '..X')], 'This one is two rows of three, joined at one edge. It folds up with no overlaps. In the others, two squares land on the same face.'),
  plan('b2n-9', [[2, 1, 1], [1, 0, 0]], [G('XXX', '.X.'), G('XXX', 'XX.'), G('XXXX'), G('XX', 'XX')], 'There are three piles at the back and one in front of the left-hand end. From above, you cannot tell that one pile is taller.'),
  count('b2n-10', [[3, 2, 1], [2, 1, 0], [1, 0, 0]], ['9', '6', '11', '12'], 'Count pile by pile. The back row has 3 + 2 + 1 = 6, the middle row has 2 + 1 = 3 and the front has 1.'),
];

export const BIRMINGHAM_MOCK: MockTest = { slug: 'birmingham', name: 'Birmingham and West Midlands', short: 'Birmingham', optionCount: 5, sections: [
  { id: 'english-1', paper: 'Paper 1', name: 'English comprehension', minutes: 11, intro: 'Read the passage about canal horses, then answer the questions.', passage: passage1, questions: english1 },
  { id: 'verbal-1', paper: 'Paper 1', name: 'Verbal reasoning', minutes: 10, intro: 'These are quick questions. For the codes, write out the alphabet first.', questions: verbal1 },
  { id: 'maths-1', paper: 'Paper 1', name: 'Maths', minutes: 13, intro: 'No calculator. Do your working out on paper.', questions: maths1 },
  { id: 'nvr-1', paper: 'Paper 1', name: 'Non-verbal and spatial reasoning', minutes: 10, intro: 'The kind of question changes as you go, so read each one carefully.', questions: nvr1 },
  { id: 'english-2', paper: 'Paper 2', name: 'English comprehension', minutes: 11, intro: 'Read the story about the suitcase, then answer the questions.', passage: passage2, questions: english2 },
  { id: 'verbal-2', paper: 'Paper 2', name: 'Verbal reasoning', minutes: 10, intro: 'If a question is taking too long, have a guess and move on.', questions: verbal2 },
  { id: 'maths-2', paper: 'Paper 2', name: 'Maths', minutes: 13, intro: 'No calculator. Do your working out on paper.', questions: maths2 },
  { id: 'nvr-2', paper: 'Paper 2', name: 'Non-verbal and spatial reasoning', minutes: 10, intro: 'Look for what changes and what stays the same.', questions: nvr2 },
] };
