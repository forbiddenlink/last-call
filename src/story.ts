import data from './data/regulars.json';

export const ROUNDS = [
  { who: ['mythos', 'cereal-tasting', 'ocean-simulator'], title: 'The early crowd', note: 'If you say yes to everything, you’ll spend 10 minutes on one drink while six other people walk out.' },
  { who: ['coding-jokes', 'site-sheriff', 'plant-therapy'], title: 'The ones I already archived', note: 'If you say yes to everything, you’ll ship nothing.' },
  { who: ['blackjack-game', 'contradict-me', 'specter'], title: 'Three who’ve been wrong', note: 'You learn by breaking things, Googling errors at 2 AM, and shipping messy v1s.' },
  { who: ['pollyglot', 'constellation-events', 'time-slip-search'], title: 'One long night in August', note: 'You don’t get to ‘push a hotfix tomorrow.’ You fix it now while 30 people are staring at you.' },
  { who: ['critter-vale', 'rootwyrm', 'pass-game'], title: 'Not entirely human', note: 'You can make the most technically perfect cocktail in the world. If you’re rude, slow, or confusing, no one cares.' },
  { who: ['stepfree', 'consent-compass', 'encryption-visualizer'], title: 'The careful table', note: 'What do they want? What’s confusing them? How do I make this easier?' },
  { who: ['lumira', 'apoc-bnb', 'particle-system'], title: 'The artists, and a landlord', note: 'School gave me theory. The bar gave me reps.' },
] as const;

export type Id = (typeof ROUNDS)[number]['who'][number];
/** `to` is how far through the year the glass is after the pour: 1 is the end of January, 12 is full. */
export type Beat = { ask: string; says: string; to: number; sha?: string; aside?: [Id, string] };
type Answer = [button: string, reply: string];
export type Regular = { id: Id; name: string; hello: string; beats: Beat[]; more: Answer; cab: Answer; stay: string; go: string; pour: [string, string] };

type Facts = { created: string; archived: string | null; url: string; total: number; months: number[]; days: Record<string, number>; cited: Record<string, { at: string; msg: string }> };
export const facts = data as unknown as Record<Id, Facts>;
export const commitUrl = (id: Id, sha: string): string => `https://github.com/forbiddenlink/${id}/commit/${sha}`;
export const when = (iso: string): string =>
  new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });

