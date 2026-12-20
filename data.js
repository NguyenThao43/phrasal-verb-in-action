// Content: 60 units of phrasal verbs, with 2 to 4 verbs in each unit.
// Everything here is original and was written for this app: the stories, sentences, meanings and picture descriptions.
//
// verb(base, forms, meaning, who, post, story, alt, test)
//   forms: the forms of the first word, or '' for a regular verb
//   who:   the person who writes the social post
//   post:  the social post, with the verb in [brackets]
//   story: the narrator's sentence, with the verb in [brackets]
//   alt:   what the drawing shows
//   test:  optional checkpoint sentence, with _____ where the base form goes

function regularForms(w) {
  if (/ee$/.test(w)) return [w, w + 's', w + 'd', w + 'ing'].join('|');
  if (/e$/.test(w)) return [w, w + 's', w + 'd', w.slice(0, -1) + 'ing'].join('|');
  if (/[^aeiou]y$/.test(w)) return [w, w.slice(0, -1) + 'ies', w.slice(0, -1) + 'ied', w + 'ing'].join('|');
  if (/(s|sh|ch|x|z)$/.test(w)) return [w, w + 'es', w + 'ed', w + 'ing'].join('|');
  return [w, w + 's', w + 'ed', w + 'ing'].join('|');
}

const split = (t) => t.match(/^(.*)\[(.*)\](.*)$/).slice(1);
const verb = (base, forms, mean, who, post, story, alt, test) => ({ base, forms: forms || regularForms(base.split(' ')[0]), mean, who, post: split(post), story: split(story), alt, test });
const unit = (title, ...verbs) => ({ title, verbs });

const GET = 'get|gets|got|getting', GO = 'go|goes|went|gone|going', COME = 'come|comes|came|coming', TAKE = 'take|takes|took|taken|taking';
const PUT = 'put|puts|putting', SET = 'set|sets|setting', RUN = 'run|runs|ran|running', FALL = 'fall|falls|fell|fallen|falling';
const KEEP = 'keep|keeps|kept|keeping', GIVE = 'give|gives|gave|given|giving', THINK = 'think|thinks|thought|thinking', MAKE = 'make|makes|made|making';