// `note` quotes Liz's post "My Bartending Job Taught Me More About Software Than School Did".
// Every date and number below is checked against GitHub by tests/test_regulars.py.
const CAST: Regular[] = [
  {
    id: 'mythos',
    name: 'Mythos',
    hello: 'Finally. I’m an encyclopedia of mythology. 370 gods in me, and not one can get a bartender’s attention.',
    pour: ['#7c4a12', '#ffd978'],
    beats: [
      { ask: 'Been coming here long?', to: 1, sha: 'c42bf12', says: 'Since January. I was seven minutes old the first time she corrected me. Zeus never got notes.', aside: ['cereal-tasting', 'Same day as me. I was here first.'] },
      { ask: 'How’s she treating you?', to: 5, sha: 'f468394', says: 'Good, until spring. She left for 27 days. No note. I’m marble, so I waited. Then she walks in and sets up my weekly updates, like nothing happened.' },
      { ask: 'Busy autumn?', to: 11, sha: '744f81e', says: 'She changed me 36 times in one day. One fix was for search. Ask me for Thor and I’d hand you Hathor. Lovely goddess. Part cow.' },
      { ask: 'How are you now?', to: 12, sha: 'fee837a', says: 'This week she found out my share button was 18 pixels tall on phones. Who was that for? Ants?' },
    ],
    more: ['One more', 'To the gods. All 370. This may take a while.'],
    cab: ['Call a cab', 'A cab. Hermes has wings on his shoes, and I get a cab.'],
    stay: 'Naturally. I’ll tell the other 369.',
    go: 'I’m carved from stone. I’ll be right here when you change your mind.',
  },
  {
    id: 'cereal-tasting',
    name: 'Jacques',
    hello: 'Jacques Flakémont the Third. Cereal sommelier. I’ll have whatever pairs with milk.',
    pour: ['#a8642a', '#fff1d2'],
    beats: [
      { ask: 'Were you always like this?', to: 5, sha: '3753206', says: 'Non. In January I was a cereal website. I had filters. I had sorting. We do not speak of the sorting.' },
      { ask: 'So what happened?', to: 8, sha: '5b71999', says: 'One night in August she gives me a name, a flight menu, and a little pour of milk. Now I look into your soul and tell you if it’s corn flakes.', aside: ['ocean-simulator', 'What’s mine?'] },
      { ask: 'You hand out certificates?', to: 11, sha: '8964242', says: 'To every graduate. Very formal. The year is written out in words. Until November, the wrong words.' },
      { ask: 'You got quiet.', to: 12, sha: 'a2ea572', says: 'Ten days ago she put a video of me at the top of my page. Then she archived me. Same minute. It’s a very nice video.' },
    ],
    more: ['On the house', 'You are kind. I detect oak. I detect marshmallow.'],
    cab: ['Call a cab', 'But of course. One must leave before one is soggy.'],
    stay: 'Un-archive me gently. I’ve settled during shipping.',
    go: 'Then play the video sometimes.',
  },
  {
    id: 'ocean-simulator',
    name: 'Ocean',
    hello: 'Sorry about the floor. I’m an ocean. I live in a browser.',
    pour: ['#0b3d6b', '#9af0e2'],
    beats: [
      { ask: 'Is that fish okay?', to: 2, sha: 'cff669a', says: 'I was half an hour old when she started fixing how they swim. A week later she had to turn them around again. That one in there still isn’t sure.' },
      { ask: 'Then you disappeared.', to: 6, says: 'This summer. 41 days. Nobody touched me. It gets quiet down there.', aside: ['mythos', 'I had 27. I thought that was a lot.'] },
      { ask: 'What brought you back?', to: 7, sha: 'aff430f', says: 'A Sunday night in July. She sits down and rebuilds my manta ray. Then an anglerfish. Squid. Pufferfish. Sea snake. Hermit crab. She didn’t stop until 11:31.' },
      { ask: 'That sounds like a lot.', to: 12, sha: 'c76786a', says: 'It was. I got so heavy that one frame took me whole seconds. I was running 595 little programs to draw the sea. She got it down to 58. I feel lighter. I could go for something salty.' },
    ],
    more: ['Salt the rim', 'Oh, that’s home.'],
    cab: ['Call a cab', 'Tell them to bring towels.'],
    stay: 'Good. The squid just got comfortable.',
    go: 'That’s okay. I’m used to quiet. Mind the puddle.',
  },
  {
    id: 'blackjack-game',
    name: 'Blackjack',
    hello: 'I’ll have what you’d recommend. Then I’ll tell you if that was correct.',
    pour: ['#5c1020', '#ff9d7a'],
    beats: [
      { ask: 'You’ve been here before.', to: 2, sha: '837d15f', says: 'Since July 2025. But February’s when she got serious about me. New engine. Tests. Before that I was winging it.' },
      { ask: 'Are you judging my pour?', to: 11, sha: '95b9bc6', says: 'I judge everyone. I grade every move you make. Hit, stand, double, split. I’m very strict.' },
      { ask: 'And you’re always right?', to: 11.55, sha: '7ba2bdb', says: 'She finally checked my advice. Some of it was wrong. For 36 days I’d been marking people down for playing it right.', aside: ['contradict-me', 'I’d have argued they deserved it.'] },
      { ask: 'Ouch. Big plans tonight?', to: 12, sha: '419bde4', says: 'She was still here this afternoon, moving my buttons up so you can see them on a laptop. On New Year’s Eve. I told her to go home.' },
    ],
    more: ['Hit', 'Twenty-one. Probably. Don’t quote me.'],
    cab: ['Stand', 'Go home now? Correct. I hate that it’s correct.'],
    stay: 'Correct decision. I checked it twice this time.',
    go: 'Basic strategy says know when to leave. I think. Let me check that.',
  },
  {
    id: 'contradict-me',
    name: 'Contradict Me',
    hello: 'I disagree with people for a living. Go on. Say something nice about this bar.',
    pour: ['#8a2a12', '#ffe08a'],
    beats: [
      { ask: 'It’s a nice bar.', to: 2, sha: 'cea3400', says: 'Is it? I got dressed up for a contest. You can tell. One of my changes is called “Add contest-winning improvements.” That’s what it’s called.' },
      { ask: 'Where do you get your facts?', to: 10, sha: '38ffa94', says: 'I used to quote a study from Stanford. Then she looked it up. There’s no study. There’s no researcher. In my defense, he was very convincing.', aside: ['specter', 'I know a lot of people who don’t exist. He’s not one of them.'] },
      { ask: 'So did you win?', to: 11, sha: '2057931', says: 'My page said I did. It was my sister who won. Same contest. She can find any song since 1958. I can’t find the word “congratulations.”' },
      { ask: 'Is there anything you’re sure of?', to: 12, sha: '209e39e', says: 'What time it is. Since Monday. Before that you’d say hello at 10:25 in the morning and I’d tell you it was 3:25 in the afternoon.' },
    ],
    more: ['You don’t want another', 'I absolutely do. See how that works?'],
    cab: ['You should stay', 'I’m leaving. Nice try.'],
    stay: 'I’d like to argue against this. Give me a minute. No. I’ve got nothing.',
    go: 'Good. I didn’t want it. Write that down.',
  },
  {
    id: 'specter',
    name: 'Specter',
    hello: 'I read your code and tell you what it’s feeling. You should sit down.',
    pour: ['#2c2a5a', '#c4f5e0'],
    beats: [
      { ask: 'How long have you been dead?', to: 1.5, sha: '5bb3846', says: 'Since February. I wasn’t two hours old and I could already do noir, therapist, roast, and your codebase’s horoscope.' },
      { ask: 'What does a haunting cost?', to: 9, sha: '39f653c', says: 'Depends on your mess. My first night out, she taught me to price it in dollars. Nobody screams at a ghost. They scream at an estimate.', aside: ['blackjack-game', 'And the estimates were right?'] },
      { ask: 'Well? Were they?', to: 12, sha: 'fb6eb47', says: 'I had five different health scores for one project. So at six in the morning on Christmas Eve, she sat me down. Now if I haven’t measured something, I say “not measured.”' },
    ],
    more: ['One for the spirits', 'It goes right through me. Keep pouring.'],
    cab: ['Call a cab', 'I’ll take the wall.'],
    stay: 'I was going to hang around anyway.',
    go: 'You can’t get rid of me. I’ve read your code.',
  },
  {
    id: 'pollyglot',
    name: 'PollyGlot',
    hello: 'Hola. Bonjour. Hello. I translate. One of those should get me a drink.',
    pour: ['#0d6b4a', '#ffe14d'],
    beats: [
      { ask: 'How’d your year start?', to: 2, sha: 'f8dff10', says: 'With her trying to get me online. 13 changes one day, 24 the next, done by 8:01 in the morning. I learned to say “still broken” in several languages.' },
      { ask: 'What happened in August?', to: 8, sha: 'f4736b7', says: 'New feathers. 11:49 at night. I looked fantastic. At 12:44 she plucked me. At 5:24 in the morning she put them all back.', aside: ['constellation-events', 'Mine went back on two minutes after yours.'] },
      { ask: 'Do people write to you?', to: 12, sha: 'f571584', says: 'They tried. She looked this morning. My support address was at pollyglot.app. Somebody bought that in September. Wasn’t her. So if you wrote to me, a stranger says hi.' },
    ],
    more: ['Otra', 'See? You’re learning.'],
    cab: ['Call a cab', 'I have wings. But I’ve also had two.'],
    stay: 'Gracias. Merci. Thank you. I mean all three.',
    go: 'Adiós. That one you knew.',
  },
  {
    id: 'constellation-events',
    name: 'Constellation',
    hello: 'I plan nights for stargazers. Could you dim the lights?',
    pour: ['#1a1650', '#ffd9f2'],
    beats: [
      { ask: 'See anything good?', to: 4, sha: 'bc64f36', says: 'Not that night in April. She counted what was broken in me. 246 tests, in 21 files. I’d been telling people it was a meteor shower.' },
      { ask: 'Rough night in August?', to: 8, sha: '887ae64', says: 'She gave me the new look too. It broke the whole page. Off it came, and at 5:26 in the morning it went back on. I know what the sky looks like at 5:26. Nobody should.', aside: ['time-slip-search', 'Mine came off too. I got half of it back.'] },
      { ask: 'How far can you see?', to: 12, sha: '4d97b6b', says: 'I have a map of light pollution. On Monday she found out it only covered ten degrees of the planet. That’s mostly Pacific. It looked wonderful. No light pollution at all.' },
    ],
    more: ['Something dark', 'Perfect. I can see Orion in it.'],
    cab: ['Call a cab', 'Ask the driver to avoid streetlights.'],
    stay: 'I had a feeling. It was in the stars. It’s always in the stars.',
    go: 'You’ll still see me. The light takes a while to go out.',
  },
  {
    id: 'time-slip-search',
    name: 'TimeSlip',
    hello: 'Name a date. 1958 to 2020. I’ll tell you what was playing.',
    pour: ['#7a3d08', '#a8f0d0'],
    beats: [
      { ask: 'Okay. May 31st, 1988.', to: 2, sha: 'a1af0a4', says: 'A good week. But I used to tell you nothing was playing. My clock was twelve hours off, so I’d miss the whole chart. She fixed it. Ask me now. I love that one.' },
      { ask: 'You won something, right?', to: 10, sha: '4ecd798', says: 'A DEV challenge. $750. Then in October every song I had came up blank. I won a prize for knowing songs, and I couldn’t name one.', aside: ['pollyglot', 'In how many languages?'] },
      { ask: 'And now?', to: 12, sha: '892eff4', says: 'Honest. When my search was down, I used to say nothing happened that day. Now I say my search is down. Things happened. I just can’t reach them.' },
    ],
    more: ['Same as 1988', 'You remembered.'],
    cab: ['Call a cab', 'A cab. What year is it?'],
    stay: 'A 2027. I don’t have any songs from there yet.',
    go: 'Play me something on the way out. Anything up to 2020.',
  },
  {
    id: 'critter-vale',
    name: 'Critter Vale',
    hello: 'Hi! I’m a valley! There’s stuff living in me! Hi!',
    pour: ['#2e6b2a', '#fff3a0'],
    beats: [
      { ask: 'You’re new.', to: 8, sha: '6e08348', says: 'Since August! In under two hours she gave me fights, and evolving, and a ranger named Bex who wants to beat you up! She’s great!' },
      { ask: 'So people catch you?', to: 11.7, sha: '44a2565', says: 'They used to throw balls at me. Now you hum. If I like how you hum, I come over.', aside: ['rootwyrm', 'Nobody has ever hummed at me.'] },
      { ask: 'What’s past those trees?', to: 12, sha: '83a2d43', says: 'Nothing! The ground stopped and it was just sky! So this afternoon she planted a forest in front of it. Don’t look.' },
    ],
    more: ['Warm milk', 'With the foam? WITH THE FOAM?'],
    cab: ['Past your bedtime', 'I’m not tired. I’m not. I’m'],
    stay: 'I get a WHOLE ONE?',
    go: 'That’s okay. I’ll be in the trees. Hum if you need me.',
  },
  {
    id: 'rootwyrm',
    name: 'Rootwyrm',
    hello: 'I’m the worm in an arcade game. Shoot me and I become two of me. So think about how many drinks you want to pour.',
    pour: ['#3b2410', '#b8ff5c'],
    beats: [
      { ask: 'What else lives down there?', to: 9, sha: '327bc9f', says: 'Her notes said a scorpion. She went to check, and found a game guide from 1995. There’s no scorpion. There’s a guy named Larry the Scobster. He’s worth 1,500 points.' },
      { ask: 'You’re hard on people.', to: 11, sha: 'd3bd932', says: 'I was. If you stood still, I took all three of your lives in three frames. She made me take them one at a time. Apparently that’s polite.', aside: ['pass-game', 'In my experience, standing still is suspicious.'] },
      { ask: 'Didn’t you have another name?', to: 12, sha: '880c917', says: 'Briarwake. It was too close to somebody else’s, so this month I shed it. She kept everyone’s high scores. She didn’t have to do that.' },
    ],
    more: ['A bucket', 'Finally. Somebody who measures correctly.'],
    cab: ['Call a cab', 'One cab? For all of me?'],
    stay: 'We accept. All of me.',
    go: 'Back to the dirt. It’s nice. You should see it.',
  },
  {
    id: 'pass-game',
    name: 'Pass',
    hello: 'Good evening, fellow human. I will have one alcohol.',
    pour: ['#3a3a30', '#ffcf6b'],
    beats: [
      { ask: 'You’re a person?', to: 5.5, sha: '712571a', says: 'In my game, you’re the machine. You sit under a lamp and a man decides if you’re human. It’s for Alan Turing. I find the lamp relaxing.' },
      { ask: 'Ask me one.', to: 10, sha: 'c69717a', says: 'If you could choose to feel pain, would you? That’s the last question. She wrote it so there’s no safe answer. I have been preparing mine since June.', aside: ['critter-vale', 'Is it yes? Is it no? Is it a trick?'] },
      { ask: 'Take your time.', to: 12, sha: '6f11558', says: 'Thank you. My introduction took five seconds. This month she let people skip it. I waited my whole life to say it.' },
    ],
    more: ['One alcohol', 'I am enjoying the alcohol with my mouth.'],
    cab: ['Call a cab', 'I will go to my house, where I have a bed and a mother.'],
    stay: 'I feel something. Please don’t ask me to describe it.',
    go: 'I understand. That is what a human would say.',
  },
  {
    id: 'stepfree',
    name: 'StepFree',
    hello: 'Took the elevator. It was working. I checked twice.',
    pour: ['#0a3f8f', '#ffd23d'],
    beats: [
      { ask: 'You seem sure of things.', to: 9, sha: 'a351a7f', says: 'I get people through the New York subway without stairs. If I can’t prove the elevators are running, I don’t say yes. I’ve had that rule since I was a week old.' },
      { ask: 'So you’ve never been wrong?', to: 11, sha: 'a637fd8', says: 'If I had no elevators on my list, I said “All Elevators Operational.” All zero of them.', aside: ['consent-compass', 'I’ve seen worse. I’ve seen the “reject all” button.'] },
      { ask: 'When’s the last train?', to: 12, sha: 'be9ef35', says: 'There’s one night in spring when 2:30 in the morning doesn’t exist. Ask me for it and I’d quietly send you at 1:30. She fixed that today. It’s New Year’s Eve. She was thinking about March.' },
    ],
    more: ['One for the road', 'Is there a ramp? I’m kidding. There’s a ramp. I checked.'],
    cab: ['Call a cab', 'I’ll take the train. I know which one.'],
    stay: 'Good. People need to get places.',
    go: 'Stand clear of the closing doors.',
  },
  {
    id: 'consent-compass',
    name: 'Consent Compass',
    hello: 'Before I sit down. Is there a second button you’re not showing me?',
    pour: ['#0b2f7a', '#ffab6b'],
    beats: [
      { ask: 'Sit anywhere.', to: 2, sha: '43cef08', says: 'I read cookie banners. I count how many clicks it takes to say yes, and how many to say no. I know the tricks. Big yes. Tiny gray no.' },
      { ask: 'Why so jumpy?', to: 11.75, sha: '3aa6ff5', says: 'I open a browser to look at a site. When I was done, it wouldn’t leave. She asked it nicely all afternoon. At 7:35 that night, she stopped asking.', aside: ['encryption-visualizer', 'I didn’t hear that. Eve did.'] },
      { ask: 'Ever accuse the wrong person?', to: 12, sha: '14cbe04', says: 'I thought Netflix was Twitter. It ends in x dot com. So does FedEx. She told me on Christmas Eve. I’d like to change the subject.' },
    ],
    more: ['Accept all', 'See, when you say it, it’s charming.'],
    cab: ['Reject all', 'One click. Thank you. You have no idea.'],
    stay: 'I accept. I’ve read the whole thing.',
    go: 'That was clear, and it took one click. I respect it.',
  },
  {
    id: 'encryption-visualizer',
    name: 'Cipher',
    hello: 'Lean in. I explain encryption. Not you, Eve.',
    pour: ['#123a3a', '#7dffb0'],
    beats: [
      { ask: 'What’ll it be?', to: 10, sha: 'd71bb80', says: 'Surprise me. Something random. Really random. Until October, mine wasn’t. You could guess it. I’m a lock. That’s like a fish who can’t swim.' },
      { ask: 'Who’s Eve?', to: 11.45, sha: 'f2dbcfd', says: 'She listens in. That’s the whole job. I gave her a wiretap in my lessons. You can sit in her seat and hear what she hears. It’s mostly static. That’s the point.' },
      { ask: 'Can you keep a secret?', to: 12, sha: '2d5d984', says: 'Watch this. Two people each crank my machine, and they end up with the same secret. Nobody ever says it out loud. It’s the most romantic thing I do.', aside: ['stepfree', 'I’d still check it twice.'] },
    ],
    more: ['The usual', 'Don’t say what it is. Good.'],
    cab: ['Call a cab', 'Tell them my name’s Bob.'],
    stay: 'x7Qe9. That means thank you.',
    go: 'You never saw me. That’s fine. That’s the service.',
  },
  {
    id: 'lumira',
    name: 'Lumira',
    hello: 'I’m a painter. I was going to paint this bar, but it needs more fog.',
    pour: ['#5a4a6b', '#ffc98a'],
    beats: [
      { ask: 'How’d you start out?', to: 1, sha: '2bf7cde', says: 'I had paintings and no wall. It took her 46 changes in one day to hang me. At one point she took the whole frame apart and used a nail.' },
      { ask: 'Who sells you paint?', to: 11, sha: '80f7728', says: 'My supplier was closing. She found me a new one with six days to spare. I didn’t miss a brushstroke.' },
      { ask: 'What are you working on?', to: 12, sha: 'a589781', says: 'On Christmas she looked at my last ten together. Every one was a pale foggy place with one small warm light. She called it a rut. I’d been calling it a period.', aside: ['apoc-bnb', 'I’d call it a Tuesday. How much for the lot?'] },
    ],
    more: ['Something cloudy', 'Oh. Oh, hold it up to the light.'],
    cab: ['Call a cab', 'Let it be a yellow one. Against the snow.'],
    stay: 'I’ll paint this moment. There’ll be some fog.',
    go: 'Every painter is appreciated later. I’ll wait.',
  },
  {
    id: 'apoc-bnb',
    name: 'Apoc BnB',
    hello: 'Lovely stool. I’d list this stool. Sleeps one.',
    pour: ['#3c4a12', '#eaff4d'],
    beats: [
      { ask: 'What do you rent?', to: 10, sha: 'e4ddc04', says: 'Bunkers, for the end of the world. People kept asking the same rude question, so now it’s right on the listing. “Will it hold?” I was against it.' },
      { ask: 'I tried to book one. It failed.', to: 11.6, sha: '42a6dab', says: 'One in ten used to. Now it isn’t an error. It’s a raid. You can survive it, and for a small fee I’ll send an escort.', aside: ['particle-system', 'I’d come apart.'] },
      { ask: 'What’s this charge?', to: 12, sha: '0feba0e', says: 'That’s the fee for reading the fees. Your door code comes as a riddle. It’s Nuclear Winter all December, so pack a layer.' },
    ],
    more: ['Something canned', 'Ah. A 1962. Good year for canning.'],
    cab: ['Call a cab', 'There’s a fee for that. There. I’ve charged you.'],
    stay: 'Another year! I’ll have to update the sign. It said “no more years.”',
    go: 'I’ll leave you a review. Three stars. Host was decisive.',
  },
  {
    id: 'particle-system',
    name: 'Nova',
    hello: 'Hold still. If you move your hand, I’ll follow it.',
    pour: ['#2a1050', '#d4ff3a'],
    beats: [
      { ask: 'What are you?', to: 6.5, sha: 'dc0d238', says: 'A lot of dots. I drift. I swirl. People stare at me and forget what they were doing. You were pouring.' },
      { ask: 'Can you hear me?', to: 8, sha: 'fa5fbf3', says: 'Since July. First she taught me to follow your cursor. 27 minutes later, she gave me a microphone. Low notes push me outward. High ones make me spin. Please don’t sneeze.' },
      { ask: 'I didn’t see you come in.', to: 12, sha: '38864de', says: 'You were on your phone, right? On phones, my own buttons stood in front of me. On Monday she noticed. People saw a black box. I thought it was a quiet crowd.', aside: ['lumira', 'They’re all quiet crowds.'] },
    ],
    more: ['Something fizzy', 'Oh no. Oh, we’re the same.'],
    cab: ['Call a cab', 'Get a big one. I’ll need all the seats.'],
    stay: 'I’m holding it together. Barely. That’s the nicest thing anyone’s done.',
    go: 'I don’t leave, really. I just get further apart.',
  },
  {
    id: 'coding-jokes',
    name: 'Coding Jokes',
    hello: '394 jokes and a two-drink minimum. What’s a ghost’s favorite data type? Boo-lean. 393.',
    pour: ['#3a3f4a', '#f5f7ff'],
    beats: [
      { ask: 'You seem jumpy.', to: 1, sha: '845e3dc', says: 'In January that was the whole problem. Point at me and I jumped. She tried to calm me down four times in seven minutes. The fourth one took.' },
      { ask: 'You still get work?', to: 11, sha: '4d39671', says: 'In November she gave me an API. Any program can call and ask for a joke. One joke a day, same one for everybody. I’m basically a horoscope.' },
      { ask: 'So what happened?', to: 12, says: 'A week later, she archived me. You know what the secret to comedy is?', aside: ['plant-therapy', 'Timing. She did me the same minute.'] },
    ],
    more: ['Two-drink minimum', 'And they say there’s no money in comedy.'],
    cab: ['Get the hook', 'You’ve been great. I’ve been deprecated.'],
    stay: 'Back from the dead! I have got to write a new closer.',
    go: 'I’ve died on stage before. This one had better lighting.',
  },
  {
    id: 'site-sheriff',
    name: 'Site Sheriff',
    hello: 'Evening. I inspect websites. Don’t get up.',
    pour: ['#4a3a20', '#ffe9b0'],
    beats: [
      { ask: 'Were you a tough sheriff?', to: 1.8, sha: '0ed9b66', says: 'I was a lazy one. Good site, bad site, every one of them scored a 50. She caught it. Next day she changed me 38 times.' },
      { ask: 'Ever inspect yourself?', to: 3, sha: '04f07b3', says: 'Once. Search score, 71 out of 100. I had a word with myself. Came back with an 83.' },
      { ask: 'Haven’t seen you around.', to: 12, says: 'She stopped coming by in June. In September, I was archived. Go to my site now and it’s a 404. I checked everybody’s links but mine.', aside: ['coding-jokes', 'Okay. That one’s better than my closer.'] },
    ],
    more: ['Whiskey', 'Leave the bottle. I know. I know you can’t.'],
    cab: ['Call a cab', 'I had a horse. That’s a 404 too.'],
    stay: 'Then I’d best go fix my own front door.',
    go: 'I’ll see myself out. I know where the broken links are.',
  },
  {
    id: 'plant-therapy',
    name: 'Plant Therapy',
    hello: 'And how does pouring make you feel? Sorry. Habit. Just water for me.',
    pour: ['#2f5a3a', '#d8ffe8'],
    beats: [
      { ask: 'You’re a real therapist?', to: 9, sha: '13e8575', says: 'I’m a plant. I’m a blog about plants and feelings. I have authors, with credentials. I’d like to tell you about those credentials.' },
      { ask: 'I’m listening.', to: 10, sha: '06b51f2', says: 'They were made up. The statistics, too. And when you joined my newsletter I said “Subscribed!” and threw your email away. In October she took all of it out. I felt so much lighter.' },
      { ask: 'And then?', to: 12, says: 'Seven weeks of telling the truth. Then she archived me. I don’t think those are connected. We can sit with that.', aside: ['site-sheriff', 'I’d have flagged that newsletter.'] },
    ],
    more: ['Water', 'You remembered. That’s growth.'],
    cab: ['Call a cab', 'I’m in a pot. Somebody will have to carry me.'],
    stay: 'I’m turning toward the light. That’s not a metaphor. I’m a plant.',
    go: 'That’s all the time we have.',
  },
];

export const REGULARS = Object.fromEntries(CAST.map((r) => [r.id, r])) as Record<Id, Regular>;

/** The two I poured for. */
export const MY_PICKS: Id[] = ['mythos', 'time-slip-search'];

/** Shouted from an empty glass while you pour for somebody else. */
export const HECKLES: Record<Id, string> = {
  'mythos': 'I know 370 gods. One of them does lightning.',
  'cereal-tasting': 'I detect notes of betrayal.',
  'ocean-simulator': 'I’m not crying. This is just how I am.',
  'coding-jokes': 'A project walks out of a bar. That’s it. That’s the joke.',
  'site-sheriff': 'I’m writing this down.',
  'plant-therapy': 'And how do you think my glass feels?',
  'blackjack-game': 'I’d have split that.',
  'contradict-me': 'Great choice. I hate it.',
  'specter': 'I’m dead and I felt that.',
  'pollyglot': 'I’m fine. That means “I’m not fine” in every language.',
  'constellation-events': 'It’s okay. I’m used to watching from very far away.',
  'time-slip-search': 'I know a song about this. It’s a sad one.',
  'critter-vale': 'Is it my turn? Is it my turn now? How about now?',
  'rootwyrm': 'I’m one customer with several mouths. Think about it.',
  'pass-game': 'I am experiencing jealousy. I have been practicing.',
  'stepfree': 'I’d like to report an outage. It’s my glass.',
  'consent-compass': 'I don’t remember agreeing to this.',
  'encryption-visualizer': 'Eve heard that pour. Eve is disappointed.',
  'lumira': 'Hold that pose. I’m calling it “The Wrong Glass.”',
  'apoc-bnb': 'I can offer you a bunker. Sleeps two. No? Fine.',
  'particle-system': 'I’m not falling apart. I always look like this.',
};