const UNITS = [

unit('The midnight visitor',
  verb('go out', GO, 'to leave home to do something fun, like eating or meeting friends', 'Mia', 'Friday night! We are [going out] for pizza.', 'Mia and her dad are [going out] for pizza tonight.', 'Mia and her dad walking away from their house at night', "Let's _____ tonight and watch a film at the cinema."),
  verb('break in', 'break|breaks|broke|broken|breaking', 'to get into a building by force, without permission', 'The raccoon', 'Nobody home? I will [break in] and find some snacks.', 'While the house is empty, a hungry raccoon [breaks in] through the kitchen window.', 'A raccoon climbing in through an open kitchen window'),
  verb('set off', SET, 'to make an alarm start ringing', 'The raccoon', 'Oops. I think I just [set off] the alarm.', 'The raccoon jumps onto the table and [sets off] the house alarm.', 'A surprised raccoon on a table next to a ringing alarm', 'Be careful! Smoke from the toaster can _____ the fire alarm.'),
  verb('run away', RUN, 'to leave quickly because you are scared', 'Mr Tan next door', 'That raccoon heard the alarm and [ran away] with a banana!', 'The alarm is so loud that the raccoon [runs away] into the night.', 'The raccoon running fast from the house with a banana')),

unit('The campfire',
  verb('fool around', '', 'to act in a silly way and not be careful', 'Leo', 'We are just [fooling around] by the campfire. So fun!', 'Leo and his cousin were [fooling around] near the campfire instead of watching it.', 'Two children jumping and laughing next to a small campfire and a tent', "Please don't _____ in the kitchen. The oven is hot."),
  verb('blaze up', '', 'to suddenly burn with big, strong flames', 'Leo', 'Whoa! Dry leaves fell on the fire and it [blazed up]!', 'Some dry leaves fell on the campfire and it [blazed up] suddenly.', 'A very big fire with dry leaves falling on it and a shocked boy'),
  verb('call out', '', 'to phone a service like the fire brigade or a doctor and ask them to come', 'Aunt Rosa', 'The flames were too big, so I [called out] the fire brigade.', 'Aunt Rosa saw the tall flames and [called out] the fire brigade.', 'A worried woman talking on her phone near the fire', 'The tap broke at night, so we had to _____ a plumber.'),
  verb('put out', PUT, 'to stop a fire or a flame from burning', 'Firefighter Sam', 'All done. We [put out] the fire in five minutes.', 'The fire brigade came quickly and [put out] the fire with water.', 'A firefighter spraying water on a small fire')),

unit("Ben's first train ride",
  verb('put out', PUT, 'to move your hand or arm forward, away from your body', 'Ben', 'I [put out] my hand and got my first train ticket!', 'At the ticket window, Ben [put out] his hand to take his ticket.', 'Ben holding his hand out to take a ticket at the ticket window', 'Please _____ your hand and I will give you a sweet.'),
  verb('get on', GET, 'to step onto a bus, train, plane or boat', 'Ben', 'The train is here. I [got on] and found a window seat!', 'The train arrived and Ben [got on] with his big backpack.', 'Ben stepping through the open door of a train with his backpack'),
  verb('get out', GET, 'to take something out of a bag, pocket or box', 'Ben', 'Snack time. Let me [get out] my sandwich.', 'Ben opened his backpack to [get out] his sandwich.', 'Ben in his seat taking a sandwich from his open backpack', 'Wait, I need to _____ my keys from my bag.'),
  verb('get off', GET, 'to leave a bus, train, plane or boat', 'Grandma', 'He is here! Ben just [got off] the train.', 'At Green Hill station, Ben [got off] the train and hugged his grandma.', 'Ben on the platform next to the train, walking to his grandma')),

unit('A nap on the beach',
  verb('lie down', 'lie|lies|lay|lain|lying', 'to rest with your body flat, for example on a bed', 'Hana', 'Swam for an hour. Now I just want to [lie down].', 'After a long swim, Hana wants to [lie down] on the sand.', 'Hana yawning on the beach next to her towel', 'I feel dizzy. I need to _____ for a minute.'),
  verb('stretch out', '', 'to lie with your arms and legs long and straight', 'Hana', 'Look at me! I can [stretch out] on my giant towel.', 'She [stretches out] on her big beach towel.', 'Hana lying on a long beach towel with her arms above her head'),
  verb('drop off', 'drop|drops|dropped|dropping', 'to start sleeping, often without planning to', "Hana's brother", 'Ha! Two minutes in the sun and she [dropped off].', 'The sun is warm, and soon she [drops off].', 'Hana asleep on her towel in the sun', 'This film is so slow that I might _____ before the end.'),
  verb('wake up', 'wake|wakes|woke|woken|waking', 'to stop sleeping, or to stop someone sleeping', 'Hana', 'A cold wave just [woke up] everyone on the beach. Me too!', 'Suddenly a cold wave [wakes up] Hana.', 'A wave splashing Hana, who sits up in surprise')),

unit('Gigi the giraffe',
  verb('tower over', '', 'to be much taller than the people or things around you', 'Gigi the giraffe', 'New at the zoo, and I already [tower over] everyone.', 'Gigi the giraffe [towers over] all the other animals at the zoo.', 'A tall giraffe standing next to small rabbits and a bird', 'In two years, my little brother will _____ me.'),
  verb('look down', '', 'to move your eyes to see what is below you', 'Gigi the giraffe', 'When I [look down], the rabbits look like tiny toys.', 'When she [looks down], she sees the little rabbits.', 'The giraffe looking at tiny rabbits far below'),
  verb('bend down', 'bend|bends|bent|bending', 'to move the top of your body lower, towards the ground', 'Gigi the giraffe', 'I have to [bend down] so far to get a drink!', 'She has to [bend down] a long way to drink water.', 'The giraffe lowering its long neck to drink from a pond', 'Can you _____ and pick up that coin?'),
  verb('scare away', '', 'to make a person or animal go away by frightening them', 'A little bird', 'Her sneeze is so loud it can [scare away] every bird in the zoo!', 'Her loud sneeze [scares away] the birds.', 'The giraffe sneezing loudly while three birds fly off')),

unit('A walk by the river',
  verb('walk along', '', 'to walk beside something long, like a road or a river', 'Nina', 'Sunny day! I am [walking along] the river with my dog.', 'Nina was [walking along] the river with her dog, Pepper.', 'Nina walking beside a river with her dog', "Let's _____ the beach and look for shells."),
  verb('trip over', 'trip|trips|tripped|tripping', 'to hit your foot on something and almost fall', 'Nina', 'I was looking at my phone and [tripped over] a tree root.', 'She was looking at her phone and [tripped over] a tree root.', 'Nina hitting her foot on a tree root while her phone flies up'),
  verb('fall down', FALL, 'to drop to the ground suddenly', 'Nina', 'Then I [fell down] in the mud. Great.', 'She [fell down] in the wet mud.', 'Nina sitting in a puddle of mud', "Hold my hand on the ice so you don't _____."),
  verb('help up', '', 'to help someone stand again after a fall', 'A kind jogger', 'I stopped to [help up] a girl who fell in the mud.', 'A kind jogger stopped to [help up] Nina.', 'A jogger holding Nina by the hand and pulling her to her feet')),

unit('The noisy morning',
  verb('get into', GET, 'to move inside something, like a car or a bed', 'Omar', 'So tired. I finally [got into] bed at midnight.', 'Last night, Omar [got into] bed very late.', 'Omar climbing into bed at night', 'It is raining. Quick, _____ the car!'),
  verb('go off', GO, 'to suddenly make a loud noise, like an alarm', 'The alarm clock', 'Good morning! It is six and I am [going off]. RING!', "At six o'clock his alarm clock [went off].", 'An alarm clock ringing next to a sleeping Omar'),
  verb('look at', '', 'to turn your eyes to something to see it', 'Omar', 'I [looked at] the clock. Six already? No way.', 'Omar opened one eye and [looked at] the clock.', 'Omar in bed staring at the clock', 'Come and _____ this photo. Is that you as a baby?'),
  verb('get up', GET, 'to leave your bed after sleeping', 'Omar', 'OK, OK. I [got up]. Where is my coffee?', 'He did not want to, but he [got up] and made breakfast.', 'Omar standing next to his bed and stretching')),

unit('The ice cream van',
  verb('look out for', '', 'to watch carefully so you see someone or something when it comes', 'Kiki', 'We are [looking out for] the ice cream van. Any minute now!', 'The children stood at the gate to [look out for] the ice cream van.', 'Two children at a garden gate looking down the road', 'At the airport, _____ a man holding a sign with my name.'),
  verb('come down', COME, 'to move along a street towards you', 'Kiki', 'I can hear it! The van is [coming down] our street!', 'At last the van [came down] the street, playing its song.', 'An ice cream van driving along the street towards the children'),
  verb('walk on', '', 'to keep walking and not stop', 'Mr Park', 'I saw the kids waiting, said hello and [walked on].', 'A neighbour smiled at the children and [walked on].', 'A man walking past the waiting children', "Don't stop here. Just _____ until you see the bridge."),
  verb('turn round', '', 'to move so that you face or go the opposite way', 'The driver', 'Oops, I missed the kids. I [turned round] and went back.', 'The van went too far, so it [turned round] and came back.', 'The ice cream van turning in the road with a curved arrow')),

unit('The football star',
  verb('pull up', '', 'to stop, when you are in a car or other vehicle', 'Dani', 'A huge white car just [pulled up] outside our school!', 'A long white car [pulled up] outside the school.', 'A white car stopping in front of a school', 'The taxi will _____ in front of the hotel.'),
  verb('crowd around', '', 'to stand in a big group close to someone or something', 'Dani', 'Everyone [crowded around] it. Who is inside?', 'All the students [crowded around] the car.', 'Many students standing close to the white car'),
  verb('get out of', GET, 'to leave a car or a small space', 'Rio Santos', 'I [got out of] the car and saw a hundred smiling faces.', 'The football star Rio Santos [got out of] the car and waved.', 'A football player stepping from the car and waving', 'Please wait until the car stops before you _____ it.'),
  verb('meet up with', 'meet|meets|met|meeting', 'to see someone and spend time with them, as you planned', 'Rio Santos', 'So happy to [meet up with] my old teacher today.', 'He had come to [meet up with] his old teacher.', 'The football player shaking hands with an older teacher')),

unit('The yellow raincoat',
  verb('grow out of', 'grow|grows|grew|grown|growing', 'to become too big for your clothes', 'Tomas', 'Oh no. I think I have [grown out of] my favourite raincoat.', 'Tomas has [grown out of] his yellow raincoat.', 'Tomas in a yellow raincoat that is much too small for him', 'Children _____ their shoes very fast.'),
  verb('get on', GET, 'to manage to put a piece of clothing on your body', 'Tomas', 'I pull and pull, but I cannot [get it on].', 'The coat is so small that he can hardly [get it on].', 'Tomas pulling hard at the small coat with one arm stuck'),
  verb('do up', 'do|does|did|done|doing', 'to close a piece of clothing with its buttons or zip', 'His sister Eva', 'I tried to help him [do up] the buttons. No chance!', 'His sister helps, but they cannot [do up] the buttons.', 'His sister trying to close the buttons of the tight coat', 'Remember to _____ your jacket. It is cold outside.'),
  verb('take off', TAKE, 'to remove a piece of clothing from your body', 'Tomas', 'Fine. I [took off] the coat. It belongs to my cousin now.', 'In the end he [takes off] the coat and gives it to his little cousin.', 'Tomas holding the coat in his hand next to a small smiling cousin')),

unit("Grandpa's jacket",
  verb('try on', '', 'to put on a piece of clothing to see if it fits or looks good', 'Zara', "Found Grandpa's old jacket. Of course I [tried on] the jacket!", "Zara found her grandpa's old jacket and [tried on] the jacket at once.", 'Zara wearing a jacket that is far too big, in front of a mirror', 'Can I _____ these shoes before I buy them?'),
  verb('pile up', '', 'to put things one on top of another', 'Zara', 'I [piled up] all the old clothes on the bed. What a mountain!', 'She [piled up] all the other old clothes on the bed.', 'A tall pile of clothes on a bed'),
  verb('take in', TAKE, 'to make a piece of clothing narrower so that it fits', 'Grandma', 'It is too wide for her, but I can [take in] the sides.', 'Grandma said she could [take in] the jacket at the sides.', 'Grandma sewing the side of the jacket with a needle', 'This skirt is too loose. Can you _____ it a little?'),
  verb('grow into', 'grow|grows|grew|grown|growing', 'to become big enough to fit clothes that were too big', 'Grandma', 'The sleeves are still long. She will [grow into] it.', 'The sleeves were still long, but Zara would soon [grow into] the jacket.', 'Zara in the jacket with long sleeves next to a height chart on the wall')),

unit('The school play',
  verb('walk up and down', '', 'to walk one way and then back again, many times', 'Kofi', 'Five minutes to go. I keep [walking up and down] behind the curtain.', 'Before the play, Kofi [walked up and down] behind the curtain.', 'Kofi walking behind a stage curtain with arrows pointing both ways', 'I always _____ the room when I am nervous.'),
  verb('put on', PUT, 'to place a piece of clothing on your body', 'Kofi', 'Time to get ready. I [put on] my long red cloak.', 'Then he [put on] a long red cloak.', 'Kofi pulling a red cloak over his shoulders'),
  verb('have on', 'have|has|had|having', 'to be wearing something', 'Kofi', 'I also [have on] a golden crown. It is heavy!', 'He also [had on] a golden crown.', 'Kofi with a golden crown on his head', 'It is a beach party, so most people will _____ shorts.'),
  verb('dress up', '', 'to put on special clothes to look like someone else', "Kofi's mum", 'My son is [dressed up] as a king tonight. So proud!', 'He was [dressed up] as a king, and everyone clapped.', 'Kofi on stage as a king while people clap')),

unit('The first snow',
  verb('dress in', '', 'to wear clothes of one colour or type', 'Dad', 'Snow day! The twins [dressed in] bright red so I can see them.', 'The twins [dressed in] bright red for their day in the snow.', 'Two children in red clothes standing in the snow', 'For the photo, everyone should _____ white.'),
  verb('wrap up', 'wrap|wraps|wrapped|wrapping', 'to put on warm clothes', 'Dad', 'Minus five outside. We all [wrapped up] in scarves and hats.', 'It was freezing, so they [wrapped up] in scarves and hats.', 'A child wearing a big scarf and a hat while snow falls'),
  verb('strip off', 'strip|strips|stripped|stripping', 'to take off your clothes quickly', 'One of the twins', 'Back inside! We [stripped off] our wet coats and boots at the door.', 'Back inside, they [stripped off] their wet coats and boots.', 'Two children throwing wet coats and boots on the floor', 'The boys _____ their shirts and jump into the lake.'),
  verb('lounge around', '', 'to spend time resting and doing nothing', 'One of the twins', 'Now we just [lounge around] by the heater with hot chocolate.', 'Then they [lounged around] by the heater all afternoon.', 'Two children lying on a sofa with cups of hot chocolate')),

unit('The picnic plan',
  verb('look ahead', '', 'to think about what will happen in the future', 'Mei', 'It is only Friday, but I am [looking ahead] to our Sunday picnic.', "On Friday, Mei [looked ahead] to Sunday's picnic and wrote a list.", 'Mei with a calendar and a thought bubble showing a picnic basket', "Let's _____ to next year and make a plan."),
  verb('cloud over', '', 'to become covered with clouds', 'Mei', 'Sunday morning, and the sky is starting to [cloud over].', 'On Sunday morning the sky began to [cloud over].', 'Grey clouds moving in front of the sun above Mei'),
  verb('pour down', '', 'to rain very hard', 'Mei', 'Ten o clock and it is [pouring down]. Bye bye, picnic?', "By ten o'clock it was [pouring down].", 'Heavy rain falling on Mei under an umbrella', 'Take an umbrella. It is going to _____ this afternoon.'),
  verb('brighten up', '', 'to become sunny again', 'Mei', 'Good news! It [brightened up] after lunch. Picnic at four!', 'After lunch it [brightened up], so they had the picnic at four.', 'The sun coming back while Mei and a friend sit at a picnic')),

unit('One day on the hill',
  verb('come up', COME, 'to appear in the sky in the morning (the sun)', 'Jo', 'Up at five to watch the sun [come up]. Worth it!', 'The friends climbed the hill early to watch the sun [come up].', 'Two friends on a hill watching the sun rise', 'Wake me early. I want to see the sun _____.'),
  verb('go in', GO, 'to move behind a cloud (the sun)', 'Jo', 'At noon the sun [went in] and I needed my jumper.', 'At noon the sun [went in] and the air felt cool.', 'The sun hidden behind a big cloud above the hill'),
  verb('come out', COME, 'to appear again from behind the clouds (the sun)', 'Jo', 'Ten minutes later it [came out] again. Sunglasses back on.', 'Ten minutes later the sun [came out] again.', 'The sun shining again next to a cloud', 'I hope the sun will _____ soon. I am cold.'),
  verb('go down', GO, 'to leave the sky in the evening (the sun)', 'Jo', 'We stayed until the sun [went down]. Best day ever.', 'They stayed until the sun [went down] behind the sea.', 'The sun setting behind the sea in an orange sky')),

unit('The frog pond',
  verb('go on', GO, 'to happen', 'Ranger Tess', 'Something strange is [going on] at the frog pond this year.', 'Something strange was [going on] at the frog pond.', 'A ranger looking at a small pond with a question mark above it', 'A lot of fun things will _____ at the festival.'),
  verb('warm up', '', 'to become warmer', 'Ranger Tess', 'Every summer the weather [warms up] a little more.', 'Every summer the weather [warmed up] a little more.', 'A big sun next to a thermometer showing a high temperature'),
  verb('dry up', '', 'to lose all its water (a river, lake or pond)', 'Ranger Tess', 'This July the pond [dried up] completely.', 'This year the pond [dried up] completely.', 'A dry pond with cracks in the ground and a sad frog', 'If it does not rain, the river will _____.'),
  verb('die out', 'die|dies|died|dying', 'to disappear completely, so that no more of that animal or plant are alive', 'Ranger Tess', 'Without water our frogs could [die out], so we dug a new pond.', 'Without water the frogs could [die out], so the rangers dug a new pond.', 'A ranger digging a new pond while one frog watches')),

unit('The frozen lake',
  verb('disagree with', 'disagree|disagrees|disagreed|disagreeing', 'to have a different opinion from someone', 'Ivan', 'I say the ice is ready. My sister [disagrees with] me.', 'Ivan [disagreed with] his sister about skating on the lake.', 'A brother and sister with speech bubbles, one with a tick and one with a cross', 'I _____ you. I think cats are better than dogs.'),
  verb('cool down', '', 'to become colder', 'Ivan', 'She says we must wait until the weather [cools down] more.', 'She told him to wait until the weather [cooled down] more.', 'A thermometer with an arrow going down next to a lake'),
  verb('freeze over', 'freeze|freezes|froze|frozen|freezing', 'to become covered with ice', 'Ivan', 'One week later the whole lake [froze over]. Skates on!', 'A week later the lake [froze over] and they went skating.', 'Two children skating on a lake covered with ice', 'The pond will _____ if the night is very cold.'),
  verb('wipe out', '', 'to destroy something completely', "Ivan's sister", 'One big snowball fight [wiped out] our whole row of snowmen.', 'Then a snowball fight [wiped out] their whole row of snowmen.', 'Broken snowmen on the ground and snowballs flying')),

unit('The class trip',
  verb('put forward', PUT, 'to suggest an idea or a plan for people to talk about', 'Amira', 'I [put forward] the idea of a trip to the zoo.', 'The class had to choose a trip, and Amira [put forward] the idea of the zoo.', 'Amira standing in class with her hand up and a picture of an elephant', 'Does anyone want to _____ a different plan?'),
  verb('think about', THINK, 'to use your mind to look carefully at an idea', 'Mr Okoro', 'Zoo or museum? I asked the class to [think about] it tonight.', 'The teacher asked everyone to [think about] it.', 'A student with a thought bubble showing a question mark'),
  verb('weigh up', '', 'to compare two things carefully before you choose', 'Amira', 'We [weighed up] the zoo and the museum. So hard to choose!', 'Next day they [weighed up] the zoo and the museum.', 'A balance scale with an elephant picture on one side and a building on the other', 'Before you choose a phone, _____ the good and bad points.'),
  verb('depend on', '', 'to be decided by something else', 'Mr Okoro', 'In the end it [depends on] the price of the bus.', 'The teacher said it [depended on] the price of the bus.', 'A teacher pointing at a bus with a price tag')),

unit('The broken window',
  verb('deal with', 'deal|deals|dealt|dealing', 'to do what is needed to fix a problem', 'Captain Suri', "Our ball broke Mrs Lim's window. We have to [deal with] it.", "A ball broke Mrs Lim's window, and the team had to [deal with] the problem.", 'A football next to a window with broken glass', "Don't worry. I will _____ the problem tomorrow."),
  verb('agree with', 'agree|agrees|agreed|agreeing', 'to have the same opinion as someone', 'Captain Suri', 'I said we should pay for it, and everyone [agreed with] me.', 'The captain said they should pay, and everyone [agreed with] her.', 'Three players with ticks in their speech bubbles'),
  verb('win over', 'win|wins|won|winning', 'to make someone like you or agree with you', 'Mrs Lim', 'I was angry, but their flowers and kind letter [won me over].', 'Mrs Lim was angry, but their flowers and honest letter soon [won her over].', 'A smiling woman receiving flowers from a young player', 'A good joke can _____ a difficult crowd.'),
  verb('face up to', '', 'to accept that a problem is real and that you must do something about it', 'Captain Suri', 'It is not easy to [face up to] a mistake, but it feels good.', 'It was not easy to [face up to] their mistake, but it felt good.', 'The team standing in front of the repaired window, smiling')),

unit("Grandpa's hens",
  verb('look after', '', 'to take care of a person, animal or thing', 'Sol', "This week I am [looking after] Grandpa's hens.", "This week Sol is [looking after] his grandpa's hens.", 'Sol giving food to three hens', 'Can you _____ my cat while I am away?'),
  verb('set off for', SET, 'to start a journey to a place', 'Sol', 'Seven in the morning and I [set off for] the farm on my bike.', 'At seven he [set off for] the farm on his bike.', 'Sol riding his bike towards a farm in the distance'),
  verb('run after', RUN, 'to run to try to catch someone or something', 'Sol', 'One hen escaped, and I had to [run after] it for ten minutes!', 'One hen escaped, and Sol had to [run after] it.', 'Sol running behind a fast hen', 'Dogs love to _____ balls.'),
  verb('help out', '', 'to do some work for someone to make things easier for them', 'Bea', "I came over to [help out]. Two people are better than one!", 'His friend Bea came to [help out].', 'Bea carrying a basket of eggs next to Sol')),

unit('Birthday noodles',
  verb('take out', TAKE, 'to go with someone to a restaurant, cinema or other nice place, and pay for them', 'Uncle Bao', 'Birthday girl! Tonight I am [taking her out] for noodles.', "For Kim's birthday, Uncle Bao [took her out] to a noodle shop.", 'An uncle and his niece walking to a noodle shop', 'On Saturday I will _____ my grandparents to a nice café.'),
  verb('eat up', 'eat|eats|ate|eaten|eating', 'to eat all of something', 'Kim', 'Best noodles ever. I [ate up] every single one.', 'Kim [ate up] every noodle in the bowl.', 'Kim holding an empty bowl and smiling'),
  verb('watch over', '', 'to guard something or someone so that they stay safe', 'The shop dog', 'Relax and eat. I am [watching over] your bikes.', "The shop's old dog [watched over] their bikes outside.", 'A dog sitting next to two bikes outside the shop', 'Sheepdogs _____ the sheep at night.')),

unit('The lost kite',
  verb('look for', '', 'to try to find something or someone', 'Pablo', 'My kite flew away! I am [looking for] it all over the park.', 'Pablo [looked for] his kite all over the park.', 'Pablo searching behind a bush in the park', 'Can you help me _____ my glasses?'),
  verb('listen out for', '', 'to listen carefully so you hear a sound when it comes', 'Pablo', 'I am [listening out for] the sound of its paper tail.', 'He [listened out for] the sound of its paper tail in the wind.', 'Pablo with a hand behind his ear'),
  verb('look up', '', 'to lift your eyes and head to see what is above you', 'Pablo', 'Then I [looked up]. There it was, at the top of a tree!', 'Then he [looked up] and saw the kite in a tree.', 'Pablo looking at a kite stuck high in a tree', 'If you _____ on a clear night, you can see the stars.')),

unit('The biscuit tin',
  verb('get down', GET, 'to take something from a high place and bring it lower', 'Ali', 'Mission: [get down] the biscuit tin from the top shelf.', 'Ali stood on a chair to [get down] the biscuit tin from the top shelf.', 'Ali on a chair reaching for a tin on a high shelf', 'Can you _____ that box from the top of the cupboard?'),
  verb('put back', PUT, 'to return something to the place where it was before', 'Ali', 'Six biscuits later, I [put back] the tin. Nobody will know.', 'He ate six biscuits and [put back] the tin.', 'Ali placing the tin on the shelf again, with crumbs on his face'),
  verb('let out', 'let|lets|letting', 'to allow a person or animal to leave a place', 'Ali', 'The dog smelled biscuits and barked, so I [let it out] into the garden.', 'The dog smelled the biscuits and barked until Ali [let it out] into the garden.', 'Ali opening the door for a dog that runs into the garden', 'Please _____ the cat. It wants to go into the garden.'),
  verb('own up', '', 'to say that you did something wrong', 'Ali', 'Mum asked who ate the biscuits. I [owned up].', 'When Mum asked about the biscuits, Ali [owned up].', 'Ali with his hand up in front of his mum, looking sorry')),

unit('Two best friends',
  verb('get on', GET, 'to be friendly with each other', 'Maya', 'Jun and I [get on] so well. We laugh all day.', 'Maya and Jun usually [get on] very well.', 'Two friends laughing together', 'My sister and I _____ really well.'),
  verb('fall out', FALL, 'to have an argument and stop being friendly', 'Maya', 'Bad Monday. Jun and I [fell out] over a video game.', 'But on Monday they [fell out] over a video game.', 'Two friends turned away from each other with a game controller between them'),
  verb('keep apart', KEEP, 'to stop people or animals from being together', 'Ms Reed', 'They were so cross that I had to [keep them apart] in class.', 'They were so cross that the teacher had to [keep them apart] in class.', 'A teacher standing between two angry students at separate desks', 'The zoo must _____ the lions and the zebras.'),
  verb('calm down', '', 'to stop feeling angry or excited', 'Jun', 'After lunch we both [calmed down]. Maybe I was wrong too.', 'After lunch they both [calmed down].', 'Two friends sitting quietly and breathing slowly')),

unit('Friends again',
  verb('make up', MAKE, 'to become friends again after an argument', 'Jun', 'Good news. Maya and I [made up] today!', 'On Tuesday Maya and Jun [made up].', 'Two friends shaking hands with a heart above them', 'Stop fighting, you two. Shake hands and _____.'),
  verb('smooth over', '', 'to make a problem or an argument seem less serious', 'Jun', 'I drew a funny picture to [smooth things over].', 'A funny drawing from Jun helped to [smooth things over].', 'Jun giving Maya a funny drawing'),
  verb('join in', '', 'to start doing something with people who are already doing it', 'Maya', 'Jun started a football game at break, and I [joined in].', 'When Jun started a football game at break, Maya [joined in].', 'Maya running to a group of children playing football', 'We are singing. Come and _____!'),
  verb('agree on', 'agree|agrees|agreed|agreeing', 'to have the same opinion about something', 'Maya', 'We [agreed on] one thing: no more fights about games.', 'They [agreed on] one thing: no more fights about games.', 'Two friends pointing at the same tick on a piece of paper')),

unit('The paper crane',
  verb('come across', COME, 'to find something by chance', 'Lena', 'At the library I [came across] a book about paper folding.', 'At the library, Lena [came across] a book about paper folding.', 'Lena finding a book on a library shelf', 'You may _____ some old photos when you clean the attic.'),
  verb('open out', '', 'to unfold something so that it is flat or wide', 'Lena', 'Fold, fold, fold. Then I [opened out] the wings.', 'She folded a paper bird and [opened out] its wings.', 'Hands pulling the wings of a paper bird apart'),
  verb('look like', '', 'to have the same appearance as something or someone', 'Lena', 'Wow. It really [looks like] a crane!', 'It [looked like] a real crane.', 'A paper bird next to a real crane with a long neck', 'Those clouds _____ sheep.'),
  verb('stand for', 'stand|stands|stood|standing', 'to be a sign or symbol of something', 'The librarian', 'Did you know? In Japan the crane [stands for] good luck.', 'The librarian said that in Japan the crane [stands for] good luck.', 'A paper crane with an equals sign and a lucky star')),

unit('The garden race',
  verb('hunt for', '', 'to try hard to find something', 'Finn', 'We are [hunting for] things to build a race track.', 'The children [hunted for] things to build a race track in the garden.', 'Two children searching in a garden shed', 'I had to _____ my other sock this morning.'),
  verb('get together', GET, 'to collect several things in one place', 'Finn', 'We [got together] ropes, cones and a whistle.', 'They [got together] ropes, cones and a whistle.', 'A rope, three cones and a whistle in a group on the grass'),
  verb('pace out', '', 'to measure a distance by counting your steps', 'Finn', 'I [paced out] twenty big steps for the running track.', 'Then Finn [paced out] twenty big steps for the running track.', 'Finn taking big steps with numbers above his footprints', 'We have no tape measure, so just _____ ten metres.')),

unit('The old bench',
  verb('call out', '', 'to say something in a loud voice', 'Dora', 'I [called out] to my brother: I found a bench in the long grass!', '"I found something!" Dora [called out] from the long grass.', 'Dora shouting with her hands around her mouth in tall grass', "If you know the answer, don't _____. Put your hand up."),
  verb('scrape away', '', 'to remove something from a surface with a sharp edge', 'Dora', 'I [scraped away] the old green paint. Hard work!', 'She [scraped away] the old green paint.', 'Dora scraping paint from a bench with a tool'),
  verb('dig out', 'dig|digs|dug|digging', 'to remove something from the ground by digging', "Dora's brother", 'I [dug out] the legs of the bench from the mud.', 'Her brother [dug out] the legs of the bench from the mud.', 'A boy with a spade digging around the legs of a bench', 'After the storm we had to _____ the car from the snow.'),
  verb('prise off', '', 'to use a tool to lift and remove something that is stuck', 'Dora', 'Last job: we [prised off] a rusty metal plate with a screwdriver.', 'Then they [prised off] a rusty metal plate with a screwdriver.', 'A screwdriver lifting a small metal plate from the bench')),

unit('The school fair',
  verb('cram with', 'cram|crams|crammed|cramming', 'to be completely full of things or people (crammed with)', 'Nora', 'The hall is [crammed with] tables, toys and people!', 'The school hall was [crammed with] tables, toys and people.', 'A hall full of tables, toys and many people'),
  verb('give away', GIVE, 'to give something to people for free', 'Nora', 'Come to my stall. I am [giving away] free lemonade!', 'Nora [gave away] free lemonade at her stall.', 'Nora handing a cup of lemonade to a child at a stall with a FREE sign', 'Shops sometimes _____ free samples.'),
  verb('date back to', '', 'to have existed since a time in the past', 'The coin seller', 'These coins [date back to] the 1800s. Have a look!', 'One stall sold coins that [dated back to] the 1800s.', 'Old coins on a table with a sign that says 1850'),
  verb('hand over', '', 'to give something to someone so that they have it', 'A boy at the fair', 'I [handed over] all my pocket money for one old coin.', 'A boy [handed over] all his pocket money for one old coin.', 'A boy giving coins to the seller', 'The police told the thief to _____ the bag.')),

unit('The slow tractor',
  verb('drive along', 'drive|drives|drove|driven|driving', 'to travel on a road in a car', 'Mr Novak', 'Beach day! We are [driving along] a quiet country road.', 'The Novak family were [driving along] a country road.', 'A family car on a country road with hills'),
  verb('speed up', 'speed|speeds|sped|speeded|speeding', 'to go faster', 'Mr Novak', 'I want to [speed up] and get there before lunch.', 'Dad wanted to [speed up] to get to the beach early.', 'The car going fast with speed lines behind it', 'We are late. Can you _____ a little?'),
  verb('slow down', '', 'to go more slowly', 'Mr Novak', 'Oh. A tractor. I had to [slow down].', 'But he had to [slow down] behind a tractor.', 'The car close behind a big tractor'),
  verb('hold up', 'hold|holds|held|holding', 'to make someone or something late', 'The tractor driver', 'Sorry, everyone! I [held up] ten cars for half an hour.', 'The tractor [held up] ten cars for half an hour.', 'A tractor in front of a long line of cars', 'Road works often _____ the traffic here.')),

unit('The sack race',
  verb('catch up with', 'catch|catches|caught|catching', 'to reach someone who is in front of you by going faster', 'Pia', 'Halfway there and I [caught up with] the leader!', 'Halfway down the field, Pia [caught up with] the leader.', 'Two children hopping in sacks side by side', 'You go first. I will _____ you in five minutes.'),
  verb('get past', GET, 'to move from behind someone to in front of them', 'Pia', 'He hops from side to side. I cannot [get past] him!', 'It was hard to [get past] him because he hopped from side to side.', 'Pia in her sack trying to go round the boy in front'),
  verb('draw ahead', 'draw|draws|drew|drawn|drawing', 'to move in front of someone in a race', 'Pia', 'One big hop and I [drew ahead]. Yes!', 'Near the end she [drew ahead] by one hop.', 'Pia one hop in front of the boy near the finish line', 'In the last lap, the red car began to _____.'),
  verb('fall behind', FALL, 'to move more slowly so that others get in front of you', 'The other racer', 'I laughed so much that I [fell behind]. Good race, Pia!', 'The boy laughed so much that he [fell behind].', 'The boy laughing far behind while Pia crosses the line')),

unit('The mountain path',
  verb('lag behind', 'lag|lags|lagged|lagging', 'to walk more slowly than the rest of a group', 'Tobi', 'My legs are short! I am [lagging behind] again.', 'Little Tobi was [lagging behind] his family on the mountain path.', 'A small boy far behind three walkers on a mountain path', "Stay with the group. Don't _____."),
  verb('hurry up', '', 'to do something or move more quickly', "Tobi's sister", '[Hurry up], Tobi! The top is not far.', '"[Hurry up], Tobi!" his sister shouted.', 'A girl shouting and waving at the small boy'),
  verb('keep up with', KEEP, 'to move at the same speed as someone', 'Tobi', 'I ran and ran, but I cannot [keep up with] their long legs.', 'He ran, but he could not [keep up with] their long legs.', 'The small boy running with drops of sweat behind a tall walker', "Slow down! I can't _____ you."),
  verb('go on', GO, 'to continue a journey', 'Dad', 'Problem solved. Tobi is on my shoulders and we [go on] to the top.', 'So Dad put him on his shoulders and they [went on] to the top.', 'A dad carrying the boy on his shoulders up the path')),

unit('The boat trip',
  verb('leave behind', 'leave|leaves|left|leaving', 'to forget to take something or someone with you', 'Carla', 'So excited about the boat that I [left behind] my lunch box.', 'Carla was so excited about the boat trip that she [left behind] her lunch box.', 'A lunch box alone on a kitchen table while Carla runs out of the door', "Check your seat. Don't _____ your phone."),
  verb('set off', SET, 'to start a journey', 'Carla', 'Nine o clock. We [set off] across the bay!', "At nine o'clock the boat [set off] across the bay.", 'A sailing boat leaving the dock'),
  verb('stay behind', '', 'to remain in a place when other people leave', 'Grandad', 'Boats are not for me. I [stayed behind] with the dog.', 'Her grandad does not like boats, so he [stayed behind] with the dog.', 'A grandad and a dog on the dock waving at the boat', 'Two students had to _____ and clean the classroom.'),
  verb('winch up', '', 'to lift something heavy with a rope and a machine', 'The harbour worker', 'End of the day. I [winched up] the little boat onto the dock.', 'In the evening a crane [winched up] the little boat onto the dock.', 'A crane lifting a small boat out of the water')),

unit('Flight to Grandma',
  verb('check in', '', 'to show your ticket at an airport or tell a hotel you have arrived', 'Mrs Diaz', 'At the airport already. We [checked in] two hours early.', 'At the airport, the Diaz family [checked in] two hours early.', 'A family with suitcases at an airport desk', 'We need to _____ at the hotel before six.'),
  verb('go through', GO, 'to enter a place and come out on the other side', 'Mrs Diaz', 'Shoes off, bags open. We [went through] the security gate.', 'Then they [went through] the security gate.', 'A child walking under a security gate at the airport'),
  verb('wait around', '', 'to stay in a place with nothing to do until something happens', 'Leo Diaz', 'Now we just [wait around]. One hour. So boring.', 'After that they had to [wait around] for an hour.', 'A bored family sitting on airport chairs under a clock', 'I hate to _____ at the dentist.'),
  verb('take off', TAKE, 'to leave the ground and start to fly', 'Leo Diaz', 'Finally! The plane [took off]. See you soon, Grandma!', 'At last the plane [took off].', 'A plane rising into the sky above the runway')),

unit('The night train',
  verb('sit back', 'sit|sits|sat|sitting', 'to sit in a comfortable, relaxed way', 'Yuki', 'Seat found, tea ready. Time to [sit back].', 'Yuki found her seat and [sat back] with a cup of tea.', 'Yuki relaxing in a train seat with a cup of tea', 'Dinner is ready. Just _____ and enjoy it.'),
  verb('flash past', '', 'to move past you very quickly', 'Yuki', 'Little towns [flash past] my window like stars.', 'Small towns [flashed past] the window.', 'Houses and lights moving fast outside a train window'),
  verb('go by', GO, 'to pass (time)', 'Yuki', 'Three hours [went by] so fast with my book.', 'Three hours [went by] quickly.', 'A clock showing nine and then a clock showing twelve'),
  verb('pull in', '', 'to arrive at a station (a train)', 'Yuki', 'Midnight. The train [pulled in] at the last station.', 'At midnight the train [pulled in] at the last station.', 'A train arriving at a station platform at night', 'The train will _____ at platform two.')),

unit('Market day',
  verb('head for', '', 'to go towards a place', 'Baba', 'Saturday morning! I am [heading for] the market.', 'On Saturday morning, Baba [headed for] the market.', 'A man with a basket walking towards a market', 'After school we usually _____ the park.'),
  verb('get to', GET, 'to arrive at a place', 'Baba', 'I [got to] the market at eight. The best fruit is still here.', 'He [got to] the market at eight.', 'The man standing at the market entrance under a clock'),
  verb('mark down', '', 'to write something so you do not forget it', 'Baba', 'I [marked down] everything I bought on my list.', 'On his shopping list he [marked down] everything he bought.', 'A hand with a pencil ticking items on a list', 'Please _____ the date in your diary.'),
  verb('take with', TAKE, 'to carry something when you go somewhere', 'Baba', 'The big basket I [took with] me is already full!', 'The big basket that he [took with] him was soon full of mangoes.', 'The man carrying a basket full of fruit')),

unit('The parade',
  verb('come out', COME, 'to leave a building and go outside', 'Mina', 'Drums! Everyone [came out] to watch the parade.', 'Everyone [came out] of their houses to watch the parade.', 'People stepping out of their front doors', 'The rain has stopped. You can _____ now.'),
  verb('cross over', '', 'to go from one side of a street to the other', 'Mina', 'I [crossed over] to the sunny side of the street.', 'Mina [crossed over] to the sunny side of the street.', 'Mina walking across a street towards the sunny side'),
  verb('point out', '', 'to show someone a person or thing with your finger', 'Mina', 'I [pointed out] my brother. He is the one with the big drum!', 'She [pointed out] her brother, who was playing the drum.', 'Mina pointing at a boy with a drum in the parade', 'Can you _____ your house on this map?')),

unit('The lighthouse hotel',
  verb('go in', GO, 'to enter a building or a place', 'Rosa', 'We are at the lighthouse hotel. Let us [go in]!', 'Rosa and her mum arrived at the lighthouse hotel and [went in].', 'A girl and her mum walking into a lighthouse', 'The museum is free. Let us _____.'),
  verb('take up', TAKE, 'to carry something to a higher place', 'The hotel owner', 'Ninety steps. I [took up] their bags to the top floor.', 'A kind man [took up] their bags to the top floor.', 'A man carrying two bags up a staircase'),
  verb('look round', '', 'to walk in a place and look at what is there', 'Rosa', 'After tea we [looked round] the old lamp room.', 'After tea, they [looked round] the old lamp room.', 'Rosa and her mum looking at a big lamp', 'We have an hour to _____ the castle.'),
  verb('check out', '', 'to pay and leave a hotel', "Rosa's mum", 'We [checked out] this morning. We will be back!', 'Two days later they [checked out] and promised to return.', 'A mum giving a key back at a hotel desk')),

unit("Aunt Fay's holiday",
  verb('look forward to', '', 'to feel happy and excited about something that is going to happen', 'Aunt Fay', 'I have [looked forward to] this trip all year!', 'Aunt Fay had [looked forward to] this trip all year.', 'Aunt Fay smiling at a calendar with a plane drawn on it', 'I really _____ the weekend.'),
  verb('go away', GO, 'to leave home for a holiday', 'Aunt Fay', 'Bags packed. I am [going away] for three weeks!', 'In June she [went away] for three weeks.', 'Aunt Fay leaving her house with a suitcase'),
  verb('travel around', 'travel|travels|travelled|traveled|travelling|traveling', 'to go from one place to another, visiting many places', 'Aunt Fay', 'I am [travelling around] Italy by train. Pizza every day!', 'She [travelled around] Italy by train.', 'A map with a dotted line joining several towns', 'One day I want to _____ Asia.'),
  verb('come back', COME, 'to return to a place', 'Aunt Fay', 'I [came back] with fifty photos and a suntan.', 'She [came back] with fifty photos and a suntan.', 'Aunt Fay at her front door again, holding photos')),

unit('Fifty cakes',
  verb('let up', 'let|lets|letting', 'to work less hard or to become less strong', 'Baker Ines', 'Fifty cakes by five o clock. I cannot [let up] for a minute.', 'Baker Ines had fifty cakes to make and could not [let up] for a minute.', 'A baker mixing fast next to a tall pile of cake boxes', 'The rain did not _____ all day.'),
  verb('keep at it', KEEP, 'to continue working hard at something', 'Baker Ines', 'My arms hurt, but I [kept at it].', 'Her arms hurt, but she [kept at it].', 'The baker still mixing, with sweat on her face'),
  verb('rush around', '', 'to go quickly from place to place', 'A helper', 'We [rush around] the kitchen with eggs and flour!', 'Her helpers [rushed around] the kitchen with eggs and flour.', 'Two helpers running in a kitchen with eggs and a bag of flour', 'On Monday mornings we all _____ looking for our shoes.'),
  verb('tire out', '', 'to make someone very tired', 'A helper', 'Fifty cakes done. This day [tired out] the whole team.', 'The long day [tired out] the whole team.', 'The baker and helpers asleep on chairs next to the finished cakes')),

unit('Milo the cat',
  verb('chill out', '', 'to relax completely', 'Milo the cat', 'My job today: [chill out] on the warm windowsill.', 'Milo the cat likes to [chill out] on the warm windowsill.', 'A cat lying on a sunny windowsill', 'After the exam, let us _____ at my house.'),
  verb('nod off', 'nod|nods|nodded|nodding', 'to fall asleep when you did not plan to', 'Milo the cat', 'Five minutes of sun and I [nod off]. Every time.', 'After five minutes in the sun he [nods off].', 'The cat asleep on the windowsill'),
  verb('laze around', '', 'to rest and do very little', 'Milo the cat', 'Then I [laze around] the house all afternoon. Busy day.', 'He [lazes around] the house all afternoon.', 'The cat lying on its back on a sofa', 'On Sundays I just _____ in my pyjamas.'),
  verb('wait on', '', 'to bring someone everything they want, like a servant', 'Milo the cat', 'My humans [wait on] me like a king. Fish, please!', 'The family [waits on] him like a king, with fish and cream.', 'A person bringing a plate with a fish to the cat on a cushion')),

unit('Homework first',
  verb('get in', GET, 'to arrive at your home or your work', 'Emre', 'I [got in] from school at four. So hungry.', 'Emre [got in] from school at four.', 'Emre coming through the front door with his school bag'),
  verb('tidy up', '', 'to put things in their place so that a room or desk looks neat', 'Emre', 'First I [tidied up] my messy desk. Wow, I have a desk!', 'First he [tidied up] his messy desk.', 'Emre putting books in a neat pile on his desk', 'Please _____ your room before dinner.'),
  verb('sit down', 'sit|sits|sat|sitting', 'to move from standing to sitting', 'Emre', 'Then I [sat down] with my maths book.', 'Then he [sat down] with his maths book.', 'Emre sitting on a chair at his desk'),
  verb('get down to', GET, 'to start doing something seriously', 'Emre', 'No more excuses. I [got down to] my homework.', 'At last he [got down to] his homework.', 'Emre writing in his book with a pencil', 'Stop chatting. It is time to _____ work.')),

unit('Grandma goes online (1)',
  verb('switch on', '', 'to press a button to make a machine or a light start working', 'Grandma Ada', 'Big day! I [switched on] my new laptop.', 'Grandma Ada [switched on] her new laptop.', 'Grandma pressing the power button on a laptop', 'It is dark. Can you _____ the light?'),
  verb('boot up', '', 'to start and get ready to work (a computer)', 'Grandma Ada', 'It takes a minute to [boot up]. Time for tea.', 'It took a minute to [boot up].', 'A laptop screen showing a loading bar'),
  verb('type in', '', 'to write letters or numbers with a keyboard', 'Grandma Ada', 'I [typed in] my name with one finger. A, D, A.', 'She slowly [typed in] her name.', 'One finger pressing keys and the name ADA on the screen', 'Please _____ your email address in this box.'),
  verb('log on', 'log|logs|logged|logging', 'to enter your name and password to start using a computer system', 'Grandma Ada', 'Password correct. I [logged on]!', 'With her new password she [logged on].', 'A screen with a password box and a big tick')),

unit('Grandma goes online (2)',
  verb('click on', '', 'to choose something on a screen by pressing a mouse button', 'Grandma Ada', 'I [clicked on] the green camera button.', 'She [clicked on] the green camera button.', 'A mouse arrow pressing a green camera button on a screen', 'To open the file, _____ its name.'),
  verb('come up', COME, 'to appear on a computer screen', 'Grandma Ada', "And my grandson's face [came up] on the screen!", "Her grandson's face [came up] on the screen.", 'A smiling boy appearing on the laptop screen'),
  verb('scroll down', '', 'to move lower on a page on a screen', 'Sami', 'Grandma, [scroll down] to see my photos!', 'He told her to [scroll down] to see his photos.', 'A screen with photos and an arrow pointing down', 'You need to _____ to read the end of the page.'),
  verb('leave off', 'leave|leaves|left|leaving', 'to stop doing something, planning to continue later', 'Sami', 'We read our story from the page where we [left off].', 'Then they read their story from the page where they had [left off].', 'An open book with a bookmark in the middle')),

unit('Grandma goes online (3)',
  verb('work on', '', 'to spend time making or improving something', 'Grandma Ada', 'This week I am [working on] a family recipe book.', 'This week Grandma is [working on] a family recipe book.', 'Grandma typing at her laptop next to a bowl and a spoon', 'I need to _____ my English every day.'),
  verb('print out', '', 'to make a paper copy of something from a computer', 'Grandma Ada', 'I [printed out] the first ten pages. Real paper!', 'She [printed out] the first ten pages.', 'Pages coming out of a printer'),
  verb('check over', '', 'to look at something carefully to make sure it is correct', 'Sami', "I [checked over] Grandma's pages. Only two spelling mistakes!", 'Her grandson [checked over] the pages for spelling mistakes.', 'A boy reading a page with a magnifying glass', 'Always _____ your answers before you hand in the test.')),

unit('Grandma goes online (4)',
  verb('close down', '', 'to make a computer program stop working', 'Grandma Ada', 'It is late. I [closed down] all my programs.', 'It was late, so Grandma [closed down] all the programs.', 'A screen with windows and a cross button being pressed'),
  verb('log off', 'log|logs|logged|logging', 'to stop using a computer system so that others cannot use your account', 'Grandma Ada', 'Then I [logged off]. Safe and sound.', 'Then she [logged off].', 'A screen that says Goodbye with a small lock', 'Remember to _____ when you use a library computer.'),
  verb('switch off', '', 'to press a button to make a machine or a light stop working', 'Grandma Ada', 'I [switched off] the laptop. Good night, computer.', 'She [switched off] the laptop.', 'A dark laptop screen and a finger on the power button', 'Please _____ the TV before you go to bed.'),
  verb('finish with', '', 'to stop using something because you do not need it any more', 'Grandma Ada', 'I have [finished with] it for today. Tomorrow I will write more!', 'She had [finished with] it for the day, but she planned to write more tomorrow.', 'Grandma walking away from the closed laptop with a cup of tea')),

unit('The birthday poem',
  verb('write down', 'write|writes|wrote|written|writing', 'to put words on paper with a pen or pencil', 'Hugo', 'A poem for Mum. I [wrote down] my first idea.', 'Hugo wanted a poem for his mum, so he [wrote down] his first idea.', 'Hugo writing on a sheet of paper', 'Wait, let me _____ your phone number.'),
  verb('cross out', '', 'to draw a line through words because they are wrong', 'Hugo', 'It was terrible. I [crossed out] every line.', 'It was not good, so he [crossed out] every line.', 'A page with lines of writing crossed through'),
  verb('screw up', '', 'to squeeze paper into a small ball', 'Hugo', 'Then I [screwed up] the paper into a ball.', 'He [screwed up] the paper into a ball.', 'Hands squeezing paper into a ball', 'If you make a mistake, do not _____ the paper. Use the other side.'),
  verb('throw away', 'throw|throws|threw|thrown|throwing', 'to put something in the bin because you do not want it', 'Hugo', 'I [threw away] ten paper balls before lunch.', 'He [threw away] ten paper balls before lunch.', 'A bin full of paper balls and one more flying in')),

unit('The perfect line',
  verb('think of', THINK, 'to have a new idea come into your mind', 'Hugo', 'In the garden I suddenly [thought of] the perfect first line!', 'In the garden, Hugo suddenly [thought of] the perfect first line.', 'Hugo in a garden with a light bulb above his head', 'I cannot _____ a good name for my cat.'),
  verb('smooth out', '', 'to make paper or cloth flat again with your hands', 'Hugo', 'I took a paper ball from the bin and [smoothed out] the page.', 'He took a paper ball from the bin and [smoothed out] the page.', 'Hands pressing a creased page flat on a table'),
  verb('copy out', '', 'to write something again by hand, exactly as it is', 'Hugo', 'I [copied out] the poem in my best handwriting.', 'He [copied out] the finished poem in his best handwriting.', 'A messy page next to a neat page with a pencil'),
  verb('fold up', '', 'to bend paper or cloth so that one part lies on top of another', 'Hugo', "I [folded up] the poem and hid it under Mum's pillow.", "He [folded up] the paper and hid it under his mum's pillow.", 'A folded paper with a heart on it next to a pillow', 'Please _____ your clothes and put them in the drawer.')),

unit('The family photo',
  verb('take after', TAKE, 'to look or act like an older person in your family', 'Great-aunt Salma', 'Baby Noor really [takes after] her grandfather.', 'Everyone says that baby Noor [takes after] her grandfather.', 'A baby and a grandfather with the same curly hair', 'Do you _____ your mother or your father?'),
  verb('look like', '', 'to have almost the same face or appearance as another person', 'Great-aunt Salma', 'In this old photo he [looks like] her twin!', 'In the old photo he [looks like] her twin.', 'An old photo of a baby held next to baby Noor'),
  verb('belong to', '', 'to be owned by someone', 'Great-aunt Salma', 'This photo [belongs to] me. I keep it in my bag.', 'The photo [belongs to] Great-aunt Salma.', 'An old woman holding the photo close to her heart', 'Does this umbrella _____ you?'),
  verb('pass on', '', 'to give something like hair colour or a talent to your children', 'Great-aunt Salma', 'He [passed on] his curly hair to the whole family.', 'He [passed on] his curly hair to the whole family.', 'A family tree where everyone has curly hair')),

unit('The Sunday band',
  verb('consist of', '', 'to be made of several people or things', 'Luca Costa', 'Our family band [consists of] six people.', 'The Costa family band [consists of] six people.', 'Six musicians standing in a row', 'A football team should _____ eleven players.'),
  verb('make up', MAKE, 'to be the parts that form something', 'Luca Costa', 'Four cousins [make up] most of the band.', 'Four cousins [make up] most of the band.', 'Four of the six musicians inside a coloured circle'),
  verb('be related to', 'be|am|is|are|was|were|been|being', 'to be in the same family as someone', 'Luca Costa', 'Only our drummer [is related to] nobody here. He is our neighbour!', 'The drummer [is related to] nobody in the band. He is the neighbour.', 'A drummer standing a little apart from five people who look alike'),
  verb('get together', GET, 'to meet and spend time with each other', 'Luca Costa', 'We [get together] every Sunday to play.', 'They [get together] every Sunday to play.', 'The band playing music together in a garage', 'Let us _____ for coffee next week.')),

unit('The fox family',
  verb('provide for', '', 'to give someone the food, home and other things they need to live', 'Mother Fox', 'Three hungry cubs. I hunt all night to [provide for] them.', 'Mother Fox works hard to [provide for] her three cubs.', 'A fox carrying food to three small cubs', 'Parents work to _____ their children.'),
  verb('bring up', 'bring|brings|brought|bringing', 'to look after a child until it is an adult', 'Mother Fox', 'I am [bringing up] my cubs under an old oak tree.', 'She is [bringing up] her cubs under an old oak tree.', 'A fox and her cubs at a hole under a tree'),
  verb('grow up', 'grow|grows|grew|grown|growing', 'to become older and bigger', 'Mother Fox', 'They are [growing up] so fast. Look at those legs!', 'The cubs are [growing up] fast.', 'A small cub next to a bigger cub with an arrow between them', 'What do you want to be when you _____?'),
  verb('care for', '', 'to look after someone who is young, old or ill', 'Mother Fox', 'One day they will [care for] cubs of their own.', 'One day they will [care for] cubs of their own.', 'A grown fox gently touching noses with a tiny cub')),

unit('The flood',
  verb('rally round', '', 'to come together to help someone who has a problem', 'Mr Abe', 'The river flooded my shop, and the whole street [rallied round].', "When the river flooded Mr Abe's shop, the whole street [rallied round].", 'Neighbours with buckets and brooms arriving at a flooded shop'),
  verb('turn to', '', 'to ask someone for help or advice', 'Mr Abe', 'I did not know who to [turn to]. Then I saw my neighbours.', 'He did not know who to [turn to], but help was already there.', 'A worried man looking at a smiling neighbour who holds out a hand', 'When I have a problem, I _____ my big sister.'),
  verb('stick together', 'stick|sticks|stuck|sticking', 'to stay united and help each other', 'A neighbour', 'In this street we [stick together]. That is all.', '"In this street we [stick together]," said his neighbour.', 'Four neighbours standing arm in arm in front of the clean shop', 'It is a big crowd, so let us _____.')),

unit('The new girl',
  verb('take to', TAKE, 'to start to like someone or something quickly', 'Rafi', 'New girl in class today. Everyone [took to] her at once.', 'The class [took to] the new girl, Ana, at once.', 'Children smiling at a new girl, with hearts above them'),
  verb('team up', '', 'to work together with someone', 'Ana', 'I [teamed up] with Rafi for the science project.', 'She [teamed up] with Rafi for the science project.', 'Two students giving a high five next to a model volcano', 'Let us _____ and finish this faster.'),
  verb('go around', GO, 'to visit many different places or people', 'Ana', 'We [went around] the school asking questions for our survey.', 'Together they [went around] the school asking questions for their survey.', 'Two students with a clipboard and arrows going from door to door', 'Tourists _____ the city on red buses.')),

unit('The rainy birthday',
  verb('cheer up', '', 'to make someone feel happier', "Bo's friend", 'Rain on his birthday. We are going over to [cheer him up].', "It rained on Bo's birthday, so his friends came to [cheer him up].", 'Friends with balloons at the door of a sad boy while it rains', 'Here is a joke to _____ your sad friend.'),
  verb('liven up', '', 'to make an event more fun and exciting', 'Bo', 'One loud dance song [livened up] the whole party!', 'A loud dance song [livened up] the party.', 'Children dancing next to a speaker with music notes', 'Some music will _____ this boring evening.')),

unit('The pen friends',
  verb('think back', THINK, 'to remember a time in the past', 'Grandma Olga', 'I often [think back] to my school days.', 'Grandma Olga often [thinks back] to her school days.', 'An old woman with a thought bubble showing a young schoolgirl', 'When I _____ to that summer, I always smile.'),
  verb('keep up', KEEP, 'to continue something and not let it stop', 'Grandma Olga', 'My pen friend and I have [kept up] our letters for fifty years.', 'She and her pen friend have [kept up] their letters for fifty years.', 'A tall pile of letters tied with a ribbon'),
  verb('hear from', 'hear|hears|heard|hearing', 'to get a letter, call or message from someone', 'Grandma Olga', 'Last week I [heard from] him again. A postcard from Chile!', 'Last week she [heard from] him again.', 'The woman taking a postcard from her letter box', 'I hope to _____ you soon.'),
  verb('meet up', 'meet|meets|met|meeting', 'to see each other and spend time together', 'Grandma Olga', 'Next summer we will finally [meet up]. After fifty years!', 'Next summer they will finally [meet up].', 'Two old friends hugging at an airport')),

unit('The red glove',
  verb('look back', '', 'to turn your head to see what is behind you', 'Tariq', 'On the bridge I [looked back] and saw a red glove.', 'On the bridge, Tariq [looked back] and saw a red glove on the ground.', 'A boy on a bridge turning his head towards a glove behind him', "Don't _____. Just keep walking."),
  verb('turn back', '', 'to stop and go in the opposite direction', 'Tariq', 'I [turned back] to pick it up.', 'He [turned back] to pick it up.', 'The boy walking the other way, towards the glove'),
  verb('keep back', KEEP, 'to stay at a distance and not go nearer', 'Tariq', 'A goose was standing next to it, so I [kept back].', 'A goose was standing next to it, so he [kept back] and waited.', 'The boy waiting at a distance from a goose beside the glove'),
  verb('give back', GIVE, 'to return something to the person who owns it', 'A little girl', 'A kind boy [gave back] my glove. Thank you!', 'Later he [gave back] the glove to a very happy little girl.', 'The boy handing the glove to a smiling little girl', 'Please _____ my pen when you finish.')),

unit('The sandcastle',
  verb('knock down', '', 'to hit something so that it falls', 'Lulu', 'A football just [knocked down] my tallest tower!', "A football [knocked down] the tallest tower of Lulu's sandcastle.", 'A football hitting the tower of a sandcastle', 'Be careful with that ball, or you will _____ the vase.'),
  verb('note down', '', 'to write a piece of information so you remember it', 'Lulu', 'I [noted down] the name on the ball: MAX.', 'She [noted down] the name on the ball: "Max".', 'A girl writing MAX in a small notebook next to a ball'),
  verb('track down', '', 'to find someone or something after a long search', 'Lulu', 'It took an hour to [track down] Max. Now he is helping me rebuild.', 'It took her an hour to [track down] Max on the busy beach, and then he helped her rebuild.', 'The girl finding a boy among beach umbrellas', 'The police want to _____ the owner of the car.')),

unit('The skateboard',
  verb('show off', 'show|shows|showed|shown|showing', 'to do something to make people admire you', 'Niko', 'New board! Time to [show off] my tricks at the park.', 'At the park, Niko [showed off] his new skateboard tricks.', 'A boy jumping on a skateboard while two children watch', 'He likes to _____ in front of his friends.'),
  verb('fall off', FALL, 'to drop from something you are riding or sitting on', 'Niko', 'Trick number three: I [fell off]. Ouch.', 'On the third trick he [fell off].', 'The boy in the air above his skateboard, about to land on the ground', 'Hold on tight or you will _____.'),
  verb('laugh off', '', 'to laugh about a problem to show that it is not serious', 'Niko', 'I stood up and [laughed off] the fall.', 'He stood up and [laughed off] the fall.', 'The boy laughing with a plaster on his knee'),
  verb('put off', PUT, 'to make someone stop wanting to do something', "Niko's friend", 'One fall will not [put him off]. He is trying again!', 'The fall did not [put him off]. He tried again.', 'The boy stepping on the skateboard again with a helmet on')),

unit('The garage',
  verb('clear out', '', 'to take everything out of a place to make it empty and tidy', 'Mr Bell', 'Saturday job: we [cleared out] the garage.', 'The Bell family [cleared out] their garage on Saturday.', 'A family carrying boxes out of a garage', 'This weekend I will _____ my wardrobe.'),
  verb('sort out', '', 'to put things into groups or in order', 'Mr Bell', 'We [sorted out] everything into three boxes: keep, give, bin.', 'They [sorted out] the things into three boxes.', 'Three boxes with the labels KEEP, GIVE and BIN'),
  verb('pick out', '', 'to choose one thing from a group', 'Tess Bell', 'I [picked out] one toy to keep: my old robot.', 'Each child [picked out] one toy to keep.', 'A girl lifting a robot from a box of toys', 'Help me _____ a present for Dad.'),
  verb('throw out', 'throw|throws|threw|thrown|throwing', 'to put something in the bin because it is no longer useful', 'Mr Bell', 'We [threw out] only the broken things.', 'They [threw out] only the broken things.', 'A man dropping a broken chair into a big bin')),

unit('After dinner',
  verb('clear up', '', 'to take the dirty plates away and make the table tidy after a meal', 'Sara', 'Dinner is over. I [cleared up] the table.', 'After dinner, Sara [cleared up] the table.', 'A girl carrying a pile of plates away from the table'),
  verb('wash up', '', 'to wash the plates, cups and other things after a meal', "Sara's dad", 'I [washed up]. Bubbles everywhere.', 'Her dad [washed up].', 'A dad washing plates in a sink full of bubbles', 'I cooked, so you can _____.'),
  verb('dry up', '', 'to dry plates and cups with a cloth after washing them', "Sara's brother", 'My job: I [dried up] with a clean towel.', 'Her brother [dried up] with a clean towel.', 'A boy drying a plate with a towel'),
  verb('hang up', 'hang|hangs|hung|hanging', 'to put something on a hook or a line', 'Sara', 'We [hung up] the wet towels. Film time!', 'Then they [hung up] the wet towels and sat down to watch a film.', 'Two towels on hooks on the wall', 'Please _____ your coat behind the door.')),

].map((u, i) => ({ ...u, n: i + 1, verbs: u.verbs.map((v, k) => ({ ...v, img: pictureUrl(`u${i + 1}v${k + 1}`) })) }));