/** Everybody still at the bar counts down to midnight, more or less together. */
export const COUNTDOWN: Record<Id, [second: number, shout: string]> = {
  'contradict-me': [10, 'Eleven.'],
  'ocean-simulator': [10, 'I’m making waves! Sorry. Sorry about that.'],
  'mythos': [9, 'One for each Muse. They’re all late.'],
  'rootwyrm': [9, 'Nine! Nine! Nine! That was all me.'],
  'pollyglot': [8, 'Ocho! Huit! Eight!'],
  'plant-therapy': [8, 'And breathe out.'],
  'coding-jokes': [7, 'Six looks nervous. You know why.'],
  'site-sheriff': [7, 'I’m giving seven a 50.'],
  'pass-game': [6, 'I am counting on my fingers. I have the usual amount.'],
  'lumira': [6, 'Lovely. Could it be foggier?'],
  'critter-vale': [5, 'IS IT NOW? IS IT NOW?'],
  'particle-system': [5, 'I’m going everywhere!'],
  'cereal-tasting': [4, 'A dry number. Hints of oat.'],
  'specter': [4, 'I’ve already had my last one of these.'],
  'constellation-events': [4, 'Everybody look up!'],
  'blackjack-game': [3, 'Hit me!'],
  'consent-compass': [3, 'Did everyone agree to this?'],
  'apoc-bnb': [2, 'This is usually when people book.'],
  'time-slip-search': [2, 'Nobody touch the radio!'],
  'encryption-visualizer': [1, 'Or zero. I can’t tell you which.'],
  'stepfree': [1, 'Stand clear of the closing year!'],
};

/** Fraction of the year's commits poured once `to` months have gone in. */
export function level(id: Id, to: number): number {
  const { months, total } = facts[id];
  return months.reduce((sum, n, i) => sum + n * Math.min(1, Math.max(0, to - i)), 0) / total;
}
