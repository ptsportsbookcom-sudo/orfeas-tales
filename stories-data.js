// ── ORFEAS TALES — STORY DATA ───────────────────────────────────────────────
// characters, audioFiles, storyText, storyImages

// ── CHARACTER DATA ──────────────────────────────────────────
const characters = [
  { id:1,  name:"Aristotelis", role:"Human Adventurer",    file:"characters/portraits-20261218/aristotelis.webp",  unlocked:true,
    desc:"A brave and curious human boy who loves exploring. He is Theotokis's best friend and the heart of the group — always the first to leap into adventure." },
  { id:2,  name:"Theotokis",   role:"Child Prodigy",       file:"characters/portraits-20261218/theotokis.webp",     unlocked:true,
    desc:"The smartest kid around — Theotokis thinks faster, solves problems quicker, and always knows what to do. He is Aristotelis's best friend and the brains behind every adventure." },
  { id:3,  name:"Rillas",       role:"Gorilla — The Escape Artist",file:"characters/portraits-20261218/rillas.webp",   unlocked:true,
    desc:"Rillas is the friendliest gorilla you'll ever meet. Trapped in a zoo for years, he secretly taught himself to speak by listening to humans — and the first thing he did with that skill was make two best friends. He loves bananas, tall trees, and a very clever plan." },
  { id:4,  name:"Rilena",      role:"Gorilla — Kind & Graceful", file:"characters/portraits-20261218/rilena.webp",      unlocked:true,
    desc:"A kind and graceful female gorilla, freed from the Poachers' cage in Story 5. She has a warm smile that made Rillas's ears go red." },
  { id:5,  name:"Rilaki",      role:"Gorilla Son",         file:"characters/portraits-20261218/rilaki.webp",       unlocked:true,
    desc:"Rillas and Rilena's son — born in Story 10. Grows up with his dad's confident grin and love of tactical gear, and a wild spiky hairdo all his own." },
  { id:6,  name:"Maimudakis",  role:"Monkey — The Father", file:"characters/portraits-20261218/maimoudakis.webp",  unlocked:true,
    desc:"A wise and steady spider monkey — a father figure through and through. Freed from the Poachers' cage in Story 5, he was quick to say yes when Rillas asked to be friends." },
  { id:7,  name:"Maimudakena", role:"Monkey — The Mother", file:"characters/portraits-20261218/maimoudakena.webp",  unlocked:true,
    desc:"A playful, confident monkey who wandered into Rillas and Rilena's wedding party, drawn in by the music. Maimudakis fell for her on the spot — she's now their newest friend." },
  { id:8,  name:"Dakis",       role:"First Son — Older",   file:"characters/portraits-20261218/dakis.webp",        unlocked:true,
    desc:"Maimudakis and Maimudakena's older son — introduced in Story 11. A cheeky spiky-haired monkey with a soft spot for a good banana fight, once he decides you're a friend." },
  { id:9,  name:"Akis",        role:"Second Son — Younger",file:"characters/portraits-20261218/akis.webp",         unlocked:true,
    desc:"Maimudakis and Maimudakena's younger son — introduced in Story 11. Just as mischievous as his big brother, with a grin that gives away every prank before it happens." },
  { id:10, name:"Arxigeas",    role:"Alien — The Leader",  file:"characters/portraits-20261218/arxigeas.webp",    unlocked:true,
    desc:"The sly, grinning leader of an alien species from the planet Aphrodite — met on the moon in Story 17. He loves diamonds (his species eats them!), owns three spaceships, and quickly became the animals' newest, most unexpected friend." },
  { id:11, name:"Arxigeena",   role:"Alien — Planetary Guard", file:"characters/portraits-20261218/arxigeena.webp", unlocked:true,
    desc:"A fearless planetary guard from Planet 650. Arxigeena first met the friends when their spaceship landed on her rainy world by mistake. After they helped with her chores, she safely flew everyone to Aphrodite — where she immediately caught Arxigeas's eye." },
  { id:12, name:"Geas",        role:"Twin Son — Older",    file:"characters/portraits-20261218/geas.webp",          unlocked:true, desc:"Arxigeas and Arxigeena’s firstborn twin son, born on Planet 650 in Story 36. His arrival makes his nervous dad happier than ever." },
  { id:13, name:"Eas",         role:"Twin Son — Younger",  file:"characters/portraits-20261218/eas.webp",           unlocked:true, desc:"Arxigeas and Arxigeena’s younger twin son, born just minutes after Geas in Story 36. His delighted dad almost gives him his own name!" },
  { id:14, name:"Geena",       role:"The Daughter",        file:"characters/portraits-20261218/geena.webp",         unlocked:false, desc:"" },
  { id:15, name:"Kakeas",      role:"The Villain",         file:"characters/portraits-20261218/kakeas.webp",       unlocked:true, villain:true,
    desc:"A boastful space villain who steals planets and adores his enormous, sparkling sword. When he captures Planet 650, Arxigeas challenges him under the Law of the Duel — and Kakeas learns that a beautiful weapon is no substitute for practice." },
  { id:16, name:"Gorillatsos", role:"Gorilla — Rillas's Cousin", file:"characters/portraits-20261218/rilatsos.webp", unlocked:true,
    desc:"Rillas's young cousin — full of energy and mischief. Captured by Poachers before Story 5 begins, he was rescued by Rillas and the boys and couldn't be happier to be free." },
  { id:17, name:"The Dragon", role:"Treasure Guardian", file:"characters/portraits-20261218/the-dragon.webp", unlocked:true,
    desc:"A mighty fire-breathing dragon who guards a magical treasure meadow behind a riddle-locked door. His fearsome roar hides a lonely heart, and Rilaki's kindness helps him discover that friendship is worth more than all the gold he protects." },
  { id:18, name:"Ntakis", role:"The Lost Little Elephant", file:"characters/portraits-20261218/ntakis.webp", unlocked:true,
    desc:"A brave little elephant with enormous ears and an even bigger heart. After getting separated from his herd and falling into a deep jungle hole, he learns that help can arrive from the most unexpected friends." },
  { id:19, name:"Elephanteas", role:"Leader of the Elephant Herd", file:"characters/portraits-20261218/elephanteas.webp", unlocked:true,
    desc:"The wise and steady leader of the jungle's elephant herd. When Ntakis is in danger, Elephanteas brings the whole herd together and puts their tremendous strength to work." },
  { id:20, name:"Ntina", role:"Ntakis's Mother", file:"characters/portraits-20261218/ntina.webp", unlocked:true,
    desc:"Ntakis's gentle and protective mother. She never gives up searching for her lost son and is overjoyed when the friends bring him safely back to the herd." },
];

// ── AUDIO FILE MAPPINGS ──────────────────────────────────────
const audioFiles = {
  1: { en: 'story1/story1_en.mp3?v=hollie-pauses-089126129f46', gr: 'story1/story1_gr.mp3?v=2' },
  2: { en: 'story2/story2_en.mp3?v=hollie-pauses-b93ef2af1a2d', gr: 'story2/story2_gr.mp3?v=3' },
  3: { en: 'story3/story3_en.mp3?v=hollie-pauses-c62d1e334a3c', gr: 'story3/story3_gr.mp3?v=3' },
  4: { en: 'story4/story4_en.mp3?v=hollie-pauses-50e92b40d217', gr: 'story4/story4_gr.mp3?v=1' },
  5: { en: 'story5/story5_en.mp3?v=hollie-pauses-03848be0b68c', gr: 'story5/story5_gr.mp3?v=1' },
  6: { en: 'story6/story6_en.mp3?v=1', gr: 'story6/story6_gr_fixed.mp3' },
  7: { en: 'story7/story7_en.mp3', gr: 'story7/story7_gr.mp3' },
  8: { en: 'story8/story8_en.mp3', gr: 'story8/story8_gr.mp3' },
  9: { en: 'story9/story9_en.mp3', gr: 'story9/story9_gr.mp3' },
  10: { en: 'story10/story10_en.mp3', gr: 'story10/story10_gr.mp3' },
  11: { en: 'story11/story11_en.mp3', gr: 'story11/story11_gr.mp3' },
  12: { en: 'story12/story12_en.mp3', gr: 'story12/story12_gr.mp3' },
  13: { en: 'story13/story13_en.mp3', gr: 'story13/story13_gr.mp3' },
  14: { en: 'story14/story14_en.mp3', gr: 'story14/story14_gr.mp3' },
  15: { en: 'story15/story15_en.mp3', gr: 'story15/story15_gr.mp3' },
  16: { en: 'story16/story16_en.mp3', gr: 'story16/story16_gr.mp3' },
  17: { en: 'story17/story17_en.mp3', gr: 'story17/story17_gr_fixed.mp3' }
};

// ── STORY TEXT ───────────────────────────────────────────────
const storyText = {
  1: {
    en: { title: "The Day Two Friends Met", text: "The Day Two Friends Met\n\nAristotelis and Theotokis went to the same school, somewhere between the mountains and the sea. But even though they walked the same hallways every day, they might as well have lived on different planets.\n\nAristotelis was the kind of boy who ran before he walked, jumped before he looked, and laughed the loudest in any room. He had wild curly hair that never sat still and bright eyes always searching for the next adventure. His teachers called him enthusiastic. His classmates called him a lot. He didn't mind either way.\n\nTheotokis was different. Quiet and careful, the kind of boy who thought three times before he spoke once. He had round glasses he was always pushing up his nose, and a habit of stopping mid-walk to stare at things no one else noticed \u2014 the pattern of a crack in the wall, the way shadows fell, the perfect geometry of a spider's web.\n\nWhat they did mind was each other. Aristotelis thought Theotokis was too serious, too smug, too clever for his own good. Theotokis thought Aristotelis was reckless, noisy, and exhausting. So they kept their distance \u2014 opposite sides of the classroom, different lunch tables, polite but nothing more.\n\nUntil the day of the forest field trip.\n\nIt was a perfect autumn morning, the air full of pine and cool earth. The class walked a winding trail, teachers pointing out beetles and mushrooms and the shapes of leaves. Aristotelis tried to pay attention. But then a butterfly landed on a branch just off the trail \u2014 golden and black, wings opening and closing like a slow heartbeat \u2014 and before he could stop himself, he was following it into the trees.\n\nJust a few more steps, he told himself. Just to see where it goes.\n\nAt the back of the group, Theotokis had also stopped. He was staring up at the forest canopy, the way the branches interlocked like the arches of a cathedral, the way light fell in long dusty columns. He pulled out his notebook and began to sketch \u2014 so absorbed he didn't notice the voices of his classmates fading, until there was nothing left but the sound of the wind.\n\nBy the time the teachers noticed, the sky had turned the deep blue of early evening.\n\nDeep in the forest, Aristotelis sat on a mossy rock. The butterfly was long gone. The trail was nowhere to be seen. The trees looked the same in every direction.\n\nA twig snapped. He spun around.\n\nTheotokis stepped out from behind a wide oak tree, notebook still in hand, glasses slightly crooked.\n\n\"Oh,\" said Aristotelis. \"It's you.\"\n\n\"Oh,\" said Theotokis. \"The reckless one.\"\n\n\"Excuse me? You're lost too.\"\n\n\"I am temporarily disoriented. There is a difference.\"\n\nAristotelis opened his mouth \u2014 then closed it again. This was not the moment.\n\n\"Fine,\" he said. \"For now, let's help each other. Then we go our separate ways and pretend this never happened. Deal?\"\n\nTheotokis pushed his glasses up. \"Agreed. What do you suggest?\"\n\n\"We find a river and follow it downhill. Water always leads to the city.\"\n\n\"That is actually a good idea,\" said Theotokis, sounding slightly surprised.\n\n\"Don't sound so shocked.\" Aristotelis reached into his backpack and pulled out a torch. He clicked it on and a warm beam cut through the dark.\n\nTheotokis stared at it. \"You brought a torch on a forest field trip?\"\n\n\"I bring a torch everywhere. You never know.\"\n\nFor the first time either of them could remember, Theotokis smiled at something Aristotelis had said.\n\nThey set off together \u2014 Aristotelis lighting the way, Theotokis navigating from the map he'd memorised on the bus. The forest at night was full of sounds, and neither of them said they were scared. But they walked a little closer together with every step.\n\nAfter a while they found the river, exactly where Theotokis had predicted. They sat on the bank to rest.\n\n\"I'm hungry,\" Aristotelis admitted.\n\nTheotokis opened his bag and produced two cereal bars, an apple, and a packet of dried figs. He held half out without a word.\n\nAristotelis looked at him. \"You packed extra food?\"\n\n\"I always pack extra. Just in case.\"\n\nAristotelis laughed \u2014 a real, warm laugh. \"We're actually the same, you know. You think ahead, I act fast. Same thing, really. Just different directions.\"\n\nTheotokis considered this. \"I suppose,\" he said quietly.\n\nThey sat by the river and ate, and for the first time they really talked \u2014 about the stars above them, about whether butterflies remembered being caterpillars, about why rivers always curved the way they did.\n\nThey were still talking when Mr. Nikolas found them, torchlight swinging through the trees, voice hoarse from calling their names.\n\nThere were hugs and tears and, yes, some grounding. But Aristotelis and Theotokis didn't really mind.\n\nBecause something had changed in that forest.\n\nAfter that night, they started sitting at the same lunch table. Then walking home together. Aristotelis pulled Theotokis into adventures he'd never have tried alone. And Theotokis quietly made sure those adventures didn't end in disaster.\n\nTheotokis became the serious one \u2014 always one step ahead, always ready with a plan, a solution, and a snack.\n\nAristotelis became the spark that got Theotokis out of his own head and into the world \u2014 louder, braver, more alive than he'd ever been alone.\n\nThey were completely different. That was the whole point.\n\nAnd from that night in the forest onwards, they were the very best of friends.\n\nThe end." },
    gr: { title: "Η Μέρα που Δύο Φίλοι Γνωρίστηκαν", text: "\u0397 \u039c\u03ad\u03c1\u03b1 \u03c0\u03bf\u03c5 \u0394\u03cd\u03bf \u03a6\u03af\u03bb\u03bf\u03b9 \u0393\u03bd\u03c9\u03c1\u03af\u03c3\u03c4\u03b7\u03ba\u03b1\u03bd\n\n\u039f \u0391\u03c1\u03b9\u03c3\u03c4\u03bf\u03c4\u03ad\u03bb\u03b7\u03c2 \u03ba\u03b1\u03b9 \u03bf \u0398\u03b5\u03bf\u03c4\u03cc\u03ba\u03b7\u03c2 \u03c0\u03ae\u03b3\u03b1\u03b9\u03bd\u03b1\u03bd \u03c3\u03c4\u03bf \u03af\u03b4\u03b9\u03bf \u03c3\u03c7\u03bf\u03bb\u03b5\u03af\u03bf, \u03ba\u03ac\u03c0\u03bf\u03c5 \u03b1\u03bd\u03ac\u03bc\u03b5\u03c3\u03b1 \u03c3\u03c4\u03b1 \u03b2\u03bf\u03c5\u03bd\u03ac \u03ba\u03b1\u03b9 \u03c4\u03b7 \u03b8\u03ac\u03bb\u03b1\u03c3\u03c3\u03b1. \u039a\u03b9 \u03b1\u03c2 \u03c0\u03b5\u03c1\u03c0\u03b1\u03c4\u03bf\u03cd\u03c3\u03b1\u03bd \u03c3\u03c4\u03bf\u03c5\u03c2 \u03af\u03b4\u03b9\u03bf\u03c5\u03c2 \u03b4\u03b9\u03b1\u03b4\u03c1\u03cc\u03bc\u03bf\u03c5\u03c2 \u03ba\u03ac\u03b8\u03b5 \u03bc\u03ad\u03c1\u03b1, \u03b8\u03b1 \u03bc\u03c0\u03bf\u03c1\u03bf\u03cd\u03c3\u03b5 \u03ba\u03b1\u03bd\u03b5\u03af\u03c2 \u03bd\u03b1 \u03c0\u03b5\u03b9 \u03c0\u03c9\u03c2 \u03b6\u03bf\u03cd\u03c3\u03b1\u03bd \u03c3\u03b5 \u03b4\u03b9\u03b1\u03c6\u03bf\u03c1\u03b5\u03c4\u03b9\u03ba\u03bf\u03cd\u03c2 \u03c0\u03bb\u03b1\u03bd\u03ae\u03c4\u03b5\u03c2.\n\n\u039f \u0391\u03c1\u03b9\u03c3\u03c4\u03bf\u03c4\u03ad\u03bb\u03b7\u03c2 \u03ae\u03c4\u03b1\u03bd \u03c4\u03bf \u03b5\u03af\u03b4\u03bf\u03c2 \u03c4\u03bf\u03c5 \u03b1\u03b3\u03bf\u03c1\u03b9\u03bf\u03cd \u03c0\u03bf\u03c5 \u03ad\u03c4\u03c1\u03b5\u03c7\u03b5 \u03c0\u03c1\u03b9\u03bd \u03c0\u03b5\u03c1\u03c0\u03b1\u03c4\u03ae\u03c3\u03b5\u03b9, \u03c0\u03bf\u03c5 \u03c0\u03b7\u03b4\u03bf\u03cd\u03c3\u03b5 \u03c0\u03c1\u03b9\u03bd \u03ba\u03bf\u03b9\u03c4\u03ac\u03be\u03b5\u03b9, \u03ba\u03b1\u03b9 \u03c0\u03bf\u03c5 \u03b3\u03b5\u03bb\u03bf\u03cd\u03c3\u03b5 \u03c0\u03b9\u03bf \u03b4\u03c5\u03bd\u03b1\u03c4\u03ac \u03b1\u03c0\u03cc \u03cc\u03bb\u03bf\u03c5\u03c2. \u0395\u03af\u03c7\u03b5 \u03b1\u03b3\u03c1\u03b9\u03ac \u03c3\u03b3\u03bf\u03c5\u03c1\u03ac \u03bc\u03b1\u03bb\u03bb\u03b9\u03ac \u03c0\u03bf\u03c5 \u03c0\u03bf\u03c4\u03ad \u03b4\u03b5\u03bd \u03ba\u03ac\u03b8\u03bf\u03bd\u03c4\u03b1\u03bd \u03ae\u03c3\u03c5\u03c7\u03b1, \u03ba\u03b1\u03b9 \u03c6\u03c9\u03c4\u03b5\u03b9\u03bd\u03ac \u03bc\u03ac\u03c4\u03b9\u03b1 \u03c0\u03bf\u03c5 \u03c0\u03ac\u03bd\u03c4\u03b1 \u03ad\u03c8\u03b1\u03c7\u03bd\u03b1\u03bd \u03c4\u03b7\u03bd \u03b5\u03c0\u03cc\u03bc\u03b5\u03bd\u03b7 \u03c0\u03b5\u03c1\u03b9\u03c0\u03ad\u03c4\u03b5\u03b9\u03b1. \u039f\u03b9 \u03b4\u03ac\u03c3\u03ba\u03b1\u03bb\u03bf\u03af \u03c4\u03bf\u03c5 \u03c4\u03bf\u03bd \u03ad\u03bb\u03b5\u03b3\u03b1\u03bd \u03b5\u03bd\u03b8\u03bf\u03c5\u03c3\u03b9\u03ce\u03b4\u03b7. \u039f\u03b9 \u03c3\u03c5\u03bc\u03bc\u03b1\u03b8\u03b7\u03c4\u03ad\u03c2 \u03c4\u03bf\u03c5 \u03c4\u03bf\u03bd \u03ad\u03bb\u03b5\u03b3\u03b1\u03bd \"\u03c0\u03bf\u03bb\u03cd\". \u0395\u03ba\u03b5\u03af\u03bd\u03bf\u03c2 \u03b4\u03b5\u03bd \u03ad\u03bd\u03bf\u03b9\u03b1\u03b6\u03b5 \u03ba\u03b1\u03b9 \u03c0\u03bf\u03bb\u03cd.\n\n\u039f \u0398\u03b5\u03bf\u03c4\u03cc\u03ba\u03b7\u03c2 \u03ae\u03c4\u03b1\u03bd \u03b4\u03b9\u03b1\u03c6\u03bf\u03c1\u03b5\u03c4\u03b9\u03ba\u03cc\u03c2. \u0389\u03c3\u03c5\u03c7\u03bf\u03c2 \u03ba\u03b1\u03b9 \u03c0\u03c1\u03bf\u03c3\u03b5\u03ba\u03c4\u03b9\u03ba\u03cc\u03c2, \u03c4\u03bf \u03b5\u03af\u03b4\u03bf\u03c2 \u03c4\u03bf\u03c5 \u03b1\u03b3\u03bf\u03c1\u03b9\u03bf\u03cd \u03c0\u03bf\u03c5 \u03c3\u03ba\u03b5\u03c6\u03c4\u03cc\u03c4\u03b1\u03bd \u03c4\u03c1\u03b5\u03b9\u03c2 \u03c6\u03bf\u03c1\u03ad\u03c2 \u03c0\u03c1\u03b9\u03bd \u03bc\u03b9\u03bb\u03ae\u03c3\u03b5\u03b9 \u03bc\u03af\u03b1. \u03a6\u03bf\u03c1\u03bf\u03cd\u03c3\u03b5 \u03c3\u03c4\u03c1\u03bf\u03b3\u03b3\u03c5\u03bb\u03ac \u03b3\u03c5\u03b1\u03bb\u03b9\u03ac \u03c0\u03bf\u03c5 \u03c4\u03b1 \u03b1\u03bd\u03ad\u03b2\u03b1\u03b6\u03b5 \u03c3\u03c5\u03bd\u03b5\u03c7\u03ce\u03c2 \u03c3\u03c4\u03b7 \u03bc\u03cd\u03c4\u03b7 \u03c4\u03bf\u03c5, \u03ba\u03b1\u03b9 \u03b5\u03af\u03c7\u03b5 \u03c4\u03b7 \u03c3\u03c5\u03bd\u03ae\u03b8\u03b5\u03b9\u03b1 \u03bd\u03b1 \u03c3\u03c4\u03b1\u03bc\u03b1\u03c4\u03ac \u03c3\u03c4\u03b7 \u03bc\u03ad\u03c3\u03b7 \u03c4\u03bf\u03c5 \u03b4\u03c1\u03cc\u03bc\u03bf\u03c5 \u03b3\u03b9\u03b1 \u03bd\u03b1 \u03ba\u03bf\u03b9\u03c4\u03ac\u03be\u03b5\u03b9 \u03c0\u03c1\u03ac\u03b3\u03bc\u03b1\u03c4\u03b1 \u03c0\u03bf\u03c5 \u03ba\u03b1\u03bd\u03b5\u03af\u03c2 \u03ac\u03bb\u03bb\u03bf\u03c2 \u03b4\u03b5\u03bd \u03c0\u03c1\u03cc\u03c3\u03b5\u03c7\u03b5 \u2014 \u03c4\u03bf \u03c3\u03c7\u03ad\u03b4\u03b9\u03bf \u03bc\u03b9\u03b1\u03c2 \u03c1\u03c9\u03b3\u03bc\u03ae\u03c2 \u03c3\u03c4\u03bf\u03bd \u03c4\u03bf\u03af\u03c7\u03bf, \u03c4\u03bf\u03bd \u03c4\u03c1\u03cc\u03c0\u03bf \u03c0\u03bf\u03c5 \u03ad\u03c0\u03b5\u03c6\u03c4\u03b5 \u03b7 \u03c3\u03ba\u03b9\u03ac, \u03c4\u03b7\u03bd \u03c4\u03ad\u03bb\u03b5\u03b9\u03b1 \u03b3\u03b5\u03c9\u03bc\u03b5\u03c4\u03c1\u03af\u03b1 \u03b5\u03bd\u03cc\u03c2 \u03b9\u03c3\u03c4\u03bf\u03cd \u03b1\u03c1\u03ac\u03c7\u03bd\u03b7\u03c2.\n\n\u0391\u03c5\u03c4\u03cc \u03c0\u03bf\u03c5 \u03c4\u03bf\u03c5\u03c2 \u03b5\u03bd\u03bf\u03c7\u03bb\u03bf\u03cd\u03c3\u03b5 \u03ae\u03c4\u03b1\u03bd \u03bf \u03ad\u03bd\u03b1\u03c2 \u03c4\u03bf\u03bd \u03ac\u03bb\u03bb\u03bf\u03bd. \u039f \u0391\u03c1\u03b9\u03c3\u03c4\u03bf\u03c4\u03ad\u03bb\u03b7\u03c2 \u03ad\u03b2\u03bb\u03b5\u03c0\u03b5 \u03c4\u03bf\u03bd \u0398\u03b5\u03bf\u03c4\u03cc\u03ba\u03b7 \u03c5\u03c0\u03b5\u03c1\u03b2\u03bf\u03bb\u03b9\u03ba\u03ac \u03c3\u03bf\u03b2\u03b1\u03c1\u03cc, \u03c5\u03c0\u03b5\u03c1\u03b2\u03bf\u03bb\u03b9\u03ba\u03ac \u03b1\u03bb\u03b1\u03b6\u03cc\u03bd\u03b1, \u03c5\u03c0\u03b5\u03c1\u03b2\u03bf\u03bb\u03b9\u03ba\u03ac \u03ad\u03be\u03c5\u03c0\u03bd\u03bf \u03b3\u03b9\u03b1 \u03c4\u03bf \u03ba\u03b1\u03bb\u03cc \u03c4\u03bf\u03c5. \u039f \u0398\u03b5\u03bf\u03c4\u03cc\u03ba\u03b7\u03c2 \u03ad\u03b2\u03bb\u03b5\u03c0\u03b5 \u03c4\u03bf\u03bd \u0391\u03c1\u03b9\u03c3\u03c4\u03bf\u03c4\u03ad\u03bb\u03b7 \u03b1\u03c0\u03b5\u03c1\u03af\u03c3\u03ba\u03b5\u03c0\u03c4\u03bf, \u03b8\u03bf\u03c1\u03c5\u03b2\u03ce\u03b4\u03b7 \u03ba\u03b1\u03b9 \u03ba\u03bf\u03c5\u03c1\u03b1\u03c3\u03c4\u03b9\u03ba\u03cc. \u0388\u03c4\u03c3\u03b9 \u03ba\u03c1\u03b1\u03c4\u03bf\u03cd\u03c3\u03b1\u03bd \u03b1\u03c0\u03bf\u03c3\u03c4\u03ac\u03c3\u03b5\u03b9\u03c2 \u2014 \u03b1\u03bd\u03c4\u03af\u03b8\u03b5\u03c4\u03b5\u03c2 \u03c0\u03bb\u03b5\u03c5\u03c1\u03ad\u03c2 \u03c3\u03c4\u03b7\u03bd \u03c4\u03ac\u03be\u03b7, \u03b4\u03b9\u03b1\u03c6\u03bf\u03c1\u03b5\u03c4\u03b9\u03ba\u03ac \u03c4\u03c1\u03b1\u03c0\u03ad\u03b6\u03b9\u03b1 \u03c3\u03c4\u03bf \u03b3\u03b5\u03cd\u03bc\u03b1, \u03b5\u03c5\u03b3\u03b5\u03bd\u03b9\u03ba\u03bf\u03af \u03bc\u03b5\u03bd, \u03b1\u03bb\u03bb\u03ac \u03c4\u03af\u03c0\u03bf\u03c4\u03b1 \u03c0\u03b1\u03c1\u03b1\u03c0\u03ac\u03bd\u03c9.\n\n\u039c\u03ad\u03c7\u03c1\u03b9 \u03c4\u03b7\u03bd \u03b7\u03bc\u03ad\u03c1\u03b1 \u03c4\u03b7\u03c2 \u03b5\u03ba\u03b4\u03c1\u03bf\u03bc\u03ae\u03c2 \u03c3\u03c4\u03bf \u03b4\u03ac\u03c3\u03bf\u03c2.\n\n\u0389\u03c4\u03b1\u03bd \u03ad\u03bd\u03b1 \u03c4\u03ad\u03bb\u03b5\u03b9\u03bf \u03c6\u03b8\u03b9\u03bd\u03bf\u03c0\u03c9\u03c1\u03b9\u03bd\u03cc \u03c0\u03c1\u03c9\u03af, \u03bf \u03b1\u03ad\u03c1\u03b1\u03c2 \u03b3\u03b5\u03bc\u03ac\u03c4\u03bf\u03c2 \u03bc\u03c5\u03c1\u03c9\u03b4\u03b9\u03ac \u03c0\u03b5\u03cd\u03ba\u03bf\u03c5 \u03ba\u03b1\u03b9 \u03b4\u03c1\u03bf\u03c3\u03b5\u03c1\u03ae\u03c2 \u03b3\u03b7\u03c2. \u0397 \u03c4\u03ac\u03be\u03b7 \u03c0\u03b5\u03c1\u03c0\u03b1\u03c4\u03bf\u03cd\u03c3\u03b5 \u03ad\u03bd\u03b1 \u03b5\u03bb\u03b9\u03ba\u03bf\u03b5\u03b9\u03b4\u03ad\u03c2 \u03bc\u03bf\u03bd\u03bf\u03c0\u03ac\u03c4\u03b9, \u03b5\u03bd\u03ce \u03bf\u03b9 \u03b4\u03ac\u03c3\u03ba\u03b1\u03bb\u03bf\u03b9 \u03ad\u03b4\u03b5\u03b9\u03c7\u03bd\u03b1\u03bd \u03ba\u03b1\u03c4\u03c3\u03b1\u03c1\u03af\u03b4\u03b5\u03c2, \u03bc\u03b1\u03bd\u03b9\u03c4\u03ac\u03c1\u03b9\u03b1 \u03ba\u03b1\u03b9 \u03c4\u03b1 \u03c3\u03c7\u03ae\u03bc\u03b1\u03c4\u03b1 \u03c4\u03c9\u03bd \u03c6\u03cd\u03bb\u03bb\u03c9\u03bd. \u039f \u0391\u03c1\u03b9\u03c3\u03c4\u03bf\u03c4\u03ad\u03bb\u03b7\u03c2 \u03c0\u03c1\u03bf\u03c3\u03c0\u03b1\u03b8\u03bf\u03cd\u03c3\u03b5 \u03bd\u03b1 \u03c0\u03c1\u03bf\u03c3\u03ad\u03c7\u03b5\u03b9. \u039c\u03b1 \u03c4\u03cc\u03c4\u03b5 \u03bc\u03b9\u03b1 \u03c0\u03b5\u03c4\u03b1\u03bb\u03bf\u03cd\u03b4\u03b1 \u03c0\u03c1\u03bf\u03c3\u03b3\u03b5\u03b9\u03ce\u03b8\u03b7\u03ba\u03b5 \u03c3\u03b5 \u03ad\u03bd\u03b1 \u03ba\u03bb\u03b1\u03b4\u03af \u03b1\u03ba\u03c1\u03b9\u03b2\u03ce\u03c2 \u03b4\u03af\u03c0\u03bb\u03b1 \u03c3\u03c4\u03bf \u03bc\u03bf\u03bd\u03bf\u03c0\u03ac\u03c4\u03b9 \u2014 \u03c7\u03c1\u03c5\u03c3\u03ae \u03ba\u03b1\u03b9 \u03bc\u03b1\u03cd\u03c1\u03b7, \u03bc\u03b5 \u03c6\u03c4\u03b5\u03c1\u03ac \u03c0\u03bf\u03c5 \u03ac\u03bd\u03bf\u03b9\u03b3\u03b1\u03bd \u03ba\u03b1\u03b9 \u03ad\u03ba\u03bb\u03b5\u03b9\u03bd\u03b1\u03bd \u03c3\u03b1\u03bd \u03b1\u03c1\u03b3\u03cc\u03c2 \u03c7\u03c4\u03cd\u03c0\u03bf\u03c2 \u03ba\u03b1\u03c1\u03b4\u03b9\u03ac\u03c2 \u2014 \u03ba\u03b1\u03b9 \u03c0\u03c1\u03b9\u03bd \u03c0\u03c1\u03bf\u03bb\u03ac\u03b2\u03b5\u03b9 \u03bd\u03b1 \u03c3\u03c4\u03b1\u03bc\u03b1\u03c4\u03ae\u03c3\u03b5\u03b9 \u03c4\u03bf\u03bd \u03b5\u03b1\u03c5\u03c4\u03cc \u03c4\u03bf\u03c5, \u03c4\u03b7\u03bd \u03b1\u03ba\u03bf\u03bb\u03bf\u03c5\u03b8\u03bf\u03cd\u03c3\u03b5 \u03bc\u03ad\u03c3\u03b1 \u03c3\u03c4\u03b1 \u03b4\u03ad\u03bd\u03c4\u03c1\u03b1.\n\n\u039c\u03cc\u03bd\u03bf \u03bb\u03af\u03b3\u03b1 \u03b2\u03ae\u03bc\u03b1\u03c4\u03b1 \u03b1\u03ba\u03cc\u03bc\u03b1, \u03b5\u03af\u03c0\u03b5 \u03c3\u03c4\u03bf\u03bd \u03b5\u03b1\u03c5\u03c4\u03cc \u03c4\u03bf\u03c5. \u039c\u03cc\u03bd\u03bf \u03bd\u03b1 \u03b4\u03c9 \u03c0\u03bf\u03cd \u03c0\u03b7\u03b3\u03b1\u03af\u03bd\u03b5\u03b9.\n\n\u03a3\u03c4\u03bf \u03c0\u03af\u03c3\u03c9 \u03bc\u03ad\u03c1\u03bf\u03c2 \u03c4\u03b7\u03c2 \u03bf\u03bc\u03ac\u03b4\u03b1\u03c2, \u03bf \u0398\u03b5\u03bf\u03c4\u03cc\u03ba\u03b7\u03c2 \u03b5\u03af\u03c7\u03b5 \u03b5\u03c0\u03af\u03c3\u03b7\u03c2 \u03c3\u03c4\u03b1\u03bc\u03b1\u03c4\u03ae\u03c3\u03b5\u03b9. \u039a\u03bf\u03b9\u03c4\u03bf\u03cd\u03c3\u03b5 \u03c4\u03b7 \u03c3\u03c4\u03ad\u03b3\u03b7 \u03c4\u03bf\u03c5 \u03b4\u03ac\u03c3\u03bf\u03c5\u03c2, \u03c4\u03bf\u03bd \u03c4\u03c1\u03cc\u03c0\u03bf \u03c0\u03bf\u03c5 \u03c4\u03b1 \u03ba\u03bb\u03b1\u03b4\u03b9\u03ac \u03c0\u03bb\u03ad\u03ba\u03bf\u03bd\u03c4\u03b1\u03bd \u03c3\u03b1\u03bd \u03c4\u03cc\u03be\u03b1 \u03ba\u03b1\u03b8\u03b5\u03b4\u03c1\u03b9\u03ba\u03bf\u03cd \u03bd\u03b1\u03bf\u03cd, \u03c4\u03bf\u03bd \u03c4\u03c1\u03cc\u03c0\u03bf \u03c0\u03bf\u03c5 \u03c4\u03bf \u03c6\u03c9\u03c2 \u03ad\u03c0\u03b5\u03c6\u03c4\u03b5 \u03c3\u03b5 \u03bc\u03b1\u03ba\u03c1\u03b9\u03ad\u03c2 \u03c3\u03ba\u03bf\u03bd\u03b9\u03c3\u03bc\u03ad\u03bd\u03b5\u03c2 \u03b4\u03ad\u03c3\u03bc\u03b5\u03c2. \u0388\u03b2\u03b3\u03b1\u03bb\u03b5 \u03c4\u03bf \u03c3\u03b7\u03bc\u03b5\u03b9\u03c9\u03bc\u03b1\u03c4\u03ac\u03c1\u03b9\u03cc \u03c4\u03bf\u03c5 \u03ba\u03b1\u03b9 \u03ac\u03c1\u03c7\u03b9\u03c3\u03b5 \u03bd\u03b1 \u03c3\u03c7\u03b5\u03b4\u03b9\u03ac\u03b6\u03b5\u03b9 \u2014 \u03c4\u03cc\u03c3\u03bf \u03b1\u03c0\u03bf\u03c1\u03c1\u03bf\u03c6\u03b7\u03bc\u03ad\u03bd\u03bf\u03c2 \u03c0\u03bf\u03c5 \u03b4\u03b5\u03bd \u03c0\u03c1\u03cc\u03c3\u03b5\u03be\u03b5 \u03c4\u03b9\u03c2 \u03c6\u03c9\u03bd\u03ad\u03c2 \u03c4\u03c9\u03bd \u03c3\u03c5\u03bc\u03bc\u03b1\u03b8\u03b7\u03c4\u03ce\u03bd \u03c4\u03bf\u03c5 \u03bd\u03b1 \u03be\u03b5\u03b8\u03c9\u03c1\u03b9\u03ac\u03b6\u03bf\u03c5\u03bd, \u03bc\u03ad\u03c7\u03c1\u03b9 \u03c0\u03bf\u03c5 \u03b4\u03b5\u03bd \u03ad\u03bc\u03b5\u03b9\u03bd\u03b5 \u03c4\u03af\u03c0\u03bf\u03c4\u03b1 \u03ac\u03bb\u03bb\u03bf \u03c0\u03b1\u03c1\u03ac \u03bf \u03ac\u03bd\u03b5\u03bc\u03bf\u03c2.\n\n\u038c\u03c4\u03b1\u03bd \u03bf\u03b9 \u03b4\u03ac\u03c3\u03ba\u03b1\u03bb\u03bf\u03b9 \u03c4\u03bf \u03ba\u03b1\u03c4\u03ac\u03bb\u03b1\u03b2\u03b1\u03bd, \u03bf \u03bf\u03c5\u03c1\u03b1\u03bd\u03cc\u03c2 \u03b5\u03af\u03c7\u03b5 \u03b3\u03af\u03bd\u03b5\u03b9 \u03b2\u03b1\u03b8\u03cd \u03bc\u03c0\u03bb\u03b5 \u03c4\u03bf\u03c5 \u03c3\u03bf\u03cd\u03c1\u03bf\u03c5\u03c0\u03bf\u03c5.\n\n\u0392\u03b1\u03b8\u03b9\u03ac \u03bc\u03ad\u03c3\u03b1 \u03c3\u03c4\u03bf \u03b4\u03ac\u03c3\u03bf\u03c2, \u03bf \u0391\u03c1\u03b9\u03c3\u03c4\u03bf\u03c4\u03ad\u03bb\u03b7\u03c2 \u03ba\u03b1\u03b8\u03cc\u03c4\u03b1\u03bd \u03c3\u03b5 \u03bc\u03b9\u03b1 \u03b2\u03c1\u03cd\u03b1 \u03c0\u03ad\u03c4\u03c1\u03b1. \u0397 \u03c0\u03b5\u03c4\u03b1\u03bb\u03bf\u03cd\u03b4\u03b1 \u03b5\u03af\u03c7\u03b5 \u03c7\u03b1\u03b8\u03b5\u03af. \u03a4\u03bf \u03bc\u03bf\u03bd\u03bf\u03c0\u03ac\u03c4\u03b9 \u03b4\u03b5\u03bd \u03c6\u03b1\u03b9\u03bd\u03cc\u03c4\u03b1\u03bd \u03c0\u03bf\u03c5\u03b8\u03b5\u03bd\u03ac. \u03a4\u03b1 \u03b4\u03ad\u03bd\u03c4\u03c1\u03b1 \u03ad\u03bc\u03bf\u03b9\u03b1\u03b6\u03b1\u03bd \u03af\u03b4\u03b9\u03b1 \u03b1\u03c0\u03cc \u03ba\u03ac\u03b8\u03b5 \u03ba\u03b1\u03c4\u03b5\u03cd\u03b8\u03c5\u03bd\u03c3\u03b7.\n\n\u0388\u03bd\u03b1 \u03ba\u03bb\u03b1\u03b4\u03af \u03ad\u03c3\u03c0\u03b1\u03c3\u03b5. \u0393\u03cd\u03c1\u03b9\u03c3\u03b5 \u03b1\u03c0\u03cc\u03c4\u03bf\u03bc\u03b1.\n\n\u039f \u0398\u03b5\u03bf\u03c4\u03cc\u03ba\u03b7\u03c2 \u03be\u03b5\u03c0\u03c1\u03cc\u03b2\u03b1\u03bb\u03b5 \u03c0\u03af\u03c3\u03c9 \u03b1\u03c0\u03cc \u03bc\u03b9\u03b1 \u03c6\u03b1\u03c1\u03b4\u03b9\u03ac \u03b2\u03b5\u03bb\u03b1\u03bd\u03b9\u03b4\u03b9\u03ac, \u03bc\u03b5 \u03c4\u03bf \u03c3\u03b7\u03bc\u03b5\u03b9\u03c9\u03bc\u03b1\u03c4\u03ac\u03c1\u03b9\u03bf \u03b1\u03ba\u03cc\u03bc\u03b1 \u03c3\u03c4\u03bf \u03c7\u03ad\u03c1\u03b9 \u03ba\u03b1\u03b9 \u03c4\u03b1 \u03b3\u03c5\u03b1\u03bb\u03b9\u03ac \u03bb\u03af\u03b3\u03bf \u03c3\u03c4\u03c1\u03b1\u03b2\u03ac.\n\n\u00ab\u03a9\u00bb, \u03b5\u03af\u03c0\u03b5 \u03bf \u0391\u03c1\u03b9\u03c3\u03c4\u03bf\u03c4\u03ad\u03bb\u03b7\u03c2. \u00ab\u0395\u03c3\u03cd \u03b5\u03af\u03c3\u03b1\u03b9.\u00bb\n\n\u00ab\u03a9\u00bb, \u03b5\u03af\u03c0\u03b5 \u03bf \u0398\u03b5\u03bf\u03c4\u03cc\u03ba\u03b7\u03c2. \u00ab\u039f \u03b1\u03c0\u03b5\u03c1\u03af\u03c3\u03ba\u03b5\u03c0\u03c4\u03bf\u03c2.\u00bb\n\n\u00ab\u039c\u03b5 \u03c3\u03c5\u03b3\u03c7\u03c9\u03c1\u03b5\u03af\u03c2; \u03a7\u03ac\u03b8\u03b7\u03ba\u03b5\u03c2 \u03ba\u03b9 \u03b5\u03c3\u03cd.\u00bb\n\n\u00ab\u0388\u03c7\u03c9 \u03c0\u03c1\u03bf\u03c3\u03c9\u03c1\u03b9\u03bd\u03ac \u03b1\u03c0\u03bf\u03c0\u03c1\u03bf\u03c3\u03b1\u03bd\u03b1\u03c4\u03bf\u03bb\u03b9\u03c3\u03c4\u03b5\u03af. \u03a5\u03c0\u03ac\u03c1\u03c7\u03b5\u03b9 \u03b4\u03b9\u03b1\u03c6\u03bf\u03c1\u03ac.\u00bb\n\n\u039f \u0391\u03c1\u03b9\u03c3\u03c4\u03bf\u03c4\u03ad\u03bb\u03b7\u03c2 \u03ac\u03bd\u03bf\u03b9\u03be\u03b5 \u03c4\u03bf \u03c3\u03c4\u03cc\u03bc\u03b1 \u03c4\u03bf\u03c5 \u2014 \u03ba\u03b1\u03b9 \u03bc\u03b5\u03c4\u03ac \u03c4\u03bf \u03ad\u03ba\u03bb\u03b5\u03b9\u03c3\u03b5 \u03c0\u03ac\u03bb\u03b9. \u0394\u03b5\u03bd \u03ae\u03c4\u03b1\u03bd \u03b7 \u03c3\u03c4\u03b9\u03b3\u03bc\u03ae.\n\n\u00ab\u0395\u03bd\u03c4\u03ac\u03be\u03b5\u03b9\u00bb, \u03b5\u03af\u03c0\u03b5. \u00ab\u03a0\u03c1\u03bf\u03c2 \u03c4\u03bf \u03c0\u03b1\u03c1\u03cc\u03bd, \u03b1\u03c2 \u03b2\u03bf\u03b7\u03b8\u03ae\u03c3\u03bf\u03c5\u03bc\u03b5 \u03bf \u03ad\u03bd\u03b1\u03c2 \u03c4\u03bf\u03bd \u03ac\u03bb\u03bb\u03bf\u03bd. \u039c\u03b5\u03c4\u03ac \u03c7\u03c9\u03c1\u03af\u03b6\u03bf\u03c5\u03bc\u03b5 \u03b4\u03c1\u03cc\u03bc\u03bf\u03c5\u03c2 \u03ba\u03b1\u03b9 \u03ba\u03ac\u03bd\u03bf\u03c5\u03bc\u03b5 \u03cc\u03c4\u03b9 \u03b1\u03c5\u03c4\u03cc \u03b4\u03b5\u03bd \u03c3\u03c5\u03bd\u03ad\u03b2\u03b7 \u03c0\u03bf\u03c4\u03ad. \u03a3\u03c5\u03bc\u03c6\u03c9\u03bd\u03af\u03b1;\u00bb\n\n\u039f \u0398\u03b5\u03bf\u03c4\u03cc\u03ba\u03b7\u03c2 \u03b1\u03bd\u03ad\u03b2\u03b1\u03c3\u03b5 \u03c4\u03b1 \u03b3\u03c5\u03b1\u03bb\u03b9\u03ac \u03c4\u03bf\u03c5. \u00ab\u03a3\u03c5\u03bc\u03c6\u03c9\u03bd\u03af\u03b1. \u03a4\u03b9 \u03c0\u03c1\u03bf\u03c4\u03b5\u03af\u03bd\u03b5\u03b9\u03c2;\u00bb\n\n\u00ab\u0392\u03c1\u03af\u03c3\u03ba\u03bf\u03c5\u03bc\u03b5 \u03ad\u03bd\u03b1 \u03c0\u03bf\u03c4\u03ac\u03bc\u03b9 \u03ba\u03b1\u03b9 \u03c4\u03bf \u03b1\u03ba\u03bf\u03bb\u03bf\u03c5\u03b8\u03bf\u03cd\u03bc\u03b5 \u03ba\u03b1\u03c4\u03b7\u03c6\u03bf\u03c1\u03b9\u03ba\u03ac. \u03a4\u03bf \u03bd\u03b5\u03c1\u03cc \u03c0\u03ac\u03bd\u03c4\u03b1 \u03bf\u03b4\u03b7\u03b3\u03b5\u03af \u03c3\u03c4\u03b7\u03bd \u03c0\u03cc\u03bb\u03b7.\u00bb\n\n\u00ab\u0391\u03c5\u03c4\u03cc \u03b5\u03af\u03bd\u03b1\u03b9... \u03c3\u03c4\u03b7\u03bd \u03c0\u03c1\u03b1\u03b3\u03bc\u03b1\u03c4\u03b9\u03ba\u03cc\u03c4\u03b7\u03c4\u03b1 \u03bc\u03b9\u03b1 \u03ba\u03b1\u03bb\u03ae \u03b9\u03b4\u03ad\u03b1\u00bb, \u03b5\u03af\u03c0\u03b5 \u03bf \u0398\u03b5\u03bf\u03c4\u03cc\u03ba\u03b7\u03c2, \u03bb\u03af\u03b3\u03bf \u03ad\u03ba\u03c0\u03bb\u03b7\u03ba\u03c4\u03bf\u03c2.\n\n\u00ab\u039c\u03b7\u03bd \u03b1\u03ba\u03bf\u03cd\u03c2 \u03c4\u03cc\u03c3\u03bf \u03c3\u03bf\u03ba\u03b1\u03c1\u03b9\u03c3\u03bc\u03ad\u03bd\u03bf\u03c2.\u00bb \u039f \u0391\u03c1\u03b9\u03c3\u03c4\u03bf\u03c4\u03ad\u03bb\u03b7\u03c2 \u03ad\u03b2\u03b3\u03b1\u03bb\u03b5 \u03b1\u03c0\u03cc \u03c4\u03bf \u03c3\u03b1\u03ba\u03af\u03b4\u03b9\u03cc \u03c4\u03bf\u03c5 \u03ad\u03bd\u03b1\u03bd \u03c6\u03b1\u03ba\u03cc. \u03a4\u03bf\u03bd \u03ac\u03bd\u03b1\u03c8\u03b5 \u03ba\u03b1\u03b9 \u03bc\u03b9\u03b1 \u03b6\u03b5\u03c3\u03c4\u03ae \u03b4\u03ad\u03c3\u03bc\u03b7 \u03c6\u03c9\u03c4\u03cc\u03c2 \u03ad\u03ba\u03bf\u03c8\u03b5 \u03c4\u03bf \u03c3\u03ba\u03bf\u03c4\u03ac\u03b4\u03b9.\n\n\u039f \u0398\u03b5\u03bf\u03c4\u03cc\u03ba\u03b7\u03c2 \u03c4\u03bf\u03bd \u03ba\u03bf\u03af\u03c4\u03b1\u03be\u03b5. \u00ab\u0388\u03c6\u03b5\u03c1\u03b5\u03c2 \u03c6\u03b1\u03ba\u03cc \u03c3\u03b5 \u03b5\u03ba\u03b4\u03c1\u03bf\u03bc\u03ae \u03c3\u03c4\u03bf \u03b4\u03ac\u03c3\u03bf\u03c2;\u00bb\n\n\u00ab\u03a0\u03b1\u03bd\u03c4\u03bf\u03cd \u03c0\u03b1\u03af\u03c1\u03bd\u03c9 \u03c6\u03b1\u03ba\u03cc. \u03a0\u03bf\u03c4\u03ad \u03b4\u03b5\u03bd \u03be\u03ad\u03c1\u03b5\u03b9\u03c2.\u00bb\n\n\u0393\u03b9\u03b1 \u03c0\u03c1\u03ce\u03c4\u03b7 \u03c6\u03bf\u03c1\u03ac \u03c0\u03bf\u03c5 \u03b8\u03c5\u03bc\u03cc\u03c4\u03b1\u03bd \u03ba\u03b1\u03bd\u03b5\u03af\u03c2 \u03c4\u03bf\u03c5\u03c2, \u03bf \u0398\u03b5\u03bf\u03c4\u03cc\u03ba\u03b7\u03c2 \u03c7\u03b1\u03bc\u03bf\u03b3\u03ad\u03bb\u03b1\u03c3\u03b5 \u03c3\u03b5 \u03ba\u03ac\u03c4\u03b9 \u03c0\u03bf\u03c5 \u03b5\u03af\u03c0\u03b5 \u03bf \u0391\u03c1\u03b9\u03c3\u03c4\u03bf\u03c4\u03ad\u03bb\u03b7\u03c2.\n\n\u039e\u03b5\u03ba\u03af\u03bd\u03b7\u03c3\u03b1\u03bd \u03bc\u03b1\u03b6\u03af \u2014 \u03bf \u0391\u03c1\u03b9\u03c3\u03c4\u03bf\u03c4\u03ad\u03bb\u03b7\u03c2 \u03ac\u03bd\u03bf\u03b9\u03b3\u03b5 \u03c4\u03bf\u03bd \u03b4\u03c1\u03cc\u03bc\u03bf \u03bc\u03b5 \u03c4\u03bf\u03bd \u03c6\u03b1\u03ba\u03cc, \u03bf \u0398\u03b5\u03bf\u03c4\u03cc\u03ba\u03b7\u03c2 \u03c0\u03bb\u03bf\u03b7\u03b3\u03bf\u03cd\u03c3\u03b5 \u03b1\u03c0\u03cc \u03c4\u03bf\u03bd \u03c7\u03ac\u03c1\u03c4\u03b7 \u03c0\u03bf\u03c5 \u03b5\u03af\u03c7\u03b5 \u03b1\u03c0\u03bf\u03bc\u03bd\u03b7\u03bc\u03bf\u03bd\u03b5\u03cd\u03c3\u03b5\u03b9 \u03c3\u03c4\u03bf \u03bb\u03b5\u03c9\u03c6\u03bf\u03c1\u03b5\u03af\u03bf. \u03a4\u03bf \u03b4\u03ac\u03c3\u03bf\u03c2 \u03c4\u03b7 \u03bd\u03cd\u03c7\u03c4\u03b1 \u03ae\u03c4\u03b1\u03bd \u03b3\u03b5\u03bc\u03ac\u03c4\u03bf \u03ae\u03c7\u03bf\u03c5\u03c2, \u03ba\u03b1\u03b9 \u03ba\u03b1\u03bd\u03b5\u03af\u03c2 \u03b4\u03b5\u03bd \u03b5\u03af\u03c0\u03b5 \u03c0\u03c9\u03c2 \u03c6\u03bf\u03b2\u03cc\u03c4\u03b1\u03bd. \u0391\u03bb\u03bb\u03ac \u03bc\u03b5 \u03ba\u03ac\u03b8\u03b5 \u03b2\u03ae\u03bc\u03b1 \u03c0\u03b5\u03c1\u03c0\u03b1\u03c4\u03bf\u03cd\u03c3\u03b1\u03bd \u03bb\u03af\u03b3\u03bf \u03c0\u03b9\u03bf \u03ba\u03bf\u03bd\u03c4\u03ac \u03bf \u03ad\u03bd\u03b1\u03c2 \u03c3\u03c4\u03bf\u03bd \u03ac\u03bb\u03bb\u03bf\u03bd.\n\n\u039b\u03af\u03b3\u03b7 \u03ce\u03c1\u03b1 \u03b1\u03c1\u03b3\u03cc\u03c4\u03b5\u03c1\u03b1 \u03b2\u03c1\u03ae\u03ba\u03b1\u03bd \u03c4\u03bf \u03c0\u03bf\u03c4\u03ac\u03bc\u03b9, \u03b1\u03ba\u03c1\u03b9\u03b2\u03ce\u03c2 \u03b5\u03ba\u03b5\u03af \u03c0\u03bf\u03c5 \u03c4\u03bf \u03b5\u03af\u03c7\u03b5 \u03c0\u03c1\u03bf\u03b2\u03bb\u03ad\u03c8\u03b5\u03b9 \u03bf \u0398\u03b5\u03bf\u03c4\u03cc\u03ba\u03b7\u03c2. \u039a\u03ac\u03b8\u03b9\u03c3\u03b1\u03bd \u03c3\u03c4\u03b7\u03bd \u03cc\u03c7\u03b8\u03b7 \u03bd\u03b1 \u03be\u03b5\u03ba\u03bf\u03c5\u03c1\u03b1\u03c3\u03c4\u03bf\u03cd\u03bd.\n\n\u00ab\u03a0\u03b5\u03b9\u03bd\u03ac\u03c9\u00bb, \u03c0\u03b1\u03c1\u03b1\u03b4\u03ad\u03c7\u03c4\u03b7\u03ba\u03b5 \u03bf \u0391\u03c1\u03b9\u03c3\u03c4\u03bf\u03c4\u03ad\u03bb\u03b7\u03c2.\n\n\u039f \u0398\u03b5\u03bf\u03c4\u03cc\u03ba\u03b7\u03c2 \u03ac\u03bd\u03bf\u03b9\u03be\u03b5 \u03c4\u03b7\u03bd \u03c4\u03c3\u03ac\u03bd\u03c4\u03b1 \u03c4\u03bf\u03c5 \u03ba\u03b1\u03b9 \u03ad\u03b2\u03b3\u03b1\u03bb\u03b5 \u03b4\u03cd\u03bf \u03bc\u03c0\u03ac\u03c1\u03b5\u03c2 \u03b4\u03b7\u03bc\u03b7\u03c4\u03c1\u03b9\u03b1\u03ba\u03ce\u03bd, \u03ad\u03bd\u03b1 \u03bc\u03ae\u03bb\u03bf \u03ba\u03b1\u03b9 \u03ad\u03bd\u03b1 \u03c3\u03b1\u03ba\u03bf\u03c5\u03bb\u03ac\u03ba\u03b9 \u03b1\u03c0\u03bf\u03be\u03b7\u03c1\u03b1\u03bc\u03ad\u03bd\u03b1 \u03c3\u03cd\u03ba\u03b1. \u0386\u03c0\u03bb\u03c9\u03c3\u03b5 \u03c4\u03b7 \u03bc\u03b9\u03c3\u03ae \u03bc\u03b5\u03c1\u03af\u03b4\u03b1 \u03c7\u03c9\u03c1\u03af\u03c2 \u03bd\u03b1 \u03c0\u03b5\u03b9 \u03bb\u03ad\u03be\u03b7.\n\n\u039f \u0391\u03c1\u03b9\u03c3\u03c4\u03bf\u03c4\u03ad\u03bb\u03b7\u03c2 \u03c4\u03bf\u03bd \u03ba\u03bf\u03af\u03c4\u03b1\u03be\u03b5. \u00ab\u0388\u03c6\u03b5\u03c1\u03b5\u03c2 \u03b5\u03c0\u03b9\u03c0\u03bb\u03ad\u03bf\u03bd \u03c6\u03b1\u03b3\u03b7\u03c4\u03cc;\u00bb\n\n\u00ab\u03a0\u03ac\u03bd\u03c4\u03b1 \u03c0\u03b1\u03af\u03c1\u03bd\u03c9 \u03b5\u03c0\u03b9\u03c0\u03bb\u03ad\u03bf\u03bd. \u0393\u03b9\u03b1 \u03ba\u03ac\u03b8\u03b5 \u03b5\u03bd\u03b4\u03b5\u03c7\u03cc\u03bc\u03b5\u03bd\u03bf.\u00bb\n\n\u039f \u0391\u03c1\u03b9\u03c3\u03c4\u03bf\u03c4\u03ad\u03bb\u03b7\u03c2 \u03b3\u03ad\u03bb\u03b1\u03c3\u03b5 \u2014 \u03ad\u03bd\u03b1 \u03b1\u03bb\u03b7\u03b8\u03b9\u03bd\u03cc, \u03b6\u03b5\u03c3\u03c4\u03cc \u03b3\u03ad\u03bb\u03b9\u03bf. \u00ab\u0395\u03af\u03bc\u03b1\u03c3\u03c4\u03b5 \u03af\u03b4\u03b9\u03bf\u03b9, \u03be\u03ad\u03c1\u03b5\u03b9\u03c2. \u0395\u03c3\u03cd \u03c3\u03ba\u03ad\u03c6\u03c4\u03b5\u03c3\u03b1\u03b9 \u03bc\u03c0\u03c1\u03bf\u03c3\u03c4\u03ac, \u03b5\u03b3\u03ce \u03b4\u03c1\u03c9 \u03b3\u03c1\u03ae\u03b3\u03bf\u03c1\u03b1. \u03a4\u03bf \u03af\u03b4\u03b9\u03bf \u03c0\u03c1\u03ac\u03b3\u03bc\u03b1, \u03c3\u03c4\u03b7\u03bd \u03bf\u03c5\u03c3\u03af\u03b1. \u0391\u03c0\u03bb\u03ce\u03c2 \u03c3\u03b5 \u03b4\u03b9\u03b1\u03c6\u03bf\u03c1\u03b5\u03c4\u03b9\u03ba\u03ad\u03c2 \u03ba\u03b1\u03c4\u03b5\u03c5\u03b8\u03cd\u03bd\u03c3\u03b5\u03b9\u03c2.\u00bb\n\n\u039f \u0398\u03b5\u03bf\u03c4\u03cc\u03ba\u03b7\u03c2 \u03c4\u03bf \u03c3\u03ba\u03ad\u03c6\u03c4\u03b7\u03ba\u03b5. \u00ab\u03a5\u03c0\u03bf\u03b8\u03ad\u03c4\u03c9\u00bb, \u03b5\u03af\u03c0\u03b5 \u03ae\u03c3\u03c5\u03c7\u03b1.\n\n\u039a\u03ac\u03b8\u03b9\u03c3\u03b1\u03bd \u03b4\u03af\u03c0\u03bb\u03b1 \u03c3\u03c4\u03bf \u03c0\u03bf\u03c4\u03ac\u03bc\u03b9 \u03ba\u03b1\u03b9 \u03ad\u03c6\u03b1\u03b3\u03b1\u03bd, \u03ba\u03b1\u03b9 \u03b3\u03b9\u03b1 \u03c0\u03c1\u03ce\u03c4\u03b7 \u03c6\u03bf\u03c1\u03ac \u03bc\u03af\u03bb\u03b7\u03c3\u03b1\u03bd \u03b1\u03bb\u03b7\u03b8\u03b9\u03bd\u03ac \u2014 \u03b3\u03b9\u03b1 \u03c4\u03b1 \u03ac\u03c3\u03c4\u03c1\u03b1 \u03c0\u03ac\u03bd\u03c9 \u03c4\u03bf\u03c5\u03c2, \u03b3\u03b9\u03b1 \u03c4\u03bf \u03b1\u03bd \u03bf\u03b9 \u03c0\u03b5\u03c4\u03b1\u03bb\u03bf\u03cd\u03b4\u03b5\u03c2 \u03b8\u03c5\u03bc\u03bf\u03cd\u03bd\u03c4\u03b1\u03b9 \u03c4\u03b7 \u03b6\u03c9\u03ae \u03c4\u03bf\u03c5\u03c2 \u03c9\u03c2 \u03ba\u03ac\u03bc\u03c0\u03b9\u03b5\u03c2, \u03b3\u03b9\u03b1 \u03c4\u03bf \u03b3\u03b9\u03b1\u03c4\u03af \u03c4\u03b1 \u03c0\u03bf\u03c4\u03ac\u03bc\u03b9\u03b1 \u03ba\u03c5\u03c1\u03c4\u03ce\u03bd\u03bf\u03c5\u03bd \u03c0\u03ac\u03bd\u03c4\u03b1 \u03bc\u03b5 \u03c4\u03bf\u03bd \u03c4\u03c1\u03cc\u03c0\u03bf \u03c0\u03bf\u03c5 \u03ba\u03c5\u03c1\u03c4\u03ce\u03bd\u03bf\u03c5\u03bd.\n\n\u039c\u03b9\u03bb\u03bf\u03cd\u03c3\u03b1\u03bd \u03b1\u03ba\u03cc\u03bc\u03b1 \u03cc\u03c4\u03b1\u03bd \u03bf \u03ba\u03cd\u03c1\u03b9\u03bf\u03c2 \u039d\u03b9\u03ba\u03cc\u03bb\u03b1\u03c2 \u03c4\u03bf\u03c5\u03c2 \u03b2\u03c1\u03ae\u03ba\u03b5, \u03bc\u03b5 \u03c4\u03bf\u03bd \u03c6\u03b1\u03ba\u03cc \u03c4\u03bf\u03c5 \u03bd\u03b1 \u03b1\u03b9\u03c9\u03c1\u03b5\u03af\u03c4\u03b1\u03b9 \u03bc\u03ad\u03c3\u03b1 \u03c3\u03c4\u03b1 \u03b4\u03ad\u03bd\u03c4\u03c1\u03b1 \u03ba\u03b1\u03b9 \u03c4\u03b7 \u03c6\u03c9\u03bd\u03ae \u03c4\u03bf\u03c5 \u03b2\u03c1\u03b1\u03c7\u03bd\u03ae \u03b1\u03c0\u03cc \u03c4\u03bf \u03bd\u03b1 \u03c6\u03c9\u03bd\u03ac\u03b6\u03b5\u03b9 \u03c4\u03b1 \u03bf\u03bd\u03cc\u03bc\u03b1\u03c4\u03ac \u03c4\u03bf\u03c5\u03c2.\n\n\u0391\u03ba\u03bf\u03bb\u03bf\u03cd\u03b8\u03b7\u03c3\u03b1\u03bd \u03b1\u03b3\u03ba\u03b1\u03bb\u03b9\u03ad\u03c2 \u03ba\u03b1\u03b9 \u03b4\u03ac\u03ba\u03c1\u03c5\u03b1 \u03ba\u03b1\u03b9, \u03bd\u03b1\u03b9, \u03ba\u03ac\u03c0\u03bf\u03b9\u03bf\u03c2 \u03b3\u03bf\u03bd\u03b9\u03ba\u03cc\u03c2 \u03b1\u03c0\u03bf\u03ba\u03bb\u03b5\u03b9\u03c3\u03bc\u03cc\u03c2. \u0391\u03bb\u03bb\u03ac \u03bf \u0391\u03c1\u03b9\u03c3\u03c4\u03bf\u03c4\u03ad\u03bb\u03b7\u03c2 \u03ba\u03b1\u03b9 \u03bf \u0398\u03b5\u03bf\u03c4\u03cc\u03ba\u03b7\u03c2 \u03b4\u03b5\u03bd \u03ad\u03bd\u03bf\u03b9\u03b1\u03b6\u03b5 \u03ba\u03b1\u03b9 \u03c0\u03bf\u03bb\u03cd.\n\n\u0393\u03b9\u03b1\u03c4\u03af \u03ba\u03ac\u03c4\u03b9 \u03b5\u03af\u03c7\u03b5 \u03b1\u03bb\u03bb\u03ac\u03be\u03b5\u03b9 \u03b5\u03ba\u03b5\u03af\u03bd\u03b7 \u03c4\u03b7 \u03bd\u03cd\u03c7\u03c4\u03b1 \u03c3\u03c4\u03bf \u03b4\u03ac\u03c3\u03bf\u03c2.\n\n\u039c\u03b5\u03c4\u03ac \u03b1\u03c0\u03cc \u03b5\u03ba\u03b5\u03af\u03bd\u03b7 \u03c4\u03b7 \u03bd\u03cd\u03c7\u03c4\u03b1, \u03ac\u03c1\u03c7\u03b9\u03c3\u03b1\u03bd \u03bd\u03b1 \u03ba\u03ac\u03b8\u03bf\u03bd\u03c4\u03b1\u03b9 \u03c3\u03c4\u03bf \u03af\u03b4\u03b9\u03bf \u03c4\u03c1\u03b1\u03c0\u03ad\u03b6\u03b9 \u03c3\u03c4\u03bf \u03b3\u03b5\u03cd\u03bc\u03b1. \u039c\u03b5\u03c4\u03ac \u03bd\u03b1 \u03b3\u03c5\u03c1\u03af\u03b6\u03bf\u03c5\u03bd \u03c3\u03c0\u03af\u03c4\u03b9 \u03bc\u03b1\u03b6\u03af. \u039f \u0391\u03c1\u03b9\u03c3\u03c4\u03bf\u03c4\u03ad\u03bb\u03b7\u03c2 \u03c4\u03c1\u03b1\u03b2\u03bf\u03cd\u03c3\u03b5 \u03c4\u03bf\u03bd \u0398\u03b5\u03bf\u03c4\u03cc\u03ba\u03b7 \u03c3\u03b5 \u03c0\u03b5\u03c1\u03b9\u03c0\u03ad\u03c4\u03b5\u03b9\u03b5\u03c2 \u03c0\u03bf\u03c5 \u03b4\u03b5\u03bd \u03b8\u03b1 \u03c4\u03bf\u03bb\u03bc\u03bf\u03cd\u03c3\u03b5 \u03c0\u03bf\u03c4\u03ad \u03bc\u03cc\u03bd\u03bf\u03c2 \u03c4\u03bf\u03c5. \u039a\u03b1\u03b9 \u03bf \u0398\u03b5\u03bf\u03c4\u03cc\u03ba\u03b7\u03c2 \u03c6\u03c1\u03cc\u03bd\u03c4\u03b9\u03b6\u03b5 \u03ae\u03c3\u03c5\u03c7\u03b1 \u03bd\u03b1 \u03bc\u03b7\u03bd \u03ba\u03b1\u03c4\u03b1\u03bb\u03ae\u03b3\u03bf\u03c5\u03bd \u03c3\u03b5 \u03ba\u03b1\u03c4\u03b1\u03c3\u03c4\u03c1\u03bf\u03c6\u03ae \u03b5\u03ba\u03b5\u03af\u03bd\u03b5\u03c2 \u03bf\u03b9 \u03c0\u03b5\u03c1\u03b9\u03c0\u03ad\u03c4\u03b5\u03b9\u03b5\u03c2.\n\n\u039f \u0398\u03b5\u03bf\u03c4\u03cc\u03ba\u03b7\u03c2 \u03ad\u03b3\u03b9\u03bd\u03b5 \u03bf \u03c3\u03bf\u03b2\u03b1\u03c1\u03cc\u03c2 \u2014 \u03c0\u03ac\u03bd\u03c4\u03b1 \u03ad\u03bd\u03b1 \u03b2\u03ae\u03bc\u03b1 \u03bc\u03c0\u03c1\u03bf\u03c3\u03c4\u03ac, \u03c0\u03ac\u03bd\u03c4\u03b1 \u03ad\u03c4\u03bf\u03b9\u03bc\u03bf\u03c2 \u03bc\u03b5 \u03ad\u03bd\u03b1 \u03c3\u03c7\u03ad\u03b4\u03b9\u03bf, \u03bc\u03b9\u03b1 \u03bb\u03cd\u03c3\u03b7, \u03ba\u03b1\u03b9 \u03ad\u03bd\u03b1 \u03c3\u03bd\u03b1\u03ba.\n\n\u039a\u03b1\u03b9 \u03bf \u0391\u03c1\u03b9\u03c3\u03c4\u03bf\u03c4\u03ad\u03bb\u03b7\u03c2 \u03ad\u03b3\u03b9\u03bd\u03b5 \u03b7 \u03c3\u03c0\u03af\u03b8\u03b1 \u03c0\u03bf\u03c5 \u03ad\u03b2\u03b3\u03b1\u03b6\u03b5 \u03c4\u03bf\u03bd \u0398\u03b5\u03bf\u03c4\u03cc\u03ba\u03b7 \u03b1\u03c0\u03cc \u03c4\u03bf \u03ba\u03b5\u03c6\u03ac\u03bb\u03b9 \u03c4\u03bf\u03c5 \u03ba\u03b1\u03b9 \u03c4\u03bf\u03bd \u03ad\u03c6\u03b5\u03c1\u03bd\u03b5 \u03c3\u03c4\u03bf\u03bd \u03ba\u03cc\u03c3\u03bc\u03bf \u2014 \u03c0\u03b9\u03bf \u03b4\u03c5\u03bd\u03b1\u03c4\u03cc, \u03c0\u03b9\u03bf \u03c4\u03bf\u03bb\u03bc\u03b7\u03c1\u03cc, \u03c0\u03b9\u03bf \u03b6\u03c9\u03bd\u03c4\u03b1\u03bd\u03cc \u03b1\u03c0\u03cc \u03cc,\u03c4\u03b9 \u03ae\u03c4\u03b1\u03bd \u03bc\u03cc\u03bd\u03bf\u03c2 \u03c4\u03bf\u03c5 \u03c0\u03bf\u03c4\u03ad.\n\n\u0389\u03c4\u03b1\u03bd \u03c4\u03b5\u03bb\u03b5\u03af\u03c9\u03c2 \u03b4\u03b9\u03b1\u03c6\u03bf\u03c1\u03b5\u03c4\u03b9\u03ba\u03bf\u03af. \u0391\u03c5\u03c4\u03ae \u03ae\u03c4\u03b1\u03bd \u03b7 \u03bf\u03c5\u03c3\u03af\u03b1.\n\n\u039a\u03b1\u03b9 \u03b1\u03c0\u03cc \u03b5\u03ba\u03b5\u03af\u03bd\u03b7 \u03c4\u03b7 \u03bd\u03cd\u03c7\u03c4\u03b1 \u03c3\u03c4\u03bf \u03b4\u03ac\u03c3\u03bf\u03c2, \u03ad\u03b3\u03b9\u03bd\u03b1\u03bd \u03bf\u03b9 \u03ba\u03b1\u03bb\u03cd\u03c4\u03b5\u03c1\u03bf\u03b9 \u03c6\u03af\u03bb\u03bf\u03b9 \u03c3\u03c4\u03bf\u03bd \u03ba\u03cc\u03c3\u03bc\u03bf.\n\n\u03a4\u03ad\u03bb\u03bf\u03c2." }
  },
  2: {
    en: { title: "Rillas the Gorilla", text: "Rillas the Gorilla\n\nOnce upon a time, there were Theotokis and Aristotelis.\n\nTheotokis called Aristotelis on the phone and said: \"Hey, do you want to go to the zoo?\"\n\n\"What would I do at the zoo?\"\n\n\"Come on! There are animals there — it'll be great!\"\n\n\"Alright, alright.\"\n\nThey jumped on their four-wheel dirt bikes — VROOM VROOM VROOM! — and zoomed off to the zoo.\n\nThey looked at the lions, the turtles, the snakes. They walked around and saw everything.\n\nThen, they passed a cage with a single gorilla sitting alone. All by himself.\n\nAs they walked past, they heard: \"Psssst! Hey! Over here!\"\n\n\"Did you hear something?\"\n\n\"I heard... something. I don't know...\"\n\n\"Hey — turn around!\"\n\nThey turned around and stared at the gorilla. The gorilla was staring right back at them.\n\n\"Wait — are YOU talking to us?!\"\n\n\"Yes, I'm talking to you! Did you not know I can talk? I've been listening to humans for years — I learned. My name is Rillas the Gorilla!\"\n\nThe two boys stood there with their mouths wide open.\n\n\"I'm Theotokis, and this is my best friend Aristotelis. How can we help you, Rillas?\"\n\n\"Boys, I've been trapped in here for so long. I'm not happy. I want to go to the jungle. Can you help me?\"\n\n\"We don't know... do you have a plan?\"\n\n\"I chose you two because you seem like good kids. Will you be my friends?\"\n\nTheotokis and Aristotelis stepped aside and whispered to each other.\n\n\"We should help him! Let's help him!\"\n\nThey turned back. \"Okay Rillas — do you have a plan?\"\n\n\"Yes! Listen carefully. Every Friday night, there's a guard who is very bad at his job — he falls asleep all night long! If you can sneak over and grab the keys, you can open my cage. But the cameras — I'll cause a panic with the other gorillas as a distraction, and while everyone is running around, you grab the keys and let me out.\"\n\n\"Yes, yes! But not this Friday — next week. We'll come back first to watch the zoo and map everything out, then we'll tell you we're ready.\"\n\n\"Perfect.\"\n\nSo Theotokis and Aristotelis made their plan. They had to find the sleepy guard, and find a path where the cameras couldn't see them.\n\nThe following Friday they spotted the guard — just sitting there, looking left, looking right, barely staying awake.\n\nOn Saturday they found all the camera blind spots and mapped a route no camera could catch.\n\n\"Alright — and we wear our caps to hide our faces!\"\n\nThe week passed. Friday arrived. Just before the zoo closed, they saw the guard was already nodding off. They had one hour to pull this off. Caps on, they slipped inside.\n\nThe guard was slumped on his bench, fast asleep.\n\nThey crept silently along their mapped route and grabbed the keys from the guard's belt.\n\n\"Okay Rillas — NOW! Cause the panic!\"\n\n\"Got it!\"\n\nRillas ran over to the other gorillas and said something to them — and it started. CHAOS! Gorillas everywhere! The guards were running around, throwing bananas trying to calm the gorillas down.\n\nTheotokis and Aristotelis sprinted to Rillas's cage and unlocked it.\n\n\"Quick, quick! RUN! Get out before they catch you!\"\n\n\"But where do I go?!\"\n\n\"OUT of the zoo — climb a tree!\"\n\nRillas burst out of the cage and scrambled up a tree just outside the zoo walls. The boys ran out after him — and that's when they realised something was very wrong.\n\nThe whole street was blocked. Police cars everywhere.\n\nSomeone had already noticed a gorilla was missing.\n\nThen they heard it — a helicopter overhead.\n\n\"Oh no,\" whispered Theotokis. \"Are we going to jail?!\"\n\n\"Relax — we wait until the police leave.\"\n\nThey crept under Rillas's tree and whispered up at him.\n\n\"Rillas! Stay up there — stay still! We'll come back for you when it's safe!\"\n\n\"Okay, okay.\"\n\nThey waited. And waited. The whole night passed.\n\nFinally, as dawn broke, the police packed up and left. They said they'd come back in the morning.\n\nNow was their chance.\n\nThey took Rillas to his new home — a tall tree deep in a quiet, hidden spot where no car could ever reach. It was perfect.\n\nThey sat together and ate bananas.\n\nAnd from that day on, the three of them became the best of friends. They went on many adventures together — and every one of them is another story.\n\nThe End." },
    gr: { title: "Ρίλλας ο Γορίλλας (Β)", text: "Ρίλλας ο Γορίλλας\n\nΜια φορά κι έναν καιρό, ήταν ο Θεοτόκης κι ο Αριστοτέλης.\n\nΠαίρνει ο Θεοτόκης τον Αριστοτέλη τηλέφωνο και του λέει: «Ρε, θέλεις να πας στο ζωολογικό κήπο;»\n\n«Μα τι θα κάνω εγώ στο ζωολογικό κήπο, ρε;»\n\n«Άσε τα! Ρε φίλε, είναι ζώα εκεί — θα περάσουμε τέλεια!»\n\n«Εντάξει, εντάξει.»\n\nΒγήκαν, ανέβηκαν στις τετράτροχες μηχανές τους — ΒΡΟΥΜ ΒΡΟΥΜ ΒΡΟΥΜ! — και πήγαν στο ζωολογικό κήπο. Περνούσαν από εδώ, περνούσαν από εκεί. Είδαν τα λιοντάρια, είδαν τις χελώνες, είδαν τα φίδια.\n\nΚάποια στιγμή, είδαν έναν γορίλλα που ήταν μόνος του. Ναι — ήταν εντελώς μόνος στο κλουβί. Και καθώς περνούσαν, άκουσαν:\n\n«Ψτ! Ψτ! Ρε!»\n\n«Ακούς κάτι;»\n\n«Ακούω κάτι... δεν ξέρω...»\n\n«Ρε, γυρίστε πίσω!»\n\nΓύρισαν πίσω. Βλέπουν τον γορίλλα να τους μιλά. Απίστευτο! Έπαθαν πλάκα.\n\n«Μα εσύ μας μιλάς;»\n\n«Εγώ σας μιλάω! Δεν το ξέρατε ότι μπορώ να μιλάω; Έχω χρόνια που ακούω τους ανθρώπους — έμαθα. Το όνομά μου είναι Ρίλλας ο Γορίλλας!»\n\n«Χαίρομαι! Εγώ είμαι ο Θεοτόκης, και ο καλύτερός μου φίλος ο Αριστοτέλης. Πώς μπορούμε να σε βοηθήσουμε, Ρίλλα;»\n\n«Ρε παιδιά, είμαι εγκλωβισμένος εδώ μέσα εδώ και τόσον καιρό. Δεν είμαι ευτυχισμένος. Θέλω να πάω στη ζούγκλα. Μπορείτε να με βοηθήσετε;»\n\n«Δεν ξέρουμε... Έχεις κάποιο σχέδιο;»\n\n«Γιατί εσάς διάλεξα; Επειδή φαίνεστε πολύ καλά παιδιά και σκέφτηκα ότι μπορείτε να με βοηθήσετε. Θέλετε να γίνουμε φίλοι;»\n\nΈνα λεπτό — ξεκίνησαν να συζητούν μεταξύ τους ο Θεοτόκης κι ο Αριστοτέλης.\n\n«Να τον βοηθήσουμε, να τον βοηθήσουμε! Πάμε πίσω!»\n\n«Έλα, Ρίλλα — έχεις κάποιο σχέδιο;»\n\n«Ναι! Ακούστε με. Κάθε Παρασκευή βράδυ, υπάρχει ένας φρουρός που δεν είναι καλός στη δουλειά του — κοιμάται όλη τη νύχτα! Αν μπορείτε να πάτε να πάρετε τα κλειδιά, μπορείτε να ανοίξετε το κλουβί μου. Αλλά οι κάμερες; Θα κάνω εγώ πανικό με τους άλλους γορίλλες για αντιπερισπασμό, κι εσείς πάρτε τα κλειδιά και ελευθερώστε με.»\n\n«Ναι, ναι! Εντάξει — αλλά όχι αυτή την Παρασκευή. Την επόμενη, θα έρθουμε πρώτα να παρακολουθήσουμε και μετά σου λέμε.»\n\n«Εντάξει.»\n\nΈτσι, κατέστρωσαν το σχέδιο ο Θεοτόκης κι ο Αριστοτέλης. Έπρεπε να εντοπίσουν τον φρουρό που κοιμάται. Και να βρουν μια διαδρομή που οι κάμερες δεν μπορούσαν να τους πιάσουν.\n\nΤην Παρασκευή βρήκαν τον φρουρό — εκεί κάθεται, κοιτά εδώ, κοιτά εκεί, νυστάζει. Δεν ήταν καθόλου καλός στη δουλειά του.\n\nΤο Σάββατο βρήκαν όλες τις κάμερες και χάραξαν μια διαδρομή που καμία κάμερα δεν μπορούσε να τους δει.\n\n«Εντάξει — και να βάλουμε τα καπέλα μας για να κρύψουμε τα πρόσωπά μας!»\n\nΠέρασε η εβδομάδα. Ήρθε η Παρασκευή. Λίγο πριν κλείσει ο ζωολογικός κήπος, είδαν ότι ο φρουρός ήδη νύσταζε. Είχαν μία ώρα για να τα καταφέρουν. Έβαλαν τα καπέλα τους και μπήκαν μέσα.\n\nΟ φρουρός κοιμόταν βαθιά στον πάγκο του.\n\nΠροχώρησαν αθόρυβα στη διαδρομή που είχαν χαρτογραφήσει και πήραν τα κλειδιά από τη ζώνη του φρουρού.\n\n«Άντε, Ρίλλα! Τώρα κάνε τον πανικό!»\n\n«Εντάξει!»\n\nΠήγε, πλησίασε τους άλλους γορίλλες, τους ψιθύρισε κάτι — και ξεκίνησε! Χάος! Γορίλλες παντού! Οι φρουροί έτρεχαν πανικόβλητοι πετώντας μπανάνες για να ηρεμήσουν τα ζώα.\n\nΈτρεξαν ο Θεοτόκης κι ο Αριστοτέλης, άνοιξαν το κλουβί.\n\n«Γρήγορα, γρήγορα! Φύγε! Τρέξε πριν σε πιάσουν!»\n\n«Μα πού να πάω;»\n\n«Έξω από τον ζωολογικό κήπο — σκαρφάλωσε σε ένα δέντρο!»\n\nΦεύγει ο Ρίλλας έξω και σκαρφαλώνει σε ένα δέντρο. Φεύγουν κι αυτοί — ο Θεοτόκης κι ο Αριστοτέλης έξω — και τότε βλέπουν ότι κάτι πάει πολύ στραβά!\n\nΟλόκληρος ο δρόμος είχε κλείσει. Αστυνομικά αυτοκίνητα παντού.\n\nΚάποιος είχε ήδη πάρει χαμπάρι ότι λείπει ένας γορίλλας. Και πάνω από τα κεφάλια τους — ελικόπτερο!\n\n«Θεέ μου!» λέει ο Θεοτόκης. «Τώρα τι κάνουμε; Θα πάμε φυλακή;»\n\n«Ηρέμησε — περιμένουμε να φύγει η αστυνομία.»\n\nΠήγαν κάτω από το δέντρο και φώναξαν χαμηλόφωνα:\n\n«Ρίλλα! Ρίλλα!»\n\n«Μείνε εκεί που είσαι! Θα έρθουμε να σε πάρουμε όταν φύγει η αστυνομία!»\n\n«Εντάξει.»\n\nΠερίμεναν. Και περίμεναν. Πέρασε όλη η νύχτα. Τελικά, καθώς ξημέρωνε, η αστυνομία μάζεψε τα πράγματά της κι έφυγε — είπαν ότι θα επέστρεφαν το πρωί.\n\nΉρθε η ώρα τους.\n\nΠήγαν τον Ρίλλα στο νέο του σπίτι — ένα ψηλό δέντρο βαθιά σε ένα ήσυχο, κρυφό μέρος όπου κανένα αυτοκίνητο δεν μπορούσε να φτάσει. Ήταν τέλειο.\n\nΚάθισαν μαζί και έφαγαν μπανάνες.\n\nΚι από εκείνη τη μέρα, οι τρεις τους έγιναν οι καλύτεροι φίλοι. Πήγαιναν μαζί σε πολλές περιπέτειες — και η κάθε μια είναι μια άλλη ιστορία.\n\nΤέλος." }
  }
  ,
  3: {
    en: { title: "Rillas the Wrestler", text: "Rillas the Wrestler\n\nTheotokis and Aristotelis found out that ACW wrestling was coming to Nicosia!\n\n\"I want to go!\" said Aristotelis.\n\n\"No way,\" said Theotokis. \"I like books. Let's do something else.\"\n\n\"Come on, you're going to love it! They don't actually hit each other — it's a show! A great show! Please, do me the favour.\"\n\nFine, he was convinced.\n\n\"Should we bring Rillas too?\" said Aristotelis.\n\n\"Man, how are we going to bring Rillas? He's a gorilla! How are we going to get him into a wrestling match?\"\n\n\"Leave it to me, buddy. Let's go ask him.\"\n\nThey hopped on their quad bikes and rode all the way through the jungle. They arrived at Rillas's house and shouted up: \"Rillas! Rillas, come downstairs!\"\n\nRillas was half asleep. \"What's going on? What do you want?\"\n\n\"Do you want to go to wrestling on Sunday?\"\n\n\"But... will there be people there?\"\n\n\"Yes!\"\n\n\"And... can I come too?\"\n\n\"Come on, buddy, don't worry. We'll sort it out. We'll come pick you up next Sunday, alright?\"\n\nWhen Sunday arrived, Aristotelis said: \"Come on, Rillas, put these clothes on. You're going to dress up as a wrestler.\"\n\n\"Alright. But guys — will there be bananas? Otherwise I'm not coming.\"\n\n\"Yes, yes, lots of bananas! Don't worry.\"\n\n\"Alright then!\"\n\nThey rode their quad bikes to the ACW arena. At the entrance, Aristotelis showed his ticket — in he went. Theotokis showed his ticket — in he went. Rillas went to walk in.\n\n\"Hold it!\" said the doorman. \"Only wrestlers in boots are allowed in here.\"\n\nRillas looked at him. \"Does Nicosia need a wrestler? I am a wrestler! I don't need boots.\"\n\n\"And... will there be bananas?\" Rillas asked.\n\n\"The winner gets whatever he wants!\"\n\n\"Oh,\" said Rillas. \"Good idea. Alright then!\"\n\nInside the arena, Aristotelis and Theotokis sat down and waited.\n\n\"Where is Rillas? What if they figure out he's a gorilla?\"\n\n\"I don't know... Come on, sit down and let's watch the show.\"\n\nThe show began. The fighters wrestled, the crowd cheered. Then the announcer said:\n\n\"Ladies and gentlemen! Today we have a brand new wrestler. He is... Rillas the Gorilla!\"\n\nTheotokis and Aristotelis looked at each other. \"Did you hear that? There must be another wrestler called Rillas! What a coincidence!\"\n\n\"Ladies and gentlemen! In the right corner, Polydefkis the Fox! In the left corner, Rillas the Gorilla! Ding-ding-ding!\"\n\nNot even two minutes passed — Rillas grabbed Polydefkis and launched him clean out of the ring. Done!\n\nThen the other athletes came one by one. Not one of them lasted. It didn't even take 30 seconds — bam-boom-bam-boom — he finished them all.\n\n\"Oh, Holy Mary!\" cried Theotokis. \"They're going to realise he's a gorilla, we're going to get in trouble, we'll go to jail!\"\n\n\"Quiet!\" said Aristotelis. \"Look at him! The crowd is going absolutely crazy! Rillas! Rillas! Rillas!\"\n\nThen came the big announcement:\n\n\"Ladies and gentlemen! Because Rillas the Gorilla is so impressive, we have decided on a special challenge: ALL athletes will enter the ring at once, and the last one standing wins whatever he wants!\"\n\nThirty athletes entered. They had made a plan among themselves: \"We'll all go after him at the same time! Two by two, three by three. We'll beat him!\"\n\nThey started. Rillas tossed them left and right like toys. He did one enormous spin — and they flew! At one point there were ten of them on top of him at once.\n\n\"Now we've got him!\"\n\nGRRRRRR!\n\nHe threw all ten of them off! Three remained — he knocked them out too. The crowd exploded!\n\n\"Rillas! Rillas! Rillas!\"\n\n\"Ladies and gentlemen, the winner: Rillas the Gorilla! Mr Rillas, would you like to remove your mask so the crowd can see you?\"\n\n\"No. I prefer to remain a man of mystery.\"\n\n\"And what prize do you want?\"\n\n\"I want... a thousand bananas.\"\n\n\"A thousand bananas?\"\n\n\"Make that a thousand and one!\"\n\n\"Ladies and gentlemen, we will give him a thousand and one bananas! They will be waiting for him backstage!\"\n\nTheotokis found Rillas afterwards. \"What happened out there?\"\n\n\"I walked in through that door, and they all came at me wanting to fight. I decided to protect myself. I was very careful — I didn't cause any damage.\"\n\n\"We were incredibly lucky that nobody figured out what you are!\"\n\n\"Guys, we have a problem now. How are we going to take a thousand and one bananas home on the quad bikes?\"\n\n\"We'll sort it out.\"\n\nThey piled everything onto the quad bikes — vroom-vroom-vroom — and rode home. Rillas was very happy. A thousand and one bananas! For a whole week he wouldn't need to do anything. He was going to stay home and rest.\n\n\"Hey guys, when are we going to wrestling again?\"\n\nTheotokis looked at him. \"Never! Because we were lucky we didn't end up in jail.\"\n\nAnd they all lived happily ever after. The End." }
    ,
    gr: { title: "Ρίλλας ο Παλαιστής", text: "Ρίλλας ο Παλαιστής\n\nΟ Θεοτόκης και ο Αριστοτέλης έμαθαν ότι το ACW — το μεγάλο wrestling — θα ερχόταν στη Λευκωσία!\n\n«Θέλω να πάω!» λέει ο Αριστοτέλης.\n\n«Όχι ρε,» λέει ο Θεοτόκης. «Εμένα αρέσουν τα βιβλία. Ας κάνουμε κάτι άλλο.»\n\n«Έλα ρε, θα σου αρέσει! Δεν χτυπάνε αληθινά — είναι σόου! Ωραίο σόου! Κάνε μου τη χάρη, σε παρακαλώ.»\n\nΕντάξει, πείστηκε.\n\n«Να πούμε και στον Ρίλλα;» λέει ο Αριστοτέλης.\n\n«Ρε, πώς θα πάμε τον Ρίλλα; Γορίλλας είναι! Πώς θα τον βάλουμε στο wrestling;»\n\n«Άστο πάνω μου, φίλε. Πάμε να ρωτήσουμε.»\n\nΑνέβηκαν στις γουρούνες τους και έφτασαν στη ζούγκλα. Μπήκαν στο σπίτι του Ρίλλα και φώναξαν: «Ρίλλα! Ρίλλα, έλα κάτω!»\n\nΟ Ρίλλας ήταν ακόμα μισοκοιμισμένος. «Τι τρέχει; Τι θέλετε;»\n\n«Θες να πάμε wrestling την Κυριακή;»\n\n«Μα... θα έχει ανθρώπους εκεί;»\n\n«Ναι!»\n\n«Και μπορώ να έρθω κι εγώ;»\n\n«Έλα, κουμπάρε, μην ανησυχείς. Θα κανονίσουμε. Την άλλη Κυριακή θα σε πάρουμε, εντάξει;»\n\nΌταν ήρθε η Κυριακή, ο Αριστοτέλης είπε: «Έλα, Ρίλλα, βάλε αυτά τα ρούχα. Θα ντυθείς σαν παλαιστής.»\n\n«Εντάξει. Αλλά κοπέλια — θα έχει μπανάνες; Αλλιώς δεν έρχομαι.»\n\n«Ναι, ναι, πολλές μπανάνες! Μην ανησυχείς.»\n\n«Εντάξει!»\n\nΑνέβηκαν στις γουρούνες και έφτασαν στο ACW. Μπροστά στην είσοδο, ο Αριστοτέλης έδειξε το εισιτήριό του — μέσα. Ο Θεοτόκης έδειξε το εισιτήριό του — μέσα. Πήγε και ο Ρίλλας να μπει.\n\n«Στάσου!» λέει ο φύλακας. «Εδώ μπαίνουν μόνο παλαιστές με παπούτσια.»\n\nΟ Ρίλλας τον κοίταξε. «Η Λευκωσία θέλει παλαιστή; Παλαιστής είμαι εγώ! Δεν χρειάζομαι παπούτσια.»\n\n«Και... θα έχει μπανάνες;» ρώτησε ο Ρίλλας.\n\n«Ο νικητής παίρνει ό,τι θέλει!»\n\n«Ωχ,» λέει ο Ρίλλας. «Καλή ιδέα. Εντάξει!»\n\nΜέσα στο γήπεδο, ο Αριστοτέλης και ο Θεοτόκης κάθισαν και περίμεναν.\n\n«Ρε, πού είναι ο Ρίλλας; Κι αν καταλάβουν ότι είναι γορίλλας;»\n\n«Δεν ξέρω... Άντε, κάτσε να δούμε το σόου.»\n\nΞεκίνησε το σόου. Οι μαχητές πάλευαν, ο κόσμος φώναζε. Κάποια στιγμή ο εκφωνητής είπε:\n\n«Κυρίες και κύριοι! Σήμερα έχουμε έναν καινούργιο παλαιστή. Τον Ρίλλα... τον Γορίλλα!»\n\nΟ Θεοτόκης και ο Αριστοτέλης κοιτάχτηκαν. «Άκουσες; Υπάρχει κι άλλος που λέγεται Ρίλλας; Τι σύμπτωση!»\n\n«Κυρίες και κύριοι! Στη δεξιά γωνία, ο Πολυδεύκης ο Αλουπός! Στην αριστερή γωνία, ο Ρίλλας ο Γορίλλας! Ντιν-ντιν-ντιν!»\n\nΔεν πέρασαν ούτε δύο λεπτά — ο Ρίλλας άρπαξε τον Πολυδεύκη και τον εκτόξευσε έξω από το ρινγκ. Τέλος!\n\nΜετά ήρθαν ένας-ένας οι άλλοι αθλητές. Κανένας δεν τα κατάφερε. Δεν χρειαζόταν ούτε 30 δευτερόλεπτα — τακ-τουκ-τακ-τουκ — τους τελείωνε όλους.\n\n«Α, Παναγία μου!» φώναζε ο Θεοτόκης. «Θα καταλάβουν ότι είναι γορίλλας, θα πάμε φυλακή!»\n\n«Σώπα ρε!» λέει ο Αριστοτέλης. «Κοίτα τον! Ο κόσμος είναι τρελαμένος! Ρίλλας! Ρίλλας! Ρίλλας!»\n\nΚαι τότε έγινε η μεγάλη ανακοίνωση:\n\n«Κυρίες και κύριοι! Επειδή ο Ρίλλας ο Γορίλλας είναι τόσο καλός, αποφασίσαμε ένα ξεχωριστό αγώνισμα: όλοι οι αθλητές μπαίνουν στο ρινγκ, και ο τελευταίος που θα μείνει κερδίζει ό,τι θέλει!»\n\nΜπήκαν 30 αθλητές. Είχαν κάνει σχέδιο μεταξύ τους: «Θα πάμε όλοι πάνω του! Δυο-δυο, τρεις-τρεις. Θα τον νικήσουμε!»\n\nΞεκίνησαν. Ο Ρίλλας τους πετούσε δεξιά και αριστερά σαν να ήταν παιχνίδια. Έκανε ένα μεγάλο spin — φύγανε! Κάποια στιγμή τον είχαν 10 πάνω του ταυτόχρονα.\n\n«Τώρα τον έχουμε!»\n\nΓΚΡΡΡΡ!\n\nΠέταξε και τους δέκα! Έμειναν τρεις — τους τελείωσε κι αυτούς με νοκ-άουτ. Ο κόσμος εξερράγη!\n\n«Ρίλλας! Ρίλλας! Ρίλλας!»\n\n«Κυρίες και κύριοι, ο νικητής: Ρίλλας ο Γορίλλας! Κύριε Ρίλλα, θέλετε να βγάλετε τη μάσκα σας για να σας δει ο κόσμος;»\n\n«Όχι. Προτιμώ να μένω μυστήριος.»\n\n«Και τι έπαθλο θέλετε;»\n\n«Θέλω... χίλιες μπανάνες.»\n\n«Χίλιες μπανάνες;»\n\n«Κάντε τες χίλιες και μία!»\n\n«Κυρίες και κύριοι, θα του δώσουμε χίλιες και μία μπανάνες! Θα τον περιμένουν στα παρασκήνια!»\n\nΟ Θεοτόκης βρήκε τον Ρίλλα μετά. «Τι έγινε εκεί μέσα;»\n\n«Μπήκα από εκείνη την πόρτα και όλοι ήρθαν να με πολεμήσουν. Αποφάσισα να υπερασπιστώ τον εαυτό μου. Ήμουν πολύ προσεκτικός — δεν έκανα καμία ζημιά.»\n\n«Είμαστε απίστευτα τυχεροί που κανείς δεν κατάλαβε τι είσαι!»\n\n«Κοπέλια, έχουμε τώρα ένα πρόβλημα. Πώς θα πάρουμε χίλιες και μία μπανάνες σπίτι με τις γουρούνες;»\n\n«Θα κανονίσουμε.»\n\nΤα έβαλαν όλα πάνω στις γουρούνες — βρουμ-βρουμ-βρουμ — και πήγαν σπίτι. Ο Ρίλλας ήταν πολύ χαρούμενος. Χίλιες και μία μπανάνες! Για μια ολόκληρη εβδομάδα δεν θα χρειαζόταν να κάνει τίποτα. Θα έμενε σπίτι και θα ξεκουραζόταν.\n\n«Ρε κοπέλια, πότε ξαναπάμε wrestling;»\n\nΟ Θεοτόκης τον κοίταξε. «Ποτέ! Γιατί είμαστε τυχεροί που δεν πήγαμε φυλακή.»\n\nΚι έζησαν αυτοί καλά κι εμείς καλύτερα. Τέλος." }
  },
  4: {
    en: { title: "Rillas and King Kong", text: "Rillas and King Kong\n\nAristotelis and Theotokis decided to surprise their friend Rillas. Rillas lived deep in the jungle, and the two boys wanted to visit him without warning — a proper surprise.\n\nHey, Theotokis — do you know where Rillas lives? asked Aristotelis.\n\nYes, yes! I've got it all in my head. I know exactly where he is!\n\nAre you sure?\n\nOne hundred percent! Let's go!\n\nThey jumped on their quad bikes — VROOM VROOM VROOM — and headed deep into the jungle. This way, that way, left, right. Aristotelis looked around nervously.\n\nTheotokis, are you absolutely sure you know where we're going?\n\nYes! Over this way! I keep telling you — this way!\n\nAlright, alright...\n\nAfter a while, deep in the trees, they spotted a treehouse. Big, tall, with a wooden ladder leading all the way down to the ground.\n\nLook! said Theotokis. That looks like Rillas's house!\n\nRILLAS! shouted Aristotelis. RILLAS! Come on down!\n\nSilence.\n\nRillas! Come down! We've got a surprise for you!\n\nNothing.\n\nThe two boys walked closer and shouted together: SURPRISE!!!\n\nSuddenly, a massive gorilla burst out of the treehouse — wild, enormous, and one who had never learned to speak to humans. He stared down at the two boys and roared.\n\nOH MY GOODNESS! screamed Theotokis. Aristotelis — that is NOT Rillas! RUN!!!\n\nTO THE QUAD BIKES! GO GO GO!\n\nThey ran — but the gorilla was faster. He grabbed them both, one in each enormous hand, and held them high up in the air.\n\nHelp! RILLAS! RILLAS, HELP US! they shouted.\n\nMeanwhile, somewhere deep in the jungle, Rillas heard something. That sounded like... his friends?\n\nOh goodness... that's my friends. They need help, thought Rillas. But... could it be a trap?\n\nHe grabbed two bananas for extra strength, and began moving carefully from tree to tree, slowly making his way towards the voices.\n\nRillas! Help! We're over here!\n\nHe could hear them clearly now. Rillas swung through the trees and arrived at the treehouse. He could see his two friends being held prisoner.\n\nThen King Kong appeared.\n\nRillas understood immediately. He needed to act — and fast.\n\nHe wants to fight you, Rillas whispered to the boys.\n\nNO! said Theotokis. I am not fighting a gorilla. Absolutely not. Never in my life.\n\nThink of something quickly, said Rillas.\n\nTheotokis thought. And thought. And then:\n\nCould we offer him bananas?\n\nNot enough, said Rillas. We need something more... creative.\n\nRillas turned to King Kong and made him an offer: a contest. Whoever makes the funniest face — and makes King Kong laugh — wins. If the boys win, they go free and bring bananas. If they lose, they stay in the jungle forever.\n\nKing Kong thought about this. Agreed, he said.\n\nTheotokis went first. He stuck out his tongue and pulled the most dramatic, ridiculous face he could manage.\n\nKing Kong stared. Nothing.\n\nLet me try, said Aristotelis.\n\nHe thought for a moment. Then, very slowly, he shaped his lips into a perfect circle — like a fish! Lips puckered, eyes crossed, cheeks sucked in, the most magnificent ridiculous face anyone had ever made in the entire history of the jungle.\n\nKing Kong looked at him.\n\nLooked again.\n\nAnd then:\n\nAHA-HA-HA-HA-HA!!!\n\nKing Kong burst out laughing so hard the whole jungle shook!\n\nTHANK GOODNESS! said Rillas, breathing out with enormous relief.\n\nKing Kong wiped a tear from his eye, looked at the boys, and said: Tomorrow. Five hundred bananas. Now go.\n\nDeal! Absolutely! We're going!\n\nThe three friends dashed away, found the quad bikes, and — VROOM VROOM VROOM — sped off towards home.\n\nAs they rode, Aristotelis turned to Theotokis and said:\n\nI want you to know something. I am never, ever listening to you again. Because YOU got us lost.\n\nAnd Theotokis had absolutely nothing to say to that.\n\nThe End." },
    gr: { title: "Ο Ρίλλας και ο Βασιλιάς Κονγκ", text: "Ο Ρίλλας και ο Βασιλιάς Κονγκ\n\nΟ Αριστοτέλης και ο Θεοτόκης αποφάσισαν να κάνουν έκπληξη στον φίλο τους τον Ρίλλα. Ο Ρίλλας έμενε βαθιά μέσα στη ζούγκλα, και οι δυο φίλοι ήθελαν να τον επισκεφτούν χωρίς προειδοποίηση.\n\nΘεοτόκη, ξέρεις πού μένει ο Ρίλλας; ρώτησε ο Αριστοτέλης.\n\nΝαι, ναι! Το 'χω βάλει μέσα στο νου μου. Ξέρω ακριβώς πού είναι!\n\nΕίσαι σίγουρος;\n\nΕντελώς σίγουρος! Πάμε!\n\nΑνέβηκαν στις γουρούνες τους — ΒΡΟΥΜ ΒΡΟΥΜ ΒΡΟΥΜ — και μπήκαν βαθιά στη ζούγκλα. Από εδώ, από εκεί, αριστερά, δεξιά. Ο Αριστοτέλης κοιτούσε γύρω του νευρικά.\n\nΘεοτόκη, είσαι σίγουρος ότι ξέρεις πού πας;\n\nΝαι ρε! Πάμε από εκεί! Από εκεί σου λέω!\n\nΕντάξει, εντάξει...\n\nΚάποια στιγμή, μέσα στα δέντρα, είδαν ένα δεντρόσπιτο. Μεγάλο, ψηλό, με μια ξύλινη σκάλα που κατέβαινε μέχρι κάτω.\n\nΚοίτα! είπε ο Θεοτόκης. Αυτό μοιάζει με το σπίτι του Ρίλλα!\n\nΡίλλα! Ρίλλα, κατέβα κάτω! φώναξε ο Αριστοτέλης.\n\nΣιωπή.\n\nΡίλλα! Κατέβα! Έχουμε έκπληξη!\n\nΠάλι τίποτα.\n\nΤα δύο αγόρια πλησίασαν και φώναξαν μαζί: ΕΚΠΛΗΞΗ!!!\n\nΞαφνικά, από το δεντρόσπιτο βγήκε ένας τεράστιος γορίλλας — άγριος, γιγάντιος, που δεν ήξερε καν να μιλά με ανθρώπους. Κοίταξε τα δύο αγόρια και άρχισε να βρυχάται.\n\nΠΑΝΑΓΙΑ ΜΟΥ! φώναξε ο Θεοτόκης. Αριστοτέλη, αυτό ΔΕΝ είναι ο Ρίλλας! ΦΕΥΓΟΥΜΕ!\n\nΒΟΥΡΑ! ΣΤΙΣ ΓΟΥΡΟΥΝΕΣ!\n\nΈτρεξαν, αλλά ο γορίλλας ήταν πολύ γρήγορος. Τους έπιασε και τους σήκωσε ψηλά, έναν σε κάθε χέρι.\n\nΒοήθεια! ΡΙΛΛΑ! ΡΙΛΛΑ, ΒΟΗΘΕΙΑ! φώναζαν τα δύο αγόρια.\n\nΕν τω μεταξύ, κάπου μακριά στη ζούγκλα, ο Ρίλλας άκουσε κάτι. Αυτές είναι... οι φωνές των φίλων του;\n\nΠαναγία μου... είναι οι φίλοι μου. Θέλουν βοήθεια, σκέφτηκε ο Ρίλλας. Μα... μήπως είναι παγίδα;\n\nΠήρε δύο μπανάνες για ψυχική δύναμη και άρχισε να κινείται από δέντρο σε δέντρο, σιγά-σιγά, προς την κατεύθυνση των φωνών.\n\nΡίλλα! Βοήθεια! Είμαστε εδώ!\n\nΟ Ρίλλας τους άκουσε καθαρά τώρα και έσπευσε. Έφτασε στο δεντρόσπιτο και είδε τους φίλους του να κρατιούνται αιχμάλωτοι.\n\nΤότε εμφανίστηκε ο Βασιλιάς Κονγκ.\n\nΟ Ρίλλας κατάλαβε αμέσως. Έπρεπε να ενεργήσει — και γρήγορα.\n\nΘέλει να παλέψει μαζί σας, ψιθύρισε ο Ρίλλας.\n\nΟΧΙ! είπε ο Θεοτόκης. Δεν παλεύω με γορίλλα! Ποτέ στη ζωή μου!\n\nΣκεφτείτε κάτι γρήγορα, είπε ο Ρίλλας.\n\nΟ Θεοτόκης σκέφτηκε. Και σκέφτηκε. Και μετά:\n\nΝα του τάξουμε μπανάνες;\n\nΔεν είναι αρκετό, είπε ο Ρίλλας. Χρειαζόμαστε κάτι πιο δημιουργικό.\n\nΟ Ρίλλας πρότεινε στον Βασιλιά Κονγκ έναν διαγωνισμό: όποιος κάνει την πιο αστεία φάτσα και κάνει τον Βασιλιά Κονγκ να γελάσει — κερδίζει. Αν κερδίσουν τα αγόρια, φεύγουν ελεύθερα και φέρνουν μπανάνες. Αν χάσουν, μένουν μέσα για πάντα.\n\nΟ Βασιλιάς Κονγκ σκέφτηκε. Εντάξει, είπε.\n\nΠρώτος δοκίμασε ο Θεοτόκης. Έβαλε τη γλώσσα έξω και έκανε μια τρομερή γκριμάτσα.\n\nΟ Βασιλιάς Κονγκ: τίποτα.\n\nΆσε με εμένα, είπε ο Αριστοτέλης.\n\nΣκέφτηκε για μια στιγμή. Μετά, αργά αργά, έκανε τα χείλη του σαν ψάρι — στρογγυλά, φουσκωτά, με τα μάτια στριμμένα και ένα βλέμμα που δεν είχε βγει ποτέ από ανθρώπινο πρόσωπο.\n\nΟ Βασιλιάς Κονγκ κοίταξε.\n\nΚοίταξε ξανά.\n\nΚαι μετά:\n\nΑΧΑ-ΧΑ-ΧΑ-ΧΑ-ΧΑ!!!\n\nΟ Βασιλιάς Κονγκ γέλασε τόσο δυνατά που όλη η ζούγκλα τράνταξε!\n\nΕυτυχώς! είπε ο Ρίλλας ανακουφισμένος.\n\nΟ Βασιλιάς Κονγκ σταμάτησε να γελά, κοίταξε τα αγόρια και είπε: Αύριο. Πεντακόσιες μπανάνες. Πηγαίνετε.\n\nΕντάξει, εντάξει! Πάμε!\n\nΤα τρία φίλοι έφυγαν γρήγορα, βρήκαν τις γουρούνες τους, και — ΒΡΟΥΜ ΒΡΟΥΜ ΒΡΟΥΜ — έφυγαν για το σπίτι.\n\nΚι ενώ έτρεχαν, ο Αριστοτέλης γύρισε στον Θεοτόκη και είπε:\n\nΝα σε ξέρεις. Δεν σε ξανακούω, Θεοτόκη. Ποτέ. Γιατί ΕΣΥ μας έχασες!\n\nΚαι ο Θεοτόκης δεν είχε τι να απαντήσει.\n\nΤέλος." }
  }
,
  5: {
    en: { title: "Saving Gorillatsos", text: "Saving Gorillatsos\n\nOne day, Theotokis and Aristotelis decided to visit their friend, Rillas the gorilla. They jumped on their quad bikes and roared off into the jungle.\n\nWhen they arrived at Rillas's home, they found him sitting outside with his head hung low. Something was very wrong.\n\n\"What's the matter, Rillas? Are you okay?\" asked Aristotelis.\n\n\"I'm not okay, boys,\" said Rillas with a heavy sigh. \"My cousin, Gorillatsos, disappeared a whole month ago. I searched everywhere in the jungle, but I found nothing.\"\n\n\"A whole month?!\" gasped Theotokis. \"Aristotelis, we have to help!\"\n\n\"Right away!\" said Aristotelis. \"Show us his home, Rillas. Maybe we'll find a clue.\"\n\nThey went inside Gorillatsos's house. As soon as they opened the door, the sight left them speechless: the door had been smashed and everything was thrown around in a mess. Someone had forced their way in.\n\n\"This didn't happen by itself,\" said Theotokis, thinking hard. \"Someone took him. I suspect the Poachers.\"\n\n\"Poachers?\" said Aristotelis.\n\n\"Poachers,\" explained Theotokis, \"are bad people who capture rare animals to sell them. And a little gorilla is a very rare animal indeed.\"\n\nThey searched carefully around the outside of the house. Aristotelis dropped to the ground and looked closely at the dirt. \"Tyre tracks!\" he called out. \"The jungle preserved them! Let's follow them!\"\n\nThey left their quad bikes behind — the noise would give them away — and started walking. They walked for three whole days through the jungle, following the tracks.\n\nIt was exhausting. \"Three days of walking,\" grumbled Aristotelis. \"Oh, where are my quad bikes now...\"\n\nSuddenly, Theotokis raised his hand. \"Stop! I see something ahead.\"\n\nThrough the trees, they made out a large building. It was the Poachers' hideout.\n\n\"Gorillatsos must be in there,\" whispered Rillas.\n\n\"We can't just walk in,\" said Theotokis. \"Look — they have defences. Archers on the walls!\"\n\n\"What do we do now?\" asked Aristotelis.\n\nTheotokis thought for a moment. \"At home, I have an old suit of armour — the kind knights used to wear. No arrow can get through it. If someone puts on the armour and carries a huge shield, they can draw the guards' attention. Meanwhile, we slip inside.\"\n\n\"I'll do the distraction!\" said Rillas. \"I'm the strongest. And he's my cousin.\"\n\nThey went back home, spent a week preparing, and returned ready for battle.\n\nRillas put on the armour — a shiny, spectacular suit with an enormous shield. He looked like a gorilla-knight!\n\nRillas stepped forward. The archers fired arrow after arrow, but every single one bounced off the shield with a loud clang. Rillas kept moving forward steadily, and the guards began to panic.\n\nAt that moment, Theotokis and Aristotelis slipped inside like ninjas.\n\nInside, they found three cages. \"Oh my goodness,\" whispered Aristotelis.\n\n\"Gorillatsos!\" called Theotokis softly.\n\nA voice came from the first cage. \"Here! I'm in here!\"\n\n\"We found him! But the keys...\"\n\nThe keys were in another room. They crept in like ninjas, grabbed the keys, and opened all three cages.\n\nInside was Gorillatsos — Rillas's cousin. And with him, a little monkey called Maimudakis, and a female gorilla named Rilena.\n\n\"Freedom!\" shouted Gorillatsos.\n\nAt that very moment, alarms blared. \"Alert! All the animals have escaped!\"\n\nRillas, the moment he heard his cousin's voice, burst through the walls. He smashed everything in his path. The Poachers fled in every direction, terrified.\n\nRunning together, they grabbed their quad bikes and disappeared into the jungle. They were free!\n\nDeep in the jungle, Gorillatsos ran to hug his uncle. \"Thank you, cousin Rillas. I didn't know if I was going to make it.\"\n\n\"Thank you too, Rilena,\" said Aristotelis.\n\n\"And you, Maimudakis,\" said Theotokis. \"Where do you live?\"\n\n\"Nearby,\" said Maimudakis. \"I'll head home now.\"\n\n\"Do you want to be friends?\" asked Rillas.\n\n\"Yes, yes, yes!\"\n\nRillas turned to Rilena. \"And you? Where do you live?\" His ears had gone red. He liked Rilena very much.\n\n\"Nearby too,\" said Rilena with a smile.\n\n\"Would you... would you all like to be friends?\" said Rillas, all in a rush.\n\nEveryone laughed. \"Yes — having friends is very important,\" said Theotokis.\n\nAnd so the group grew even bigger. Theotokis shook hands with Aristotelis. \"We did it again, friend.\"\n\n\"We always do,\" said Aristotelis with his big grin. \"Now — where are my quad bikes?\"" },
    gr: { title: "Σώζοντας τον Γορίλλατσο", text: "Σώζοντας τον Γορίλλατσο\n\nΜια μέρα, ο Θεοτόκης κι ο Αριστοτέλης αποφάσισαν να επισκεφθούν τον φίλο τους, τον Ρίλλα τον γορίλλα. Ανέβηκαν στις γουρούνες τους κι έφτασαν γρήγορα στη ζούγκλα.\n\nΌταν έφτασαν στο σπίτι του Ρίλλα, τον βρήκαν καθισμένο έξω με σκυμμένο κεφάλι. Κάτι δεν πήγαινε καλά.\n\n«Τι έπαθες, Ρίλλα; Είσαι καλά;» ρώτησε ο Αριστοτέλης.\n\n«Δεν είμαι καλά, παιδιά,» απάντησε ο Ρίλλας βαριαναστενάζοντας. «Ο ξάδερφός μου, ο Γορίλλατσος, εξαφανίστηκε εδώ και έναν ολόκληρο μήνα. Τον έψαξα παντού μέσα στη ζούγκλα, αλλά δεν βρήκα τίποτα.»\n\n«Έναν μήνα;!» ανακραύγασε ο Θεοτόκης. «Αριστοτέλη, πρέπει να βοηθήσουμε!»\n\n«Αμέσως!» είπε ο Αριστοτέλης. «Δείξε μας το σπίτι του, Ρίλλα. Ίσως βρούμε κάποιο στοιχείο.»\n\nΜπήκαν στο σπίτι του Γορίλλατσου. Μόλις άνοιξαν την πόρτα, το θέαμα τούς άφησε άφωνους: η πόρτα ήταν σπασμένη και τα πράγματα ανακατεμένα παντού. Κάποιος είχε μπει με τη βία.\n\n«Αυτό δεν έγινε από μόνο του,» είπε ο Θεοτόκης σκεφτικός. «Κάποιος τον πήρε. Υποψιάζομαι τους Λαθρέμπορους.»\n\n«Λαθρέμπορους;» είπε ο Αριστοτέλης.\n\n«Λαθρέμποροι,» εξήγησε ο Θεοτόκης, «είναι κακοί άνθρωποι που αιχμαλωτίζουν σπάνια ζώα για να τα πουλήσουν. Και ένας μικρός γορίλλας είναι πολύ σπάνιο ζώο.»\n\nΈψαξαν προσεκτικά έξω από το σπίτι. Ο Αριστοτέλης έπεσε με τα μούτρα στο χώμα και κοίταξε από κοντά. «Ίχνη αυτοκινήτου!» φώναξε. «Η ζούγκλα τα διατήρησε! Ας τα ακολουθήσουμε!»\n\nΆφησαν τις γουρούνες τους πίσω — ο ήχος τους θα τους πρόδιδε — και άρχισαν να βαδίζουν. Βάδισαν για τρεις ολόκληρες μέρες μέσα στη ζούγκλα, ακολουθώντας τα ίχνη.\n\nΉταν εξαντλητικό. «Τρεις μέρες περπάτημα,» γκρίνιαξε ο Αριστοτέλης. «Αχ, πού είναι οι γουρούνες μου τώρα...»\n\nΞαφνικά ο Θεοτόκης σταμάτησε και σήκωσε το χέρι. «Σταματήστε! Βλέπω κάτι μπροστά.»\n\nΜέσα από τα δέντρα διέκριναν ένα μεγάλο κτίριο. Ήταν το καταφύγιο των Λαθρέμπορων.\n\n«Εκεί μέσα πρέπει να είναι ο Γορίλλατσος,» ψιθύρισε ο Ρίλλας.\n\n«Δεν μπορούμε να μπούμε έτσι,» είπε ο Θεοτόκης. «Κοιτάξτε — έχουν άμυνες. Τοξότες στους τοίχους!»\n\n«Τι κάνουμε τώρα;» ρώτησε ο Αριστοτέλης.\n\nΟ Θεοτόκης σκέφτηκε. «Στο σπίτι μου έχω μια παλιά πανοπλία — από εκείνες που φορούσαν οι ιππότες. Δεν τη διαπερνά κανένα βέλος. Αν φορέσει κάποιος την πανοπλία και κρατήσει μια τεράστια ασπίδα, θα αποσπάσει την προσοχή των φρουρών. Εν τω μεταξύ, εμείς θα γλιστράμε μέσα.»\n\n«Εγώ θα κάνω την απόσπαση!» είπε ο Ρίλλας. «Είμαι ο πιο δυνατός. Και είναι ο ξάδερφός μου.»\n\nΕπέστρεψαν σπίτι, οργανώθηκαν για μια εβδομάδα, και γύρισαν έτοιμοι.\n\nΟ Ρίλλας φόρεσε την πανοπλία — μια λαμπερή, φανταχτερή πανοπλία με μια τεράστια ασπίδα. Έμοιαζε σαν γορίλλας-ιππότης!\n\nΟ Ρίλλας βγήκε μπροστά. Οι τοξότες έριξαν βέλο μετά βέλο, αλλά όλα ανακλώνταν πάνω στην ασπίδα με δυνατό κρότο. Ο Ρίλλας προχωρούσε σταθερά και οι φρουροί πανικοβλήθηκαν.\n\nΕκείνη τη στιγμή, ο Θεοτόκης κι ο Αριστοτέλης γλίστρησαν μέσα σαν νίντζα.\n\nΜέσα βρήκαν τρία κλουβιά. «Παναγία μου,» ψιθύρισε ο Αριστοτέλης.\n\n«Γορίλλατσε!» κάλεσε σιγά ο Θεοτόκης.\n\nΑπό το πρώτο κλουβί ακούστηκε φωνή. «Εδώ! Εδώ είμαι!»\n\n«Τον βρήκαμε! Αλλά τα κλειδιά...»\n\nΤα κλειδιά ήταν σε άλλο δωμάτιο. Μπήκαν σαν νίντζα, πήραν τα κλειδιά και άνοιξαν και τα τρία κλουβιά.\n\nΜέσα ήταν ο Γορίλλατσος — ο ξάδερφος του Ρίλλα. Και μαζί του, ένας μικρός πίθηκος που τον έλεγαν Μαϊμουδάκη, και μια θηλυκή γορίλλα, η Ρίλενα.\n\n«Ελευθερία!» φώναξε ο Γορίλλατσος.\n\nΕκείνη τη στιγμή ήχησαν οι σειρήνες. «Συναγερμός! Δραπέτευσαν όλα τα ζώα!»\n\nΟ Ρίλλας, μόλις άκουσε τη φωνή του ξαδέρφου του, όρμησε μέσα. Έσπασε τα πάντα στο πέρασμά του. Οι Λαθρέμποροι έτρεξαν κατατρομαγμένοι προς όλες τις κατευθύνσεις.\n\nΤρέχοντας όλοι μαζί, πήραν τις γουρούνες και χάθηκαν μέσα στη ζούγκλα. Ήταν ελεύθεροι!\n\nΒαθιά στη ζούγκλα, ο Γορίλλατσος έτρεξε να αγκαλιάσει τον ξάδερφό του. «Ευχαριστώ, ξάδερφε Ρίλλα. Δεν ήξερα αν θα τα κατάφερνα.»\n\n«Ευχαριστώ κι εσένα, Ρίλενα,» είπε ο Αριστοτέλης.\n\n«Και εσένα, Μαϊμουδάκη,» είπε ο Θεοτόκης. «Πού μένεις;»\n\n«Εδώ κοντά,» απάντησε ο Μαϊμουδάκης. «Θα πάω σπίτι τώρα.»\n\n«Θέλεις να γίνουμε φίλοι;» ρώτησε ο Ρίλλας.\n\n«Ναι, ναι, ναι!»\n\nΟ Ρίλλας γύρισε και στη Ρίλενα. «Εσύ; Πού μένεις;» Τα αυτιά του είχαν κοκκινίσει. Του άρεσε πολύ η Ρίλενα.\n\n«Κι εγώ εδώ κοντά,» είπε η Ρίλενα χαμογελώντας.\n\n«Θέλεις... θέλεις να γίνουμε όλοι φίλοι;» είπε ο Ρίλλας γρήγορα-γρήγορα.\n\nΌλοι γέλασαν. «Ναι, είναι πολύ σημαντικό να έχουμε φίλους,» είπε ο Θεοτόκης.\n\nΈτσι η παρέα έγινε ακόμα μεγαλύτερη. Ο Θεοτόκης έδωσε τα χέρια στον Αριστοτέλη. «Τα καταφέραμε πάλι, φίλε.»\n\n«Πάντα τα καταφέρουμε,» είπε ο Αριστοτέλης με το μεγάλο του χαμόγελο. «Τώρα — πού είναι οι γουρούνες μου;»" }
  },
  6: {
    en: { title: "Duke Kaboom", text: "Duke Kaboom\n\nOne afternoon, Theotokis and Aristotelis were sitting in front of the TV when they saw something that made them jump off the sofa.\n\n\"And now, ladies and gentlemen!\" the presenter was saying. \"The world's greatest stuntman is coming to Cyprus! Duke Kaboom!\"\n\n\"Duke Kaboom!\" yelled Aristotelis. \"We have to go and see him!\"\n\nRillas looked up from his bananas. \"Boom? What boom? Like a motorcycle?\"\n\n\"No, Rillas,\" said Theotokis. \"It's not a boom. It's Duke Kaboom. That's his name.\"\n\n\"Ah. Boom. Boom,\" said Rillas, and went back to his bananas.\n\nThey went to the ticket booth.\n\n\"Three tickets, please,\" said Aristotelis.\n\nThe cashier looked past Aristotelis, spotted Rillas, and blinked. \"Three? That one there... is a gorilla.\"\n\n\"Yes,\" said Aristotelis calmly.\n\n\"And how exactly is he getting in?\"\n\n\"He'll wear a hat.\"\n\nRillas put on an enormous hat and a long coat, and somehow, he walked straight past the ticket inspector without any trouble at all. They hopped on their quad bikes and rode to the arena.\n\nThe place was packed. The lights went down. The music started.\n\n\"Ladies and gentlemen!\" announced the presenter. \"We are proud to present — Mister Duke Kaboom!\"\n\nThe crowd went wild. \"Duke Kaboom! Duke Kaboom!\"\n\n\"The first stunt!\" declared the presenter. \"Mister Duke Kaboom will fly through three rings of fire and perform a full somersault on his motorcycle!\"\n\nDuke Kaboom revved up. Boom! Boom! Boom! He blasted through the first ring, the second, the third — and did one, two, three, ten somersaults in the air — and landed perfectly!\n\n\"Duke Kaboom! Duke Kaboom!\"\n\nRillas was clapping so hard the entire row was shaking.\n\n\"The second stunt!\" announced the presenter. \"Mister Duke Kaboom will jump higher than any human has ever jumped — and land without a single problem!\"\n\nDuke Kaboom revved again. Boom! Boom! Boom! He shot up so high that Rillas's jaw dropped — and he landed as softly as a feather.\n\n\"Duke Kaboom! Duke Kaboom!\"\n\n\"And now,\" said the presenter, drawing out every word, \"the final and most spectacular stunt. Mister Duke Kaboom will ride his motorcycle and fly over one hundred trucks!\"\n\n\"One hundred trucks!\" whispered Theotokis.\n\nThe crowd fell silent. Everyone waited.\n\nA minute passed. Then another.\n\n\"Ladies and gentlemen,\" the presenter said, his voice cracking, \"unfortunately... we will not be performing our final stunt. Mister Duke Kaboom's motorcycle has a burst tyre.\"\n\nThe crowd groaned.\n\n\"No!\" shouted Aristotelis. He turned to Theotokis. \"We have two quad bikes outside!\"\n\nTheotokis looked at him. \"Aristotelis... don't.\"\n\nBut Aristotelis had already raised his hand high. \"Sir! Sir! We have two quad bikes!\"\n\nThe presenter stared at him. \"There are quad bikes in Cyprus?\"\n\n\"Yes! And they're right here!\"\n\nDuke Kaboom climbed down from the stage. He was tall, wearing a leather suit, carrying his helmet. He looked at Aristotelis, then at Theotokis — and then he saw Rillas.\n\n\"Oh my goodness! Oh my goodness! What is that creature?!\"\n\n\"That's Rillas,\" said Aristotelis. \"Our friend. He's a bit shy.\"\n\nRillas turned red and looked away.\n\nDuke Kaboom walked over to the quad bikes. He looked them over from front to back. He tapped them. He whistled. \"These are magnificent! I'll do the stunt with them!\"\n\nThey lined up one hundred trucks in the middle of the arena.\n\nRillas — who needed no convincing when quad bikes were involved — jumped on his and started doing warm-up laps, grinning from ear to ear.\n\nDuke Kaboom climbed onto Aristotelis's quad bike, built up speed, and launched himself into the air.\n\nBoom! Boom! Boom! Boom! Boom!\n\nHe flew — one truck, ten, twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety, a hundred —\n\nHe kept going.\n\nOne hundred and ten. One hundred and twenty. One hundred and thirty. One hundred and forty.\n\nHe landed perfectly.\n\n\"DUKE KABOOM! DUKE KABOOM! ONE HUNDRED AND FORTY TRUCKS!\"\n\nIt was a world record.\n\nDuke Kaboom took a bow and pointed straight at the boys. \"Thank you, ladies and gentlemen! And a warm round of applause for Theotokis and Aristotelis, who would not let this show die!\"\n\nBackstage, Duke Kaboom was waiting for them with a huge smile.\n\n\"What do you want, kids? Anything you like!\"\n\n\"Bananas,\" said Rillas quietly. It was the first thing he had said all evening.\n\nDuke Kaboom burst out laughing. \"Ten bananas for my gorilla friend! Right away!\"\n\nAristotelis received a helmet signed by Duke Kaboom. Theotokis received a signed cape — the very one Duke Kaboom had worn during the show. And Rillas ate his bananas one by one, perfectly happy.\n\n\"One day,\" said Duke Kaboom, \"I'll call you to come to America.\"\n\n\"OK, OK,\" said Aristotelis, very calmly — as if it were the most ordinary thing in the world.\n\nThey were all happy. Theotokis with his cape, Aristotelis with his helmet, and Rillas — with ten bananas in his arms.\n\nBest kids!" },
    gr: { title: "Ο Δούκας Καμπούμ", text: "Ο Δούκας Καμπούμ\n\nΈνα απόγευμα, ο Θεοτόκης και ο Αριστοτέλης κάθονταν μπροστά στην τηλεόραση όταν είδαν κάτι που τους έκανε να σηκωθούν από τον καναπέ.\n\n«Και τώρα, κυρίες και κύριοι!» έλεγε ο παρουσιαστής. «Ο καλύτερος κασκαντέρ του κόσμου έρχεται στην Κύπρο! Ο Δούκας Καμπούμ!»\n\n«Δούκας Καμπούμ!» φώναξε ο Αριστοτέλης. «Πρέπει να πάμε να τον δούμε!»\n\nΟ Ρίλλας σήκωσε το κεφάλι από τις μπανάνες του. «Μπούμ; Τι μπούμ; Σαν τη μηχανή;»\n\n«Όχι, ρε Ρίλλα,» είπε ο Θεοτόκης. «Δεν είναι μπούμ. Είναι ο Δούκας Καμπούμ. Είναι το όνομά του.»\n\n«Α. Μπούμ. Μπούμ,» είπε ο Ρίλλας και γύρισε στις μπανάνες του.\n\nΠήγαν στο ταμείο.\n\n«Τρία εισιτήρια, παρακαλώ,» είπε ο Αριστοτέλης.\n\nΟ ταμίας κοίταξε πέρα από τον Αριστοτέλη, είδε τον Ρίλλα, και ανοιγόκλεισε τα μάτια του. «Τρία; Αυτός εκεί... είναι γορίλας.»\n\n«Ναι,» είπε ο Αριστοτέλης ήρεμα.\n\n«Και πώς θα μπει μέσα;»\n\n«Θα φορέσει καπέλο.»\n\nΟ Ρίλλας έβαλε ένα τεράστιο καπέλο και ένα παλτό, και κατά κάποιο τρόπο, πέρασε από τον ελεγκτή χωρίς κανένα πρόβλημα. Ανέβηκαν στις γουρούνες τους και έφτασαν στην αρένα.\n\nΟ χώρος ήταν γεμάτος κόσμο. Τα φώτα έπεσαν. Άρχισε η μουσική.\n\n«Κυρίες και κύριοι!» ανακοίνωσε ο παρουσιαστής. «Είμαστε υπερήφανοι να σας παρουσιάσουμε τον κύριο Δούκα Καμπούμ!»\n\nΤο πλήθος τρελάθηκε. «Δούκα Καμπούμ! Δούκα Καμπούμ!»\n\n«Το πρώτο κόλπο!» είπε ο παρουσιαστής. «Ο κύριος Δούκας Καμπούμ θα πεταχτεί μέσα από τρεις κύκλους φωτιάς και θα κάνει τούμπα με τη μηχανή του!»\n\nΟ Δούκας Καμπούμ πήρε φόρα. Βουμ! Βουμ! Βουμ! Πέταξε μέσα από τον πρώτο κύκλο, τον δεύτερο, τον τρίτο — και έκανε μια, δύο, τρεις, δέκα τούμπες στον αέρα — και προσγειώθηκε τέλεια!\n\n«Δούκα Καμπούμ! Δούκα Καμπούμ!»\n\nΟ Ρίλλας χειροκροτούσε τόσο δυνατά που έσειε ολόκληρη η σειρά.\n\n«Το δεύτερο κόλπο!» ανακοίνωσε ο παρουσιαστής. «Ο κύριος Δούκας Καμπούμ θα πηδήξει όσο πιο ψηλά δεν έχει πηδήξει ποτέ άνθρωπος — και θα προσγειωθεί χωρίς κανένα πρόβλημα!»\n\nΟ Δούκας Καμπούμ ξανά πήρε φόρα. Βουμ! Βουμ! Βουμ! Εκτοξεύτηκε τόσο ψηλά που ο Ρίλλας έμεινε με το στόμα ανοιχτό — και προσγειώθηκε σαν φτερό.\n\n«Δούκα Καμπούμ! Δούκα Καμπούμ!»\n\n«Και τώρα,» είπε ο παρουσιαστής με αργό, δραματικό τόνο, «το τελευταίο και πιο εντυπωσιακό κόλπο. Ο κύριος Δούκας Καμπούμ θα καθίσει στη μηχανή του και θα πεταχτεί πάνω από εκατό φορτηγά!»\n\n«Εκατό φορτηγά!» ψιθύρισε ο Θεοτόκης.\n\nΤο πλήθος σιώπησε. Όλοι περίμεναν.\n\nΈνα λεπτό πέρασε. Μετά άλλο ένα.\n\n«Κυρίες και κύριοι,» είπε ο παρουσιαστής με σπασμένη φωνή, «δυστυχώς... δεν θα πραγματοποιήσουμε το τελευταίο μας κόλπο. Έσπασε το λάστιχο της μηχανής του κυρίου Δούκα Καμπούμ.»\n\nΤο πλήθος αναστέναξε.\n\n«Όχι!» φώναξε ο Αριστοτέλης. Γύρισε στον Θεοτόκη. «Ρε, εμείς έχουμε δύο γουρούνες έξω!»\n\nΟ Θεοτόκης τον κοίταξε. «Αριστοτέλη... μη.»\n\nΑλλά ο Αριστοτέλης είχε ήδη σηκώσει το χέρι του ψηλά. «Κύριε! Κύριε! Έχουμε δύο γουρούνες!»\n\nΟ παρουσιαστής τον κοίταξε. «Υπάρχουν γουρούνες στην Κύπρο;»\n\n«Ναι! Και είναι εδώ!»\n\nΟ Δούκας Καμπούμ κατέβηκε από τη σκηνή. Ήταν ψηλός, με δερμάτινη στολή και κράνος στο χέρι. Κοίταξε τον Αριστοτέλη, τον Θεοτόκη — και μετά είδε τον Ρίλλα.\n\n«Oh my goodness! Oh my goodness! Τι πλάσμα είναι αυτό;»\n\n«Αυτός είναι ο Ρίλλας,» είπε ο Αριστοτέλης. «Ο φίλος μας. Είναι λίγο ντροπαλός.»\n\nΟ Ρίλλας κοκκίνισε και κοίταξε αλλού.\n\nΟ Δούκας Καμπούμ πλησίασε τις γουρούνες. Τις κοίταξε μπρος-πίσω. Τις χτύπησε ελαφρά. Σφύριξε. «Πολύ ωραίες οι γουρούνες! Θα κάνω το κόλπο μαζί τους!»\n\nΈβαλαν εκατό φορτηγά στη σειρά στη μέση της αρένας.\n\nΟ Ρίλλας — που δεν χρειαζόταν καμία πειθώ όταν επρόκειτο για γουρούνες — ανέβηκε στη δική του και άρχισε να κάνει κύκλους για να ζεσταθεί.\n\nΟ Δούκας Καμπούμ ανέβηκε στη γουρούνα του Αριστοτέλη, πήρε φόρα και εκτοξεύτηκε.\n\nΒουμ! Βουμ! Βουμ! Βουμ! Βουμ!\n\nΠέταξε — ένα φορτηγό, δέκα, είκοσι, τριάντα, σαράντα, πενήντα, εξήντα, εβδομήντα, ογδόντα, ενενήντα, εκατό —\n\nΔεν σταμάτησε.\n\nΕκατό δέκα. Εκατό είκοσι. Εκατό τριάντα. Εκατό σαράντα.\n\nΠροσγειώθηκε τέλεια.\n\n«ΔΟΥΚΑ ΚΑΜΠΟΥΜ! ΔΟΥΚΑ ΚΑΜΠΟΥΜ! ΕΚΑΤΟ ΣΑΡΑΝΤΑ ΦΟΡΤΗΓΑ!»\n\nΉταν παγκόσμιο ρεκόρ.\n\nΟ Δούκας Καμπούμ έκανε υπόκλιση και έδειξε προς τα παιδιά. «Ευχαριστώ, κυρίες και κύριοι! Και θερμό χειροκρότημα για τον Θεοτόκη και τον Αριστοτέλη, που δεν άφησαν αυτό το σόου να σβήσει!»\n\nΠίσω στα παρασκήνια, ο Δούκας Καμπούμ τους περίμενε με ένα μεγάλο χαμόγελο.\n\n«Τι θέλετε, παιδιά; Οτιδήποτε θέλετε!»\n\n«Μπανάνες,» είπε ο Ρίλλας ήσυχα. Ήταν η πρώτη φορά που μίλησε όλο το βράδυ.\n\nΟ Δούκας Καμπούμ γέλασε δυνατά. «Δέκα μπανάνες για τον φίλο μου τον γορίλα! Αμέσως!»\n\nΟ Αριστοτέλης πήρε ένα κράνος υπογεγραμμένο από τον Δούκα Καμπούμ. Ο Θεοτόκης πήρε έναν υπογεγραμμένο μανδύα — τον ίδιο που φορούσε ο Δούκας Καμπούμ στην παράσταση. Κι ο Ρίλλας έτρωγε τις μπανάνες του μία-μία, ευτυχισμένος.\n\n«Μια μέρα,» είπε ο Δούκας Καμπούμ, «θα σας καλέσω να έρθετε στην Αμερική.»\n\n«Εντάξει, εντάξει,» είπε ο Αριστοτέλης ψύχραιμα — σαν να ήταν το πιο φυσιολογικό πράγμα στον κόσμο.\n\nΉταν όλοι ευτυχισμένοι. Ο Θεοτόκης με τον μανδύα του, ο Αριστοτέλης με το κράνος του, κι ο Ρίλλας — με δέκα μπανάνες στην αγκαλιά του.\n\nΚαλύτερα παιδιά!" }
  }
  ,
  7: {
    "en": {
      "title": "Rillas and the Skyscraper",
      "text": "Rillas and the Skyscraper\n\nOnce upon a time, there was our friend Rillas, the gorilla. He was in the jungle and got a bit bored.\n\nHe says to himself: \"What should I do, what should I do? I'm going to go surprise my friends!\" — Theotokis and Aristotelis. \"I'm not exactly sure where they live, but okay, how big can the city be? I'll go,\" he says.\n\nHe grabs a bunch of bananas to take along and sets off for the city. He walked and walked... it got dark, man, and he was exhausted! \"Okay, okay,\" he says, and climbed up a big tree, ate about a dozen bananas, and let out a massive burp. \"If this city is so far away, how do they always get here so fast? Why did it take me so long?\" He forgot, of course, that Theotokis and Aristotelis always travel on their quad bikes.\n\nAnyway, dawn breaks, he keeps going, and finally reaches the city. The poor guy suddenly realises he has no idea where they live! He looks one way: \"My goodness, houses, apartment buildings!\" He looks the other way: \"Cars... what do I do, what do I do? I'll surprise them! I have to surprise them, right? Yes, yes...\"\n\nBut then he says: \"It's a bit hard to just start yelling 'Theotokiiis! Aristoteliiis!' right now. I don't even know where they live! From what I remember they said it has trees, but everywhere I look there are trees, there are cars... I've got it!\" he says. \"I'll go to the tallest building in the city to get a bird's eye view!\" Okay, he didn't think it all the way through, but anyway.\n\nHe found the biggest building — it was a massive skyscraper. He goes (meanwhile he kept forgetting to throw away his banana peels, so he wasn't exactly blending in) — anyway... \"Right!\" he says. \"I'll climb the tallest 'tree' so I can see everything.\"\n\nHe starts climbing up the floors... Everyone saw him! \"Oh my goodness, panic, help! A gorilla, a gorilla! Call the police, yes, police, police! Please, there's a gorilla climbing the skyscraper!\" (No, this was not a prank.) \"A gorilla is climbing the skyscraper!\" \"Yeah right, buddy,\" the police officer says and hangs up.\n\nThen everyone started calling in: \"Help, gorilla on the skyscraper, help, oh my goodness!\" They called and called... the police headed out, and went and surrounded the skyscraper. Meanwhile, the gorilla kept climbing, climbing, and made it all the way to the top!\n\nThen he realises he's trapped: \"Oh my goodness,\" he says, \"what do I do now? I'm stuck and there's no way out. Theotokiiis! Aristoteliiis! Help!\" The cops see him: \"Hey! Gorilla! Freeze! You need to come down immediately — take your positions!\"\n\nHe kept going: \"Theotoki! Aristotelis! Help!\" \"Over, over, police command here — bring the helicopter! Bring the helicopter, urgent, urgent!\"\n\nOkay, the TV channels showed up, and he was all over the news. At some point, Theotokis turns on the TV to see what's happening. \"Breaking news, breaking news! A gorilla is on the skyscraper and refuses to come down! All police units on full alert — breaking news, breaking news!\"\n\nTheotokis says: \"How on earth did a gorilla end up in the city, in Nicosia?\" His phone rings: \"Yes, hello?\" \"Hey Theotoki,\" Aristotelis says, \"did you see the news? They're saying there's a gorilla!\" \"No way,\" says Theotokis, \"how would a gorilla know where we live?\" \"Look closely — the camera is zooming in and getting a really good shot of Rillas!\" He looks again... \"Oh my goodness, that IS Rillas! What on earth is he doing in Nicosia on a skyscraper?\" \"Well, how should I know... he must have come to find us, I suppose. Oh my goodness, even though he didn't know where we live! Come on, let's go quickly!\" And they figured it all out.\n\n\"What are we going to do, Theotoki? We need a plan,\" he says, \"to get the police out of there, to trick them somehow...\" That's a bit tricky, man. \"Theotoki, what can we do,\" he says, \"because it's hard to get the police to leave and we can't just walk up there and get him.\"\n\n\"Let's plant a mechanical brain on them,\" yes, \"to confuse them, and then they'll leave because they'll be confused!\" \"Yeah, but Theotokis doesn't have time to build a mechanical brain right now — they need to think of something else!\"\n\n\"I've got it!\" says Theotokis. \"Tell me!\" \"We'll create a distraction! What kind of distraction? We'll do something to make the cops come after us. Won't we get arrested for that? Well, it'll be fine, we'll sort it out.\"\n\n\"Okay, listen: we ride the quad bikes super loud and let the cops chase us. Not all of them will leave — but the helicopter will, and then Rillas will realise it's us and he'll make his move and go hide.\"\n\n\"Okay, okay... Meanwhile,\" he says, \"let's also call the news station to send Rillas a message. Okay, okay.\"\n\nHe calls the station: \"Yes, hello, can you pass a message to the gorilla?\" \"Who is this?\" \"I'm an animal expert,\" he says, \"and you need to deliver a message to him.\" \"Alright, what's the message?\" \"Tell him: 'Your friends will be waiting for you in the trees.'\" \"What should we tell him?\" \"Your friends will be waiting for you in the trees! Tell him nearby — your friends will be waiting for you in the trees nearby. Okay, okay...\"\n\nThe TV station went on air and said: \"Yes, gorilla, an expert has asked us to deliver you the following message: 'Your friends will be waiting for you in the trees!'\"\n\n\"Oh man!\" says Rillas. \"That must be Theotokis and Aristotelis. I need to get out of here — how am I going to do it?\" Then at some point the boys appear on their quad bikes: Vroom-vroom, vroom-vroom! And let me tell you about the cops — beep-beep! They're doing wheelies, zooming back and forth, drifting, screeching...\n\n\"Oh my goodness,\" says the police chief, \"quick, patrol cars, move out — they're getting away!\" And the officers say: \"Man, we can't catch them. Helicopter, go chase those two!\"\n\nThe helicopter leaves. The moment it's gone, \"Now's my chance!\" says Rillas, he climbs down quick — clip-clip-clip — and goes and hides in the trees. Meanwhile, the helicopter was chasing Theotokis and Aristotelis, but they headed to a quiet corner in disguise so they wouldn't be recognised... At some point they went under a bridge and the cops lost them!\n\n\"Right,\" he says, \"now how do we go find him?\" \"Okay, okay — they parked the quad bikes and went slowly on foot (they had to leave them behind, otherwise they'd definitely be heard)... They made their way to the park near the skyscraper.\"\n\n\"Rillas, Rillas... are you here, man? Are you here?\" Nothing. \"Hey, Rillas! Rillas, are you here?\" Nothing. They went this way, they went that way. \"Rillas, Rillas... come on, guys!\"\n\n\"Hey, friend! What on earth did you do — you really pulled off quite the surprise! Seriously though, since you didn't know where we live, what kind of surprise were you planning to give us?\" \"I didn't think it through, guys, I really didn't think it through...\" \"So what do we do now? Okay — we'll wait for it to get dark, then come back slowly with the quad bikes to pick you up and take you inside. We need to take you home so you can see where we live. So you understand next time...\"\n\n\"Okay, okay.\" It got dark, they came back with the quad bikes, very quietly. Vroom-vroom... They picked him up and showed him where they live. \"Next time you come here, okay?\" \"Yes!\" \"And if you don't know where I live, don't come!\"\n\n\"Okay, okay...\" And they took him back to the jungle, he went home... And they all slept like logs, because they were absolutely exhausted! The end. The others went home too. Unbelievable — after everything they'd discussed, he goes to the skyscraper! My goodness... And they all lived happily ever after!"
    },
    "gr": {
      "title": "Ο Ρίλλας και ο Ουρανοξύστης",
      "text": "Ο Ρίλλας και ο Ουρανοξύστης\n\nΜια φορά κι έναν καιρό, ήταν ο φίλος μας ο Ρίλλας, ο γορίλλας. Ήταν μέσα στη ζούγκλα και βαριόταν λίγο.\n\nΛέει στον εαυτό του: «Τι να κάνω, τι να κάνω; Θα πάω να κάνω έκπληξη στους φίλους μου!» — τον Θεοτόκη και τον Αριστοτέλη. «Δεν ξέρω σίγουρα πού μένουν, αλλά εντάξει, πόσο μεγάλη μπορεί να είναι η πόλη; Θα πάω», λέει.\n\nΠαίρνει πολλές μπανάνες για να έχει έτοιμες και ξεκίνησε για την πόλη. Πήγαινε, πήγαινε... νύχτωσε, ρε, και ήταν εξαντλημένος! «Εντάξει, εντάξει», λέει, ανέβηκε σε ένα μεγάλο δέντρο, έφαγε καμιά δεκαριά μπανάνες, έκανε ένα γερό ρέψιμο. «Αφού αυτή η πόλη είναι τόσο μακριά, πώς έρχονται αυτοί τόσο γρήγορα; Γιατί άργησα εγώ;» Ξέχασε, βέβαια, ότι ο Θεοτόκης και ο Αριστοτέλης πάντα ταξίδευαν με τις γουρούνες τους.\n\nΤέλος πάντων, ξημέρωσε, πήγαινε-πήγαινε, έφτασε επιτέλους στην πόλη. Ο καημένος κατάλαβε ξαφνικά ότι δεν ήξερε πού μένουν! Κοιτάει εδώ: «Παναγία μου, σπίτια, πολυκατοικίες!» Κοιτάει εκεί: «Αυτοκίνητα... τι να κάνω, τι να κάνω; Θα τους κάνω έκπληξη! Πρέπει να τους κάνω έκπληξη, ε; Ναι, ναι...»\n\nΛέει όμως: «Είναι λίγο δύσκολο τώρα να αρχίσω να φωνάζω \"Θεοτόκηηη! Αριστοτέληηη!\". Δεν ξέρω καν πού μένουν! Αν θυμάμαι καλά, είπαν ότι έχει δέντρα, αλλά παντού που κοιτάω υπάρχουν δέντρα, υπάρχουν αυτοκίνητα... Το βρήκα!» λέει. «Θα πάω στο πιο ψηλό κτίριο της πόλης για να δω. Να έχω θέα από ψηλά!» Εντάξει, δεν το σκέφτηκε και πολύ καλά, αλλά τέλος πάντων.\n\nΒρήκε το μεγαλύτερο κτίριο — ήταν ένας τεράστιος ουρανοξύστης. Πήγε (εν τω μεταξύ ξεχνούσε να πετάει τις μπανανόφλουδες — δεν ήταν και τόσο καλά κρυμμένος, ε;) τέλος πάντων... «Εμπρός!» λέει. «Θα ανεβώ στο πιο ψηλό \"δέντρο\" για να με δουν.»\n\nΑρχίζει να ανεβαίνει τους ορόφους... Τον είδαν όλοι! «Παναγία μου, πανικός, βοήθεια! Γορίλλας, γορίλλας! Καλέστε την αστυνομία, ναι, αστυνομία, αστυνομία! Σας παρακαλώ, ένας γορίλλας ανεβαίνει τον ουρανοξύστη!» (Συγγνώμη, αλλά δεν ήταν φάρσα.) «Ένας γορίλλας ανεβαίνει τον ουρανοξύστη!» «Ναι καλά, κύριέ μου», λέει ο αστυνομικός και κλείνει το τηλέφωνο.\n\nΑρχίσαν όλοι να τηλεφωνούν λέγοντας: «Βοήθεια, γορίλλας στον ουρανοξύστη, βοήθεια, Παναγία μου!» Τους το είπαν... ξεκίνησε η αστυνομία, πήγαν και περικύκλωσαν τον ουρανοξύστη. Εν τω μεταξύ, ο γορίλλας ανέβαινε, ανέβαινε, και έφτασε στην κορυφή!\n\nΚαι τότε κατάλαβε ότι είχε πιαστεί σε παγίδα: «Παναγία μου», λέει, «τι να κάνω τώρα; Είμαι εγκλωβισμένος και δεν υπάρχει διέξοδος. Θεοτόκηηη! Αριστοτέληηη! Βοήθεια!» Τον βλέπουν οι αστυνομικοί: «Ρε! Γορίλλα! Ακίνητος! Πρέπει να κατεβείς αμέσως — πάρτε θέσεις βολής!»\n\nΑυτός συνέχιζε: «Θεοτόκη! Αριστοτέλη! Βοήθεια!» «Επείγον, επείγον, αστυνομία εδώ — φέρτε το ελικόπτερο! Φέρτε το ελικόπτερο, επείγον!»\n\nΕντάξει, ήρθαν τα κανάλια, βγήκε στις ειδήσεις. Κάποια στιγμή, ο Θεοτόκης ανοίγει την τηλεόραση να δει τι γίνεται. «Έκτακτη είδηση, έκτακτη είδηση! Ένας γορίλλας στον ουρανοξύστη και δεν κατεβαίνει! Όλες οι αστυνομικές δυνάμεις σε πλήρη συναγερμό — έκτακτο, έκτακτο!»\n\nΛέει ο Θεοτόκης: «Πώς βρέθηκε γορίλλας τώρα στην πόλη, στη Λευκωσία;» Χτυπάει το τηλέφωνο: «Ναι παρακαλώ;» «Ρε Θεοτόκη», του λέει ο Αριστοτέλης, «είδες τα νέα; Λέει ότι υπάρχει ένας γορίλλας!» «Όχι ρε», του λέει ο Θεοτόκης, «πώς να ξέρει ο γορίλλας πού μένουμε;» «Κοίτα καλά — η κάμερα ζουμάρει και πιάνει καλά τον Ρίλλα!» Ξανακοιτάει... «Παναγία μου! Είναι ο Ρίλλας! Τι κάνει στη Λευκωσία πάνω στον ουρανοξύστη;» «Ε, πού να ξέρω ρε... πρέπει να ήρθε να μας βρει, μάλλον. Παναγία μου, αφού δεν ήξερε πού μένουμε! Έλα, πάμε γρήγορα!» Και κατάλαβαν όλοι.\n\n«Τι θα κάνουμε, ρε Θεοτόκη; Πρέπει να βρούμε ένα σχέδιο», λέει, «να φύγει η αστυνομία από εκεί, να τους ξεγελάσουμε...» Λίγο δύσκολο ρε, λίγο δύσκολο. «Θεοτόκη, τι να κάνουμε τώρα», λέει, «γιατί είναι δύσκολο να φύγει η αστυνομία και δεν μπορούμε εμείς να πάμε να τον βρούμε.»\n\n«Να τους βάλουμε ένα μηχανικό μυαλό», ναι, «που θα τους κάνει να μπερδεύονται, και εκείνη την ώρα θα φύγουν!» «Ναι, αλλά ο Θεοτόκης δεν έχει χρόνο τώρα να φτιάξει αυτό το μηχανικό μυαλό — πρέπει να σκεφτούν κάτι άλλο!»\n\n«Το βρήκα!» λέει ο Θεοτόκης. «Πες μου!» «Θα πάμε να κάνουμε έναν αντιπερισπασμό! Τι είδους αντιπερισπασμός; Θα κάνουμε κάτι για να αναγκάσουμε τους αστυνομικούς να έρθουν κοντά μας. Δεν θα πάμε φυλακή έτσι; Ε, εντάξει, θα το κανονίσουμε.»\n\n«Εντάξει, άκου: θα τρέξουμε δυνατά με τις γουρούνες και περιμένουμε να μας κυνηγήσουν οι αστυνομικοί. Δεν θα φύγουν όλοι — θα φύγει μόνο το ελικόπτερο, και ο Ρίλλας θα καταλάβει ότι είμαστε εμείς και θα φύγει και αυτός να κρυφτεί.»\n\n«Εντάξει, εντάξει... Εν τω μεταξύ», λέει, «να τηλεφωνήσουμε και στο κανάλι να παραδώσουν ένα μήνυμα στον Ρίλλα. Εντάξει, εντάξει.»\n\nΤηλεφωνεί στο κανάλι: «Ναι, γεια σας, μπορείτε να μεταφέρετε ένα μήνυμα στον γορίλλα;» «Ποιος μιλάει;» «Είμαι ειδικός στα ζώα», λέει, «και πρέπει να του παραδώσετε ένα μήνυμα.» «Εντάξει, τι μήνυμα;» «Πείτε του: \"Οι φίλοι σου θα σε περιμένουν στα δέντρα.\"» «Τι να του πούμε;» «Οι φίλοι σου θα σε περιμένουν στα δέντρα! Εδώ κοντά, πείτε του — οι φίλοι σου θα σε περιμένουν στα δέντρα εδώ κοντά. Εντάξει, εντάξει...»\n\nΠήγε η τηλεόραση και είπε: «Ναι, γορίλλα, κάποιος ειδικός μας ζήτησε να σου μεταφέρουμε το εξής μήνυμα: \"Οι φίλοι σου θα σε περιμένουν στα δέντρα!\"»\n\n«Αμάν, ρε!» λέει ο Ρίλλας. «Πρέπει να είναι ο Θεοτόκης και ο Αριστοτέλης. Πρέπει να φύγω τώρα — πώς θα τα καταφέρω;» Κάποια στιγμή εμφανίζονται με τις γουρούνες: Βρουμ-βρουμ, βρουμ-βρουμ! Να σου πω για τους αστυνομικούς; Μπιπ-μπιπ-μπιπ! Κάνουν σούζες, περνούν εδώ-εκεί, γυρίσματα, σφύριγμα...\n\n«Παναγία μου», λέει ο αρχηγός, «γρήγορα, περιπολικά, ξεκινάτε — φεύγουν!» Και λένε οι αστυνομικοί: «Αμάν, δεν θα τους προλάβουμε. Ελικόπτερο, πήγαινε κυνήγα αυτούς τους δύο!»\n\nΦεύγει το ελικόπτερο. Μόλις φεύγει, «Ευκαιρία!» λέει ο Ρίλλας, κατεβαίνει γρήγορα — τσακ-τσακ-τσακ — και πήγε και κρύφτηκε μέσα στα δέντρα. Εν τω μεταξύ, το ελικόπτερο κυνηγούσε τον Θεοτόκη και τον Αριστοτέλη, αλλά αυτοί πήγαν σε μια γωνιά μεταμφιεσμένοι για να μην τους αναγνωρίσουν... Κάποια στιγμή πέρασαν κάτω από μια γέφυρα και τους έχασαν οι αστυνομικοί!\n\n«Ε», λέει, «τώρα πώς θα πάμε να τον βρούμε;» «Εντάξει, εντάξει — παρκάρισαν τις γουρούνες και πήγαν αργά-αργά με τα πόδια (έπρεπε να τις αφήσουν, αλλιώς σίγουρα θα τους άκουγαν)... Πήγαν εκεί κοντά στο πάρκο που ήταν δίπλα στον ουρανοξύστη.»\n\n«Ρίλλα, Ρίλλα... είσαι εδώ, ρε; Είσαι εδώ;» Τίποτα. «Ε, Ρίλλα! Είσαι εδώ, ρε Ρίλλα;» Τίποτα. Πήγαιναν εδώ, πήγαιναν εκεί. «Ρίλλα, Ρίλλα... έλα, παιδιά!»\n\n«Έλα, φίλε! Τι, τι έκανες — τους έκανες αρκετή έκπληξη! Καλά ρε, αφού δεν ξέρεις πού μένουμε, τι έκπληξη ήρθες να μας κάνεις;» «Δεν το σκέφτηκα, παιδιά, δεν το σκέφτηκα...» «Και τώρα τι κάνουμε; Λοιπόν, θα περιμένουμε να νυχτώσει, θα έρθουμε αργά-αργά να σε πάρουμε με τις γουρούνες και να σε φέρουμε μέσα. Πρέπει να σε πάμε σπίτι για να δεις πού μένουμε, για να καταλάβεις...»\n\n«Εντάξει, εντάξει.» Νύχτωσε, πήγαν με τις γουρούνες πολύ αθόρυβα. Βρουμ-βρουμ... Τον πήραν και του έδειξαν πού μένουν. «Την επόμενη φορά θα έρθεις εδώ, ε;» «Ναι!» «Και αν δεν ξέρεις πού μένω, μην έρθεις!»\n\n«Εντάξει, εντάξει...» Και τον πήγαν πίσω στη ζούγκλα, πήγε σπίτι... Και κοιμήθηκαν σαν βόδια, γιατί ήταν πολύ κουρασμένοι! Τέλος. Και οι άλλοι πήγαν κι αυτοί σπίτι. Απίστευτο — αφού το είχαν συζητήσει, πάει στον ουρανοξύστη! Παναγία μου... Και έζησαν αυτοί καλά κι εμείς καλύτερα!"
    }
  }
,
  8: {
    en: { title: "Rillas and Rilena", text: "Rillas and Rilena\r\n\r\nWell, once upon a time, there were Theotokis and Aristotelis, and they had a friend, Rillas the gorilla. Rillas the gorilla really liked Rilena. But he was shy. He didn't know how to tell her.\r\n\r\nHe says: \"What should I do, what should I do? Who is going to help me? Wouldn't Theotokis and Aristotelis know? I will go find them. Now I know where they live.\" He goes out into the trees, jumps from one tree to another, went this way, went that way, and arrived in the city.\r\n\r\n\"Oh, my goodness,\" he says, \"where do I go now?\" He remembered there was a statue. \"Ah, I'll go find that statue!\" He goes, finds the statue and says: \"Perfect, they live three houses further down.\"\r\n\r\nHe went to Theotokis' house. Poor Theotokis gets up. \"What is this? I'm half asleep! Wait. I'll get Aristotelis on the phone. Hey, did you come over here?\" \"No man,\" he tells him, \"but I heard something!\" \"Man, someone is knocking on the door! Why aren't they ringing the doorbell?\"\r\n\r\nHe goes, opens the door. \"Hey, Rilla!\" \"You're knocking on the door, man? Come on, friend, why don't you ring the bell?\" \"Hey, get Aristotelis, I want to talk to you guys.\" \"Hey friend, we're doing great, yeah, yeah... get Aristotelis, I want to talk.\"\r\n\r\nAristotelis comes over too. Rillas tells them: \"Hey guys, I have a problem. Are you going to solve it for me, my friends? Will you help me? I really like Rilena. I want to marry her.\"\r\n\r\n\"Well, you have to get to know her first, you have to go out, do this, do that.\" \"Yes, yes, but I want to marry her!\" \"Alright man. Does she want to marry you?\" \"No.\" \"Does she like you?\" \"No.\" \"Then how do you want to get married?\" \"Well, that's why I came here guys, are you going to help me?\"\r\n\r\n\"Hmm,\" says Theotokis. \"Challenge accepted. Do you know where Rilena lives?\" \"I do know where Rilena lives.\" \"And you're just too shy to go and talk to her?\" \"I'm shy guys, I don't know what to tell her, and so on.\" \"You need to find out,\" Theotokis tells him. \"You have to see what she likes, man. You should observe. Don't chase her from behind, though.\"\r\n\r\nRillas went back to the jungle, and he watches where Rilena stays, because they also had mutual friends. She liked flowers, she really liked bananas of course, she liked dancing. She liked many things, and Rillas saw where she goes. Rilena really likes to go to a lake, to look at the lake. \"Great,\" he says, \"one day when she goes to the lake, I'll go and talk to her too!\"\r\n\r\nIt seems she has a great time there at the lake. He goes, finds Theotokis and Aristotelis, tells them: \"Hey guys, she really likes dancing, but I don't know how to dance, and I really like her, but she likes the lake, and I like the lake too, perfect! I'm going to go talk to her.\"\r\n\r\nOne day, he saw her. They headed out from her house, and she went straight to the lake. He says: \"Perfect, I'm going to go talk to her.\" At some point, a bloop bloop is heard. Rilena heard something, and as she went to look into the lake, she tripped and fell into the lake! And she started shouting: \"Help! Help! I don't know how to swim!\"\r\n\r\n\"Oh, my goodness,\" Rillas says. He ran full speed, did a dive and a flip, and jumped in. \"I'm coming! I'm coming!\" He caught Rilena. Just as he was holding her, a crocodile comes! \"Oh my goodness, oh my goodness!\" The gorilla gets angry, gives it a smack! \"No one is going to bother Rilena,\" he says! Pow to the crocodile! He hit it a bit on the nose and the crocodile didn't like it and left.\r\n\r\nHe gently grabs Rilena, brings her out, says to her: \"Are you okay?\" \"Oh, Rilla,\" she tells him, \"you won't believe it, I was about to drown, I can't swim, thank you so much!\" \"Oh, it's nothing,\" he tells her, \"my pleasure.\"\r\n\r\n\"Uh, by the way, did you come here to the lake?\" she asks him. \"Uh, I don't know, I come to the lake a lot...\" Rillas got shy, and blushed. \"Uh, I was thinking, maybe not telling her, telling her, not telling her... Uh, actually,\" he tells her, \"I came to find you!\" \"Really, you came to find me? Why?\" \"I want to tell you something.\" \"Well, tell me, let's see... But I didn't know if I should tell you... Hey Rilla, come on, tell me whatever you want!\" \"Well, I like you,\" he tells her, \"and I want to get to know you better.\"\r\n\r\n\"Well, what took you so long,\" she tells him, man! \"You're killing me man, killing me, I waited, and waited, and waited for you to talk to me, for so long! Well,\" he tells her, \"why didn't you tell me?\" \"Oh, oh!\" \"Well, I accept,\" she tells him, \"we'll get to know each other and see.\"\r\n\r\nAnd they went for walks, they ate a lot of bananas together, our friend Rillas was very happy. He went to tell his friends. \"Hey guys, we're having a great time with Rilena!\" \"Come on man! Did you manage it?\" They told them the story that he dove into the lake, crocodile and all. \"Ah! Bravo, gorilla,\" he tells him, man, \"bravo Rilla man, you saved her, friend, come on! We hope you marry her at some point!\"\r\n\r\n\"Well, I don't know yet,\" he tells them, \"it's a bit early, but I hope so too, I don't want to pressure her though, I'll take it slow so we can get to know each other better! Thank you, guys, for all your help.\" \"Ah, it's nothing man, nothing, you saved her, not us!\" And they lived happily ever after. The End." },
    gr: { title: "Ο Ρίλλας και η Ρίλενα", text: "Ο Ρίλλας και η Ρίλενα\n\nΜια φορά κι έναν καιρό, ήταν ο Θεοτόκης και ο Αριστοτέλης, και είχαν έναν φίλο, τον Ρίλλα τον γορίλλα. Στον Ρίλλα τον γορίλλα του άρεσε πολύ η Ρίλενα. Αλλά ήταν ντροπαλός. Δεν ήξερε πώς να της το πει.\n\nΛέει: «Τι να κάνω, τι να κάνω; Ποιος θα με βοηθήσει; Μήπως ξέρουν ο Θεοτόκης κι ο Αριστοτέλης; Θα πάω να τους βρω. Τώρα ξέρω πού μένουν.» Βγαίνει μέσα στα δέντρα, πηδάει από το ένα στο άλλο, πήγαινε από 'δω, πήγαινε από 'κει, κι έφτασε στην πόλη.\n\n«Αχ, Θεέ μου», λέει, «πού πάω τώρα;» Θυμήθηκε τότε πως υπήρχε ένα άγαλμα. «Α, πάω να βρω εκείνο το άγαλμα!» Πάει, βρίσκει το άγαλμα και λέει: «Τέλεια, μένουν τρία σπίτια πιο κάτω.»\n\nΠήγε στο σπίτι του Θεοτόκη. Σηκώνεται ο καημένος ο Θεοτόκης. «Τι είναι πάλι τούτο; Μισοκοιμισμένος είμαι! Περίμενε. Παίρνω τον Αριστοτέλη τηλέφωνο. Ρε, ήρθες εσύ εδώ;» «Όχι ρε», του λέει, «κάτι άκουσα όμως!» «Ρε κάποιος χτυπάει την πόρτα! Γιατί δεν χτυπάει το κουδούνι;»\n\nΠάει, ανοίγει την πόρτα. «Ε, Ρίλλα!» «Χτυπάς την πόρτα ρε φίλε; Έλα ρε, γιατί δεν χτυπάς το κουδούνι;» «Ρε πάρε τον Αριστοτέλη, θέλω να μιλήσουμε.» «Ρε φίλε, είμαστε μια χαρά, ναι, ναι... πάρε τον Αριστοτέλη, θέλω να σας μιλήσω.»\n\nΈρχεται κι ο Αριστοτέλης. Τους λέει ο Ρίλλας: «Παιδιά, έχω ένα πρόβλημα. Θα μου το λύσετε, φίλοι μου; Θα με βοηθήσετε; Μου αρέσει πολύ η Ρίλενα. Θέλω να την παντρευτώ.»\n\n«Πρέπει πρώτα να τη γνωρίσεις, πρέπει να βγείτε, να κάνετε πράγματα μαζί.» «Ναι, ναι, αλλά εγώ θέλω να την παντρευτώ!» «Καλά ρε. Αυτή θέλει να σε παντρευτεί;» «Όχι.» «Της αρέσεις;» «Όχι.» «Και πώς θέλεις να παντρευτείτε δηλαδή;» «Γι' αυτό ήρθα εδώ, παιδιά, θα με βοηθήσετε;»\n\n«Χμ», λέει ο Θεοτόκης. «Πρόκληση αποδεκτή. Ξέρεις πού μένει η Ρίλενα;» «Ξέρω πού μένει η Ρίλενα.» «Και απλά ντρέπεσαι να πας να της μιλήσεις;» «Ντρέπομαι, παιδιά, δεν ξέρω τι να της πω και τα λοιπά.» «Πρέπει να μάθεις», του λέει ο Θεοτόκης, «τι της αρέσει, φίλε μου. Να παρατηρείς. Αλλά όχι να την ακολουθείς κρυφά από πίσω.»\n\nΟ Ρίλλας γύρισε πίσω στη ζούγκλα, και έβλεπε πού έμενε η Ρίλενα, αφού είχαν και κοινούς φίλους. Της άρεσαν τα λουλούδια, της άρεσαν πολύ οι μπανάνες φυσικά, της άρεσε ο χορός. Της άρεσαν πολλά πράγματα, και ο Ρίλλας έβλεπε πού πήγαινε. Της άρεσε πολύ, Ορφέα μου, να πηγαίνει σε μια λίμνη, να κοιτάζει τη λίμνη. «Ωραία», λέει, «μια μέρα που θα πάει στη λίμνη, θα πάω κι εγώ να της μιλήσω!»\n\nΦαινόταν πως περνούσε πολύ ωραία εκεί στη λίμνη. Πάει, βρίσκει τον Θεοτόκη και τον Αριστοτέλη, τους λέει: «Παιδιά, της αρέσει πολύ ο χορός, αλλά εγώ δεν ξέρω να χορεύω· εμένα μου αρέσει πολύ αυτή, αλλά της αρέσει η λίμνη, και μου αρέσει κι εμένα η λίμνη, μια χαρά! Θα πάω να της μιλήσω.»\n\nΜια μέρα, την είδε να βγαίνει από το σπίτι της και να πηγαίνει κατευθείαν στη λίμνη. Λέει: «Τέλεια, θα πάω να της μιλήσω.» Κάποια στιγμή ακούγεται ένα «πλουφ... πλουφ...» Κάτι άκουσε η Ρίλενα, και όπως πήγε να δει μέσα στη λίμνη, σκόνταψε και έπεσε μέσα! Και άρχισε να φωνάζει: «Βοήθεια! Βοήθεια! Δεν ξέρω να κολυμπάω!»\n\n«Θεέ μου», λέει ο Ρίλλας, έτρεξε μ' όλη του τη δύναμη, έκανε μια βουτιά κι έναν τούμπα, και μπήκε μέσα. «Έρχομαι! Έρχομαι!» Έπιασε τη Ρίλενα! Ακριβώς τη στιγμή που την κρατούσε, εμφανίζεται ένας κροκόδειλος! «Θεέ μου, Θεέ μου!» Νευριάζει ο γορίλλας, του δίνει ένα χτύπημα! «Κανείς δεν θα ενοχλήσει τη Ρίλενα», λέει! Μπαμ στον κροκόδειλο! Τον χτύπησε λίγο στη μύτη και ο κροκόδειλος δεν το άντεξε και έφυγε.\n\nΠιάνει σιγά-σιγά τη Ρίλενα, τη βγάζει έξω, της λέει: «Είσαι καλά;» «Ω, Ρίλλα», του λέει, «δεν θα το πιστέψεις, κόντεψα να πνιγώ, δεν ξέρω να κολυμπάω, σ' ευχαριστώ πάρα πολύ!» «Τίποτα», της λέει, «χαρά μου.»\n\n«Μα... πώς και βρέθηκες εδώ στη λίμνη;» τον ρωτάει. «Ε, δεν ξέρω, έρχομαι συχνά στη λίμνη...» Ο Ρίλλας ντράπηκε, κοκκίνισε. Σκεφτόταν να της το πει, να μην της το πει, να της το πει... «Στην αλήθεια», της λέει, «ήρθα να σε βρω!» «Εμένα ήρθες να βρεις; Γιατί;» «Θέλω να σου πω κάτι.» «Πες μου, να δούμε... Μα δεν ήξερα αν πρέπει να σου το πω... Έλα Ρίλλα, πες μου ό,τι θέλεις!» «Μου αρέσεις», της λέει, «και θέλω να σε γνωρίσω καλύτερα.»\n\n«Πόσο καιρό σου πήρε!» του λέει. «Με τρελαίνεις, περίμενα, περίμενα, περίμενα να μου μιλήσεις, τόσο καιρό! Καλά», του λέει, «γιατί δεν μου το είπες εσύ;» «Ε... ε!» «Δέχομαι», του λέει, «θα γνωριστούμε καλύτερα και θα δούμε.»\n\nΚαι πήγαιναν βόλτες, έτρωγαν πολλές μπανάνες μαζί, ήταν πολύ χαρούμενος ο φίλος μας ο Ρίλλας. Πήγε να το πει και στους φίλους του. «Παιδιά, περνάμε πολύ ωραία με τη Ρίλενα!» «Έλα ρε! Τα καταφέρατε;» Και τους είπε την ιστορία, με τη βουτιά στη λίμνη, τον κροκόδειλο, όλα. «Μπράβο ρε γορίλλα», του λένε, «μπράβο ρε Ρίλλα, την έσωσες, φίλε, έλα! Σου ευχόμαστε να την παντρευτείς κάποια στιγμή!»\n\n«Δεν ξέρω ακόμα», τους λέει, «είναι λίγο νωρίς, αλλά κι εγώ το ελπίζω. Δεν θέλω να την πιέσω όμως, θα το πάρω σιγά-σιγά, να γνωριστούμε καλύτερα! Ευχαριστώ, παιδιά, για όλη τη βοήθεια.» «Τίποτα ρε, τίποτα, εσύ την έσωσες, όχι εμείς!» Και έζησαν αυτοί καλά κι εμείς καλύτερα. Τέλος." }
  }
,
  9: {
    en: { title: "The Wedding of Rillas and Rilena", text: "The Wedding of Rillas and Rilena\n\nOne day, after spending a lot of time with Rilena, Rillas decided it was time — he had to ask her to marry him. But he was so anxious about it. \"Oh no,\" he said to himself, \"what if she says no? What if she'd rather go out with her friends? I don't know what to do... maybe I should go ask the guys what they think.\"\n\nCompletely by coincidence, Theotokis and Aristotelis had decided that same day to go into the jungle to find Rillas and see what he was up to. They set off, reached the jungle, and found him there.\n\n\"Hey Rillas, what's up man?\" \"Ah, leave it, guys.\" \"Come on, what's wrong?\" asked Aristotelis. \"I don't know what to do.\" \"Did you get hurt?\" \"No, no, I'm fine... it's about Rilena.\" \"So what's the problem?\" \"I want to ask her to marry me.\" \"Okay!\" \"But what if she says no?\" \"You'll never know if you don't ask her...\" \"Yes, but I want to do something really impressive, you know?\"\n\nThat's when Theotokis had an idea. \"Did you know I can marry you two myself? I did an online course on the internet — I'm allowed to officiate weddings now! Want us to surprise her?\" \"But what if she says no?\" \"Let her say no then! Just tell her how you feel.\" \"Okay... okay, let's do the surprise.\"\n\n\"Here's the plan,\" said Theotokis. \"Tonight we'll all help you. You take her to the lake — your favorite spot — and propose there. Then we'll bring all your friends to surprise you both. If she says yes, we'll come out and celebrate. If she says no... well, you just won't call us over.\" \"Okay, okay. But it has to stay a secret — you can't tell her anything!\" \"We'll manage it. Should we go tell Maimoudakis and Gorillatsos too?\"\n\n\"Are those really your friends?\" Rillas laughed. \"And what, you two aren't enough? I've got three friends, that's plenty!\" \"Okay, okay,\" they laughed back. \"Wait, isn't Gorillatsos... your cousin?\" \"Yeah, my cousin — but he's my friend too, obviously. Anyway, go tell them!\"\n\nTheotokis and Aristotelis went and found Maimoudakis first. \"Rillas wants to propose to Rilena — we're going to surprise them, are you in?\" \"Of course I'm in! Let him ask her already, she'll say yes for sure!\" Then they found Gorillatsos and told him the plan too. \"Perfect! I know she'll say yes, everything's going to go great!\" Both were thrilled and kept asking, \"So when is Rillas actually going to tell her?\"\n\nBut a week went by. Then two weeks. Then three, then four — and Rillas still hadn't said anything. \"I think he's getting cold feet,\" Aristotelis told Theotokis. \"Let's go find him and see what's going on.\" They went back to the jungle. \"So, what's happening?\" they asked. \"I'll tell you what's happening,\" said Rillas. \"I'm sure she's going to say no.\"\n\n\"Come on, Rillas, just ask her whatever you want to ask her!\" \"Should we go tell her ourselves?\" \"No, no! You'll ruin the surprise!\" \"Fine — next week, then. It's settled, you're proposing next week.\" \"Perfect, perfect.\" \"Okay — we'll go get the party ready on Sunday. If she says no, whistle to us like this — 'ssss' — so we know not to come out. If she says yes, bring her to the spot after a little while and we'll be waiting.\"\n\nMonday went by, Tuesday went by, Rillas was a nervous wreck. Wednesday, Thursday, Friday came and went. Finally, on Saturday, he asked Rilena: \"Hey, Rilena, want to do something on Sunday? Go to our favorite spot?\" \"Sure, let's go!\" she said. \"It'll be perfect,\" he told her. \"I'll bring bananas — you don't have to do anything, I'll take care of everything.\"\n\nSunday came. Rillas was sweating with nerves, terrified she might say no. They went to the lake — it was so beautiful there, a perfectly clear sky, a lovely day. \"Should I tell her? Should I not tell her? Should I tell her...\" he kept thinking. Finally he said, \"Rilena...\" \"Yes, Rillas? Do you want to tell me something?\" \"I... yes...\" \"Come on, sweetheart, I can tell something's on your mind — just tell me, it's okay.\"\n\nSo he got serious, took out a ring, and gave it to her. \"Rilena,\" he said, \"will you marry me?\" \"Oh my goodness,\" she said, \"you've made me so happy! Of course, yes — I love you so much. I was waiting for so long, I honestly thought you'd never ask, because we always have such a wonderful time together. Yes, let's get married!\"\n\nThey sat by the lake a while longer, hugging, kissing, so very happy. \"I have one more surprise for you,\" Rillas said. \"What surprise? Come with me!\" He led her into a clearing in the moonlit night.\n\nTrees and branches had been arranged to hide the entrance, and as they stepped through, lights suddenly turned on. There stood Theotokis, Aristotelis, Maimoudakis, and Gorillatsos, all beaming with joy — with bananas, drinks, and Aristotelis on music duty as the DJ. \"Did she say yes?\" they shouted. \"Yes! Yes! Yes!\" Rillas called back.\n\n\"But now,\" said Rilena, \"I'm not ready to get married — I haven't planned anything!\" \"Now?\" said Theotokis. \"I have the license from the internet — I'll marry you right now!\" They brought her a bouquet and a white veil for her head. \"You look perfect,\" everyone told her, \"just perfect.\"\n\nRillas stood there beaming, all natural and easygoing as always. Theotokis, on the other hand, put on his most serious face, placed the golden wedding crowns on them, and began: \"The servant of God, Rillas, weds the handmaid of God, Rilena. The handmaid of God, Rilena, weds the servant of God, Rillas...\" He went on and on with official-sounding words, very solemn.\n\nAt some point he said, \"Rillas, do you take Rilena as your wife, to love her forever and take care of her?\" \"I do,\" said Rillas. \"Rilena, do you take Rillas as your husband, to take care of him forever?\" There was a tense pause — \"Uh oh, is she going to say no?\" someone whispered nervously. Then Rilena laughed. \"Of course I take him — I love him so, so much.\"\n\n\"Then, by the power vested in me by the internet,\" announced Theotokis, \"I now pronounce you husband and wife. You may kiss the bride, Rillas!\" Everyone cheered, and the party began — music, dancing, laughter, pure joy.\n\nIn the middle of all the celebration, someone else heard the music from far away and came closer, timidly — tsik, tsik, tsik. It was a monkey nobody recognized. \"What's going on here?\" she asked shyly. Rillas, thrilled as ever, welcomed her at once: \"Come on in! It's a wedding party — come have a great time, eat some bananas with us!\"\n\nMaimoudakis looked at her — and fell in love on the spot. \"Oh my goodness,\" he whispered to himself, staring, completely stunned, nearly tripping over his own feet. \"Who... who is that?\" It turned out her name was Maimoudakena — and from that night on, she became their newest friend. Everyone had a wonderful time, and they all lived happily ever after. The End." },
    gr: { title: "Ο Γάμος του Ρίλλα και της Ρίλενα", text: "Ο Γάμος του Ρίλλα και της Ρίλενα\n\nΜια μέρα, αφού είχε περάσει πολύ καιρό με τη Ρίλενα, ο Ρίλλας αποφάσισε πως έφτασε η ώρα — έπρεπε να της ζητήσει να τον παντρευτεί. Αλλά ήταν πάρα πολύ αγχωμένος. «Αχ Θεέ μου», έλεγε μέσα του, «κι αν μου πει όχι; Κι αν προτιμήσει να βγει με τις φίλες της; Δεν ξέρω τι να κάνω... μπας και πάω να ρωτήσω τα παιδιά τι λένε.»\n\nΕντελώς τυχαία, ο Θεοτόκης κι ο Αριστοτέλης είχαν αποφασίσει την ίδια μέρα να πάνε στη ζούγκλα να βρουν τον Ρίλλα και να δουν τι κάνει. Ξεκίνησαν, έφτασαν στη ζούγκλα, και τον βρήκαν εκεί.\n\n«Έι, Ρίλλα, τι γίνεται φίλε;» «Άσ' το, παιδιά.» «Έλα, τι έπαθες;» ρώτησε ο Αριστοτέλης. «Δεν ξέρω τι να κάνω.» «Χτύπησες μήπως;» «Όχι, όχι, καλά είμαι... είναι για τη Ρίλενα.» «Και ποιο είναι το πρόβλημα;» «Θέλω να της ζητήσω να με παντρευτεί.» «Ωραία!» «Μα κι αν μου πει όχι;» «Δεν θα μάθεις ποτέ αν δεν τη ρωτήσεις...» «Ναι, αλλά θέλω να κάνω κάτι πολύ εντυπωσιακό, ξέρεις.»\n\nΤότε ο Θεοτόκης είχε μια ιδέα. «Ξέρεις ότι μπορώ να σας παντρέψω εγώ ο ίδιος; Έκανα ένα online μάθημα στο ίντερνετ — μπορώ πλέον να τελώ γάμους! Θέλεις να της κάνουμε έκπληξη;» «Μα κι αν μου πει όχι;» «Ας πει όχι τότε! Απλά πες της πώς νιώθεις.» «Εντάξει... εντάξει, ας κάνουμε την έκπληξη.»\n\n«Να το σχέδιο», είπε ο Θεοτόκης. «Απόψε θα σε βοηθήσουμε όλοι. Θα την πας στη λίμνη — το αγαπημένο σας μέρος — και θα της κάνεις πρόταση εκεί. Μετά θα φέρουμε όλους τους φίλους σου να σας κάνουμε έκπληξη. Αν σου πει ναι, θα βγούμε να γιορτάσουμε. Αν σου πει όχι... τότε απλά δεν θα μας φωνάξεις.» «Εντάξει, εντάξει. Αλλά πρέπει να μείνει μυστικό — να μην της πείτε τίποτα!» «Θα το κανονίσουμε. Να πάμε να το πούμε και στον Μαϊμουδάκη και στον Γορίλλατσο;»\n\n«Είναι κι αυτοί φίλοι σου;» γέλασε ο Ρίλλας. «Και τι, εσείς δεν φτάνετε; Έχω τρεις φίλους, αρκετοί είναι!» «Εντάξει, εντάξει», γέλασαν κι αυτοί. «Στάσου, ο Γορίλλατσος δεν είναι... ξάδερφός σου;» «Ναι, ξάδερφός μου — αλλά είναι και φίλος μου φυσικά. Τέλος πάντων, πηγαίνετε να τους το πείτε!»\n\nΟ Θεοτόκης κι ο Αριστοτέλης πήγαν πρώτα και βρήκαν τον Μαϊμουδάκη. «Ο Ρίλλας θέλει να κάνει πρόταση γάμου στη Ρίλενα — θα τους κάνουμε έκπληξη, είσαι μέσα;» «Φυσικά και είμαι μέσα! Ας τη ρωτήσει επιτέλους, σίγουρα θα πει ναι!» Μετά βρήκαν και τον Γορίλλατσο και του είπαν το σχέδιο. «Τέλεια! Ξέρω ότι θα πει ναι, όλα θα πάνε μια χαρά!» Και οι δύο ήταν ενθουσιασμένοι και ρωτούσαν: «Πότε επιτέλους θα της το πει ο Ρίλλας;»\n\nΑλλά πέρασε μια βδομάδα. Μετά δύο βδομάδες. Μετά τρεις, μετά τέσσερις — και ο Ρίλλας ακόμα δεν είχε πει τίποτα. «Νομίζω πως το βάζει στα πόδια», είπε ο Αριστοτέλης στον Θεοτόκη. «Πάμε να τον βρούμε να δούμε τι γίνεται.» Γύρισαν στη ζούγκλα. «Λοιπόν, τι γίνεται;» ρώτησαν. «Θα σας πω τι γίνεται», είπε ο Ρίλλας. «Είμαι σίγουρος ότι θα μου πει όχι.»\n\n«Έλα, Ρίλλα, ρώτα την επιτέλους ό,τι θέλεις να τη ρωτήσεις!» «Να πάμε να της το πούμε εμείς;» «Όχι, όχι! Θα μου χαλάσετε την έκπληξη!» «Καλά — την άλλη βδομάδα τότε. Κανονίστηκε, θα κάνεις την πρόταση την άλλη βδομάδα.» «Τέλεια, τέλεια.» «Εντάξει — εμείς θα ετοιμάσουμε το πάρτι την Κυριακή. Αν σου πει όχι, σφύρα μας έτσι — «σσσσ» — να ξέρουμε να μην βγούμε. Αν σου πει ναι, φέρ' την στο μέρος μετά από λίγο και θα σε περιμένουμε.»\n\nΠέρασε η Δευτέρα, πέρασε η Τρίτη, ο Ρίλλας ήταν κόμπλεξ από το άγχος. Ήρθε και πέρασε η Τετάρτη, η Πέμπτη, η Παρασκευή. Επιτέλους, το Σάββατο, ρώτησε τη Ρίλενα: «Ρίλενα, θες να κάνουμε κάτι την Κυριακή; Να πάμε στο αγαπημένο μας μέρος;» «Φυσικά, πάμε!» του είπε. «Θα είναι τέλεια», της είπε. «Θα φέρω μπανάνες — εσύ δεν χρειάζεται να κάνεις τίποτα, θα τα κανονίσω όλα εγώ.»\n\nΉρθε η Κυριακή. Ο Ρίλλας ίδρωνε από το άγχος, τρομοκρατημένος μήπως του πει όχι. Πήγαν στη λίμνη — ήταν τόσο όμορφα εκεί, ολοκάθαρος ουρανός, υπέροχη μέρα. «Να της το πω; Να μην της το πω; Να της το πω...» σκεφτόταν συνέχεια. Τελικά είπε: «Ρίλενα...» «Ναι, Ρίλλα; Θες να μου πεις κάτι;» «Εγώ... ναι...» «Έλα, αγάπη μου, καταλαβαίνω ότι κάτι σε απασχολεί — πες μου, δεν πειράζει.»\n\nΤότε σοβάρεψε, έβγαλε ένα δαχτυλίδι, και της το έδωσε. «Ρίλενα», της είπε, «θα με παντρευτείς;» «Θεέ μου», είπε εκείνη, «με έκανες τόσο ευτυχισμένη! Φυσικά, ναι — σ' αγαπώ πάρα πολύ. Περίμενα τόσο καιρό, ειλικρινά νόμιζα ότι δεν θα με ρωτούσες ποτέ, γιατί περνάμε πάντα τόσο υπέροχα μαζί. Ναι, ας παντρευτούμε!»\n\nΚάθισαν λίγο ακόμα δίπλα στη λίμνη, αγκαλιές, φιλιά, τόσο ευτυχισμένοι. «Έχω κι άλλη μια έκπληξη για σένα», της είπε ο Ρίλλας. «Τι έκπληξη; Έλα μαζί μου!» Την οδήγησε σ' ένα ξέφωτο, μέσα στη φεγγαρόλουστη νύχτα.\n\nΔέντρα και κλαδιά ήταν τοποθετημένα για να κρύβουν την είσοδο, και μόλις πέρασαν μέσα, άναψαν ξαφνικά φώτα. Εκεί στέκονταν ο Θεοτόκης, ο Αριστοτέλης, ο Μαϊμουδάκης και ο Γορίλλατσος, όλοι λάμποντας από χαρά — με μπανάνες, ποτά, και τον Αριστοτέλη στα ντεκς ως DJ. «Σας είπε ναι;» φώναξαν. «Ναι! Ναι! Ναι!» φώναξε πίσω ο Ρίλλας.\n\n«Μα τώρα», είπε η Ρίλενα, «δεν είμαι έτοιμη να παντρευτώ — δεν έχω σχεδιάσει τίποτα!» «Τώρα;» είπε ο Θεοτόκης. «Έχω την άδεια από το ίντερνετ — θα σας παντρέψω αμέσως!» Της έφεραν μια ανθοδέσμη κι ένα άσπρο βέλο για το κεφάλι της. «Είσαι τέλεια», της έλεγαν όλοι, «απλά τέλεια.»\n\nΟ Ρίλλας στεκόταν λάμποντας, φυσικός κι απλός όπως πάντα. Ο Θεοτόκης, από την άλλη, φόρεσε το πιο σοβαρό του ύφος, τους έβαλε τα χρυσά στέφανα, και ξεκίνησε: «Ο δούλος του Θεού Ρίλλας νυμφεύεται την δούλη του Θεού Ρίλενα. Η δούλη του Θεού Ρίλενα νυμφεύεται τον δούλο του Θεού Ρίλλα...» Συνέχισε έτσι με επίσημα λόγια, πάρα πολύ σοβαρός.\n\nΚάποια στιγμή είπε: «Ρίλλα, δέχεσαι τη Ρίλενα ως σύζυγό σου, να την αγαπάς για πάντα και να τη φροντίζεις;» «Δέχομαι», είπε ο Ρίλλας. «Ρίλενα, δέχεσαι τον Ρίλλα ως σύζυγό σου, να τον φροντίζεις για πάντα;» Έγινε μια αγωνιώδης παύση — «Μπα, μήπως πει όχι;» ψιθύρισε κάποιος νευρικά. Τότε η Ρίλενα γέλασε. «Φυσικά και τον δέχομαι — τον αγαπώ πάρα, πάρα πολύ.»\n\n«Τότε, με τη δύναμη που μου έδωσε το ίντερνετ», ανακοίνωσε ο Θεοτόκης, «σας ανακηρύσσω άντρα και γυναίκα. Μπορείς να φιλήσεις τη νύφη, Ρίλλα!» Όλοι ζητωκραύγασαν, και το πάρτι ξεκίνησε — μουσική, χορός, γέλια, καθαρή χαρά.\n\nΜέσα σ' όλο αυτό το γλέντι, κάποια άλλη άκουσε τη μουσική από μακριά και πλησίασε δειλά — τσικ, τσικ, τσικ. Ήταν μια μαϊμού που κανείς δεν αναγνώρισε. «Τι γίνεται εδώ;» ρώτησε ντροπαλά. Ο Ρίλλας, ενθουσιασμένος όπως πάντα, την καλωσόρισε αμέσως: «Έλα μέσα! Είναι πάρτι γάμου — έλα να περάσεις τέλεια, φάε καμιά μπανάνα μαζί μας!»\n\nΟ Μαϊμουδάκης την κοίταξε — κι ερωτεύτηκε επιτόπου. «Θεέ μου», ψιθύρισε μέσα του, κοιτάζοντάς την, τελείως σαστισμένος, παραλίγο να σκοντάψει στα ίδια του τα πόδια. «Ποια... ποια είναι αυτή;» Αποδείχτηκε πως τη λέγανε Μαϊμουδάκενα — κι από κείνη τη νύχτα έγινε η νεότερη φίλη τους. Όλοι πέρασαν υπέροχα, και έζησαν όλοι καλά κι εμείς καλύτερα. Τέλος." }
  }
,
  10: {
    en: { title: "The Birth of Rilaki", text: "The Birth of Rilaki\n\nOnce upon a time, three friends were inseparable — Theotokis, Aristotelis, and Rillas. Rillas was now married to Rilena, and one day she came up to him, glowing and excited. \"Oh my God, Rillas, you won't believe it!\" she said. \"What happened? What won't I believe? Did crocodiles come and steal our bananas? Tell me!\" \"I'm telling you, you won't believe it,\" she laughed. \"I'm so happy!\" \"Oh my God, something happened and you're teasing me now!\" \"Rillas, focus. Are you ready? I'm pregnant. We're going to have a baby!\"\n\nRillas was thrilled beyond words. \"Oh my goodness! That's wonderful! I love you so much, we're going to have a baby! We have to name it,\" he told Rilena. \"I always wanted, if it's a boy, to name him Rilaki. If it's a girl, we'll call her Rilakena.\" \"We don't know yet if it'll be a boy or a girl,\" Rilena told him. \"Okay, we'll have the names ready either way,\" he answered.\n\nA day passed, then two, and Rilena's belly began to grow. Rillas started to worry. \"Oh no, what if something happens and my child isn't okay? I need to talk to someone! I'll go find Theotokis and Aristotelis and see what they think.\" He told Rilena he'd be gone for a bit. \"Where are you going, Rillas? I'm pregnant!\" \"I'm going to find my friends, to tell them the good news.\" \"Okay, okay.\"\n\nSo he set off for the city, jumping from tree to tree, grabbing a banana or two along the way. When he arrived, he couldn't remember which neighborhood his friends lived in. \"Oh no,\" he thought, \"if I keep doing this, the police are going to come round us up! What do I do now? I need to remember where Theotokis's house is.\" Then he remembered a landmark — a statue of a man pointing at the sky. \"I'll go find that statue. But no one can see me, or they'll get scared.\"\n\nHe leapt from rooftop to rooftop, staying hidden, until he spotted the statue. He climbed down low. \"Now which house is it? I have to call out!\" \"Theotoooooookis! Theotoooooookis!\"\n\nTheotokis happened to be home and heard a strange \"psst, psst, psst.\" He went outside to see what was going on, but at first couldn't tell who was calling him. \"Rillas, is that you?\" he finally asked, recognizing his friend's voice. \"Come inside, quick!\"\n\nTheotokis called Aristotelis right away, and once both boys were there, they asked Rillas what was wrong. \"Guys, I have a big problem,\" he said. \"What happened?\" \"Rilena's pregnant!\" \"Dude, that's the best news ever! Didn't you always want a baby?\" \"Yes, but now I'm really stressed out.\" \"Why are you stressed?\" \"What if something goes wrong? What if something happens to Rilena?\" \"No way, don't think like that! Wait until the baby's born and we'll see. How do you know something will go wrong before it even happens?\" \"I don't know...\" \"Well then, why are you stressing out right now? Go home and take care of your wife. And if you need anything at all, we'll be right here for you.\" Theotokis handed him a phone. \"Call us right away if anything happens,\" he told him. \"Okay, okay.\"\n\nRillas went back to the jungle, and days passed, months passed. One day, Rilena suddenly told him: \"I'm giving birth! I'm giving birth!\" Rillas panicked at once and called Theotokis and Aristotelis on the phone to come help. They came running. Rilena started having contractions and the baby was on its way. Rillas looked over — and fainted! \"Oh my God!\" shouted Aristotelis. \"Instead of Rilena being in pain, Rillas fainted! What is happening here?\" They woke him up. \"Are you okay?\" \"Yeah, I'm fine,\" he said. \"I just got stressed and passed out.\"\n\nA little later, Rilena called out again: \"I'm giving birth! I'm giving birth!\" Rillas looked again — and fainted a second time! \"Oh my God,\" said Theotokis. They carried him to the living room and got him settled. \"Sit here, you'll get to see Rilena in a moment.\" Finally, Rilena gave birth to a beautiful, perfectly healthy baby boy.\n\nRillas woke up, dazed. \"Where am I? Where's Rilena? Where's the baby? Oh my God, panic!\" Theotokis gave him a light tap on the face. \"Focus! Focus!\" he told him.\n\nThen Rillas turned and saw his son. Little Rilaki! He was overjoyed. He hugged Rilena tightly. \"Thank you,\" he told her. \"Thank you forever, Rilena. I fainted twice...\" Everyone laughed.\n\nRillas made a promise then: \"I'm going to be the best dad in the world, and I'll always take care of you and Rilaki. And my two best friends are going to be his godfathers! I know we don't do baptisms, but they'll be his godfathers forever. Thank you, Theotokis and Aristotelis!\"\n\nAnd they all lived happily ever after, and we lived even better." },
    gr: { title: "\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000", text: "\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000" }
  }
  ,
  11: {
    en: { title: "New Friends for Rilaki", text: "New Friends for Rilaki\n\nOnce upon a time, Theotokis and Aristotelis decided it was time to go see their friends — Rillas, Rilena, and their son, Rilaki. It had been far too long since their last visit. In the meantime, the monkeys had come back too — Maimudakis and Maimudakena — and when the boys asked, they happily agreed to come along, bringing with them two little boys of their own, Dakis and Akis.\n\nThey hopped on their bikes and set off — vroom, vroom, vroom! — and pulled up outside Rillas's door. They knocked. \"Hey, Rillas!\" Nothing. They knocked again. This time a little gorilla popped his head out. \"Hey, look who's here!\" \"Wait — who are you?\" \"It's me, Rilaki! Oh my goodness, it's Theotokis and Aristotelis! You haven't visited in so long, I've grown so much! Where are my dads?\" \"They're sleeping.\" \"Sleeping? Let's go wake them up!\" \"They're having a siesta. Okay, okay.\"\n\nThey found Rillas groggy and half-asleep. \"Ugh, guys... why did you wake us up? You haven't come to see us in ages!\" \"Wait, wait — the monkeys haven't even met your son yet. It's the perfect chance, let's do it today.\" \"Okay, okay, let's go.\"\n\nThey started climbing into the gorilla-cars, but stopped. \"No, wait — let's go wake up the monkeys too, so they can come along.\" Everyone piled into the gorilla-cars and the monkey-cars, and off they all went — vroom, vroom, vroom!\n\nThey arrived at the monkeys' house. The kids spotted the monkeys, ducked away to hide for a moment, then came out to help. \"Hey there, monkey!\" \"Oh, hey guys, what's up?\" \"We came to see you for a bit.\" While the grown-ups chatted, the kids noticed a big pile of bananas lying around. Bored and full of energy, they started chucking bananas at each other, laughing as they ducked and dodged behind the trees. Suddenly, from somewhere deep inside a tree, an old, gravelly voice called out: \"Who's throwing the bananas?\"\n\nThe kids kept right on throwing — whoosh, splat, whoosh — darting behind trees so no one would catch them in the act. But the monkey wasn't fooled. He marched over, grabbed the two little culprits by the ears, and pulled them out of hiding. \"Come out of there, come on out!\" Out tumbled two little rascals — Dakis and Akis! Rillas, Rilena, and Rilaki said hello and introduced Aristotelis and Theotokis as their \"two very naughty friends.\" But Dakis and Akis crossed their arms. \"We don't want them. They're not good friends.\" \"Why not, guys? What did they ever do to you?\" \"Bad friends. We don't like them. We don't like them at all.\"\n\nSo Theotokis decided to win them over. \"I have a magic trick to show you!\" \"Okay, okay, let's see it!\" \"Rilaki, Dakis, Akis — go stand in a line.\" He grabbed one banana... then a second... then a third — and started juggling them! \"Whoa, magic!\" the kids shouted, thrilled to bits.\n\n\"I have a trick too,\" said Aristotelis, and whispered a secret to the monkey. He and Theotokis walked over and stood beside a big tree. Theotokis held up a sheet in front of Aristotelis and counted, \"One, two, three...\" and dropped it. Aristotelis was gone! \"Oh my goodness!\" The kids' minds were blown — they had no idea he'd simply slipped behind the tree, and once they figured it out, they burst out laughing.\n\n\"One more trick,\" Theotokis announced. \"I'll make Rillas and the monkey disappear!\" The kids' jaws dropped. He did the same trick with the sheet — \"One, two, three... ta-da!\" — and Rillas and the monkey vanished (they had simply ducked out of sight). The kids went wild. \"Bravo, bravo! You're the best!\"\n\nThen Rilaki had an idea. \"Should we cause a little trouble?\" \"Yes! Remember those bananas?\" \"Let's have a banana war!\" Dakis, Akis, and Rilaki teamed up and started flinging bananas everywhere. The grown-up gorillas grabbed a shield off one of the motorbikes — bam, bam! — and crept forward together in a line. Then, all at once, they shouted \"Attack!\" and closed in from every side, surrounding Dakis, Akis, and Rilaki completely.\n\nThe kids had to admit it — grown-ups really were a little bit smarter after all! But more than anything, it was the start of a beautiful friendship between Dakis, Akis, and Rilaki.\n\nThey spent the whole afternoon playing and laughing together, until at last the sky went dark. \"It's gotten late,\" said Aristotelis and Theotokis. \"Time to head home — thanks for everything, guys!\" They fired up the bikes — vroom, vroom, vroom, vroom! — and rode off home. Everyone went to sleep. \"Goodnight, kids.\" \"Goodnight, monkey.\"" },
    gr: { title: "Νέοι Φίλοι για το Ριλάκι", text: "Νέοι Φίλοι για το Ριλάκι\n\nΜια φορά κι έναν καιρό, ο Θεοτόκης και ο Αριστοτέλης αποφάσισαν πως ήταν καιρός να πάνε να δουν τους φίλους τους — τον Ρίλλα, τη Ρίλενα και το γιο τους, το Ριλάκι. Είχαν πάρα πολύ καιρό να τους επισκεφτούν. Στο μεταξύ, είχαν επιστρέψει και οι μαϊμούδες — ο Μαϊμουδάκης και η Μαϊμουδάκενα — και όταν τα παιδιά τους ρώτησαν, δέχτηκαν με χαρά να έρθουν κι αυτοί, φέρνοντας μαζί τους δύο δικά τους αγοράκια, τον Δάκη και τον Άκη.\n\nΑνέβηκαν στις μηχανές τους — ντιν ντιν ντιν! — και έφτασαν στο σπίτι του Ρίλλα. Χτύπησαν την πόρτα. «Ε, Ρίλλα!» Καμία απάντηση. Χτύπησαν ξανά. Αυτή τη φορά βγήκε ένα μικρό γοριλλάκι. «Κοιτάξτε ποιοι είναι εδώ!» «Ε, ποιοι είστε εσείς;» «Είμαι το Ριλάκι! Παναγία μου, είστε ο Θεοτόκης και ο Αριστοτέλης! Έχετε τόσο καιρό να έρθετε, μεγάλωσα πολύ! Πού είναι οι μπαμπάδες μου;» «Κοιμούνται.» «Γιατί κοιμούνται; Πάμε να τους ξυπνήσουμε!» «Κάνουν σιέστα. Εντάξει, εντάξει.»\n\nΒρήκαν τον Ρίλλα μισοκοιμισμένο. «Ωχ, παιδιά... γιατί μας ξυπνήσατε; Έχετε τόσο καιρό να 'ρθετε να μας δείτε!» «Κάτσε, κάτσε — ούτε οι μαϊμούδες έχουν δει ακόμα το παιδί σου. Είναι καλή ευκαιρία, ας το κάνουμε σήμερα.» «Εντάξει, εντάξει, πάμε.»\n\nΕτοιμάστηκαν να μπουν στα ριλλοαυτοκίνητα, αλλά σταμάτησαν. «Όχι, στάσου — πάμε πρώτα να ξυπνήσουμε και τις μαϊμούδες, να έρθουν κι αυτές.» Μπήκαν όλοι στα ριλλοαυτοκίνητα και στα μαϊμουδοαυτοκίνητα, και ξεκίνησαν όλοι μαζί — ντιν ντιν ντιν!\n\nΈφτασαν στο σπίτι των μαϊμούδων. Τα παιδιά είδαν τις μαϊμούδες, κρύφτηκαν για λίγο και μετά βγήκαν να βοηθήσουν. «Έλα ρε μαϊμού!» «Ε, παιδιά, τι έγινε;» «Ήρθαμε να σας δούμε λίγο.» Όσο μιλούσαν οι μεγάλοι, τα παιδιά πρόσεξαν ότι υπήρχαν πολλές μπανάνες τριγύρω. Βαρέθηκαν και άρχισαν να πετάνε μπανάνες ο ένας στον άλλον, γελώντας και κρυβόμενοι πίσω από τα δέντρα. Ξαφνικά, μέσα από ένα δέντρο ακούστηκε μια βαθιά φωνή, σαν παππού: «Ποιος πετάει τις μπανάνες;»\n\nΤα παιδιά συνέχισαν να πετάνε — φσιου, πλατς, φσιου — κρυμμένα πίσω από τα δέντρα για να μην τους δουν. Η μαϊμού όμως δεν την πάτησε. Πήγε, τους έπιασε από τα αυτιά και τους τράβηξε έξω από την κρυψώνα τους. «Ελάτε έξω, ελάτε έξω!» Βγήκαν δύο μικροί κατεργάρηδες — ο Δάκης και ο Άκης! Ο Ρίλλας, η Ρίλενα και το Ριλάκι τους καλωσόρισαν, και σύστησαν τον Αριστοτέλη και τον Θεοτόκη σαν «δύο πολύ κακούς φίλους». Ο Δάκης και ο Άκης όμως σταύρωσαν τα χέρια τους. «Δεν τους θέλουμε. Δεν είναι καλοί φίλοι.» «Γιατί ρε παιδιά; Τι σας έκαναν;» «Κακοί φίλοι. Δεν μας αρέσουν, δεν μας αρέσουν καθόλου.»\n\nΟ Θεοτόκης αποφάσισε να τους κερδίσει. «Έχω ένα μαγικό να σας δείξω!» «Εντάξει, εντάξει, να το δούμε!» «Ριλάκι, Δάκη, Άκη — πηγαίνετε σε μια γραμμή.» Πήρε μια μπανάνα... μετά δεύτερη... μετά τρίτη — και άρχισε να κάνει ζογκλερικά! «Παναγία μου, μαγικό!» φώναξαν ενθουσιασμένα τα παιδιά.\n\n«Έχω κι εγώ ένα μαγικό,» είπε ο Αριστοτέλης, και ψιθύρισε ένα μυστικό στη μαϊμού. Πήγε με τον Θεοτόκη και στάθηκαν δίπλα σε ένα μεγάλο δέντρο. Ο Θεοτόκης έβαλε ένα σεντόνι μπροστά από τον Αριστοτέλη και μέτρησε: «Ένα, δύο, τρία...» και το τράβηξε. Ο Αριστοτέλης είχε εξαφανιστεί! «Παναγία μου!» Τα παιδιά τρελάθηκαν — δεν ήξεραν ότι απλώς είχε κρυφτεί πίσω από το δέντρο, και ξεκαρδίστηκαν στα γέλια όταν το κατάλαβαν.\n\n«Ένα τελευταίο μαγικό,» ανακοίνωσε ο Θεοτόκης. «Θα εξαφανίσω τον Ρίλλα και τη μαϊμού!» Τα παιδιά έμειναν με το στόμα ανοιχτό. Έκανε το ίδιο κόλπο με το σεντόνι — «Ένα, δύο, τρία... Ταρά!» — και ο Ρίλλας και η μαϊμού εξαφανίστηκαν (είχαν απλώς κρυφτεί). Τα παιδιά ενθουσιάστηκαν: «Μπράβο, μπράβο! Είσαι ο καλύτερος!»\n\nΤότε το Ριλάκι είπε: «Να κάνουμε καμιά ζαβολιά;» «Ναι! Θυμάστε τις μπανάνες;» «Πάμε για μπανανοπόλεμο!» Ο Δάκης, ο Άκης και το Ριλάκι έγιναν μια ομάδα και άρχισαν να πετάνε μπανάνες παντού. Οι μεγάλοι γορίλες πήραν μια ασπίδα από τη μηχανή — μπαμ, μπαμ! — και προχώρησαν σιγά-σιγά σε μια γραμμή. Ξαφνικά φώναξαν: «Επίθεση!» και εγκλώβισαν τον Δάκη, τον Άκη και το Ριλάκι από παντού.\n\nΤα παιδιά κατάλαβαν πως οι μεγάλοι είναι, τελικά, λίγο πιο έξυπνοι! Αλλά αυτή ήταν η αρχή μιας πανέμορφης φιλίας ανάμεσα στον Δάκη, τον Άκη και το Ριλάκι.\n\nΈπαιξαν, γέλασαν και πέρασαν υπέροχα όλο το απόγευμα, μέχρι που νύχτωσε. «Νύχτωσε,» είπαν ο Αριστοτέλης και ο Θεοτόκης. «Πάμε σπίτι τώρα — ευχαριστούμε για όλα, παιδιά!» Έβαλαν μπρος τις μηχανές — ντιν ντιν ντιν ντιν! — και έφυγαν για το σπίτι. Πήγαν όλοι σπίτι και αποκοιμήθηκαν. «Καληνύχτα, παιδιά.» «Καληνύχτα, μαϊμού.»" }
  },
  12: {
    en: {"title":"Camping with Rillas","text":"Camping with Rillas\n\nOne day, Theotokis said to Aristotelis, \"Hey, want to go camping sometime?\" Aristotelis replied, \"We'll freeze to death!\" \"Come on, let's go. Do we have tents?\" \"No.\" \"Sleeping bags to sleep in?\" \"No.\" \"Flashlights?\" \"No.\" \"So what do we actually have?\" \"Nothing.\" \"Then we need to go buy some stuff!\" \"Okay, okay.\"\n\nThey hopped on their bikes — vroom, vroom, vroom! — and rode to the store. They bought everything: tents, sleeping bags, flashlights, and everything they'd need to cook. They even arranged to leave early Friday morning, so they'd have three whole days — Friday, Saturday, and Sunday — for their trip.\n\nOne question remained: \"Where should we go camping?\" \"Let's find Rillas and the monkey — they camp in the wild all the time, they can show us a good spot.\" \"Great idea, let's go!\"\n\nThey found Rillas. \"Hey, Rillas!\" \"What can I do for you, guys?\" \"We want to go camping.\" Rillas laughed. \"Camping? But you're humans — we live in nature every single day! If you start a fire in the jungle, we'll all be in trouble!\" Then he turned serious. \"Alright, we'll find a spot near a lake. Do you want Rilaki to come too?\" \"Yes, yes!\" \"Let's tell the monkey to bring Dakis and Akis along.\"\n\nThey went to the monkeys' house. \"Little monkey! Hey, little monkey!\" Dakis popped out. \"What can I do for you, guys?\" \"We want to go camping!\" \"I'll go get my dad.\" Maimudakis came out. \"What can I do for you, guys?\" Rillas explained, \"They want to sleep outside, in nature!\" \"Seriously? Theotokis and Aristotelis?\" \"Yes, they want to give it a try.\" \"Alright, alright, let's go.\"\n\nThey decided to pick a spot where lots of animals lived — maybe even a tiger or two — to see if their two friends could really handle camping. So off they all went: Maimudakis, Dakis, Akis, Rilaki, Rillas, Theotokis, and Aristotelis. They found a beautiful, lush green spot right by the lake — that's where they'd set up camp.\n\n\"Should we pitch our tents?\" asked Theotokis. \"You don't even know how,\" teased Rillas. Theotokis tried, but his tent kept collapsing, again and again. Aristotelis, meanwhile, had his own tent up in no time. \"Need a hand?\" \"No, I've got it!\" A little later, though: \"Okay, fine, a little help would be nice.\" Together they finished both tents and tucked their sleeping bags and flashlights inside.\n\nAs night fell, they asked, \"Should we light a fire and cook something?\" \"We'll roast you some bananas on the coals,\" Rillas suggested. The two friends had never heard of such a thing, but they happily agreed. Rillas brought back an armful of bananas, they lit the fire, ate their fill under the stars, and went off to sleep.\n\nLate that night, Rilaki secretly woke up Dakis and Akis. \"I want to play a prank on Aristotelis and Theotokis!\" \"What kind of prank?\" \"Let's make animal noises and scare them a little.\" They crept outside and started: \"Hoo-hoo! Hoo-hoo!\" Theotokis woke up terrified and rushed to Aristotelis's tent. \"Do you hear that?\" \"I don't hear anything.\" The noises kept going. \"I don't know... let's sleep together, I'm a little scared!\" \"Okay.\"\n\nA little while later came a deep \"Roooar! Roooar!\" Certain it was a tiger, they panicked and ran to wake up Rillas. Meanwhile, Rilaki, Dakis, and Akis had already slipped back into their own tents. Rillas looked around. \"Guys, there's nothing here.\" \"No, no — come sleep with us, we heard it clearly!\" \"Okay, okay.\"\n\nThe next morning, Rillas, Theotokis, and Aristotelis woke up exhausted. Rilaki, Dakis, and Akis couldn't stop giggling. \"What's so funny?\" \"Nothing, nothing.\" Still, everyone had a wonderful time out in the wild. Little by little, Rillas and Maimudakis began to suspect the kids were behind it all, since Theotokis and Aristotelis had been so badly spooked.\n\nLater, they asked Theotokis and Aristotelis, \"What did you hear last night?\" \"Something like... hoo-hoo! Roooar!\" So they called over Dakis, Akis, and Rilaki. \"Did you pull a prank?\" \"We did.\" \"Then we have to get you back! Tonight, we'll wait for you to fall asleep, then we'll hide — and when you wake up looking for us, we won't be anywhere to be found.\" \"Okay, okay.\"\n\nThat evening, Maimudakis asked the kids, \"Are you three sleeping together tonight?\" \"Yes! Sleepover! It's going to be amazing!\" As soon as the kids drifted off, Rillas woke up Theotokis, Aristotelis, and Maimudakis. \"Let's go do the prank!\" They climbed high up into a tree and started dropping little pebbles onto the kids' tent.\n\nDakis woke up first. \"Something's happening — it's raining!\" \"It's summer, it can't be raining,\" said Akis. They went outside to check, but there was nothing there. The moment they climbed back in — tap, tap, tap! \"Let's go wake up our dads!\" They ran from tent to tent — all empty! \"We're all alone! Help, help!\" All three kids burst into tears.\n\nJust then, Rillas dropped down from the tree. \"Boo!\" The kids were scared out of their wits. \"Now tell me — did you bother Theotokis and Aristotelis last night?\" \"Yes... we learned our lesson, we won't do it again.\" \"Are you sure?\" Dakis and Akis snickered quietly. \"Yes, yes...\" Rillas turned to Theotokis and Aristotelis. \"That wasn't right of them — it was your first time camping, and we scared you. We're sorry.\" \"It's okay,\" they said, smiling.\n\nEveryone had a wonderful weekend together. On Sunday morning, they hopped back on their bikes — vroom, vroom, vroom! — and rode home, full of brand-new memories from their very first camping trip."},
    gr: {"title":"Το Κάμπινγκ με τον Ρίλλα","text":"Το Κάμπινγκ με τον Ρίλλα\n\nΜια μέρα, ο Θεοτόκης είπε στον Αριστοτέλη: «Αριστοτέλη, πάμε καμιά φορά κάμπινγκ;» Ο Αριστοτέλης απάντησε: «Θα ξεπαγιάσουμε!» «Έλα, πάμε. Έχουμε σκηνές;» «Όχι.» «Έχουμε υπνόσακους για να κοιμηθούμε μέσα;» «Όχι.» «Έχουμε φακούς;» «Όχι.» «Τι έχουμε δηλαδή;» «Τίποτα.» «Τότε πρέπει να πάμε να αγοράσουμε!» «Εντάξει, εντάξει.»\n\nΑνέβηκαν στις μηχανές τους — ντιν ντιν ντιν! — και πήγαν στο κατάστημα. Αγόρασαν τα πάντα: σκηνές, υπνόσακους, φακούς, ό,τι χρειάζονταν για να μαγειρέψουν. Κανόνισαν μάλιστα να λείψουν το πρωί της Παρασκευής, ώστε να έχουν μπροστά τους τρεις ολόκληρες μέρες — Παρασκευή, Σάββατο και Κυριακή — για την εκδρομή τους.\n\nΑπόμεινε ένα ερώτημα: «Πού να πάμε κάμπινγκ;» «Ας πάμε να βρούμε τον Ρίλλα και το μαϊμουδάκι, να μας δείξουν έναν καλό τόπο — αυτοί κατασκηνώνουν συνέχεια στην εξοχή.» «Καλή ιδέα, πάμε!»\n\nΒρήκαν τον Ρίλλα. «Ε, Ρίλλα!» «Τι μπορώ να κάνω για σας, παιδιά;» «Θέλουμε να πάμε κάμπινγκ.» Ο Ρίλλας γέλασε: «Κάμπινγκ; Μα εσείς είστε άνθρωποι — εμείς ζούμε στη φύση κάθε μέρα! Αν βάλετε φωτιά στη ζούγκλα, θα μπλέξουμε όλοι!» Μετά σοβάρεψε: «Εντάξει, θα βρούμε έναν τόπο κοντά σε μια λίμνη. Θέλετε να έρθει και το Ριλάκι;» «Ναι, ναι!» «Ας πούμε και στο μαϊμουδάκι να φέρει τον Δάκη και τον Άκη.»\n\nΠήγαν στο σπίτι των μαϊμούδων. «Μαϊμουδάκι! Ε, μαϊμουδάκι!» Βγήκε ο Δάκης. «Τι μπορώ να κάνω, παιδιά;» «Θέλουμε να πάμε κάμπινγκ!» «Πάω να φωνάξω τον μπαμπά.» Βγήκε ο Μαϊμουδάκης. «Τι μπορώ να κάνω, παιδιά;» εξήγησε ο Ρίλλας: «Θέλουν να κοιμηθούν έξω, στη φύση!» «Σοβαρά; Ο Θεοτόκης και ο Αριστοτέλης;» «Ναι, θέλουν να το δοκιμάσουν.» «Εντάξει, εντάξει, ας πάμε.»\n\nΑποφάσισαν να διαλέξουν έναν τόπο όπου ζούσαν πολλά ζώα — ίσως και καμιά τίγρη — για να δουν αν οι δύο φίλοι άντεχαν πραγματικά το κάμπινγκ. Ξεκίνησαν όλοι μαζί: ο Μαϊμουδάκης, ο Δάκης, ο Άκης, το Ριλάκι, ο Ρίλλας, ο Θεοτόκης και ο Αριστοτέλης. Βρήκαν έναν πανέμορφο καταπράσινο τόπο μπροστά στη λίμνη — εκεί θα έστηναν το καταυλισμό τους.\n\n«Να στήσουμε τις σκηνές μας;» ρώτησε ο Θεοτόκης. «Δεν ξέρετε καν πώς στήνονται,» πείραξε ο Ρίλλας. Ο Θεοτόκης προσπάθησε, μα η σκηνή έπεφτε ξανά και ξανά. Ο Αριστοτέλης, αντίθετα, έστησε τη δική του σε ελάχιστο χρόνο. «Θες βοήθεια;» «Όχι, τα καταφέρνω!» Λίγο αργότερα, όμως: «Εντάξει, λίγη βοήθεια θα με βόλευε.» Μαζί έστησαν και τις δύο σκηνές, και έβαλαν μέσα τους υπνόσακους και τους φακούς.\n\nΚαθώς νύχτωνε, ρώτησαν: «Ν' ανάψουμε φωτιά, να φτιάξουμε κάτι να φάμε;» «Θα σας ψήσουμε μπανάνες στα κάρβουνα,» πρότεινε ο Ρίλλας. Οι δύο φίλοι δεν είχαν ξανακούσει κάτι τέτοιο, αλλά δέχτηκαν πρόθυμα. Ο Ρίλλας έφερε πολλές μπανάνες, άναψαν τη φωτιά, έφαγαν χορταστικά κάτω από τ' αστέρια και πήγαν να κοιμηθούν.\n\nΑργά τη νύχτα, το Ριλάκι ξύπνησε στα κρυφά τον Δάκη και τον Άκη. «Θέλω να κάνουμε μια φάρσα στον Αριστοτέλη και τον Θεοτόκη!» «Ποια φάρσα;» «Να κάνουμε ήχους από ζώα, να τους τρομάξουμε λίγο.» Βγήκαν έξω και άρχισαν: «Ου-ου! Ου-ου!» Ο Θεοτόκης ξύπνησε τρομαγμένος και πήγε στη σκηνή του Αριστοτέλη. «Ακούς τίποτα;» «Δεν ακούω τίποτα.» Οι ήχοι συνέχισαν. «Δεν το ήξερα... ας κοιμηθούμε μαζί, φοβάμαι λίγο!» «Εντάξει.»\n\nΛίγο αργότερα ακούστηκε ένα βαθύ «Ρωωρ! Ρωωρ!» Πανικοβλήθηκαν, νομίζοντας πως ήταν τίγρη, και έτρεξαν να ξυπνήσουν τον Ρίλλα. Στο μεταξύ, το Ριλάκι, ο Δάκης και ο Άκης είχαν προλάβει να γλιστρήσουν πίσω στις σκηνές τους. Ο Ρίλλας κοίταξε τριγύρω. «Παιδιά, δεν υπάρχει τίποτα εδώ.» «Όχι, όχι — έλα να κοιμηθείς μαζί μας, το ακούσαμε καθαρά!» «Εντάξει, εντάξει.»\n\nΤο επόμενο πρωί, ο Ρίλλας, ο Θεοτόκης και ο Αριστοτέλης ξύπνησαν εξαντλημένοι. Το Ριλάκι, ο Δάκης και ο Άκης χαχάνιζαν ασταμάτητα. «Με τι γελάτε;» «Με τίποτα, με τίποτα.» Πέρασαν όμως πολύ όμορφα στην εξοχή. Σιγά σιγά, ο Ρίλλας και ο Μαϊμουδάκης άρχισαν να υποψιάζονται ότι τα παιδιά είχαν κάνει κάτι, αφού ο Θεοτόκης και ο Αριστοτέλης είχαν τρομάξει τόσο πολύ.\n\nΛίγο αργότερα, ρώτησαν τον Θεοτόκη και τον Αριστοτέλη: «Τι ακούσατε χθες βράδυ;» «Κάτι σαν... Ου-ου! Ρωωρ!» Τότε κάλεσαν τον Δάκη, τον Άκη και το Ριλάκι. «Κάνατε φάρσα;» «Κάναμε.» «Πρέπει να ανταποδώσουμε! Απόψε θα περιμένουμε να κοιμηθούν, μετά θα κρυφτούμε — κι όταν ξυπνήσουν και μας ψάξουν, δεν θα είμαστε πουθενά.» «Εντάξει, εντάξει.»\n\nΤο βράδυ, ο Μαϊμουδάκης ρώτησε τα παιδιά: «Θα κοιμηθείτε μαζί απόψε, εσείς οι τρεις;» «Ναι, sleepover! Θα περάσουμε τέλεια!» Μόλις τα παιδιά αποκοιμήθηκαν, ο Ρίλλας ξύπνησε τον Θεοτόκη, τον Αριστοτέλη και τον Μαϊμουδάκη. «Πάμε να κάνουμε τη φάρσα!» Ανέβηκαν ψηλά σε ένα δέντρο και άρχισαν να ρίχνουν βοτσαλάκια πάνω στη σκηνή.\n\nΟ Δάκης ξύπνησε πρώτος. «Κάτι γίνεται — βρέχει!» «Είναι καλοκαίρι, δεν μπορεί να βρέχει,» είπε ο Άκης. Βγήκαν να δουν, μα δεν υπήρχε τίποτα. Μόλις ξαναμπήκαν μέσα — τακ, τακ, τακ! «Πάμε να ξυπνήσουμε τους μπαμπάδες!» Έτρεξαν από σκηνή σε σκηνή — όλες άδειες! «Μείναμε μόνοι μας! Βοήθεια, βοήθεια!» Τα τρία παιδιά ξέσπασαν σε κλάματα.\n\nΤότε κατέβηκε ο Ρίλλας από το δέντρο. «Μπου!» Τα παιδιά τρόμαξαν πάρα πολύ. «Πείτε μου — ενοχλήσατε χθες τον Θεοτόκη και τον Αριστοτέλη;» «Ναι... μάθαμε το μάθημά μας, δεν θα το ξανακάνουμε.» «Σίγουρα;» Ο Δάκης και ο Άκης γέλασαν σιγανά. «Ναι, ναι...» Ο Ρίλλας γύρισε στον Θεοτόκη και τον Αριστοτέλη: «Δεν ήταν σωστό — ήταν η πρώτη σας φορά στη φύση, και εμείς σας τρομάξαμε. Συγγνώμη.» «Δεν πειράζει,» απάντησαν χαμογελώντας.\n\nΠέρασαν όλοι μαζί ένα υπέροχο Σαββατοκύριακο. Το πρωί της Κυριακής, ανέβηκαν στις μηχανές τους — ντιν ντιν ντιν! — και γύρισαν σπίτι, με πολλές νέες αναμνήσεις από το πρώτο τους κάμπινγκ."}
  },
  13: {
    en: {"title":"Hide and Seek in the Jungle","text":"Hide and Seek in the Jungle\n\nOne day, Rilaki found his friends Dakis and Akis. \"Guys, I have an awesome idea!\" he told them. \"What idea? Do you want to play hide-and-seek?\" \"Yes, yes!\" they both shouted.\n\n\"Who's going to close their eyes first, I mean who's going to count?\" asked Dakis. \"I don't mind,\" said Rilaki, \"whoever wants can count.\" They played a quick counting game to decide, and it landed on Dakis to close his eyes first.\n\n\"I've got the perfect hiding spot,\" Rilaki bragged, \"you'll never find me!\" Dakis closed his eyes and started counting: \"5, 10, 15... 100! Ready or not, here I come!\"\n\nDakis found Akis right away, hiding behind a tree. \"That was too easy!\" he laughed. \"Come on, let's go find Rilaki too.\"\n\nThey searched everywhere, but Rilaki had climbed all the way up the tallest tree in the jungle — nobody could see him up there. And up in that tree, Rilaki fell fast asleep! Dakis and Akis searched for hours, shouting \"Rilaki! Rilaki, where are you?\" — but Rilaki was sound asleep and wouldn't wake up for anything. Slowly it got dark, and they really started to worry.\n\n\"Let's go tell dad we lost Rilaki!\" said Dakis. They ran to Maimudakis. \"Dad, dad! We were playing hide-and-seek and... we've been looking for hours and can't find Rilaki!\"\n\n\"Oh no! Run, go find Rillas and Rilena!\" Maimudakis cried, worried.\n\n\"Rillas! Come down!\" \"What's going on?\" \"Have you seen Rilaki?\" \"No, isn't he playing with Dakis and Akis?\" \"Oh no, he's lost — we were playing hide-and-seek and we can't find him anywhere!\" Everyone started searching together, but it kept getting darker.\n\n\"Let's call Theotokis and Aristotelis, ask them to come with the quad bikes and some flashlights,\" suggested Rillas. The phone rang. \"We lost Rilaki! Can you come with your flashlights and the quad bikes?\" \"Of course! We're on our way!\"\n\nTheotokis and Aristotelis arrived quickly on their quad bikes, loaded with flashlights and lanterns. They split into groups — some going right, some left — shining their lights up into the trees and calling out, \"Rilaki! Rilaki!\"\n\nAt some point Rilaki heard the voices and woke up. \"Oh no, it's dark! Where is everyone?\" He was scared, seeing how high up he was. \"Help! Help!\" he shouted.\n\n\"Shh,\" said Theotokis, \"I hear something, far away!\" \"Help!\" came the cry again. \"That's Rilaki! Everyone, over here!\"\n\nThey reached the tallest tree in the jungle. \"Can you believe he climbed all the way up there?\" laughed Rillas, and climbed up right away. High up, he found Rilaki crying. \"I'm sorry, dad, I didn't know...\" \"How did you even get up this high? Even I would have a hard time!\" \"I guess I'm just really lucky,\" Rilaki said, laughing through his tears, \"I got really scared up there!\"\n\nThey all climbed back down. \"I'm sorry, everyone, I didn't mean to — I just fell asleep,\" said Rilaki. \"It's okay, it's okay. But next time, Rilaki, be careful not to fall asleep while you're hiding! If they can't find you within 5 to 10 minutes, you win — deal?\" \"Deal!\" said Dakis and Akis too.\n\nThey all went home happy, because Rilaki was safe and sound. And they lived happily ever after!"},
    gr: {"title":"Κρυφτό στη Ζούγκλα","text":"Κρυφτό στη Ζούγκλα\n\nΜια μέρα, το Ριλάκι βρήκε τους φίλους του, τον Δάκη και τον Άκη. «Παιδιά, έχω μια φοβερή ιδέα!» τους είπε. «Ποια ιδέα; Θέλεις να παίξουμε κρυφτό;» «Ναι, ναι!» φώναξαν κι οι δύο μαζί.\n\n«Ποιος θα κλείσει τα μάτια πρώτος, δηλαδή ποιος θα μετρήσει;» ρώτησε ο Δάκης. «Εμένα δεν με νοιάζει,» είπε το Ριλάκι, «ας μετρήσει όποιος θέλει.» Έπαιξαν μια γρήγορη παιδική παροιμία για να διαλέξουν, κι έτυχε στον Δάκη να κλείσει πρώτος τα μάτια.\n\n«Εγώ έχω την τέλεια κρυψώνα,» καμάρωσε το Ριλάκι, «δεν πρόκειται να με βρείτε ποτέ!» Ο Δάκης έκλεισε τα μάτια και άρχισε να μετράει: «5, 10, 15... 100! Έρχομαι!»\n\nΟ Δάκης βρήκε αμέσως τον Άκη, κρυμμένο πίσω από ένα δέντρο. «Πολύ εύκολο αυτό!» γέλασε. «Έλα, πάμε να βρούμε και το Ριλάκι.»\n\nΨάξανε παντού, μα το Ριλάκι είχε ανέβει ψηλά στο πιο ψηλό δέντρο της ζούγκλας — κανείς δεν μπορούσε να το δει. Κι εκεί, ψηλά, το Ριλάκι αποκοιμήθηκε! Ο Δάκης και ο Άκης έψαχναν ώρες ολόκληρες, φωνάζοντας «Ριλάκι! Ριλάκι, πού είσαι;» — μα το Ριλάκι κοιμόταν βαθιά και δεν ξυπνούσε με τίποτα. Σιγά σιγά νύχτωσε, κι αυτοί άρχισαν να ανησυχούν πραγματικά.\n\n«Πάμε να πούμε στον μπαμπά ότι χάσαμε το Ριλάκι!» είπε ο Δάκης. Έτρεξαν στον Μαϊμουδάκη. «Μπαμπά, μπαμπά! Παίζαμε κρυφτό και... ώρες τώρα δεν βρίσκουμε το Ριλάκι!»\n\n«Θεέ μου! Τρέξτε, πηγαίνετε στον Ρίλλα και στη Ρίλενα!» φώναξε ανήσυχος ο Μαϊμουδάκης.\n\n«Ρίλλα! Κατέβα!» «Τι συμβαίνει;» «Είδατε το Ριλάκι;» «Όχι, δεν είναι με τον Δάκη και τον Άκη να παίζουν;» «Θεέ μου, χάθηκε — παίζαμε κρυφτό και δεν τον βρίσκουμε πουθενά!» Όλοι μαζί άρχισαν να ψάχνουν, μα νύχτωνε ολοένα και περισσότερο.\n\n«Ας πάρουμε τηλέφωνο τον Θεοτόκη και τον Αριστοτέλη, να 'ρθουν με τις γουρούνες και μερικούς φακούς,» πρότεινε ο Ρίλλας. Χτύπησε το τηλέφωνο. «Χάσαμε το Ριλάκι! Μπορείτε να έρθετε με τα φανάρια και τις γουρούνες σας;» «Φυσικά! Ερχόμαστε αμέσως!»\n\nΟ Θεοτόκης και ο Αριστοτέλης έφτασαν γρήγορα με τις γουρούνες τους, γεμάτοι φακούς και φανάρια. Χωρίστηκαν σε ομάδες — άλλοι δεξιά, άλλοι αριστερά — φωτίζοντας πάνω στα δέντρα και φωνάζοντας: «Ριλάκι! Ριλάκι!»\n\nΚάποια στιγμή το Ριλάκι άκουσε τις φωνές και ξύπνησε. «Θεέ μου, νύχτωσε! Πού είναι όλοι;» Τρόμαξε βλέποντας πόσο ψηλά ήταν. «Βοήθεια! Βοήθεια!» φώναξε.\n\n«Σςς,» είπε ο Θεοτόκης, «ακούω κάτι, από μακριά!» «Βοήθεια!» ακούστηκε ξανά. «Είναι το Ριλάκι! Ελάτε όλοι από εδώ!»\n\nΈφτασαν στο πιο ψηλό δέντρο της ζούγκλας. «Δεν πάει να ανέβηκε ίσαμε εκεί πάνω!» είπε γελώντας ο Ρίλλας, κι ανέβηκε αμέσως. Ψηλά βρήκε το Ριλάκι να κλαίει. «Συγγνώμη μπαμπά, δεν ήξερα...» «Πώς ανέβηκες τόσο ψηλά; Ούτε εγώ θα τα κατάφερνα εύκολα!» «Μάλλον είμαι πολύ τυχερός,» είπε γελώντας μέσα από τα δάκρυά του το Ριλάκι, «φοβήθηκα πάρα πολύ εκεί πάνω!»\n\nΚατέβηκαν όλοι μαζί. «Συγγνώμη σε όλους, δεν το έκανα επίτηδες — με πήρε ο ύπνος,» είπε το Ριλάκι. «Δεν πειράζει, δεν πειράζει. Αλλά από δω και πέρα, Ριλάκι, πρόσεχε να μην αποκοιμηθείς όταν κρύβεσαι! Αν δεν σε βρουν μέσα σε 5 με 10 λεπτά, κερδίζεις — εντάξει;» «Εντάξει!» είπαν κι ο Δάκης κι ο Άκης μαζί.\n\nΓύρισαν όλοι σπίτι τους χαρούμενοι, γιατί το Ριλάκι ήταν σώο και αβλαβές. Κι έζησαν αυτοί καλά, κι εμείς καλύτερα!"}
  },
  14: {
    en: { title: "Rillas Goes to the Beach", text: "Rillas Goes to the Beach\n\nOne Sunday, Theotokis and Aristotelis decided to go to the beach. \"Should we invite Rillas too?\" asked Aristotelis. \"Since he has Rilena and Rilaki, I don't think the whole family should come — a beach full of people isn't really for everyone.\" \"Let's just invite Rillas, then. We'll ask if he wants a little break from the family.\" \"Deal!\"\n\nThey hopped on their quad bikes — VROOM VROOM VROOM! — and reached the jungle. \"Rillas! Rillas!\" Nothing. \"Rilena!\" Nothing. \"Rilaki!\" Nothing. \"Where is everyone? Let's go check on Maimudakis.\"\n\nThey found Rillas and Maimudakis resting together. \"Since we found you, want to come to the beach with us?\" \"The beach? But... everyone will see me!\" worried Rillas. \"Don't worry, we'll get you a hat and sunglasses, we'll figure it all out!\" \"Alright then! Will there be bananas?\" \"A hundred bananas!\" \"I just want some water,\" said Maimudakis. They planned to go the following Sunday.\n\nThey went to the supermarket and bought a hundred and one bananas, made sandwiches, packed water, and bought one-piece swimsuits for Rillas and Maimudakis, along with hats and sunglasses for their disguise.\n\nOn Sunday, they hopped on the quad bikes again — VROOM VROOM VROOM! — and rode to the jungle. Rilaki, Dakis, and Akis came running right away. \"We want to come too!\" \"Kids, this trip is just for grown-ups,\" Rillas explained with a laugh. \"Next time, I promise.\"\n\nThey arrived at the beach early and found a quiet spot with umbrellas. They dressed Rillas and Maimudakis in their swimsuits, hats, and sunglasses, and started eating their bananas.\n\nSlowly the beach began to fill up with people. They ate, they laughed, and they dozed off for a bit. \"I'm going for a swim!\" said Aristotelis. \"Me too!\" said Maimudakis — but the moment his foot touched the water, he yanked it right back. \"It's freezing! No thank you!\"\n\n\"It can't be that bad,\" said Rillas, and waded into the sea. He loved it! He swam this way and that, until he reached the rocks and found crabs and little fish. \"I'll dive under and pop up further down the beach — I'll surprise them!\" he thought happily.\n\nHe dove deep — but forgot he was still wearing his hat and sunglasses! They slipped off into the water without him noticing.\n\nWhen he surfaced, everyone saw him! \"Help! A gorilla on the beach! Police!\" the crowd screamed in a panic. Rillas looked around, confused: \"What gorilla? Where?\" \"Aristotelis, the gorilla is right here, right in front of us!\" shouted Theotokis. Rillas touched his face — no hat, no sunglasses. \"Oh no! It's me — I'm the gorilla! Help, police!\"\n\nRillas took off running, climbing trees, jumping fences, with everyone chasing after him. \"Catch him! Call the zoo!\"\n\nHe managed to hide. The police arrived and asked around, then questioned Maimudakis. \"Sir, aren't you hot in all that?\" \"He's sick, don't get too close!\" Aristotelis jumped in. \"Kids, did you see a gorilla?\" \"He went that way!\" they said, pointing in the wrong direction.\n\nThey searched everywhere but couldn't find him. Slowly it got dark, and the crowd began to leave.\n\nThe two friends went looking on their own — and found him fast asleep up a tree! \"Wake up, Rillas! What happened? Did they catch us?\" he asked, startled the second he opened his eyes. \"No, no, relax — the police never found you, you just fell asleep!\"\n\n\"Guys, I'm never going back to the sea!\" said Rillas. \"Why not?\" \"It's really nice, but there are way too many people, and I don't get why they were so scared — I never even talked to them! I was just eating bananas.\"\n\nThey rode home on the quad bikes. \"How was it?\" asked Rilena and Rilaki. \"Oh, don't even ask...\" They told them the whole story. \"Last time!\" said Rilena firmly. \"Okay, okay,\" Rillas agreed. Theotokis and Aristotelis went home too. And they all lived happily ever after!" },
    gr: { title: "Ο Ρίλλας Πάει Θάλασσα", text: "Ο Ρίλλας Πάει Θάλασσα\n\nΜια Κυριακή, ο Θεοτόκης κι ο Αριστοτέλης αποφάσισαν να πάνε στη θάλασσα. «Να πούμε και στον Ρίλλα;» ρώτησε ο Αριστοτέλης. «Αφού έχει τη Ρίλενα και το Ριλάκι, δεν νομίζω να έρθουν όλοι μαζί — μια παραλία γεμάτη κόσμο δεν είναι για όλη την οικογένεια.» «Ας πούμε μόνο στον Ρίλλα, τότε. Θα τον ρωτήσουμε αν θέλει ένα μικρό διάλειμμα από την οικογένειά του.» «Εντάξει!»\n\nΠήραν τις γουρούνες τους — ΒΡΟΥΜ ΒΡΟΥΜ ΒΡΟΥΜ! — και έφτασαν στη ζούγκλα. «Ρίλλα! Ρίλλα!» Τίποτα. «Ρίλενα!» Τίποτα. «Ριλάκι!» Τίποτα. «Πού να είναι όλοι; Πάμε να δούμε στον Μαϊμουδάκη.»\n\nΒρήκαν τον Ρίλλα και τον Μαϊμουδάκη να ξεκουράζονται μαζί. «Αφού σας βρήκαμε, θέλετε να έρθετε στη θάλασσα;» «Στη θάλασσα; Μα... θα με δει ο κόσμος!» ανησύχησε ο Ρίλλας. «Μην ανησυχείς, θα σου βάλουμε καπέλο και γυαλιά ηλίου, θα τα κανονίσουμε όλα!» «Εντάξει τότε! Θα φέρετε μπανάνες;» «Εκατό μπανάνες!» «Κι εγώ θέλω μόνο λίγο νερό,» είπε ο Μαϊμουδάκης. Κανόνισαν να πάνε την επόμενη Κυριακή.\n\nΠήγαν στο σούπερ μάρκετ κι αγόρασαν εκατόν μία μπανάνες, έφτιαξαν σάντουιτς, πήραν νερά, κι αγόρασαν ολόσωμα μαγιό για τον Ρίλλα και τον Μαϊμουδάκη, μαζί με καπέλα και γυαλιά ηλίου για τη μεταμφίεσή τους.\n\nΤην Κυριακή, πήραν πάλι τις γουρούνες — ΒΡΟΥΜ ΒΡΟΥΜ ΒΡΟΥΜ! — και πήγαν στη ζούγκλα. Το Ριλάκι, ο Δάκης κι ο Άκης έτρεξαν αμέσως. «Ερχόμαστε κι εμείς!» «Παιδιά, αυτή η εκδρομή είναι μόνο για μεγάλους,» τους εξήγησε ο Ρίλλας γελώντας. «Την επόμενη φορά, το υπόσχομαι.»\n\nΈφτασαν νωρίς στην παραλία και βρήκαν μια ήσυχη γωνιά με ομπρέλες. Έντυσαν τον Ρίλλα και τον Μαϊμουδάκη με τα μαγιό, τα καπέλα και τα γυαλιά τους, και άρχισαν να τρώνε τις μπανάνες τους.\n\nΣιγά σιγά ο κόσμος άρχισε να μαζεύεται στην παραλία. Έφαγαν, γέλασαν, κι έπεσαν για λίγο για ύπνο. «Πάω για βουτιά!» είπε ο Αριστοτέλης. «Έρχομαι κι εγώ!» είπε ο Μαϊμουδάκης, μα μόλις έβαλε το πόδι του στο νερό, τραβήχτηκε αμέσως πίσω. «Είναι παγωμένο! Όχι, ευχαριστώ!»\n\n«Δεν είναι και τόσο δύσκολο,» είπε ο Ρίλλας και μπήκε στη θάλασσα. Του άρεσε πολύ! Κολύμπησε εδώ, κολύμπησε εκεί, μέχρι που έφτασε στα βράχια και βρήκε καβούρια και ψαράκια. «Θα βουτήξω και θα βγω παρακάτω στην ακτή, να τους κάνω έκπληξη!» σκέφτηκε χαρούμενος.\n\nΒούτηξε βαθιά — μα ξέχασε ότι φορούσε ακόμα το καπέλο και τα γυαλιά του! Έπεσαν στο βυθό χωρίς να το καταλάβει.\n\nΌταν βγήκε στην επιφάνεια, όλοι τον είδαν! «Βοήθεια! Γορίλλας στην παραλία! Αστυνομία!» φώναξε ο κόσμος πανικόβλητος. Ο Ρίλλας κοίταξε γύρω του μπερδεμένος: «Ποιος γορίλλας; Πού είναι;» «Ρε Αριστοτέλη, ο γορίλλας είναι εδώ, ακριβώς μπροστά μας!» φώναξε ο Θεοτόκης. Ο Ρίλλας άγγιξε το πρόσωπό του — κανένα καπέλο, κανένα γυαλί. «Α, μανά μου! Εγώ είμαι ο γορίλλας! Βοήθεια, αστυνομία!»\n\nΟ Ρίλλας το έβαλε στα πόδια, σκαρφάλωσε σε δέντρα, πήδηξε φράχτες, με όλον τον κόσμο να τρέχει πίσω του. «Πιάστε τον! Καλέστε το ζωολογικό κήπο!»\n\nΚατάφερε να κρυφτεί. Ήρθε κι η αστυνομία και ρώτησε τον κόσμο τι έγινε, ύστερα ρώτησαν και τον Μαϊμουδάκη. «Κύριε, δεν ζεσταίνεστε με όλα αυτά που φοράτε;» «Είναι άρρωστος, μην τον πλησιάζετε!» πετάχτηκε ο Αριστοτέλης. «Παιδιά, είδατε κανέναν γορίλλα;» «Πήγε προς τα εκεί!» είπαν, δείχνοντας την αντίθετη κατεύθυνση.\n\nΈψαξαν παντού, μα δεν τον βρήκαν. Σιγά σιγά νύχτωσε, κι ο κόσμος άρχισε να φεύγει.\n\nΟι δύο φίλοι πήγαν μόνοι τους να τον ψάξουν — και τον βρήκαν ψηλά σε ένα δέντρο, βαθιά κοιμισμένο! «Ξύπνα, Ρίλλα! Τι έγινε; Μας έπιασαν;» ρώτησε τρομαγμένος μόλις άνοιξε τα μάτια του. «Όχι, όχι, ηρέμησε — η αστυνομία δεν σε βρήκε, απλώς αποκοιμήθηκες!»\n\n«Παιδιά, εγώ δεν ξαναπάω θάλασσα!» είπε ο Ρίλλας. «Γιατί;» «Είναι πολύ ωραία, αλλά έχει πάρα πολύ κόσμο, και δεν καταλαβαίνω γιατί τρόμαξαν τόσο — ούτε καν τους μίλησα! Απλώς έτρωγα μπανάνες.»\n\nΓύρισαν σπίτι με τις γουρούνες. «Πώς περάσατε;» ρώτησαν η Ρίλενα και το Ριλάκι. «Ε, ας μην τα λέμε...» Τους διηγήθηκαν όλη την ιστορία. «Τελευταία φορά!» είπε η Ρίλενα αυστηρά. «Εντάξει, εντάξει,» συμφώνησε ο Ρίλλας. Γύρισαν κι ο Θεοτόκης κι ο Αριστοτέλης σπίτι τους. Κι έζησαν αυτοί καλά, κι εμείς καλύτερα!" }
  },
  15: {
    en: { title: "Rilena's Trick", text: "Rilena's Trick\n\nOnce upon a time, Rilena and Maimudakena got tired of Rillas and Maimudakis never helping around the house. They slept all day, ate all day, and did absolutely nothing else.\n\nRilena went to find Maimudakena: \"Tell me honestly — does Maimudakis help around your house at all?\" \"No,\" she said, \"does yours?\" \"He does nothing! We have to do something about this,\" said Rilena. \"I have an idea. We'll ask Aristotelis and Theotokis to host us for two nights, while the two of them are left alone with the kids.\" \"Deal.\"\n\nRilena called Theotokis: \"Hey Theotokis, how are you?\" \"Good, you?\" \"I need to tell you something. Rillas and Maimudakis never help around the house, and we want to teach them a lesson — a little prank.\" \"What kind of prank?\" \"Maimudakena and I will come stay at your place for two days.\" \"And what will you tell Rillas and Maimudakis?\" \"Nothing! We'll just disappear. We'll only tell the kids, so they don't worry.\" \"Alright, alright.\"\n\nAristotelis was thrilled when he heard: \"Rilena and Maimudakena are coming to visit? Great idea — that'll teach them not to forget the housework!\"\n\nRilena told Rilaki: \"I'm going on a two-day vacation to Theotokis and Aristotelis's, but don't tell your dad, okay?\" \"Okay.\" Maimudakena told Dakis and Akis the same thing: \"We're going on vacation there too, don't tell your dad.\" \"Okay, okay.\"\n\nThat night, once everyone was asleep, Rilena snuck out and met up with Maimudakena. \"Let's go.\" \"Do you know the way?\" \"Yes, Theotokis sent me a map.\" They arrived, found the house, and settled in for the night.\n\nThe next morning, Rillas woke up. \"Rilena! What are we eating today?\" No answer. He checked the bedroom, Rilaki's room, the bathroom, upstairs, downstairs — nowhere to be found. He woke Rilaki. \"Dad, I'm hungry!\" \"Mom! Mom!\" Rillas called out. Still nothing. \"How should I know where Mom is?\" said Rilaki. \"What do you usually eat in the morning?\" \"She makes me pancakes.\" \"Pancakes? I have no idea how to make those! I'll get you a big bowl of cereal instead!\" He poured a huge bowl of cereal, and they waited.\n\nNoon came and went with no sign of Rilena. \"Let me go check on my friend Maimudakis, maybe he knows something.\" He arrived to find the exact same problem. \"Are you okay?\" \"No! My wife disappeared too, just like that!\" said Maimudakis. \"What a coincidence, I have the exact same problem! The kids woke up early, I can't find their clothes, I don't know what to do!\" \"Let's get organized. Come stay at our place, all of you.\" \"Alright, alright.\"\n\nMaimudakis brought Dakis and Akis over to Rillas and Rilaki's house. Night fell and everyone was hungry. \"What should we cook?\" One knew a dish his mom used to make, the other knew a different one. In the end, \"Eat some salad and soup,\" they told the kids, \"and sleep here tonight.\"\n\nOnce the kids were asleep, Maimudakis suddenly remembered: \"We have to wash the dishes! Do the laundry! Clean the house! How do they manage all this every single day? I hope they're okay.\" \"Let's hope nothing bad happened to them,\" said Rillas. \"I have no idea where they even went...\"\n\nThe next morning, Dakis, Akis, and Rilaki were all crying at once — one was hungry, another wanted this, a third wanted that. Rillas and Maimudakis were completely at a loss. \"Let's take them to the forest amusement park,\" they suggested. They went, with swings, a pool, and slides — but made the mistake of letting the kids eat way too much candy.\n\nBy the time they got home, the kids had gone wild with energy! They tore up clothes, flung paint everywhere, turned the whole house upside down. Exhausted, Rillas and Maimudakis tried to keep up, but the kids kept shouting \"We're hungry! We're hungry!\" \"I can't take it anymore,\" said Rillas. \"Let's call Aristotelis and Theotokis — maybe they know something.\"\n\nThey called. \"Theotokis, what's going on over there?\" \"I'm okay!\" Rillas answered, desperate. \"Rilena and Maimudakena disappeared! The kids have driven us crazy, we've done laundry, mopped floors, I can't take it anymore!\" \"One second,\" said Theotokis, and put them on speaker. \"Rilena, come here!\" Rilena picked up. \"Have you been at Theotokis's this whole time?\" Rillas asked. \"How's it going at home?\" she asked back, laughing. \"Terrible! We're exhausted.\" \"Now you see how hard we work every day? You need to help more. We'll be back the day after tomorrow. And we want the house spotless when we get there — tell Maimudakis too.\" \"Okay,\" said Rillas, humbled.\n\nRillas explained everything to Maimudakis: \"They're at Theotokis and Aristotelis's — because we never help around the house. We need to step it up.\"\n\nThe next day, Rillas and Maimudakis put the kids to work too, and both houses were scrubbed sparkling clean. The kids fed them, cooked for them, and everyone learned to pull their weight.\n\nOn the third day, Rilena knocked on the door. \"Rillas, come outside! Inspection time!\" She walked in and checked every corner of the house. \"Very well done!\" Maimudakena did the same at her house — and found everything spotless too. \"Are you going to pull this disappearing act on the housework again?\" \"No, no! We learned our lesson!\" they both promised. And they all lived happily ever after — even better than before!" },
    gr: { title: "Το Κόλπο της Ρίλενας", text: "Το Κόλπο της Ρίλενας\n\nΜια φορά κι έναν καιρό, η Ρίλενα και η Μαϊμουδάκενα βαρέθηκαν τον Ρίλλα και τον Μαϊμουδάκη να μην βοηθούν καθόλου στο σπίτι. Κοιμόντουσαν όλη μέρα, έτρωγαν όλη μέρα, και δεν έκαναν απολύτως τίποτα.\n\nΗ Ρίλενα πήγε και βρήκε τη Μαϊμουδάκενα: «Πες μου την αλήθεια — ο Μαϊμουδάκης βοηθάει καθόλου στο σπίτι σου;» «Όχι,» της είπε, «κι ο δικός σου;» «Τίποτα δεν κάνει! Πρέπει να κάνουμε κάτι!» είπε η Ρίλενα. «Έχω μια ιδέα. Θα πάμε στον Αριστοτέλη και στον Θεοτόκη και θα τους ζητήσουμε να μας φιλοξενήσουν δύο βράδια, ενώ οι δυο τους μένουν μόνοι με τα παιδιά.» «Εντάξει.»\n\nΗ Ρίλενα πήρε τηλέφωνο τον Θεοτόκη: «Γεια σου Θεοτόκη, τι κάνεις;» «Καλά, εσύ;» «Θέλω να σου πω κάτι. Ο Ρίλλας κι ο Μαϊμουδάκης δεν βοηθάνε καθόλου στο σπίτι, και θέλουμε να τους διδάξουμε ένα μάθημα — μια μικρή φάρσα.» «Τι φάρσα;» «Θα έρθουμε εγώ κι η Μαϊμουδάκενα να μείνουμε στο σπίτι σας δύο μέρες.» «Και τι θα πείτε στον Ρίλλα και τον Μαϊμουδάκη;» «Τίποτα! Θα εξαφανιστούμε απλώς. Θα το πούμε μόνο στα παιδιά, για να μην ανησυχούν.» «Εντάξει, εντάξει.»\n\nΟ Αριστοτέλης χάρηκε όταν το έμαθε: «Θα έρθουν επίσκεψη η Ρίλενα κι η Μαϊμουδάκενα; Πολύ καλή ιδέα — έτσι θα μάθουν να μην ξεχνάνε τις δουλειές του σπιτιού!»\n\nΗ Ρίλενα είπε στο Ριλάκι: «Θα πάω δύο μέρες διακοπές στον Θεοτόκη και τον Αριστοτέλη, αλλά μην το πεις στον μπαμπά σου, εντάξει;» «Εντάξει.» Η Μαϊμουδάκενα είπε το ίδιο στον Δάκη και τον Άκη: «Θα πάμε κι εμείς δύο μέρες διακοπές εκεί, μην το πείτε στον μπαμπά σας.» «Εντάξει, εντάξει.»\n\nΤο βράδυ, όταν όλοι κοιμήθηκαν, η Ρίλενα βγήκε κρυφά και βρήκε τη Μαϊμουδάκενα. «Πάμε.» «Ξέρεις πού πάμε;» «Ναι, μου έστειλε χάρτη ο Θεοτόκης.» Έφτασαν, βρήκαν το σπίτι, και κοιμήθηκαν εκεί.\n\nΤο επόμενο πρωί ξύπνησε ο Ρίλλας. «Ρίλενα! Τι θα φάμε σήμερα;» Καμία απάντηση. Έψαξε στο υπνοδωμάτιο, στο δωμάτιο του Ριλάκι, στο μπάνιο, πάνω, κάτω — πουθενά. Ξύπνησε το Ριλάκι. «Μπαμπά, πεινάω!» «Μαμά! Μαμά!» φώναξε ο Ρίλλας. Καμία απάντηση. «Πού να ξέρω εγώ πού είναι η μαμά;» είπε το Ριλάκι. «Τι τρως συνήθως το πρωί;» «Μου φτιάχνει τηγανίτες.» «Τηγανίτες; Δεν ξέρω να φτιάχνω τέτοιο πράγμα! Θα σου βάλω δημητριακά!» Του έβαλε ένα μεγάλο μπολ δημητριακά και περίμεναν.\n\nΈφτασε το μεσημέρι και η Ρίλενα δεν είχε εμφανιστεί. «Πάω να δω τον φίλο μου τον Μαϊμουδάκη, μήπως ξέρει κάτι.» Έφτασε εκεί και βρήκε το ίδιο πρόβλημα. «Είσαι καλά;» «Όχι! Εξαφανίστηκε κι η δική μου η γυναίκα, μέσα σε μια στιγμή!» είπε ο Μαϊμουδάκης. «Τι σύμπτωση, έχω ακριβώς το ίδιο πρόβλημα! Τα παιδιά ξύπνησαν νωρίς, ψάχνω ρούχα, δεν ξέρω τι να κάνω!» «Ας οργανωθούμε. Ελάτε όλοι να μείνετε στο σπίτι μας.» «Εντάξει, εντάξει.»\n\nΟ Μαϊμουδάκης πήγε με τον Δάκη και τον Άκη στο σπίτι του Ρίλλα και του Ριλάκι. Έπεσε το βράδυ και όλοι πεινούσαν. «Τι θα μαγειρέψουμε;» Ο ένας ήξερε ένα πιάτο που έφτιαχνε η μαμά του, ο άλλος ένα διαφορετικό. Τελικά, «Φάτε σαλάτα και σούπα,» είπαν στα παιδιά, «και κοιμηθείτε εδώ απόψε.»\n\nΑφού κοιμήθηκαν τα παιδιά, ο Μαϊμουδάκης θυμήθηκε: «Πρέπει να πλύνουμε τα πιάτα! Να βάλουμε πλυντήριο! Να καθαρίσουμε το σπίτι! Πώς τα καταφέρνουν όλα αυτά κάθε μέρα; Ελπίζω να είναι καλά.» «Ας ελπίσουμε να μην τους έπιασε τίποτα κακό,» είπε ο Ρίλλας. «Πού να ξέρω πού πήγαν...»\n\nΤο επόμενο πρωί, ο Δάκης, ο Άκης και το Ριλάκι έκλαιγαν όλοι μαζί — ο ένας πεινούσε, ο άλλος ήθελε κάτι, ο τρίτος κάτι άλλο. Ο Ρίλλας κι ο Μαϊμουδάκης είχαν χάσει τελείως τα λογικά τους. «Ας τα πάμε στο λούνα παρκ του δάσους,» πρότειναν. Πήγαν εκεί, με κούνιες, πισίνα και τσουλήθρες — αλλά έκαναν το λάθος να τους δώσουν πάρα πολλά γλυκά.\n\nΌταν γύρισαν σπίτι, τα παιδιά είχαν τρελαθεί από την ενέργεια! Έσκισαν ρούχα, πέταξαν χρώματα παντού, έκαναν το σπίτι άνω-κάτω. Εξουθενωμένοι, ο Ρίλλας κι ο Μαϊμουδάκης προσπάθησαν να συμμαζέψουν κάτι, αλλά τα παιδιά συνέχισαν να φωνάζουν «Πεινάμε! Πεινάμε!» «Δεν αντέχω άλλο,» είπε ο Ρίλλας. «Ας πάρουμε τηλέφωνο τον Αριστοτέλη και τον Θεοτόκη — ίσως ξέρουν κάτι.»\n\nΠήραν τηλέφωνο. «Θεοτόκη, τι γίνεται εκεί;» «Είμαι καλά!» απάντησε ο Ρίλλας απελπισμένος. «Η Ρίλενα και η Μαϊμουδάκενα εξαφανίστηκαν! Τα παιδιά μάς τρέλαναν, βάλαμε πλυντήρια, σφουγγαρίσαμε, δεν αντέχω άλλο!» «Μισό λεπτό,» είπε ο Θεοτόκης, και τους έβαλε σε ανοιχτή ακρόαση. «Ρίλενα, έλα εδώ!» Η Ρίλενα σήκωσε το τηλέφωνο. «Είσαι στο σπίτι του Θεοτόκη όλο αυτόν τον καιρό;» ρώτησε ο Ρίλλας. «Πώς περνάτε στο σπίτι;» ρώτησε εκείνη γελώντας. «Χάλια! Είμαστε εξουθενωμένοι.» «Βλέπεις τώρα πόσο σκληρά δουλεύουμε κάθε μέρα; Πρέπει να βοηθάτε περισσότερο. Πότε θα γυρίσουμε; Μεθαύριο. Και θέλουμε το σπίτι πεντακάθαρο όταν έρθουμε — πες το και στον Μαϊμουδάκη.» «Εντάξει,» είπε ο Ρίλλας ταπεινωμένος.\n\nΟ Ρίλλας εξήγησε τα πάντα στον Μαϊμουδάκη: «Είναι στον Θεοτόκη και τον Αριστοτέλη — γιατί δεν βοηθάμε στο σπίτι. Πρέπει να δώσουμε τον καλύτερό μας εαυτό.»\n\nΤην επόμενη μέρα, ο Ρίλλας κι ο Μαϊμουδάκης έβαλαν και τα παιδιά να βοηθήσουν, και τα δύο σπίτια έγιναν αστραφτερά καθαρά. Τα παιδιά τους τάισαν, τους μαγείρεψαν, και όλοι μαζί έμαθαν να κάνουν τις δουλειές τους.\n\nΤην τρίτη μέρα, η Ρίλενα χτύπησε την πόρτα. «Ρίλλα, έβγα έξω! Επιθεώρηση!» Μπήκε μέσα και έλεγξε όλο το σπίτι. «Πολύ καλή δουλειά!» Η Μαϊμουδάκενα έκανε το ίδιο στο δικό της σπίτι — και βρήκε τα πάντα τακτοποιημένα. «Θα το ξανακάνετε αυτό, να παίζετε κρυφτούλι με τις δουλειές του σπιτιού;» «Όχι, όχι! Μάθαμε το μάθημά μας!» υποσχέθηκαν και οι δύο. Κι έζησαν αυτοί καλά, κι εμείς καλύτερα!" }
  },
  16: {
    en: { title: "Rilaki's Lesson", text: "Rilaki's Lesson\n\nOnce upon a time, Theotokis and Aristotelis had a friend, Rillas, who had a son, Rilaki, and a friend, Maimudakis, whose sons were Dakis and Akis. Rilaki, Dakis, and Akis were the best of friends. They played together, did everything together, got excited about every adventure, went on outings, and played hide-and-seek for hours.\n\nOne day, though, Rilaki's behavior started to change. Instead of playing with his friends, he began hitting them, shouting at them, and telling them: \"If you don't do what I want, I won't play with you.\"\n\nFor a while, Dakis and Akis just went along with whatever Rilaki wanted. One day their dad noticed something was off. \"Why aren't you two going to play with Rilaki?\" Maimudakis asked. \"We're a little sad and confused,\" they told him. \"We used to have such a good time with Rilaki, but lately he's been mean — he yells at us, he hits us.\" \"Did you tell him you don't like it?\" \"No, we never said anything.\" \"Well, how's he supposed to know? Why don't you try telling him?\" \"Okay, okay.\"\n\nThe next day, while they were playing nicely, Rilaki started again: \"You have to do what I want — you don't know better, only I do.\" Dakis spoke up: \"Hey, are you okay?\" \"I'm fine,\" said Rilaki. \"Why?\" \"Because lately you've been a bad friend.\" \"What do you mean? We've always played like this.\" \"No,\" said Dakis, \"before, you listened to what we wanted too, and we all did things together. Now you only want us to do what you do, and you hit us too.\" \"Really?\" Rilaki asked. \"Akis, do you agree?\" \"Yes,\" said Akis, \"exactly. We don't know what changed, but you've become a bad friend. And if you don't change, we don't want to play with you anymore.\" Rilaki got upset. \"Fine, I don't care — I'm going home.\"\n\nHe went home and told himself he didn't mind at all. \"Good for me,\" he thought, playing alone with his toys. \"I don't need friends. I don't care.\"\n\nOne day passed, then two, and on the third day he got bored of playing alone. \"I'll go find my friends,\" he said. He knocked on the door, and Maimudakis answered. \"Hey, Rilaki, how's it going?\" \"Are Dakis and Akis here? I haven't seen them in days.\" \"I don't know... maybe they're inside. Let me go call them.\"\n\nMaimudakis went in. \"Dakis, Akis, come on out — Rilaki's here to play.\" \"Tell him to go away,\" they said. \"Why?\" \"Because we already told him he's not being a good friend, and we told him if he doesn't care about us, he can stay by himself. So now we want him to know that we don't care either — he clearly doesn't want friends. If he'd rather be alone all day than hit us and bother us, let him be alone.\" Maimudakis went back to Rilaki. \"They're not coming, Rilaki.\" \"Why not? Can't they come?\" \"They told me they don't want to play with you anymore — that you're not a good friend, you're a bad friend.\" \"But why? I'm doing the same things we've always done.\" \"And what were those things?\" Maimudakis asked. \"We played whatever I wanted.\" \"And you think that's how it should be?\" \"Of course. I'm the one who knows — they don't.\" \"Then they're not coming, buddy. Why don't you go home and think about what happened, try to understand it, and we'll see.\" \"Okay, okay.\"\n\nHe went home. \"I don't care, I'll just play by myself,\" he said. A day went by, a week went by, a month went by — nobody came looking for him. He was completely alone, and slowly he grew sad.\n\nRillas noticed. \"What's wrong, Rilaki? What's going on?\" \"I'm sad,\" he said. \"I don't have any friends.\" \"Why not?\" \"Because nobody wants to play with me.\" \"But how did that happen?\" Rillas asked. \"You've got Dakis and Akis, you play together all day. Did something happen?\" \"No, nothing happened. They just don't want to play with me anymore.\" \"Okay, okay,\" said Rillas. \"Let me call Maimudakis.\"\n\nHe called Aristotelis and Theotokis. \"Do you want to come with me over to Maimudakis's place, to see what's going on with Rilaki?\" \"We're coming right now!\" They hopped on their quad bikes — vroom, vroom, vroom, vroom! — picked up Rillas along the way, and headed over together.\n\n\"What's going on, buddy?\" Rillas asked Maimudakis. \"Rilaki told me your boys don't want to play with him anymore.\" \"Let me tell you,\" said Maimudakis. \"Rilaki started acting up — bothering them, hitting them, always telling them what to do. So I told the boys to speak up and tell him they don't like it. They did, and they told him his behavior wasn't right, that he wasn't being a good friend. And he told them: 'I don't care if you don't understand — I'd rather be alone.'\" \"Seriously?\" Rillas asked, stunned. \"Seriously.\" \"Good heavens!\" said Theotokis. \"My friend Rilaki did all that? Why?\" \"I don't know,\" said Rillas. \"Maybe he thinks it's fine to do whatever he wants and not have friends.\" \"Let's go talk to him properly,\" said Theotokis.\n\nThey went to find Rilaki. \"Hey, Rilaki,\" Theotokis said, \"are you okay?\" \"No,\" he said. \"I'm not okay.\" \"Why not?\" \"Because my friends are ignoring me, nobody wants to play with me, and I don't understand why.\" \"Are you a good friend?\" Theotokis asked. \"Of course — the best! They did whatever I wanted. Sure, I hit them sometimes, but only because they didn't understand... I'm the best friend there is.\" \"Think back to the last time you played something your friends wanted,\" said Theotokis. \"Never,\" said Rilaki. \"Why would I do something I don't want to do?\" \"When was the last time Dakis asked you not to hit him, and you actually listened?\" \"Never. Why shouldn't I hit him, if he doesn't get it?\" \"And did you do the same to Akis?\" \"Yes, exactly the same.\" \"So how do you feel now, Mr. Rilaki, that they don't want to play with you?\" \"Sad. I have no friends, and I did everything for them.\" \"Think about everything you just told me,\" said Theotokis, \"and tell me honestly — were you a good friend or a bad one? Did you make them do only what you wanted?\" \"Yes.\" \"So you never played what they wanted — is that what good friends do?\" \"No.\" \"Did you hit them?\" \"I hit them.\" \"Did you yell at them?\" \"I yelled at them.\" \"And when they didn't do what you wanted, what did you do?\" \"I left.\" \"Let me ask you something else. If Dakis constantly told you what to do, would you like it?\" \"No.\" \"If Akis hit you, would you like it?\" \"No.\" \"And if Dakis and Akis played with other kids and left you out, would you like it?\" \"No.\" \"So what did you do when they played with other kids?\" \"I got mad at them. Why won't everyone just play with me?\" \"Okay. Think about everything we just talked about. What do you think — are you a good friend, or a bad one?\"\n\nRilaki thought about it for a long time. \"If someone did this to me, I wouldn't like it at all,\" he thought. \"I like getting my way, but that means I've been a bad friend. Or maybe it means I've been a little selfish.\" He thought and thought — and at some point, he started to cry.\n\n\"Why are you crying?\" Rillas asked. \"I'm crying because I really was a bad friend,\" said Rilaki. \"I wasn't a good friend at all. I always wanted things my way, I hit my friends, I didn't listen when Mom and Dad tried to tell me. I was a very bad friend, and that's why I ended up alone. Neither Dakis nor Akis want anything to do with me. My behavior wasn't right, and they told me so — they warned me, and I didn't listen. And now I'm alone. That's why I'm crying.\" \"Do you think there's something you can do to change things?\" Theotokis asked. \"I don't know... I want to go apologize to them and tell them that from now on I'll be a good, cooperative friend. But I'm scared — what if they don't accept it?\" \"Are they even talking to you right now?\" \"No.\" \"So what do you have to lose? Either they forgive you, or things stay exactly like they are now.\" \"You're right,\" said Rilaki. \"Let's go.\"\n\nThey went to Maimudakis's house. \"Dakis, Akis, come outside — Rilaki wants to tell you something.\" \"We don't want to talk to him, not after...\" \"Come on out, boys.\" They stepped outside. \"What do you want to tell us, Rilaki?\" \"I want to say I'm sorry,\" said Rilaki. \"I thought about it — Theotokis and my dad both talked to me — and it's true, I was a bad friend. Instead of playing together and doing things we all wanted, it was always just about me, and I hit you too. I want to apologize.\" \"You can apologize, but are you going to do the same things again?\" Dakis and Akis asked. \"Because if you do, we don't want to be your friends.\" \"No, no,\" Rilaki promised. \"I'll change. I'll be more cooperative, I won't hit anyone. And if there's something I don't feel like doing, I'll just leave you be. If you want to play with other kids and I don't feel like it, that's fine — I'll wait patiently, or I'll go play with my other friends. I promise I'll never tell you what to do again. I'll let you do what you want, because we're friends, and we'll play the things all three of us want to play. Deal?\" \"Deal!\"\n\nAnd from that day on, Rilaki went from being a bad friend to being the best friend anyone could ask for. Because now he listened to his friends, he never bothered them again, and they listened right back to him too. And the three of them played together, just the way friends should." },
    gr: { title: "Το Μάθημα του Ριλάκι", text: "Το Μάθημα του Ριλάκι\n\nΜια φορά κι έναν καιρό, ο Θεοτόκης κι ο Αριστοτέλης είχαν έναν φίλο, τον Ρίλλα, που είχε έναν γιο, το Ριλάκι, κι έναν φίλο, τον Μαϊμουδάκη, με τους γιους του, τον Δάκη και τον Άκη. Το Ριλάκι, ο Δάκης κι ο Άκης ήταν πολύ καλοί φίλοι. Έπαιζαν μαζί, έκαναν πολλά πράγματα μαζί, ενθουσιάζονταν, πήγαιναν εκδρομές, έπαιζαν κρυφτούλι.\n\nΜια μέρα όμως, η συμπεριφορά του Ριλάκι άλλαξε λίγο. Πήγαινε να παίξει με τους φίλους του και αντί να παίζει, τους χτυπούσε, τους φώναζε, τους έλεγε: «Αν δεν κάνετε αυτά που θέλω εγώ, δεν θα παίζω μαζί σας.»\n\nΟ Δάκης κι ο Άκης, για λίγο καιρό, έκαναν ό,τι ήθελε το Ριλάκι. Μια μέρα πήγαν στον μπαμπά τους. «Γιατί δεν πάτε να παίξετε με το Ριλάκι;» τους ρώτησε ο Μαϊμουδάκης. «Είμαστε λίγο στεναχωρημένοι και μπερδεμένοι,» του είπαν, «γιατί περνούσαμε τόσο ωραία με το Ριλάκι πριν, και τώρα έγινε λίγο κακός, μας φωνάζει, μας χτυπάει.» «Του είπατε ότι δεν σας αρέσουν αυτά που κάνει;» «Όχι, δεν του το είπαμε.» «Και πώς θα το καταλάβει; Θέλετε να δοκιμάσετε να του το πείτε;» «Εντάξει, εντάξει.»\n\nΤην επόμενη μέρα, ενώ έπαιζαν καλά, το Ριλάκι ξεκίνησε πάλι: «Πρέπει να κάνετε αυτά που θέλω εγώ, εσείς δεν ξέρετε, μόνο εγώ ξέρω.» Ο Δάκης του είπε: «Φίλε μου, είσαι καλά;» «Μια χαρά,» απάντησε το Ριλάκι, «γιατί ρωτάς;» «Γιατί τελευταία είσαι κακός φίλος.» «Τι εννοείς; Πάντα έτσι παίζαμε.» «Όχι,» του είπε ο Δάκης, «παλιά άκουγες και τη δική μας γνώμη, κάναμε όλοι ό,τι θέλαμε όλοι μαζί. Τώρα τελευταία θέλεις να κάνουμε μόνο ό,τι κάνεις εσύ, και μας χτυπάς κιόλας.» «Αλήθεια;» ρώτησε το Ριλάκι. «Άκη, εσύ συμφωνείς;» «Ναι,» είπε ο Άκης, «ακριβώς έτσι. Δεν ξέρουμε τι άλλαξε, αλλά είσαι κακός φίλος. Κι αν δεν αλλάξεις, δεν θα θέλουμε να παίζουμε μαζί σου.» Το Ριλάκι θύμωσε: «Δεν με νοιάζει τίποτα, πάω σπίτι μου.»\n\nΠήγε σπίτι και δεν το πτόησε καθόλου. «Χαίρομαι για μένα,» σκέφτηκε, κι έπαιζε μόνο του με τα παιχνίδια του. «Δεν θέλω φίλους, ας μη με νοιάζει.»\n\nΠέρασε μια μέρα, πέρασαν δύο, την τρίτη μέρα βαρέθηκε να παίζει μόνος του. «Πάω να βρω τους φίλους μου,» είπε. Χτύπησε την πόρτα, βγήκε ο Μαϊμουδάκης. «Έλα, Ριλάκι, τι κάνεις;» «Είναι εδώ ο Δάκης κι ο Άκης; Έχω μέρες να τους δω.» «Δεν ξέρω... μπορεί να είναι μέσα. Πάω να τους φωνάξω.»\n\nΜπήκε μέσα ο Μαϊμουδάκης: «Δάκη, Άκη, ελάτε, ήρθε το Ριλάκι να παίξετε.» «Πες του να φύγει,» του είπαν. «Γιατί;» «Γιατί του είπαμε ότι είναι κακός φίλος και του είπαμε να μείνει μόνος του αν δεν τον νοιάζει. Οπότε θέλουμε να του πούμε ότι δεν τον νοιάζει πραγματικά — δεν θέλει φίλους. Αφού προτιμάει να είναι όλη μέρα μόνος του παρά να μας χτυπάει και να μας ενοχλεί, ας μείνει μόνος του.» Ο Μαϊμουδάκης γύρισε πίσω: «Δεν θα έρθουν, Ριλάκι.» «Γιατί, δεν μπορούν να έρθουν;» «Μου είπαν ότι δεν θέλουν να παίζουν πια μαζί σου, ότι δεν είσαι σωστός φίλος, είσαι κακός φίλος.» «Μα γιατί; Ό,τι κάναμε πριν, κάνουμε και τώρα.» «Και τι κάνατε;» τον ρώτησε ο Μαϊμουδάκης. «Παίζαμε ό,τι ήθελα εγώ.» «Και νομίζεις ότι έτσι πρέπει να είναι;» «Φυσικά — μόνο εγώ ξέρω, οι άλλοι δεν ξέρουν.» «Τότε δεν θα έρθουν, φίλε μου. Θέλεις να πας να σκεφτείς λίγο τι έγινε, να το καταλάβεις, και βλέπουμε;» «Εντάξει, εντάξει.»\n\nΠήγε σπίτι του. «Δεν με νοιάζει, θα παίζω μόνος μου,» είπε. Πέρασε άλλη μια μέρα, πέρασε μια εβδομάδα, πέρασε κι ένας μήνας — κανείς δεν τον αναζήτησε. Ήταν μόνος του, κι άρχισε να στεναχωριέται.\n\nΤον είδε ο Ρίλλας. «Τι κάνεις, Ριλάκι; Τι γίνεται;» «Είμαι στεναχωρημένος,» είπε, «δεν έχω φίλους.» «Γιατί δεν έχεις φίλους;» «Γιατί δεν θέλει κανείς να παίξει μαζί μου.» «Μα πώς έγινε αυτό;» ρώτησε ο Ρίλλας. «Αφού έχεις τον Δάκη και τον Άκη, παίζετε όλη μέρα. Έγινε κάτι;» «Όχι, δεν έγινε τίποτα. Απλώς δεν θέλουν να παίζουμε.» «Εντάξει, εντάξει,» είπε ο Ρίλλας, «θα πάρω τηλέφωνο τον Μαϊμουδάκη.»\n\nΠήρε τον Αριστοτέλη και τον Θεοτόκη: «Θέλετε να έρθετε μια βόλτα στον Μαϊμουδάκη, να δούμε τι γίνεται με το Ριλάκι;» «Ερχόμαστε τώρα!» Πήραν τις γουρούνες τους — ντίρι ντίρι ντίρι ντίρι! — πέρασαν να πάρουν τον Ρίλλα, και πήγαν όλοι μαζί στον Μαϊμουδάκη.\n\n«Τι γίνεται, κουμπάρε;» ρώτησε ο Ρίλλας. «Το Ριλάκι μού είπε ότι οι γιοι σου δεν θέλουν πια να παίζουν μαζί του.» «Άκου να σου πω,» είπε ο Μαϊμουδάκης. «Το Ριλάκι άρχισε να κάνει τρέλες. Τους ενοχλούσε, τους χτυπούσε, τους έλεγε συνέχεια τι να κάνουν — και είπα στα παιδιά να του πουν ότι δεν τους αρέσει. Πήγαν και του είπαν ότι η συμπεριφορά του δεν είναι σωστή, ότι δεν είναι καλός φίλος. Κι εκείνος τους είπε: 'Δεν με νοιάζει αν δεν ξέρετε εσείς, θέλω να μείνω μόνος μου.'» «Σοβαρά;» ρώτησε ο Ρίλλας, εμβρόντητος. «Σοβαρά.» «Παναγία μου!» είπε ο Θεοτόκης. «Ο φίλος μου το Ριλάκι έκανε τέτοια πράγματα; Γιατί;» «Δεν ξέρω,» είπε ο Ρίλλας. «Μπορεί να νομίζει ότι είναι εντάξει να κάνει ό,τι θέλει και να μην έχει φίλους.» «Πάμε να του μιλήσουμε σωστά,» είπε ο Θεοτόκης.\n\nΠήγαν στο Ριλάκι. «Έλα, Ριλάκι,» του είπε ο Θεοτόκης, «είσαι καλά;» «Όχι,» απάντησε, «δεν είμαι καλά.» «Γιατί;» «Γιατί με αγνοούν οι φίλοι μου, κανείς δεν θέλει να παίξει μαζί μου, και δεν καταλαβαίνω γιατί.» «Είσαι καλός φίλος;» τον ρώτησε ο Θεοτόκης. «Φυσικά, ο καλύτερος! Έκαναν ό,τι ήθελα εγώ, καμιά φορά τους χτυπούσα, αλλά επειδή δεν καταλάβαιναν... είμαι ο καλύτερος φίλος.» «Θυμήσου την τελευταία φορά που έπαιξες κάτι που ήθελαν οι φίλοι σου,» του είπε ο Θεοτόκης. «Ποτέ,» απάντησε το Ριλάκι. «Γιατί να κάνω κάτι που δεν θέλω εγώ;» «Πότε ήταν η τελευταία φορά που ο Δάκης σου είπε να μην τον χτυπάς, κι εσύ τον άκουσες;» «Ποτέ. Γιατί να μην τον χτυπήσω, αν δεν καταλαβαίνει;» «Κι έκανες το ίδιο και στον Άκη;» «Ναι, ακριβώς τα ίδια.» «Και πώς νιώθεις τώρα, κύριε Ριλάκι, που δεν θέλουν να παίζουν μαζί σου;» «Στεναχωρημένος. Δεν έχω φίλους, κι εγώ έκανα τα πάντα.» «Σκέψου αυτά που μου είπες τώρα δα,» του είπε ο Θεοτόκης, «και πες μου αν ήσουν καλός ή κακός φίλος. Τους έβαζες να κάνουν ό,τι ήθελες εσύ;» «Ναι.» «Άρα ποτέ δεν παίζατε αυτό που ήθελαν εκείνοι — έτσι κάνουν οι καλοί φίλοι;» «Όχι.» «Τους χτυπούσες;» «Τους χτυπούσα.» «Τους φώναζες;» «Τους φώναζα.» «Κι όταν δεν έκαναν αυτό που ήθελες, τι έκανες;» «Έφευγα.» «Άκου να σε ρωτήσω κι άλλο. Αν ο Δάκης σου έλεγε συνέχεια τι να κάνεις, θα σου άρεσε;» «Όχι.» «Αν ο Άκης σε χτυπούσε, θα σου άρεσε;» «Όχι.» «Κι αν ο Δάκης κι ο Άκης έπαιζαν με άλλα παιδιά και δεν σε έπαιζαν εσένα, θα σου άρεσε;» «Όχι.» «Κι εσύ τι έκανες όταν έπαιζαν με άλλα παιδιά;» «Θύμωνα μαζί τους. Γιατί δεν θα παίζουν όλοι μαζί μου;» «Λοιπόν, σκέψου όλα όσα είπαμε. Τι νομίζεις — ότι είσαι καλός φίλος ή κακός φίλος;»\n\nΤο Ριλάκι το σκέφτηκε πολλή ώρα. «Αν μου το έκαναν εμένα, δεν θα μου άρεσε καθόλου αυτό που κάνω στους φίλους μου,» σκέφτηκε. «Μου αρέσει να γίνεται πάντα το δικό μου, αλλά αυτό σημαίνει ότι είμαι κακός φίλος. Ή ότι είμαι λίγο εγωιστής.» Το σκεφτόταν, το σκεφτόταν... και κάποια στιγμή άρχισε να κλαίει.\n\n«Γιατί κλαις;» τον ρώτησε ο Ρίλλας. «Κλαίω γιατί τελικά ήμουν κακός φίλος,» είπε το Ριλάκι. «Δεν ήμουν καθόλου καλός φίλος. Ήθελα πάντα να γίνεται το δικό μου, χτυπούσα τους φίλους μου, δεν άκουγα τι μου έλεγαν ο μπαμπάς κι η μαμά μου. Ήμουν πολύ κακός φίλος τελικά, και έμεινα μόνος μου. Ούτε ο Δάκης ούτε ο Άκης θέλουν να με ξέρουν. Η συμπεριφορά μου δεν ήταν σωστή, μου το είπαν, με προειδοποίησαν, και δεν τους άκουσα. Και τώρα έμεινα μόνος μου. Γι' αυτό κλαίω.» «Νομίζεις ότι μπορείς να κάνεις κάτι για να αλλάξουν τα πράγματα;» τον ρώτησε ο Θεοτόκης. «Δεν ξέρω... θέλω να πάω να τους ζητήσω συγγνώμη και να τους πω ότι από δω και πέρα θα είμαι καλός φίλος και συνεργάσιμος. Αλλά φοβάμαι, μπορεί να μην το δεχτούν.» «Σου μιλάνε τώρα;» «Όχι.» «Τότε τι έχεις να χάσεις; Ή θα σε συγχωρέσουν, ή δεν θα σου μιλάνε όπως και τώρα.» «Έχεις δίκιο,» είπε το Ριλάκι. «Πάμε.»\n\nΠήγαν στον Μαϊμουδάκη. «Δάκη, Άκη, ελάτε έξω, το Ριλάκι θέλει να σας πει κάτι.» «Δεν θέλουμε να μιλήσουμε σ' αυτόν τον κακό...» «Ελάτε έξω, παιδιά.» Βγήκαν έξω. «Τι θέλεις να μας πεις, Ριλάκι;» «Θέλω να σας ζητήσω συγγνώμη,» είπε το Ριλάκι. «Το σκέφτηκα, μου το είπαν κι ο Θεοτόκης κι ο μπαμπάς μου — ότι πράγματι ήμουν κακός φίλος. Αντί να παίζουμε μαζί και να κάνουμε όλοι ό,τι θέλαμε όλοι, γινόταν μόνο το δικό μου, και σας χτυπούσα κιόλας. Θέλω να ζητήσω συγγνώμη.» «Θα ζητήσεις συγγνώμη, αλλά θα ξανακάνεις τα ίδια;» ρώτησαν ο Δάκης κι ο Άκης. «Γιατί αν θα κάνεις τα ίδια, δεν θέλουμε να είμαστε φίλοι σου.» «Όχι, όχι,» υποσχέθηκε το Ριλάκι. «Θα αλλάξω, θα είμαι πιο συνεργάσιμος, δεν θα χτυπάω κανέναν. Κι αν κάτι δεν θέλω να το κάνω, θα σας αφήνω ήσυχους. Αν εσείς θέλετε να παίξετε κάτι με άλλα παιδιά κι εγώ δεν θέλω, δεν πειράζει — θα περιμένω υπομονετικά ή θα πάω με άλλους φίλους μου. Σας υπόσχομαι ότι δεν θα σας ξαναπώ τι να κάνετε, θα σας αφήνω να κάνετε ό,τι θέλετε, γιατί είμαστε φίλοι, και θα παίζουμε πράγματα που θέλουμε κι οι τρεις μας. Εντάξει;» «Εντάξει!»\n\nΚι από κείνη τη μέρα, το Ριλάκι, από κακός φίλος, έγινε ο καλύτερος φίλος. Γιατί πλέον άκουγε τους φίλους του, δεν τους ενόχλησε ξανά, κι εκείνοι τον άκουγαν κι αυτόν με τη σειρά τους. Κι έπαιζαν όλοι μαζί, όπως πρέπει να παίζουν οι φίλοι." }
  },
  17: {
    en: { title: "Rilaki Goes to the Moon", text: "Rilaki Goes to the Moon\n\nOnce upon a time, Theotokis and Aristotelis heard that a rocket was about to launch for the moon. \"Let's go watch!\" said Aristotelis. \"Let's bring Rillas and Maimudakis too — and their kids!\" They called Rillas. \"Do you want to come with Rilaki and watch a rocket launch to the moon?\" \"Wow, of course!\" said Rillas. \"Do you think Dakis and Akis will want to come?\" asked Maimudakis. \"Yes, yes, yes!\" the boys shouted.\n\nEveryone hopped on their quad bikes — vroom, vroom, vroom! — and set off. Along the way, Theotokis explained: \"It's an experiment. The rocket will fly by itself, with no humans on board — it'll carry some fruit to the moon and bring it back, to see if it survives the trip.\" \"Okay, okay!\" everyone said.\n\nThey arrived at the launch site the next day. \"Hide,\" Theotokis told them, \"so the guards don't spot us and chase us off.\" They all ducked behind some crates and watched with wide eyes.\n\nThey watched the workers load the rocket with crates of fruit. \"What's all this for?\" Rilaki asked. \"It's the fruit for the experiment,\" they explained. Suddenly Dakis counted them up: \"Thirty crates... of bananas!\" \"Bananas?\" Rilaki shouted, eyes lighting up. \"They're taking bananas to the moon too?\"\n\nBefore anyone could stop him, Rilaki slipped inside the rocket to grab a banana. Theotokis and Aristotelis spotted him just in time. \"Rilaki got inside the rocket! Run!\"\n\n\"We'll create a distraction,\" Theotokis said quickly. \"Aristotelis and I will make a scene with the quad bikes to keep the guards busy. Rillas, Maimudakis, Dakis, Akis — go in, grab Rilaki, and get out fast!\" \"Okay, okay!\"\n\nTheotokis and Aristotelis zoomed around on their quad bikes shouting \"Help, help!\" and every guard came running toward them. At the same moment, Rillas, Maimudakis, Dakis, and Akis snuck into the rocket, searching for Rilaki.\n\nThey searched high, they searched low — and then came a loud \"clack.\" The door had shut. And the countdown began: \"Ten... nine... eight... seven... six... five... four... three... two... one... Liftoff!\"\n\nThe rocket blasted off toward the moon — with Rillas, Maimudakis, Dakis, Akis, and Rilaki inside! They found five spacesuits — exactly enough — and, not knowing what else to do, sat down and ate the bananas.\n\nAt mission control, Theotokis and Aristotelis learned there were animals aboard the rocket. \"Oh no! We have to bring them back safe and sound!\" said Theotokis, worried sick.\n\nThe rocket landed on the moon. Rillas and Maimudakis put on the suits and stepped outside to see what this strange place was — and everyone else followed close behind.\n\nSuddenly, they saw a shadow zip past them incredibly fast — \"swoosh!\" \"It's nothing,\" they said, trying to reassure each other. \"Just our imagination. We're alone up here, right?\"\n\n\"Should we split up and search?\" Rillas suggested. Rillas and Rilaki went one way; Maimudakis, Dakis, and Akis went the other.\n\nMaimudakis, Dakis, and Akis found nothing at all. But as Rillas and Rilaki walked along, they tripped over something invisible. \"Ow, ow!\" And then a voice rang out: \"Stop hitting my spaceship!\"\n\nStartled, they called for the others. \"Help, help, come here!\" Everyone came running — and then a creature pressed a button, making its spaceship visible. It was the leader of the aliens — the Archigeas.\n\n\"Who are you?\" the Archigeas asked. \"Did you come to destroy the moon? Are we enemies?\" \"No, no!\" said Rillas. \"We're animals from Earth — gorillas and monkeys. There are humans on Earth too, a bit smarter than us, but they damage the environment. We're the very best friends of two human kids, Theotokis and Aristotelis.\"\n\n\"I'm the Archigeas,\" said the alien. \"I come from the planet Aphrodite. I came here to find diamonds — we eat them.\" \"Did you find any?\" Rilaki asked. \"Plenty. I'm heading home to eat, because I'm starving.\" \"Do you want to be friends?\" Rilaki asked. \"Friends? What's that?\" They explained, and invited him to visit Earth secretly one day — \"because if humans ever saw you, they'd want to catch you and run tests on you.\" \"I already have lots of alien friends,\" the Archigeas said with a grin, \"but why don't you stay and play with me a while first — and then I'll take you back to Earth. Secretly, of course!\"\n\nThey played for hours in the moon's low gravity — jumping high, doing somersaults, playing hide-and-seek. The Archigeas showed them his diamonds, how he ate them, and gave them a full tour of his spaceship.\n\nWhen they realized Theotokis and Aristotelis would be worried, they decided to head back to Earth. The Archigeas shrank his spaceship down and tucked it into his pocket. \"Climb in — I'll take you to Earth, and then we'll come back here together.\"\n\nAs they got closer to Earth, they grew nervous. \"If you land near people, they'll see the spaceship's lights!\" said Rilaki. \"Take us to the jungle instead — it's safe there.\" They set the coordinates and flew toward the jungle.\n\nThe Archigeas landed quietly among the trees. \"Thank you for saving us,\" they all told him. \"We're friends for life!\" \"It was nothing,\" the Archigeas replied, handing them a radio. \"Take this so we can talk. I have two more spaceships — come visit me whenever you like.\" And with that, he flew off and vanished into the sky.\n\nThey called Theotokis and Aristotelis. \"We're okay! Tell them to send someone to pick up the rocket they left on the moon. And you won't believe it — we made friends with the best alien in the whole world, the Archigeas, and soon you'll get to meet him too!\" \"Now we're off to sleep — we're exhausted.\" And they all lived happily ever after. Better than ever, really!" },
    gr: { title: "Το Ριλάκι Πάει στο Φεγγάρι", text: "Το Ριλάκι Πάει στο Φεγγάρι\n\nΜια φορά κι έναν καιρό, ο Θεοτόκης κι ο Αριστοτέλης άκουσαν πως θα γινόταν εκτόξευση πυραύλου προς το φεγγάρι. «Πάμε να δούμε!» είπε ο Αριστοτέλης. «Ας πάρουμε και τον Ρίλλα και τον Μαϊμουδάκη — και τα παιδιά τους!» Πήραν τηλέφωνο τον Ρίλλα. «Θέλετε να έρθετε με το Ριλάκι να δούμε την εκτόξευση ενός πυραύλου που θα πάει στο φεγγάρι;» «Ουάου, φυσικά!» είπε ο Ρίλλας. «Νομίζεις πως ο Δάκης κι ο Άκης θα θέλουν να έρθουν;» ρώτησε ο Μαϊμουδάκης. «Ναι, ναι, ναι!» φώναξαν τα παιδιά.\n\nΠήραν όλοι τις γουρούνες τους — ντίρι ντίρι ντίρι! — και ξεκίνησαν. Καθ' οδόν, ο Θεοτόκης εξήγησε: «Είναι ένα πείραμα. Ο πύραυλος θα πάει μόνος του, χωρίς ανθρώπους μέσα — θα πάρει μερικά φρούτα στο φεγγάρι και θα τα φέρει πίσω, να δουν αν αντέχουν στο ταξίδι.» «Εντάξει, εντάξει!» είπαν όλοι.\n\nΈφτασαν την επόμενη μέρα στο χώρο εκτόξευσης. «Κρυφτείτε,» τους είπε ο Θεοτόκης, «να μη μας δουν οι φύλακες και μας διώξουν.» Κρύφτηκαν όλοι πίσω από κάτι κιβώτια και παρακολουθούσαν με μεγάλα μάτια.\n\nΈβλεπαν τους εργάτες να φορτώνουν τον πύραυλο με κιβώτια φρούτων. «Τι είναι όλα αυτά;» ρώτησε το Ριλάκι. «Είναι τα φρούτα του πειράματος,» του εξήγησαν. Ξαφνικά, ο Δάκης μέτρησε: «Τριάντα κιβώτια... μπανάνες!» «Μπανάνες;» φώναξε το Ριλάκι με λαμπερά μάτια. «Παίρνουν και μπανάνες στο φεγγάρι;»\n\nΠριν προλάβει κανείς να τον σταματήσει, το Ριλάκι γλίστρησε μέσα στον πύραυλο για να πάρει μια μπανάνα. Ο Θεοτόκης κι ο Αριστοτέλης τον είδαν την τελευταία στιγμή. «Το Ριλάκι μπήκε μέσα στον πύραυλο! Τρέξτε!»\n\n«Θα κάνουμε αντιπερισπασμό,» είπε γρήγορα ο Θεοτόκης. «Εγώ κι ο Αριστοτέλης θα κάνουμε φασαρία με τις γουρούνες να απασχολήσουμε τους φύλακες. Ρίλλα, Μαϊμουδάκη, Δάκη, Άκη — μπείτε μέσα, πιάστε το Ριλάκι και βγείτε αμέσως!» «Εντάξει, εντάξει!»\n\nΟ Θεοτόκης κι ο Αριστοτέλης έκαναν βόλτες με τις γουρούνες τους φωνάζοντας «Βοήθεια, βοήθεια!», και όλοι οι φύλακες έτρεξαν προς το μέρος τους. Την ίδια στιγμή, ο Ρίλλας, ο Μαϊμουδάκης, ο Δάκης κι ο Άκης μπήκαν μέσα στον πύραυλο ψάχνοντας το Ριλάκι.\n\nΨάξανε πάνω, ψάξανε κάτω — και τότε ακούστηκε ένα δυνατό «τακ». Η πόρτα είχε κλείσει. Και ξεκίνησε η αντίστροφη μέτρηση: «Δέκα... εννιά... οχτώ... εφτά... έξι... πέντε... τέσσερα... τρία... δύο... ένα... Εκτόξευση!»\n\nΟ πύραυλος εκτοξεύτηκε προς το φεγγάρι — με τον Ρίλλα, τον Μαϊμουδάκη, τον Δάκη, τον Άκη και το Ριλάκι μέσα! Βρήκαν πέντε στολές — ακριβώς όσοι ήταν — και, μη ξέροντας τι άλλο να κάνουν, κάθισαν να φάνε τις μπανάνες.\n\nΣτο κέντρο ελέγχου, ο Θεοτόκης κι ο Αριστοτέλης έμαθαν πως υπήρχαν ζώα μέσα στον πύραυλο. «Θεέ μου! Πρέπει να τους φέρουμε πίσω σώους και αβλαβείς!» είπε ανήσυχος ο Θεοτόκης.\n\nΟ πύραυλος προσγειώθηκε στο φεγγάρι. Ο Ρίλλας κι ο Μαϊμουδάκης φόρεσαν τις στολές και βγήκαν έξω να δουν τι ήταν αυτό το παράξενο μέρος — κι όλοι οι άλλοι τους ακολούθησαν.\n\nΞαφνικά, είδαν μια σκιά να περνάει πολύ γρήγορα από μπροστά τους — «σσσσ!» «Δεν είναι τίποτα,» είπαν, προσπαθώντας να καθησυχάσουν ο ένας τον άλλον. «Είναι η φαντασία μας. Δεν είμαστε μόνοι μας εδώ, σωστά;»\n\n«Θέλετε να χωριστούμε να ψάξουμε;» πρότεινε ο Ρίλλας. Ο Ρίλλας και το Ριλάκι πήγαν από τη μια πλευρά· ο Μαϊμουδάκης, ο Δάκης κι ο Άκης από την άλλη.\n\nΟ Μαϊμουδάκης, ο Δάκης κι ο Άκης δεν βρήκαν τίποτα. Ο Ρίλλας και το Ριλάκι όμως, καθώς περπατούσαν, σκόνταψαν πάνω σε κάτι αόρατο. «Αου, αου!» Και τότε άκουσαν μια φωνή: «Σταματήστε να χτυπάτε το διαστημόπλοιό μου!»\n\nΤρομαγμένοι, φώναξαν τους άλλους. «Βοήθεια, βοήθεια, ελάτε δω!» Ήρθαν τρέχοντας όλοι — και τότε ένα πλάσμα πάτησε ένα κουμπί, κάνοντας ορατό το διαστημόπλοιό του. Ήταν ο αρχηγός των εξωγήινων — ο Αρχηγέας.\n\n«Ποιοι είστε εσείς;» ρώτησε ο Αρχηγέας. «Ήρθατε να καταστρέψετε το φεγγάρι; Είμαστε εχθροί;» «Όχι, όχι!» είπε ο Ρίλλας. «Είμαστε ζώα από τη Γη — γορίλες και μαϊμούδες. Υπάρχουν και άνθρωποι στη Γη, είναι λίγο πιο έξυπνοι από εμάς, αλλά καταστρέφουν το περιβάλλον. Εμείς είμαστε οι καλύτεροι φίλοι δύο ανθρώπινων παιδιών, του Θεοτόκη και του Αριστοτέλη.»\n\n«Εγώ είμαι ο Αρχηγέας,» είπε ο εξωγήινος. «Έρχομαι από τον πλανήτη Αφροδίτη. Ήρθα εδώ να βρω διαμάντια — εμείς τα τρώμε.» «Βρήκες;» ρώτησε το Ριλάκι. «Βρήκα αρκετά. Θα πάω σπίτι να φάω, γιατί πεινάω.» «Θέλεις να γίνουμε φίλοι;» ρώτησε το Ριλάκι. «Φίλοι; Τι είναι αυτό;» Του εξήγησαν, και τον κάλεσαν να επισκεφτεί κάποτε τη Γη κρυφά — «γιατί αν σε δουν οι άνθρωποι, θα θέλουν να σε πιάσουν και να σε εξετάσουν.» «Έχω κι εγώ πολλούς φίλους εξωγήινους,» είπε ο Αρχηγέας χαμογελώντας, «αλλά θέλω να μείνετε λίγο να παίξουμε πρώτα, και μετά θα σας πάω πίσω στη Γη — κρυφά, βέβαια!»\n\nΈπαιξαν για ώρες στη χαμηλή βαρύτητα του φεγγαριού — πηδούσαν ψηλά, έκαναν τούμπες, έπαιζαν κρυφτό. Ο Αρχηγέας τους έδειξε τα διαμάντια του, πώς τα έτρωγε, και τους έδειξε όλο το διαστημόπλοιό του.\n\nΌταν κατάλαβαν πως ο Θεοτόκης κι ο Αριστοτέλης θα ανησυχούσαν, αποφάσισαν να γυρίσουν στη Γη. Ο Αρχηγέας μίκρυνε το διαστημόπλοιό του και το έβαλε στην τσέπη του. «Μπείτε μέσα, θα σας πάω στη Γη, και μετά θα ξανάρθουμε εδώ μαζί.»\n\nΚαθώς πλησίαζαν στη Γη, ανησύχησαν. «Αν προσγειωθείς κοντά σε ανθρώπους, θα δουν το φως του διαστημόπλοιου!» είπε το Ριλάκι. «Πήγαινέ μας στη ζούγκλα — εκεί είναι ασφαλές.» Έβαλαν τις συντεταγμένες και πέταξαν προς τη ζούγκλα.\n\nΟ Αρχηγέας προσγειώθηκε ήσυχα ανάμεσα στα δέντρα. «Ευχαριστούμε που μας έσωσες,» του είπαν όλοι. «Είμαστε φίλοι για πάντα!» «Δεν είναι τίποτα,» απάντησε ο Αρχηγέας, δίνοντάς τους έναν ασύρματο. «Πάρτε αυτό να μιλάμε. Έχω άλλα δύο διαστημόπλοια — ελάτε να με επισκεφτείτε όποτε θέλετε.» Και μ' αυτό, πέταξε και χάθηκε στον ουρανό.\n\nΠήραν τηλέφωνο τον Θεοτόκη και τον Αριστοτέλη. «Είμαστε καλά! Πείτε τους να στείλουν κάποιον να πάρει πίσω τον πύραυλο που άφησαν στο φεγγάρι. Και δεν θα το πιστέψετε — γνωρίσαμε τον καλύτερο εξωγήινο του κόσμου, τον Αρχηγέα, και σύντομα θα τον γνωρίσετε κι εσείς!» «Τώρα πάμε να κοιμηθούμε, είμαστε πολύ κουρασμένοι.» Και έζησαν όλοι καλά. Καλύτερα, βασικά!" }
  }
};

// ── STORY IMAGES (panel → paragraph mappings) ───────────────
const storyImages = {
  1: [
    { after: 0,  src: 'story1/panels/panel_02.webp' }, // classroom, all kids
    { after: 3,  src: 'story1/panels/panel_01.webp' }, // two boys angry at each other
    { after: 5,  src: 'story1/panels/panel_03.webp' }, // class walking into forest
    { after: 6,  src: 'story1/panels/panel_04.webp' }, // boys follow butterfly into trees
    { after: 8,  src: 'story1/panels/panel_05.webp' }, // each boy alone and lost
    { after: 11, src: 'story1/panels/panel_06.webp' }, // they meet in the dark forest
    { after: 16, src: 'story1/panels/panel_07.webp' }, // bickering, torch comes out
    { after: 17, src: 'story1/panels/panel_08.webp' }, // set off together with map
    { after: 18, src: 'story1/panels/panel_09.webp' }, // they find the river
    { after: 21, src: 'story1/panels/panel_10.webp' }, // sitting by river, eating
    { after: 22, src: 'story1/panels/panel_11.webp' }, // Mr Nikolas finds them
    { after: 29, src: 'story1/panels/panel_12.webp' }, // best friends, golden sunset
  ],
  2: [
    { after: 1,  src: 'story2/panels/panel_01.webp' }, // Theotokis on the phone
    { after: 5,  src: 'story2/panels/panel_02.webp' }, // quad bikes to the zoo
    { after: 6,  src: 'story2/panels/panel_03.webp' }, // zoo — lions and animals
    { after: 14, src: 'story2/panels/panel_04.webp' }, // meeting Rillas at the cage
    { after: 19, src: 'story2/panels/panel_05.webp' }, // will you be my friends?
    { after: 23, src: 'story2/panels/panel_06.webp' }, // Rillas explains the plan
    { after: 26, src: 'story2/panels/panel_10.webp' }, // boys plan with map
    { after: 27, src: 'story2/panels/panel_07.webp' }, // spotting the sleepy guard
    { after: 28, src: 'story2/panels/panel_08.webp' }, // mapping camera blind spots
    { after: 30, src: 'story2/panels/panel_09.webp' }, // Friday arrives, waiting
    { after: 31, src: 'story2/panels/panel_11.webp' }, // guard fast asleep
    { after: 36, src: 'story2/panels/panel_13.webp' }, // boys unlock the cage
    { after: 40, src: 'story2/panels/panel_12.webp' }, // Rillas bursts out, escapes
    { after: 43, src: 'story2/panels/panel_14.webp' }, // helicopter overhead
    { after: 52, src: 'story2/panels/panel_15.webp' }, // three friends in tree, bananas
  ],
  3: [
    { after: 0,  src: 'story3/panels/panel_01.webp' }, // ACW poster, boys react
    { after: 3,  src: 'story3/panels/panel_02.webp' }, // Aristotelis convincing Theodokis
    { after: 8,  src: 'story3/panels/panel_03.webp' }, // quad bikes through jungle
    { after: 9,  src: 'story3/panels/panel_04.webp' }, // arrive at Rillas's house
    { after: 15, src: 'story3/panels/panel_05.webp' }, // Rillas agrees, thumbs up
    { after: 16, src: 'story3/panels/panel_06.webp' }, // boys put wrestler mask on Rillas
    { after: 20, src: 'story3/panels/panel_07.webp' }, // arrive at ACW arena
    { after: 26, src: 'story3/panels/panel_08.webp' }, // Rillas enters, boys watch
    { after: 29, src: 'story3/panels/panel_09.webp' }, // boys nervous in the seats
    { after: 33, src: 'story3/panels/panel_10.webp' }, // Rillas wins first match
    { after: 35, src: 'story3/panels/panel_11.webp' }, // athletes one by one
    { after: 39, src: 'story3/panels/panel_12.webp' }, // battle royale, Rillas dominates
    { after: 41, src: 'story3/panels/panel_13.webp' }, // wrestlers flying in all directions
    { after: 44, src: 'story3/panels/panel_14.webp' }, // last three knocked out
    { after: 58, src: 'story3/panels/panel_15.webp' }, // home with 1001 bananas
  ],
  4: [
    { after: 0,  src: 'story4/panels/panel01_boys_ride_into_jungle.webp?v=1' },
    { after: 2,  src: 'story4/panels/panel02_boys_lost_arguing.webp?v=1' },
    { after: 5,  src: 'story4/panels/panel03_boys_discover_treehouse.webp?v=1' },
    { after: 7,  src: 'story4/panels/panel04_boys_shout_surprise.webp?v=1' },
    { after: 10, src: 'story4/panels/panel05_boys_run_from_king_kong.webp?v=1' },
    { after: 12, src: 'story4/panels/panel06_king_kong_holds_boys_captive.webp?v=1' },
    { after: 14, src: 'story4/panels/panel07_rillas_hears_the_calls.webp?v=1' },
    { after: 16, src: 'story4/panels/panel08_rillas_leaps_to_rescue.webp?v=1' },
    { after: 18, src: 'story4/panels/panel09_rillas_vs_king_kong_standoff.webp?v=1' },
    { after: 20, src: 'story4/panels/panel10_rillas_shields_the_boys.webp?v=1' },
    { after: 24, src: 'story4/panels/panel11_theotokis_funny_face.webp?v=1' },
    { after: 26, src: 'story4/panels/panel12a_aristotelis_closeup_v1.webp?v=1' },
    { after: 28, src: 'story4/panels/panel12b_aristotelis_closeup_v2.webp?v=1' },
    { after: 30, src: 'story4/panels/panel12c_aristotelis_angry_fists.webp?v=1' },
    { after: 33, src: 'story4/panels/panel13_king_kong_bursts_laughing.webp?v=1' },
    { after: 37, src: 'story4/panels/panel14_happy_ending_celebration.webp?v=1' },
  ],
  5: [
    { after: 0,  src: 'story5/panels/panel_01.webp?v=1' }, // boys on quad bikes arriving
    { after: 1,  src: 'story5/panels/panel_02.webp?v=1' }, // Rillas sitting sad outside
    { after: 3,  src: 'story5/panels/panel_03.webp?v=1' }, // boys with Rillas learning about Gorillatsos
    { after: 6,  src: 'story5/panels/panel_04.webp?v=2' }, // wrecked house
    { after: 10, src: 'story5/panels/panel_05.webp?v=1' }, // boys find tyre tracks
    { after: 12, src: 'story5/panels/panel_06.webp?v=1' }, // boys trudging exhausted through jungle
    { after: 14, src: 'story5/panels/panel_07.webp?v=1' }, // boys spot the fortress
    { after: 15, src: 'story5/panels/panel_11.webp?v=2' }, // boys sneaking through jungle toward fortress
    { after: 21, src: 'story5/panels/panel_08.webp?v=1' }, // Rillas in shining knight armour
    { after: 22, src: 'story5/panels/panel_09.webp?v=1' }, // Rillas deflects arrows, boys sneak in
    { after: 24, src: 'story5/panels/panel_10.webp?v=1' }, // boys sneaking through stone fortress
    { after: 25, src: 'story5/panels/panel_12.webp?v=1' }, // Gorillatsos in cage
    { after: 28, src: 'story5/panels/panel_13.webp?v=1' }, // Rilena in cage
    { after: 29, src: 'story5/panels/panel_14.webp?v=2' }, // Maimudakis in cage
    { after: 31, src: 'story5/panels/panel_17.webp?v=1' }, // Gorillatsos "Freedom!"
    { after: 33, src: 'story5/panels/panel_15.webp?v=1' }, // Rillas smashes through the wall
    { after: 34, src: 'story5/panels/panel_16.webp?v=1' }, // escape on quad bikes
    { after: 40, src: 'story5/panels/panel_20.webp?v=1' }, // Maimudakis "Yes yes yes!"
    { after: 41, src: 'story5/panels/panel_18.webp?v=1' }, // Rillas blushing
    { after: 42, src: 'story5/panels/panel_19.webp?v=2' }, // Rilena smiling
    { after: 44, src: 'story5/panels/panel_21.webp?v=1' }, // boys handshake — we did it again
  ],
  6: [
    { after: 1,  src: 'story6/panels/panel_01.webp?v=1' }, // boys react to Duke Kaboom on TV
    { after: 6,  src: 'story6/panels/panel_19.webp?v=1' }, // Rillas is confused by Duke's name
    { after: 7,  src: 'story6/panels/panel_03.webp?v=1' }, // boys head to the ticket booth
    { after: 12, src: 'story6/panels/panel_04.webp?v=1' }, // Rillas in hat and coat
    { after: 13, src: 'story6/panels/panel_05.webp?v=1' }, // boys ride to the arena
    { after: 15, src: 'story6/panels/panel_15.webp?v=1' }, // Duke Kaboom is presented
    { after: 17, src: 'story6/panels/panel_07.webp?v=1' }, // Duke begins the first stunt
    { after: 18, src: 'story6/panels/panel_08.webp?v=1' }, // rings of fire stunt
    { after: 19, src: 'story6/panels/panel_13.webp?v=1' }, // boys cheer from their seats
    { after: 20, src: 'story6/panels/panel_09.webp?v=1' }, // Rillas cheers
    { after: 22, src: 'story6/panels/panel_10.webp?v=1' }, // record-height jump
    { after: 28, src: 'story6/panels/panel_11.webp?v=1' }, // burst motorcycle tyre
    { after: 32, src: 'story6/panels/panel_12.webp?v=1' }, // Aristotelis offers the quad bikes
    { after: 36, src: 'story6/panels/panel_14.webp?v=1' }, // Duke Kaboom sees Rillas
    { after: 41, src: 'story6/panels/panel_06.webp?v=1' }, // Rillas takes warm-up laps
    { after: 44, src: 'story6/panels/panel_16.webp?v=1' }, // Duke flies over the trucks
    { after: 49, src: 'story6/panels/panel_17.webp?v=1' }, // world-record celebration
    { after: 55, src: 'story6/panels/panel_18.webp?v=1' }, // signed helmet and cape
    { after: 58, src: 'story6/panels/panel_02.webp?v=1' }, // Rillas enjoys his bananas backstage
  ],
  7: [
    {
      after: 1,
      src: 'story7/panels/s7p01.png'
    },
    {
      after: 2,
      src: 'story7/panels/s7p02.png'
    },
    {
      after: 3,
      src: 'story7/panels/s7p03.png'
    },
    {
      after: 4,
      src: 'story7/panels/s7p04.png'
    },
    {
      after: 5,
      src: 'story7/panels/s7p05.png'
    },
    {
      after: 6,
      src: 'story7/panels/s7p06.png'
    },
    {
      after: 7,
      src: 'story7/panels/s7p07.png'
    },
    {
      after: 8,
      src: 'story7/panels/s7p08.png'
    },
    {
      after: 9,
      src: 'story7/panels/s7p09.png'
    },
    {
      after: 11,
      src: 'story7/panels/s7p10.png'
    },
    {
      after: 12,
      src: 'story7/panels/s7p11.png'
    },
    {
      after: 13,
      src: 'story7/panels/s7p12.png'
    },
    {
      after: 18,
      src: 'story7/panels/s7p13.png'
    },
    {
      after: 19,
      src: 'story7/panels/s7p14.png'
    },
    {
      after: 20,
      src: 'story7/panels/s7p15.png'
    },
    {
      after: 21,
      src: 'story7/panels/s7p16.png'
    },
    {
      after: 22,
      src: 'story7/panels/s7p17.png'
    },
    {
      after: 23,
      src: 'story7/panels/s7p18.png'
    },
    {
      after: 25,
      src: 'story7/panels/s7p19.png'
    },
    {
      after: 27,
      src: 'story7/panels/s7p20.png'
    }
  ]
,
  8: [
    { after: 1 , src: 'story8/panels/s8p01.png' },
    { after: 2 , src: 'story8/panels/s8p02.png' },
    { after: 3 , src: 'story8/panels/s8p03.png' },
    { after: 4 , src: 'story8/panels/s8p04.png' },
    { after: 5 , src: 'story8/panels/s8p05.png' },
    { after: 5 , src: 'story8/panels/s8p06.png' },
    { after: 7 , src: 'story8/panels/s8p07.png' },
    { after: 8 , src: 'story8/panels/s8p08.png' },
    { after: 9 , src: 'story8/panels/s8p11.png' },
    { after: 9 , src: 'story8/panels/s8p12.png' },
    { after: 11, src: 'story8/panels/s8p13.png' },
    { after: 12, src: 'story8/panels/s8p14.png' },
    { after: 12, src: 'story8/panels/s8p15.png' },
    { after: 13, src: 'story8/panels/s8p16.png' },
    { after: 14, src: 'story8/panels/s8p17.png' },
    { after: 15, src: 'story8/panels/s8p18.png' },
    { after: 16, src: 'story8/panels/s8p19.png' }
  ]
,
  9: [
    { after: 1 , src: 'story9/panels/s9p01.png?v=3' },
    { after: 2 , src: 'story9/panels/s9p02.png?v=3' },
    { after: 2 , src: 'story9/panels/s9p03.png?v=3' },
    { after: 3 , src: 'story9/panels/s9p04.png?v=3' },
    { after: 4 , src: 'story9/panels/s9p05.png?v=3' },
    { after: 5 , src: 'story9/panels/s9p06.png?v=3' },
    { after: 6 , src: 'story9/panels/s9p07.png?v=3' },
    { after: 7 , src: 'story9/panels/s9p08.png?v=3' },
    { after: 7 , src: 'story9/panels/s9p09.png?v=3' },
    { after: 8 , src: 'story9/panels/s9p10.png?v=3' },
    { after: 8 , src: 'story9/panels/s9p11.png?v=3' },
    { after: 8 , src: 'story9/panels/s9p12.png?v=3' },
    { after: 10, src: 'story9/panels/s9p13.png?v=3' },
    { after: 11, src: 'story9/panels/s9p14.png?v=3' },
    { after: 12, src: 'story9/panels/s9p15.png?v=3' },
    { after: 12, src: 'story9/panels/s9p16.png?v=3' },
    { after: 13, src: 'story9/panels/s9p17.png?v=3' },
    { after: 14, src: 'story9/panels/s9p18.png?v=3' },
    { after: 14, src: 'story9/panels/s9p19.png?v=3' },
    { after: 15, src: 'story9/panels/s9p20.png?v=3' },
    { after: 16, src: 'story9/panels/s9p21.png?v=3' },
    { after: 17, src: 'story9/panels/s9p22.png?v=3' },
    { after: 18, src: 'story9/panels/s9p23.png?v=3' },
    { after: 19, src: 'story9/panels/s9p24.png?v=3' },
    { after: 20, src: 'story9/panels/s9p25.png?v=3' },
    { after: 20, src: 'story9/panels/s9p26.png?v=3' }
  ]
,
  10: [
    { after: 1,  src: 'story10/panels/s10p01.png?v=2' },
    { after: 2,  src: 'story10/panels/s10p02.png?v=2' },
    { after: 3,  src: 'story10/panels/s10p03.png?v=2' },
    { after: 4,  src: 'story10/panels/s10p04.png?v=2' },
    { after: 5,  src: 'story10/panels/s10p05.png?v=2' },
    { after: 5,  src: 'story10/panels/s10p06.png?v=2' },
    { after: 6,  src: 'story10/panels/s10p07.png?v=2' },
    { after: 7,  src: 'story10/panels/s10p08.png?v=2' },
    { after: 8,  src: 'story10/panels/s10p09.png?v=2' },
    { after: 8,  src: 'story10/panels/s10p10.png?v=2' },
    { after: 8,  src: 'story10/panels/s10p11.png?v=2' },
    { after: 9,  src: 'story10/panels/s10p12.png?v=2' },
    { after: 9,  src: 'story10/panels/s10p13.png?v=2' },
    { after: 9,  src: 'story10/panels/s10p14.png?v=2' },
    { after: 11, src: 'story10/panels/s10p15.png?v=2' },
    { after: 12, src: 'story10/panels/s10p17.png?v=2' }
  ]
  ,
  11: [
    { after: 2 , src: 'story11/panels/s11p01.png' },
    { after: 2 , src: 'story11/panels/s11p02.png' },
    { after: 2 , src: 'story11/panels/s11p03.png' },
    { after: 3 , src: 'story11/panels/s11p04.png' },
    { after: 4 , src: 'story11/panels/s11p05.png' },
    { after: 5 , src: 'story11/panels/s11p06.png' },
    { after: 5 , src: 'story11/panels/s11p07.png' },
    { after: 6 , src: 'story11/panels/s11p08.png' },
    { after: 6 , src: 'story11/panels/s11p09.png' },
    { after: 7 , src: 'story11/panels/s11p11.png' },
    { after: 8 , src: 'story11/panels/s11p12.png' },
    { after: 9 , src: 'story11/panels/s11p13.png' },
    { after: 9 , src: 'story11/panels/s11p14.png' },
    { after: 10, src: 'story11/panels/s11p15.png' },
    { after: 10, src: 'story11/panels/s11p16.png' },
    { after: 10, src: 'story11/panels/s11p17.png' },
    { after: 10, src: 'story11/panels/s11p18.png' },
    { after: 12, src: 'story11/panels/s11p19.png' }
  ],
  12: [
    { after: 1 , src: 'story12/panels/s12p01.png' },
    { after: 2 , src: 'story12/panels/s12p02.png' },
    { after: 2 , src: 'story12/panels/s12p03.png' },
    { after: 4 , src: 'story12/panels/s12p04.png' },
    { after: 4 , src: 'story12/panels/s12p05.png' },
    { after: 4 , src: 'story12/panels/s12p06.png' },
    { after: 5 , src: 'story12/panels/s12p07.png' },
    { after: 5 , src: 'story12/panels/s12p08.png' },
    { after: 6 , src: 'story12/panels/s12p09.png' },
    { after: 7 , src: 'story12/panels/s12p10.png' },
    { after: 7 , src: 'story12/panels/s12p11.png' },
    { after: 8 , src: 'story12/panels/s12p12.png' },
    { after: 8 , src: 'story12/panels/s12p13.png' },
    { after: 9 , src: 'story12/panels/s12p14.png' },
    { after: 9 , src: 'story12/panels/s12p15.png' },
    { after: 10, src: 'story12/panels/s12p16.png' },
    { after: 10, src: 'story12/panels/s12p17.png' },
    { after: 11, src: 'story12/panels/s12p18.png' },
    { after: 11, src: 'story12/panels/s12p19.png' },
    { after: 12, src: 'story12/panels/s12p20.png' },
    { after: 13, src: 'story12/panels/s12p21.png' },
    { after: 13, src: 'story12/panels/s12p22.png' },
    { after: 14, src: 'story12/panels/s12p23.png' },
    { after: 14, src: 'story12/panels/s12p24.png' },
    { after: 14, src: 'story12/panels/s12p25.png' },
    { after: 15, src: 'story12/panels/s12p26.png' },
    { after: 15, src: 'story12/panels/s12p27.png' },
    { after: 16, src: 'story12/panels/s12p28.png' },
    { after: 16, src: 'story12/panels/s12p29.png' }
  ],
  13: [
    { after: 1 , src: 'story13/panels/s13p01.png' },
    { after: 2 , src: 'story13/panels/s13p02.png' },
    { after: 3 , src: 'story13/panels/s13p03.png' },
    { after: 4 , src: 'story13/panels/s13p04.png' },
    { after: 5 , src: 'story13/panels/s13p05.png' },
    { after: 5 , src: 'story13/panels/s13p06.png' },
    { after: 6 , src: 'story13/panels/s13p07.png' },
    { after: 7 , src: 'story13/panels/s13p08.png' },
    { after: 8 , src: 'story13/panels/s13p09.png' },
    { after: 8 , src: 'story13/panels/s13p10.png' },
    { after: 9 , src: 'story13/panels/s13p11.png' },
    { after: 9 , src: 'story13/panels/s13p12.png' },
    { after: 10, src: 'story13/panels/s13p13.png' },
    { after: 10, src: 'story13/panels/s13p14.png' },
    { after: 11, src: 'story13/panels/s13p15.png' },
    { after: 12, src: 'story13/panels/s13p16.png' },
    { after: 13, src: 'story13/panels/s13p17.png' },
    { after: 13, src: 'story13/panels/s13p18.png' },
    { after: 15, src: 'story13/panels/s13p19.png' }
  ],
  14: [
    { after: 1,  src: 'story14/panels/s14p01.png' }, // boys planning the beach trip, deciding whether to invite Rillas
    { after: 3,  src: 'story14/panels/s14p02.png' }, // Rillas worried, "everyone will see me!"
    { after: 3,  src: 'story14/panels/s14p03.png' }, // Maimudakis reassured, asking for water
    { after: 4,  src: 'story14/panels/s14p04.png' }, // shopping/packing montage — bananas, swimsuits, hats, sunglasses
    { after: 5,  src: 'story14/panels/s14p05.png' }, // Rilaki begging to tag along, told it's grown-ups only
    { after: 6,  src: 'story14/panels/s14p06.png' }, // Rillas in beach disguise — swimsuit, hat, sunglasses
    { after: 6,  src: 'story14/panels/s14p07.png' }, // Maimudakis in beach disguise, eating a banana
    { after: 7,  src: 'story14/panels/s14p08.png' }, // Maimudakis's foot hits the cold water, yanks it back
    { after: 8,  src: 'story14/panels/s14p09.png' }, // Rillas swimming happily near the rocks
    { after: 9,  src: 'story14/panels/s14p10.png' }, // Rillas mid-dive, hat and sunglasses drifting off
    { after: 10, src: 'story14/panels/s14p11.png' }, // atmospheric beach crowd panicking, pointing at the water
    { after: 10, src: 'story14/panels/s14p12.png' }, // Rillas realizing — touching his bare face, alarmed
    { after: 11, src: 'story14/panels/s14p13.png' }, // Rillas fleeing, climbing/jumping mid-chase
    { after: 12, src: 'story14/panels/s14p14.png' }, // Maimudakis being questioned by the police
    { after: 12, src: 'story14/panels/s14p15.png' }, // boys misdirecting the police, pointing the wrong way
    { after: 13, src: 'story14/panels/s14p16.png' }, // atmospheric dusk beach, thinning crowd, search continuing
    { after: 14, src: 'story14/panels/s14p17.png' }, // boys finding Rillas asleep up the tree
    { after: 14, src: 'story14/panels/s14p18.png' }, // Rillas waking up startled, high in the tree
    { after: 16, src: 'story14/panels/s14p19.png' }, // atmospheric closing shot, empty jungle path at dusk
  ],
  15: [
    { after: 1,  src: 'story15/panels/s15p01.png' }, // Rilena & Maimudakena, exasperated at their husbands never helping
    { after: 2,  src: 'story15/panels/s15p02.png' }, // Rilena's idea — sly grin, lightbulb moment
    { after: 3,  src: 'story15/panels/s15p03.png' }, // Rilena on the phone with Theotokis, excited
    { after: 4,  src: 'story15/panels/s15p04.png' }, // Theotokis & Aristotelis, excited reaction to the plan
    { after: 5,  src: 'story15/panels/s15p05.png' }, // Rilena shushing — telling Rilaki not to tell dad
    { after: 5,  src: 'story15/panels/s15p06.png' }, // Maimudakena shushing — telling Dakis & Akis not to tell dad
    { after: 6,  src: 'story15/panels/s15p07.png' }, // Rilena tiptoeing through the jungle at night with a map
    { after: 6,  src: 'story15/panels/s15p08.png' }, // Maimudakena tiptoeing through the jungle at night
    { after: 7,  src: 'story15/panels/s15p09.png' }, // Rillas searching the treehouse, confused, calling out
    { after: 7,  src: 'story15/panels/s15p10.png' }, // Rilaki baffled in front of a giant bowl of cereal
    { after: 8,  src: 'story15/panels/s15p11.png' }, // Rillas arriving at Maimudakis's place, confused
    { after: 10, src: 'story15/panels/s15p12.png' }, // Maimudakis overwhelmed, realizing the chores
    { after: 11, src: 'story15/panels/s15p13.png' }, // Rilaki sugar-crazed, candy wrappers everywhere
    { after: 11, src: 'story15/panels/s15p14.png' }, // Rillas exhausted at the jungle amusement park
    { after: 12, src: 'story15/panels/s15p15.png' }, // Rillas surveying the wrecked house, hands on head
    { after: 13, src: 'story15/panels/s15p16.png' }, // Theotokis & Aristotelis, phone reveal to Rillas
    { after: 13, src: 'story15/panels/s15p17.png' }, // Rillas humbled, phone to his ear
    { after: 16, src: 'story15/panels/s15p18.png' }  // Rilena inspecting the spotless house
  ],
  16: [
    { after: 1,  src: 'story16/panels/s16p01.png' }, // Rilaki solo, joyful, playing — the good old days
    { after: 1,  src: 'story16/panels/s16p02.png' }, // Dakis solo, happy, playing — cut against panel 1
    { after: 2,  src: 'story16/panels/s16p03.png' }, // Rilaki solo, bossy scowl, fist raised
    { after: 4,  src: 'story16/panels/s16p04.png' }, // Dakis solo, confronting Rilaki, pointing
    { after: 4,  src: 'story16/panels/s16p05.png' }, // Rilaki solo, shocked/defensive
    { after: 4,  src: 'story16/panels/s16p06.png' }, // Akis solo, arms crossed, firm
    { after: 5,  src: 'story16/panels/s16p07.png' }, // Rilaki solo, alone, sulking with toys
    { after: 7,  src: 'story16/panels/s16p08.png' }, // Maimudakis solo, in doorway, "they're not coming"
    { after: 8,  src: 'story16/panels/s16p09.png' }, // Rilaki solo, alone, hugging knees, weeks later, sad
    { after: 10, src: 'story16/panels/s16p10.png' }, // Theotokis & Aristotelis, riding quad bikes to help
    { after: 11, src: 'story16/panels/s16p11.png' }, // Maimudakis solo, explaining what happened to Rillas
    { after: 11, src: 'story16/panels/s16p12.png' }, // Rillas solo, stunned, "Seriously?"
    { after: 13, src: 'story16/panels/s16p13.png' }, // Rilaki solo, crying, the emotional turning point
    { after: 15, src: 'story16/panels/s16p14.png' }, // Rilaki solo, sincere apology
    { after: 16, src: 'story16/panels/s16p15.png' }  // Rilaki solo, happy ending
  ],
  17: [
    { after: 1,  src: 'story17/panels/s17p01.png' }, // Boys, excited, pointing up at the sky — rocket news
    { after: 1,  src: 'story17/panels/s17p02.png' }, // Rillas solo, thrilled, fist pump — "Wow, yes!"
    { after: 1,  src: 'story17/panels/s17p03.png' }, // Dakis solo, cheering, jumping with excitement
    { after: 2,  src: 'story17/panels/s17p04.png' }, // Boys, riding quad bikes, wide travel shot
    { after: 3,  src: 'story17/panels/s17p05.png' }, // Rilaki solo, peeking out from behind a crate
    { after: 4,  src: 'story17/panels/s17p06.png' }, // Environmental — rocket on launch pad, workers loading crates
    { after: 4,  src: 'story17/panels/s17p07.png' }, // Rilaki solo, spotting the bananas, eyes huge with delight
    { after: 5,  src: 'story17/panels/s17p08.png' }, // Rilaki solo, sneaking into the rocket's hatch
    { after: 5,  src: 'story17/panels/s17p09.png' }, // Boys, alarmed, pointing at the rocket, shouting
    { after: 6,  src: 'story17/panels/s17p10.png' }, // Boys, directing the rescue, urgent hand gestures
    { after: 7,  src: 'story17/panels/s17p11.png' }, // Rillas solo, sneaking into the rocket's hatch
    { after: 7,  src: 'story17/panels/s17p12.png' }, // Boys, causing chaos on quad bikes to distract guards
    { after: 8,  src: 'story17/panels/s17p13.png' }, // Environmental — hatch door slamming shut, countdown panel
    { after: 8,  src: 'story17/panels/s17p14.png' }, // Environmental — rocket blasting off, liftoff
    { after: 9,  src: 'story17/panels/s17p15.png' }, // Rilaki solo, oversized spacesuit, eating a banana
    { after: 10, src: 'story17/panels/s17p16.png' }, // Boys, worried, at mission control monitor
    { after: 11, src: 'story17/panels/s17p17.png' }, // Environmental — rocket landed on the moon, Earth visible
    { after: 11, src: 'story17/panels/s17p18.png' }, // Rillas solo, stepping out onto the moon, awed
    { after: 12, src: 'story17/panels/s17p19.png' }, // Rilaki solo, startled, pointing at a fast blurry shadow
    { after: 14, src: 'story17/panels/s17p20.png' }, // Rillas solo, mid-stumble, tripping over something invisible
    { after: 15, src: 'story17/panels/s17p21.png' }, // Archigeas solo, spaceship shimmering into visibility
    { after: 16, src: 'story17/panels/s17p22.png' }, // Archigeas solo, suspicious, arms crossed — "Are we enemies?"
    { after: 16, src: 'story17/panels/s17p23.png' }, // Rillas solo, earnest, explaining who they are
    { after: 17, src: 'story17/panels/s17p24.png' }, // Archigeas solo, grinning, holding up a diamond
    { after: 17, src: 'story17/panels/s17p25.png' }, // Rilaki solo, hopeful — "Do you want to be friends?"
    { after: 18, src: 'story17/panels/s17p26.png' }, // Archigeas solo, joyful low-gravity somersault
    { after: 19, src: 'story17/panels/s17p27.png' }, // Environmental — the shrunk spaceship, pocket-sized sight gag
    { after: 22, src: 'story17/panels/s17p28.png' }  // Boys, relieved happy phone call, final panel
  ]
};


// ── ORFEAS STORY 18 RECOVERY ─────────────────────────────────────────────
audioFiles[18] = { en: 'story18/story18_en_fixed.mp3', gr: 'story18/story18_gr_v4.mp3' };
storyText[18] = {
  en: { title: "The Bird of Knowledge", text: "The Bird of Knowledge\n\nOnce upon a time, Rillas woke up to a terrible noise. He heard bulldozers, hammers, drills, and chainsaws. \"Oh my goodness, what is going on?\" he wondered. He went outside and saw a construction site in the distance — they had orders to cut down every tree in the jungle! \"Oh my goodness, oh my goodness! What am I going to do, what am I going to do?\"\n\nHe called Theotokis and Aristotelis right away. \"Come quick, it's urgent! Mayday, mayday! They're going to destroy our jungle!\" \"Oh no!\" the two boys shouted. \"Let's go right now, bring the quad bikes!\" Vroom-vroom-vroom, they reached Rillas. \"They're coming to destroy the jungle!\" he explained. \"Let's go ask them what's going on,\" said Theotokis.\n\nThey went up to the workers. \"What do you want, boys?\" \"We have orders to cut down every tree — we're building here.\" \"But this is a jungle, it's protected!\" \"If you can't find a protected species, we can't stop. There are gorillas and monkeys everywhere, they'll just move.\" \"Can you wait a day or two?\" \"No, no.\"\n\nTheotokis called a lawyer friend of his. \"Come on, Eteoklis, we need help in the jungle, right now!\" Eteoklis jumped in his car and arrived at once. He looked over the workers' papers. \"This paper isn't right — it's the wrong article, you need to bring the correct one!\" The site foreman got annoyed. \"Fine. We'll see about that.\"\n\nEteoklis went to Theotokis and Aristotelis. \"Boys, there's one hope — if you can find a protected species, we can save the jungle. But in seven days they'll be back, and after that there's nothing more we can do.\" \"Okay, okay.\"\n\nThey went to Rillas, Rilena, and Rilaki. \"Let us go home to get organized, and we'll be right back!\" They got home, Orfeas man. \"What are we going to do, what are we going to find?\" Theotokis asked. \"Let's get on the internet, see if anything turns up.\"\n\nHe searched and searched, and found an article: that very jungle had once been home to the Bird of Knowledge — a bird that knew everything, with beautiful orange, blue, and red feathers. But no one had seen it in five hundred years! \"We have to find this Bird of Knowledge!\" said Theotokis. \"Tomorrow we'll go ask our friends.\"\n\nThe next day they went to Rillas. \"Have you ever seen this bird?\" \"No,\" said Rillas. \"Not me either,\" said Rilena. \"Nor me,\" said Rilaki. They asked Maimudakis and Maimudakena too — \"No, no.\" Then Dakis spoke up: \"Akis says he remembers something!\" \"Seriously? Five hundred years, guys!\" \"This bird does ring a bell,\" said Akis. \"I saw it a few months ago, it was really impressive. But it saw me and ran off, hopped away.\"\n\nTheotokis got back online. \"This Bird of Knowledge is very afraid of humans and monkeys — but Akis is little, maybe it'll want to play with him! And you know what this magic bird eats? Books!\" \"What? It eats books?\" \"But to eat a book, it can't have already read it — it reads them first, then eats them. And since it's the Bird of Knowledge, it's probably read every book there is!\"\n\nThen Akis said, \"Now that you mention it... I wrote a book, Strongman! Nobody else has ever read it — I wrote it and drew all the pictures myself!\" \"So that book doesn't exist anywhere else!\" \"Do you have it with you?\" \"Yes, I do!\" \"I have an idea,\" said Theotokis. \"We'll set a trap for the Bird of Knowledge — but just to film it, we don't need to catch it!\"\n\n\"How will it work?\" \"We'll go to the tree where Akis saw it, and have him read Strongman out loud.\" \"But Akis,\" they warned him, \"there's a chance the bird might take your book and eat it.\" \"No! I worked so hard on it!\" \"Do you want them to destroy our homes, your friends' homes?\" \"Yes, but Strongman is Strongman! I'm not giving him up!\"\n\nRillas and Maimudakis pulled him aside. \"Come on, buddy. If it comes to that, we'll make you a new Strongman — we'll all remember the story together and tell it back to you so you can write it again. Okay?\" \"Okay.\"\n\nFor the next two days, Rilaki and Dakis learned the story of Strongman by heart, right alongside Akis, just in case. Sunday arrived, Orfeas man — a very critical day, because on Monday the construction crew would come to destroy everything. \"Oh my goodness, oh my goodness!\"\n\nThey went to the tree, hid, and set up cameras everywhere to catch the Bird of Knowledge. Akis began reading aloud: \"Once upon a time there lived a gentleman named Strongman. He was the Wrong Man — whatever he did, he did it wrong. One day he saw an injustice happening in the street and went to help. He stumbled, because he did everything wrong — but with his stumble he headbutted the bad guy and defeated him! From that day on, they called him Strongman!\"\n\nAs he read, they heard something far off: \"Frrrr... frrrr... whoosh... whoosh...\" \"I hear something!\" Rillas whispered. \"Shh, don't talk!\" said Theotokis. \"If the Bird of Knowledge notices us, it's all over!\" Akis kept reading... and suddenly — click! — the Bird of Knowledge landed right beside him. It was enormous, Orfeas man, with gorgeous orange, blue, and red feathers!\n\nThe bird sniffed at Akis's book. \"Do you want it?\" Akis asked it. \"Yes!\" answered the Bird of Knowledge. \"I don't know who this Strongman is, and it's fascinating! Will you give it to me?\" Akis took a deep breath. \"For you... I'll make this sacrifice.\" He handed over the book, and the Bird of Knowledge ate it and learned everything about Strongman.\n\n\"Thank you for this beautiful gift, Akis,\" said the bird. \"In exchange, I'll give you one of my feathers. If you ever truly need me, throw it in the air — and I'll be there.\" And with that, it flew away.\n\n\"We got it all on camera!\" Akis shouted happily. \"Now we wait for tomorrow.\"\n\nThe next day the construction foreman arrived, all puffed up, with Eteoklis beside him. \"Ha ha! I've got the right paper now — I'm going to destroy this whole jungle!\" \"Watch this video first,\" Eteoklis told him. The man watched the video and turned green, then red. \"Unfortunately, we can't destroy this jungle — the Bird of Knowledge lives here!\"\n\nPanic! A party! \"They'll never destroy us!\" everyone cheered happily. \"And thank you too, Eteoklis, for saving our jungle!\"\n\nThey all went home happy and slept soundly. And they lived happily ever after — and we... even better!" },
  gr: { title: "Το Πουλί της Γνώσης", text: "Το Πουλί της Γνώσης\n\nΜια φορά κι έναν καιρό, ο Ρίλλας ξύπνησε από έναν τρομερό θόρυβο. Άκουγε μπουλντόζες, σφυριά, τρυπάνια και αλυσοπρίονα. «Μα την Παναγία, τι συμβαίνει;» αναρωτήθηκε. Βγήκε έξω και είδε στο βάθος ένα εργοτάξιο: είχαν διαταγή να κόψουν όλα τα δέντρα της ζούγκλας! «Oh my goodness, oh my goodness! Τι θα κάνω, τι θα κάνω;»\n\nΠήρε αμέσως τηλέφωνο τον Θεοτόκη και τον Αριστοτέλη. «Ελάτε γρήγορα, επείγον! Mayday, mayday! Θα καταστρέψουν τη ζούγκλα μας!» «Θεέ μου!» φώναξαν τα δύο αγόρια. «Πάμε αμέσως, φέρτε τις γουρούνες!» Ντίρι-ντίρι-ντίρι, έφτασαν κοντά στον Ρίλλα. «Έρχονται να καταστρέψουν τη ζούγκλα!» τους εξήγησε. «Πάμε να ρωτήσουμε τι γίνεται,» είπε ο Θεοτόκης.\n\nΠήγαν στους εργάτες. «Τι θέλετε, παιδιά;» «Έχουμε διαταγή να κόψουμε όλα τα δέντρα, θα χτίσουμε εδώ.» «Μα είναι ζούγκλα, είναι προστατευόμενη!» «Αν δεν βρείτε κανένα προστατευόμενο είδος, δεν μπορούμε να σταματήσουμε. Οι γορίλες κι οι μαϊμούδες υπάρχουν παντού, θα μετακομίσουν.» «Μπορείτε να περιμένετε μία-δύο μέρες;» «Όχι, όχι.»\n\nΟ Θεοτόκης πήρε τηλέφωνο έναν φίλο του δικηγόρο. «Έλα, Ετεοκλή, χρειαζόμαστε βοήθεια στη ζούγκλα, τώρα!» Ο Ετεοκλής μπήκε στο αυτοκίνητό του κι έφτασε αμέσως. Κοίταξε τα χαρτιά των εργατών. «Αυτό το χαρτί δεν είναι σωστό, είναι το λάθος άρθρο — πρέπει να φέρετε το σωστό!» Ο επικεφαλής των εργατών εκνευρίστηκε: «Εντάξει, θα δούμε τι θα γίνει.»\n\nΟ Ετεοκλής πήγε στον Θεοτόκη και τον Αριστοτέλη. «Παιδιά, υπάρχει μία ελπίδα — αν βρείτε κάποιο προστατευόμενο είδος, μπορούμε να σώσουμε τη ζούγκλα. Αλλά σε επτά μέρες θα ξαναγυρίσουν, και τότε δεν θα μπορούμε να κάνουμε τίποτα άλλο.» «Εντάξει, εντάξει.»\n\nΠήγαν στον Ρίλλα, τη Ριλένα και το Ριλάκι. «Αφήστε μας να πάμε σπίτι να οργανωθούμε, κι ερχόμαστε αμέσως!» Έφτασαν σπίτι, ρε Ορφέα. «Τι θα κάνουμε, τι θα βρούμε;» ρώτησε ο Θεοτόκης. «Να μπούμε στο ίντερνετ, να δούμε αν υπάρχει τίποτα.»\n\nΈψαξε κι έψαξε, κι έπεσε πάνω σ' ένα άρθρο: σε εκείνη τη ζούγκλα ζούσε κάποτε το Πουλί της Γνώσης — ένα πουλί που ήξερε τα πάντα, με πανέμορφα φτερά, πορτοκαλί, μπλε και κόκκινα. Κανείς όμως δεν το είχε δει εδώ και πεντακόσια χρόνια! «Πρέπει να βρούμε αυτό το Πουλί της Γνώσης!» είπε ο Θεοτόκης. «Πάμε αύριο να ρωτήσουμε τους φίλους μας.»\n\nΤην άλλη μέρα πήγαν στον Ρίλλα. «Το έχεις δει ποτέ αυτό το πουλί;» «Όχι,» είπε ο Ρίλλας. «Ούτε εγώ,» είπε η Ριλένα. «Ούτε εγώ,» είπε το Ριλάκι. Ρώτησαν και τον Μαϊμουδάκη και τη Μαϊμουδάκενα — «Όχι, όχι.» Τότε μίλησε ο Δάκης: «Ο Άκης λέει πως κάτι θυμάται!» «Σοβαρά; Πεντακόσια χρόνια, ρε παιδιά!» «Κάτι μου θυμίζει αυτό το πουλί,» είπε ο Άκης. «Το είδα πριν από μερικούς μήνες, ήταν πολύ εντυπωσιακό. Αλλά με είδε κι έφυγε τρέχοντας, πήδηξε μακριά.»\n\nΟ Θεοτόκης ξαναμπήκε στο ίντερνετ. «Αυτό το Πουλί της Γνώσης φοβάται πολύ τους ανθρώπους και τις μαϊμούδες — αλλά ο Άκης είναι μικρός, ίσως θέλει να παίξει μαζί του! Και ξέρετε τι τρώει αυτό το μαγικό πουλί; Τρώει βιβλία!» «Τι; Τρώει βιβλία;» «Αλλά για να φάει ένα βιβλίο, πρέπει να μην το έχει διαβάσει ήδη — γιατί πρώτα τα διαβάζει και μετά τα τρώει. Κι αφού είναι το Πουλί της Γνώσης, μάλλον τα έχει διαβάσει όλα!»\n\nΤότε είπε ο Άκης: «Τώρα που το σκέφτομαι... εγώ έχω γράψει ένα βιβλίο, τον Strongman! Δεν το έχει διαβάσει κανείς άλλος — το έγραψα κι έκανα μόνος μου τα σχέδια!» «Άρα αυτό το βιβλίο δεν υπάρχει πουθενά αλλού!» «Έχεις μαζί σου το βιβλίο;» «Ναι, το έχω!» «Έχω μια ιδέα,» είπε ο Θεοτόκης. «Θα στήσουμε μια παγίδα στο Πουλί της Γνώσης — αλλά μόνο για να το βιντεοσκοπήσουμε, δεν χρειάζεται να το πιάσουμε!»\n\n«Πώς θα λειτουργήσει;» «Θα πάμε στο δέντρο όπου το είδε ο Άκης, και θα τον βάλουμε να διαβάζει δυνατά τον Strongman.» «Αλλά, Άκη,» τον προειδοποίησαν, «υπάρχει περίπτωση το πουλί να σου πάρει το βιβλίο και να το φάει.» «Όχι! Δούλεψα τόσο σκληρά πάνω σ' αυτό!» «Θέλεις να καταστρέψουν τα σπίτια μας, τα σπίτια των φίλων σου;» «Ναι, αλλά ο Strongman είναι ο Strongman! Δεν τον δίνω!»\n\nΟ Ρίλλας κι ο Μαϊμουδάκης τον πήραν παράμερα. «Έλα, φίλε. Αν χρειαστεί, θα φτιάξουμε άλλον Strongman — όλοι μαζί θα θυμηθούμε την ιστορία και θα σου τη λέμε να τη ξαναγράψεις. Εντάξει;» «Εντάξει.»\n\nΤις επόμενες δύο μέρες, το Ριλάκι κι ο Δάκης έμαθαν την ιστορία του Strongman απ' έξω, μαζί με τον Άκη, για κάθε ενδεχόμενο. Ήρθε η Κυριακή, ρε Ορφέα — πολύ κρίσιμη μέρα, γιατί τη Δευτέρα θα ερχόταν το εργοτάξιο να καταστρέψει τα πάντα. «Oh my goodness, oh my goodness!»\n\nΠήγαν στο δέντρο, κρύφτηκαν κι έστησαν κάμερες παντού για να πιάσουν το Πουλί της Γνώσης. Ο Άκης άρχισε να διαβάζει δυνατά: «Μια φορά κι έναν καιρό ζούσε ένας κύριος που τον έλεγαν Strongman. Ήταν ο Λάθος Άνθρωπος — ό,τι κι αν έκανε, το έκανε λάθος. Μια μέρα είδε μια αδικία στο δρόμο και πήγε να βοηθήσει. Σκόνταψε, γιατί όλα τα έκανε λάθος — αλλά με τη σκουντουφλιά του χτύπησε τον κακό μ' ένα κεφαλοκλείδωμα και τον νίκησε! Από τότε τον βάφτισαν Strongman!»\n\nΚαθώς διάβαζε, ακούστηκε από μακριά: «Φρρρρ... φρρρρ... φίου... φίου...» «Κάτι ακούω!» ψιθύρισε ο Ρίλλας. «Σσσ, μη μιλάτε!» είπε ο Θεοτόκης. «Αν μας πάρει είδηση το Πουλί της Γνώσης, όλα χάθηκαν!» Ο Άκης συνέχισε να διαβάζει... και ξαφνικά — τακ! — το Πουλί της Γνώσης κάθισε δίπλα του. Ήταν τεράστιο, ρε Ορφέα, με πανέμορφα φτερά πορτοκαλί, μπλε και κόκκινα!\n\nΤο πουλί μύρισε το βιβλίο του Άκη. «Το θέλεις;» τον ρώτησε ο Άκης. «Ναι!» απάντησε το Πουλί της Γνώσης. «Δεν ξέρω ποιος είναι αυτός ο Strongman, και είναι πολύ ενδιαφέρον! Θα μου το χαρίσεις;» Ο Άκης πήρε βαθιά ανάσα. «Για σένα... θα κάνω αυτή τη θυσία.» Του έδωσε το βιβλίο, και το Πουλί της Γνώσης το έφαγε κι έμαθε τα πάντα για τον Strongman.\n\n«Σ' ευχαριστώ για αυτό το πανέμορφο δώρο, Άκη,» είπε το πουλί. «Σε αντάλλαγμα, θα σου δώσω ένα από τα φτερά μου. Αν με χρειαστείς πραγματικά, πέταξέ το στον αέρα — και θα είμαι εκεί.» Κι έφυγε πετώντας.\n\n«Τα πιάσαμε όλα στην κάμερα!» φώναξε ο Άκης χαρούμενος. «Τώρα περιμένουμε αύριο.»\n\nΤην επόμενη μέρα ήρθε ο επικεφαλής του εργοτάξιου, κορδωμένος, με τον Ετεοκλή δίπλα του. «Χαχα! Έχω το σωστό χαρτί τώρα — θα καταστρέψω όλη τη ζούγκλα!» «Έλα να δεις πρώτα αυτό το βίντεο,» του είπε ο Ετεοκλής. Ο άνθρωπος είδε το βίντεο κι έγινε πράσινος, μετά κόκκινος. «Δυστυχώς δεν μπορούμε να καταστρέψουμε αυτή τη ζούγκλα — εδώ ζει το Πουλί της Γνώσης!»\n\nΠανικός! Πάρτι! «Δεν θα μας καταστρέψουν ποτέ!» φώναζαν όλοι χαρούμενοι. «Κι ευχαριστούμε κι εσένα, Ετεοκλή, που έσωσες τη ζούγκλα μας!»\n\nΠήγαν όλοι σπίτι τους ευτυχισμένοι και κοιμήθηκαν καλά. Κι έζησαν αυτοί καλά, κι εμείς... καλύτερα!" }
};
storyImages[18] = [
  { after: 1 , src: 'story18/panels/s18p01.png' }, // Rillas wakes in alarm
  { after: 1 , src: 'story18/panels/s18p02.png' }, // construction site threatens jungle
  { after: 1 , src: 'story18/panels/s18p03.png' }, // Rillas calls for help
  { after: 2 , src: 'story18/panels/s18p04.png' }, // boys jump into action
  { after: 2 , src: 'story18/panels/s18p05.png' }, // boys race quad bikes
  { after: 3 , src: 'story18/panels/s18p06.png' }, // boys confront workers
  { after: 4 , src: 'story18/panels/s18p07.png' }, // Theotokis calls Eteoklis
  { after: 4 , src: 'story18/panels/s18p08.png' }, // Eteoklis challenges permit
  { after: 5 , src: 'story18/panels/s18p09.png' }, // boys learn seven-day deadline
  { after: 8 , src: 'story18/panels/s18p10.png' }, // Dakis remembers Akis's clue
  { after: 8 , src: 'story18/panels/s18p11.png' }, // Akis tries to remember
  { after: 9 , src: 'story18/panels/s18p12.png' }, // boys research the bird
  { after: 10, src: 'story18/panels/s18p13.png' }, // Akis protects Strongman book
  { after: 12, src: 'story18/panels/s18p14.png' }, // Akis agrees to help
  { after: 14, src: 'story18/panels/s18p15.png' }, // hidden camera in tree
  { after: 14, src: 'story18/panels/s18p16.png' }, // Akis reads beneath tree
  { after: 15, src: 'story18/panels/s18p17.png' }, // Bird of Knowledge arrives
  { after: 16, src: 'story18/panels/s18p18.png' }, // Akis offers book
  { after: 16, src: 'story18/panels/s18p19.png' }, // bird eats book
  { after: 17, src: 'story18/panels/s18p20.png' }, // bird gives magic feather
  { after: 19, src: 'story18/panels/s18p21.png' }, // foreman returns
  { after: 19, src: 'story18/panels/s18p22.png' }, // Eteoklis shows video
  { after: 19, src: 'story18/panels/s18p23.png' }, // foreman defeated
  { after: 20, src: 'story18/panels/s18p24.png' } // boys celebrate jungle saved
];


// ── ORFEAS STORY 19 ──────────────────────────────────────────────────────
audioFiles[19] = { en: 'story19/story19_en.mp3', gr: 'story19/story19_gr_v7.mp3' };
storyText[19] = {
  en: { title: "The Chief from Venus", text: "The Chief from Venus\n(Story 19)\n\nWell, once upon a time, there was our friend the chief from Venus who used to eat diamonds.\n\nOne day he got bored. \"I'll go in, I'll go in, ah, ah, brother. Let me go to Earth to find my friends Rillas, Maimoudakis, Theotokis, Aristotelis... yes, yes.\" \"He doesn't know Aristotelis.\" \"Yes. And let me go meet Theotokis and Aristotelis,\" he says.\n\n\"Alright, alright.\" He gets into the spaceship, inputs the coordinates... \"Bleep, bleep, bleep... Yes. Your destination is Earth. Are you sure you want to go?\" \"Yes, yes,\" he says, \"I want to go to Earth.\" \"In 3, 2, 1, blast-off! Ksssh...\"\n\nHe was heading towards Earth, Orfeas man, but he made a huge mistake. He forgot to make his spaceship invisible! And as soon as he entered Earth's atmosphere, the American radars caught him. Of the USAs. \"Oh my, oh my! They caught... look at the Trump, look at the Trump! UFO,\" he says, \"extraterrestrial, aliens! Oh my goodness,\" says Trump. \"Where is it landing?\" he says, \"Where... where is this thing landing?\"\n\n\"We'll wait, we'll wait...\" They were searching around, the chief didn't know where to go... \"I'm lost,\" he says, \"let me park...\" he finds the jungle... \"let me park over here in the jungle. Let me park...\" A little further out. He parked a little further out. \"Oh, he's there, Mr. Trump! He's over there Mr. Trump,\" he says, \"Trampas (Trump) is over there!\" \"Alright, alright. Let's send planes,\" he says, \"let's send absolutely everything to go find the alien!\"\n\nAlmost everyone went... what do you call them? The chief... picks up a signal from Rillas. \"Hey Rillas,\" he says to him, \"where are you?\" \"Hey chief, I'm good, I'm at my house, you?\" \"Eh, I'm on Earth! Where are you, man? I'm on Earth.\" \"Man, I'm right near here, come find me man, I don't know...\" \"Come give me the coordinates!\" They went and found him.\n\nSo, \"we have to go get Rillas, call Theotokis and Aristotelis, come to the jungle right now,\" and the chief arrived, and \"what do I know, what do I know, Trampas is going to come to us!\" Theotokis and Aristotelis grab their scooters: \"Vroom, vroom, vroom...\" They arrive too.\n\nThe chief tells them: \"Oh my, oh my, he pulled out guns... who are these guys? Freeze! Hands up!\" \"No,\" Rillas tells him, \"man, these two are my friends I told you about, Theotokis and Aristotelis.\" \"Oh... friends, you mean? Yes, yes, yes.\" \"Hey chief,\" says Theotokis, \"when you came to Earth, were you invisible?\" \"Eh... Oh my God, I forgot!\" \"Man, as we were coming, we heard on the news in America that they are coming to gather here.\" \"Oh my God,\" he says, \"what are we going to do now?\" \"I don't know. What are we going to do? They'll come with space... with planes, now with tanks, with weapons, it's America, man... isn't Trampas coming? They'll come to do searches, I mean.\"\n\n\"Oh my God,\" he says, \"what are we going to do? Listen to what we'll do. We'll hide you for two-three days. Can your spaceship become invisible?\" \"Yes.\" \"Go, find it, make it disappear, shrink it, put it in your pocket... and come here so we can make a plan.\" \"Alright, alright.\" He goes, shrinks it, makes it invisible, Orfeas man, puts it in his pocket, you know... They all get ready. So, \"you'll go up in Rillas' tree... and you won't come down... until we tell you... 'okay'.\" \"Alright, alright.\" \"What are you guys going to do?\" Rillas asks them, \"okay, little Rillas and Maimoudakis came too, everyone,\" you know.\n\nSo, \"Theotokis and I will wait for Trump and the Americans and we'll play a big prank on them. Like, that we saw an alien, you know, and... we'll lie to them that he went the other way, to give a chance to - what do you call him? - the chief to escape.\" \"Alright, alright.\"\n\nOne day passes, two pass... okay, the chief was having a perfect time. He was eating his bananas, he was with his friends, you know... eh, he didn't get bored at all, Orfeas man, he was playing Pokémon with little Rillas, Castles and Conquerors I mean... \"Ah?\" \"Chestnuts.\" \"Eh... and... Eh, okay, he doesn't eat Rillas, ah, chilling, chilling,\" he says, \"ah, that's so nice.\"\n\nOn the third day, some helicopters are heard: \"Tuk-tuk-tuk-tuk-tuk...\" Some F-16s... \"Ksssh, ksssh...\" Some tanks: \"Boom, boom, boom...\" \"Oh mother,\" says Theotokis, \"listen to them coming.\" They went and stood there, no as they were coming, the tanks stopped. \"Help! Help!\" they stop... \"What's this, boys?\" \"Alien! Alien... Oh mother,\" Trump jumps up. \"Where? Where? Did you see him? Did you see him?\" \"Did you see the alien?\" \"Yes, Oh my God, he was 6 meters tall, he was green, he had 3 heads, oh my God! And which way did he go, boys?\" \"He went towards America!\" \"And we heard him say that... haha,\" he says, \"it's my chance to destroy America, now that I tricked them and made them come towards the jungle!\" \"But... did you seriously hear such a thing?\" \"But... they were crying and pretending to cry...\" \"Yes... and they will destroy America now, and we are friends of the Americans, what will happen... and how will we help you, our friend Trump... don't be afraid, do not worry,\" he tells them, \"I am Trump.\" \"You are what?\" he tells him, \"who are you, man?\" \"I am the Mr. President of the United States. My name is Donald Trump.\" \"He calls him Trampas! Mr. Trampas, this six-meter alien wanted, wants to kill you!\" \"Haha, I tricked him! But we'll go back to protect America! Yes, yes!\"\n\nAnyway, they believed him, Orfeas man, they all left running. Theotokis and Aristotelis were very happy, they went back... \"Hey chief! Come on, it's your time! You have to leave now that they think you are going to America. Where do I go, man? To America.\" \"I didn't go... where will I find the... America man,\" he tells him. \"I'm not going to... what is 'cut'?\" \"Man, ushubin (get lost/leave)!\"\n\n\"Anyway, it's your chance, but if you come again, make your spaceship invisible, my friend, so the radars don't catch you. Alright, boys, take care, you are the best earthlings, luckily you helped me... I don't know what would have happened if it weren't for you, oh my goodness, oh my goodness,\" he was shy now, \"goodness,\" now.\n\nAnyway, they said bye-bye to him, you know... he went and took out the spaceship, made it visible, made it invisible, goes inside again... \"Thank you guys!\" He also gave a wire (communicator) to Theotokis and Aristotelis, because they became very good friends... \"And next time I'll wait for you on Venus, to eat diamonds! How will we eat?\" \"Bye, see you in Epanidin (Venus)! À tout à l'heure, au revoir!\" And he left... \"to Epanidin (Venus), see you... see you!\" \"À tout à l'heure!\" \"Alright, what does that mean?\" \"We'll talk soon, man! See you!\" \"In French, I think it is.\" \"And they lived happily ever after and we...\" (Together): \"Better!\"" },
  gr: { title: "Ο Αρχηγός από την Αφροδίτη", text: "Ο Αρχηγός από την Αφροδίτη\n(Ιστορία 19)\n\nΛοιπόν, μια φορά κι έναν καιρό, ήταν ο φίλος μας ο αρχηγός από την Αφροδίτη που έτρωγε διαμάντια.\n\nΜια μέρα βαρέθηκε. «Θα πάω, θα πάω! Θα πάω στη Γη να βρω τους φίλους μου, τον Ρίλλα, τον Μαϊμουδάκη, τον Θεοτόκη, τον Αριστοτέλη... ναι, ναι.» «Τον Αριστοτέλη δεν τον ξέρει.» «Ναι. Και θέλω να πάω και να γνωρίσω τον Θεοτόκη και τον Αριστοτέλη,» λέει.\n\n«Εντάξει, εντάξει.» Μπαίνει στο διαστημόπλοιό του, βάζει τις συντεταγμένες... «Μπιπ, μπιπ, μπιπ... Ναι. Ο προορισμός σας είναι η Γη. Είστε σίγουρος ότι θέλετε να πάτε;» «Ναι, ναι,» λέει, «θέλω να πάω στη Γη.» «Σε 3, 2, 1, εκτόξευση!»\n\nΚατευθυνόταν προς τη Γη, ρε Ορφέα, αλλά έκανε ένα πολύ μεγάλο λάθος. Ξέχασε να κάνει αόρατο το διαστημόπλοιό του! Και μόλις μπήκε στην ατμόσφαιρα της Γης, τον έπιασαν αμέσως τα ραντάρ της Αμερικής. «Αμάν, αμάν! Τον έπιασαν... κοιτάξτε τον Τραμπ, κοιτάξτε τον Τραμπ! UFO,» λέει, «εξωγήινος, εξωγήινοι! Θεέ μου,» λέει ο Τραμπ. «Πού προσγειώνεται;» λέει, «Πού... πού προσγειώνεται αυτό το πράγμα;»\n\n«Θα περιμένουμε, θα περιμένουμε...» Ψάχναν γύρω, ο αρχηγός δεν ήξερε πού να πάει... «Χάθηκα,» λέει, «ας παρκάρω...» βρίσκει τη ζούγκλα... «ας παρκάρω εδώ στη ζούγκλα. Ας παρκάρω...» Λίγο πιο έξω. Παρκάρε λίγο πιο έξω. «Α, είναι εκεί, κύριε Πρόεδρε! Είναι εκεί ο κύριος Τραμπ,» λέει, «ο Τραμπ είναι εκεί!» «Εντάξει, εντάξει. Ας στείλουμε αεροπλάνα,» λέει, «ας στείλουμε όλα τα αεροπλάνα να βρουν τον εξωγήινο!»\n\nΠήγαν όλοι σχεδόν... πώς τους λες; Ο αρχηγός... παίρνει το σήμα από τον Ρίλλα. «Έλα ρε Ρίλλα,» λέει του, «πού είσαι;» «Έλα ρε αρχηγέ, είμαι καλά, είμαι στο σπίτι μου, εσύ;» «Ε, είμαι στη Γη! Πού είσαι ρε; Είμαι στη Γη.» «Ρε, είμαι πολύ κοντά, έλατε να με βρείτε ρε, δεν ξέρω εγώ...» «Έλα να μου δώσεις τις συντεταγμένες!» Πήγαν, τον βρήκαν.\n\nΛοιπόν, «πρέπει να πάμε να πάρουμε τον Ρίλλα, και να τηλεφωνήσουμε τον Θεοτόκη και τον Αριστοτέλη, έλατε τώρα στη ζούγκλα,» και ήρθε ο αρχηγός, και «τι ξέρω, τι ξέρω, θα 'ρθει ο Τραμπ!» Παίρνουν τα σκούτερ, ο Θεοτόκης και ο Αριστοτέλης: «Βρρρ, βρρρ, βρρρ...» Φτάνουν και εκείνοι.\n\nΛέει τους ο αρχηγός: «Αμάν αμάν, έβγαλε όπλα... τι είναι αυτοί; Σταματήστε! Ψηλά τα χέρια!» «Όχι, όχι!» λέει του ο Ρίλλας, «ρε, αυτοί οι δύο είναι οι φίλοι μου που σου έλεγα, ο Θεοτόκης και ο Αριστοτέλης.» «Α... φίλοι, δηλαδή; Ναι, ναι, ναι.» «Ρε αρχηγέ,» λέει ο Θεοτόκης, «όταν ήρθες στη Γη, ήσουν αόρατος;» «Ε... Θεέ μου, το ξέχασα!» «Ρε, καθώς ερχόμασταν, ακούσαμε στις ειδήσεις, στην Αμερική, ότι έρχονται σε συγκέντρωση.» «Θεέ μου,» λέει, «τι θα κάνουμε τώρα;» «Δεν ξέρω. Τι θα κάνουμε; Θα έρθουν αυτοί με αεροπλάνα, τώρα με τανκς, με όπλα, είναι η Αμερική, ρε... δεν πρόκειται να έρθει ο Τραμπ, θα έρθουν να κάνουν έρευνες δηλαδή.»\n\n«Θεέ μου,» λέει, «τι θα κάνουμε; Άκουσε να σου πω τι θα κάνουμε. Θα σε κρύψουμε για δύο-τρεις μέρες. Το διαστημόπλοιό σου μπορεί να γίνει αόρατο;» «Ναι.» «Πήγαινε, βρες το, εξαφάνισέ το, μικράυνέ το, βάλ' το στην τσέπη σου... και έλα από δώ να κάνουμε ένα σχέδιο.» «Εντάξει, εντάξει.» Πηγαίνει, μικραίνει το, το κάνει αόρατο, ρε Ορφέα, το βάζει στην τσέπη του, ξέρεις... Ετοιμάζονται όλοι. Λοιπόν, «θα ανέβεις πάνω στο δέντρο του Ρίλλα... και δεν θα κατέβεις... μέχρι να σου πούμε εμείς... το εντάξει.» «Εντάξει, εντάξει.» «Τι θα κάνετε, παιδιά;» λέει τους ο Ρίλλας, «εντάξει ήρθε και ο Ριλλάκης, και ο Μαϊμουδάκης, όλοι,» ξέρεις.\n\nΛοιπόν, «Θα περιμένουμε εγώ και ο Θεοτόκης τον Τραμπ, και τους Αμερικανούς και θα τους παίξουμε ένα μεγάλο αστείο. Ότι είδαμε έναν εξωγήινο, ξέρεις, και... θα τους πούμε ψέματα ότι πήγε που την άλλη κατεύθυνση, για να δώσουμε ευκαιρία του - πώς τον λες; - του αρχηγού να φύγει.» «Εντάξει, εντάξει.»\n\nΠέρασε μια μέρα, πέρασαν δύο... εντάξει, ο αρχηγός περνούσε τέλεια. Έτρωγε τις μπανάνες του, ήταν με τους φίλους του, ξέρεις... ε, δεν βαρέθηκε καθόλου, ρε Ορφέα, έπαιζε με τον Ριλλάκη Pokémon, κάστρα και πολιορκητές δηλαδή... «Α;» «Καστανιές.» «Ε... και ψάρια... Ε, εντάξει, δεν τρώει ο Ρίλλας, α, χαλάρωση, χαλάρωση,» λέει, «α, πόσο όμορφα είναι.»\n\nΤην τρίτη μέρα, ακούγονται κάποια ελικόπτερα: «Τουκ-τουκ-τουκ-τουκ-τουκ...» Κάποια F-16... «Σσσ, σσσ...» Κάποια τανκς: «Μπουμ, μπουμ, μπουμ...» «Α, μάνα μου,» λέει ο Θεοτόκης, «άκουσε τους που έρχονται.» Πήγαν και στάθηκαν, όπως ερχόμασταν, τα τανκς σταμάτησαν. «Βοήθεια! Βοήθεια!» σταματά... «Τι είναι αυτό, παιδιά;» «Εξωγήινος! Εξωγή... Α, μάνα μου,» σηκώνεται ο Τραμπ. «Πού; Πού; Τον είδες; Τον είδες;» «Είδες τον εξωγήινο;» «Ναι, Θεέ μου, ήταν 6 μέτρα ψηλός, ήταν πράσινος, είχε 3 κεφάλια, Θεέ μου! Και προς τα πού πήγε, παιδιά;» «Πήγε προς την Αμερική!» «Και ακούσαμε να λέει ότι... χαχα,» λέει, «είναι η ευκαιρία μου να καταστρέψω την Αμερική, τώρα που τους ξεγέλασα και τους έκανα να έρθουν προς τη ζούγκλα!» «Μα... ακούσατε τέτοιο πράγμα σοβαρά;» «Μα... έκλαιγαν και έκαναν ότι έκλαιγαν...» «Ναι... και θα καταστρέψουν την Αμερική τώρα, και είμαστε φίλοι των Αμερικανών, τι θα συμβεί... και πώς θα σας βοηθήσουμε, ο φίλος μας ο Τραμπ... μην ανησυχείτε, μη φοβάστε,» λέει τους, «είμαι ο Τραμπ.» «Ποιος είσαι;» λέει του, «ποιος είσαι ρε;» «Είμαι ο κύριος Πρόεδρος των Ηνωμένων Πολιτειών. Το όνομά μου είναι Ντόναλντ Τραμπ.» «Ο λέει ο Τράμπας! Κύριε Τράμπα, αυτός ο εξάμετρος εξωγήινος ήθελε, θέλει να σας σκοτώσει!» «Χαχα, τον ξεγέλασα! Αλλά θα πάμε πίσω να προστατέψουμε την Αμερική! Ναι, ναι!»\n\nΤέλος πάντων, του πίστεψαν, ρε Ορφέα, έφυγαν όλοι τρέχοντας. Χάρηκε πολύ ο Θεοτόκης και ο Αριστοτέλης, πήγαν πίσω... «Ρε αρχηγέ! Έλα, ήρθε η ώρα σου! Πρέπει να φύγεις τώρα που νομίζουν ότι πας στην Αμερική. Πού πάω, ρε; Στην Αμερική.» «Δεν πήγα... πού να βρω τώρα τον... Αμερική ρε,» λέει του. «Δεν πάω να... τι είναι το cut;» «Ρε, φύγε!»\n\n«Τέλος πάντων, είναι η ευκαιρία σου, αλλά αν θα ξανάρθεις, κάνε αόρατο το διαστημόπλοιό σου, ρε φίλε, για να μη σε πιάσουν τα ραντάρ. Εντάξει, παιδιά, να είστε καλά, είστε οι καλύτεροι κάτοικοι της Γης, τυχερά που με βοηθήσατε... δεν ξέρω τι θα ήμουν αν δεν ήσασταν εσείς, Θεέ μου, Θεέ μου,» ντράπηκε, «Θεέ μου,» τώρα.\n\nΤέλος πάντων, του είπαν αντίο, ξέρεις... πήγε και έβγαλε το διαστημόπλοιό του, το έκανε ορατό, το κάνει αόρατο, μπαίνει μέσα πάλι... «Ευχαριστώ παιδιά!» Έδωσε και έναν ασύρματο στον Θεοτόκη και στον Αριστοτέλη, γιατί έγιναν πολύ καλοί φίλοι... «Και την επόμενη φορά θα σας περιμένω στην Αφροδίτη, να φάμε διαμάντια! Πώς θα φάμε;» «Αντίο, θα τα πούμε σύντομα στην Αφροδίτη! Καληνύχτα, καληνύχτα!» Και έφυγε... «στην Αφροδίτη, να τα πούμε... να τα πούμε!» «Καληνύχτα!» «Εντάξει, τι σημαίνει;» «Θα τα πούμε σύντομα, ρε! Αντίο!» «Νομίζω ότι είναι στα γαλλικά.» «Και έζησαν αυτοί καλά κι εμείς...» (Μαζί): «Ακόμα καλύτερα!»" }
};
storyImages[19] = [
  { after: 2 , src: 'story19/panels/s19p01.png' }, // Chief gets bored
  { after: 3 , src: 'story19/panels/s19p02.png' }, // spaceship departure
  { after: 3 , src: 'story19/panels/s19p03.png' }, // blast off and the mistake
  { after: 4 , src: 'story19/panels/s19p04.png' }, // radar detection
  { after: 5 , src: 'story19/panels/s19p05.png' }, // Chief searches for a landing spot
  { after: 5 , src: 'story19/panels/s19p06.png' }, // spaceship lands in the jungle
  { after: 6 , src: 'story19/panels/s19p07.png' }, // Chief calls Rillas
  { after: 7 , src: 'story19/panels/s19p08.png' }, // boys ride to the jungle
  { after: 8 , src: 'story19/panels/s19p09.png' }, // Chief panics
  { after: 9 , src: 'story19/panels/s19p10.png' }, // the secret plan
  { after: 9 , src: 'story19/panels/s19p11.png' }, // Chief hides the spaceship
  { after: 9 , src: 'story19/panels/s19p12.png' }, // Chief climbs the tree
  { after: 11, src: 'story19/panels/s19p13.png' }, // three days of rest
  { after: 12, src: 'story19/panels/s19p14.png' }, // military arrives
  { after: 12, src: 'story19/panels/s19p15.png' }, // the great lie
  { after: 12, src: 'story19/panels/s19p16.png' }, // military reacts
  { after: 12, src: 'story19/panels/s19p17.png' }, // Trump revealed
  { after: 13, src: 'story19/panels/s19p18.png' }, // military chases the wrong direction
  { after: 13, src: 'story19/panels/s19p19.png' }, // time to leave
  { after: 15, src: 'story19/panels/s19p20.png' }, // final goodbye and communicator gift
  { after: 15, src: 'story19/panels/s19p21.png' }, // blast off to Venus
  { after: 15, src: 'story19/panels/s19p22.png' } // happily ever after
];

// ── GREEK UI COPY ───────────────────────────────────────────
const characterTextGr = {
  1:  { role:"Ανθρώπινος Εξερευνητής", desc:"Ένα γενναίο και περίεργο αγόρι που λατρεύει την εξερεύνηση. Είναι ο καλύτερος φίλος του Θεοτόκη και η καρδιά της παρέας — πάντα ο πρώτος που ρίχνεται σε μια περιπέτεια." },
  2:  { role:"Παιδί-Θαύμα", desc:"Το πιο έξυπνο παιδί της παρέας — ο Θεοτόκης σκέφτεται γρήγορα, λύνει προβλήματα και ξέρει πάντα τι πρέπει να κάνει. Είναι ο καλύτερος φίλος του Αριστοτέλη και το μυαλό πίσω από κάθε περιπέτεια." },
  3:  { role:"Γορίλλας — Ο Μετρ των Αποδράσεων", desc:"Ο Ρίλλας είναι ο πιο φιλικός γορίλλας που θα γνωρίσετε ποτέ. Έζησε παγιδευμένος σε ζωολογικό κήπο και έμαθε κρυφά να μιλά ακούγοντας τους ανθρώπους — και το πρώτο πράγμα που έκανε ήταν να αποκτήσει δύο καλύτερους φίλους. Λατρεύει τις μπανάνες, τα ψηλά δέντρα και τα έξυπνα σχέδια." },
  4:  { role:"Γορίλλας — Καλοσυνάτη και Χαριτωμένη", desc:"Μια καλοσυνάτη και χαριτωμένη γορίλλας που ελευθερώθηκε από το κλουβί των λαθροκυνηγών στην Ιστορία 5. Το ζεστό της χαμόγελο έκανε τα αυτιά του Ρίλλα να κοκκινίσουν." },
  5:  { role:"Γιος Γορίλλας", desc:"Ο γιος του Ρίλλα και της Ριλένας — γεννήθηκε στην Ιστορία 10. Μεγαλώνει με το γεμάτο αυτοπεποίθηση χαμόγελο του πατέρα του, την αγάπη του για τον εξοπλισμό περιπέτειας και ένα δικό του άγριο, μυτερό χτένισμα." },
  6:  { role:"Μαϊμού — Ο Πατέρας", desc:"Μια σοφή και σταθερή αραχνοπίθηκος — πατρική φιγούρα με όλη τη σημασία της λέξης. Ελευθερώθηκε από το κλουβί των λαθροκυνηγών στην Ιστορία 5 και δέχτηκε αμέσως να γίνει φίλος με τον Ρίλλα." },
  7:  { role:"Μαϊμού — Η Μητέρα", desc:"Μια παιχνιδιάρα και γεμάτη αυτοπεποίθηση μαϊμού που εμφανίστηκε στον γάμο του Ρίλλα και της Ριλένας, ακολουθώντας τη μουσική. Ο Μαϊμουδάκης την ερωτεύτηκε αμέσως — και τώρα είναι η νεότερη φίλη της παρέας." },
  8:  { role:"Πρώτος Γιος — Ο Μεγαλύτερος", desc:"Ο μεγαλύτερος γιος του Μαϊμουδάκη και της Μαϊμουδακένας — εμφανίστηκε πρώτη φορά στην Ιστορία 11. Ένα σκανταλιάρικο μαϊμουδάκι με μυτερά μαλλιά και αδυναμία στις μπανανομαχίες, μόλις αποφασίσει ότι είστε φίλοι." },
  9:  { role:"Δεύτερος Γιος — Ο Μικρότερος", desc:"Ο μικρότερος γιος του Μαϊμουδάκη και της Μαϊμουδακένας — εμφανίστηκε πρώτη φορά στην Ιστορία 11. Είναι εξίσου σκανταλιάρης με τον μεγάλο του αδελφό, με ένα χαμόγελο που προδίδει κάθε φάρσα πριν ακόμη αρχίσει." },
  10: { role:"Εξωγήινος — Ο Αρχηγός", desc:"Ο πονηρός και χαμογελαστός αρχηγός των εξωγήινων από τον πλανήτη Αφροδίτη — τον γνώρισαν στο φεγγάρι στην Ιστορία 17. Λατρεύει τα διαμάντια (το είδος του τα τρώει!), έχει τρία διαστημόπλοια και έγινε γρήγορα ο πιο απρόσμενος νέος φίλος της παρέας." },
  11: { role:"Εξωγήινη — Φρουρός Πλανήτη", desc:"Μια ατρόμητη φρουρός από τον Πλανήτη 650. Η Αρχηγένα γνώρισε την παρέα όταν το διαστημόπλοιό τους προσγειώθηκε κατά λάθος στον βροχερό κόσμο της. Αφού τη βοήθησαν με τις δουλειές της, τους μετέφερε με ασφάλεια στην Αφροδίτη — όπου τράβηξε αμέσως την προσοχή του Αρχηγέα." },
  12: { role:"Δίδυμος Γιος — Ο Μεγαλύτερος", desc:"Ο πρωτότοκος δίδυμος γιος του Αρχηγέα και της Αρχηγένας, που γεννήθηκε στον Πλανήτη 650 στην Ιστορία 36. Ο ερχομός του γεμίζει χαρά τον αγχωμένο μπαμπά του." },
  13: { role:"Δίδυμος Γιος — Ο Μικρότερος", desc:"Ο μικρότερος δίδυμος γιος του Αρχηγέα και της Αρχηγένας, που γεννήθηκε λίγα λεπτά μετά τον Γέα στην Ιστορία 36. Ο ενθουσιασμένος μπαμπάς του παραλίγο να του δώσει το δικό του όνομα!" },
  14: { role:"Η Κόρη", desc:"" },
  15: { role:"Ο Κακός", desc:"Ένας καυχησιάρης κακός του διαστήματος που κλέβει πλανήτες και λατρεύει το τεράστιο, αστραφτερό σπαθί του. Όταν αιχμαλωτίζει τον Πλανήτη 650, ο Αρχηγέας τον προκαλεί σε μονομαχία — και ο Κακέας μαθαίνει ότι ένα όμορφο όπλο δεν αντικαθιστά την εξάσκηση." },
  16: { role:"Γορίλλας — Ο Ξάδελφος του Ρίλλα", desc:"Ο νεαρός ξάδελφος του Ρίλλα — γεμάτος ενέργεια και σκανταλιές. Αιχμαλωτίστηκε από λαθροκυνηγούς πριν αρχίσει η Ιστορία 5, αλλά ο Ρίλλας και τα αγόρια τον έσωσαν και τώρα χαίρεται όσο ποτέ την ελευθερία του." },
  17: { name:"Ο Δράκος", role:"Φύλακας του Θησαυρού", desc:"Ένας πανίσχυρος δράκος που αναπνέει φωτιά και φυλάει ένα μαγικό χρυσό λιβάδι πίσω από μια πόρτα που ανοίγει μόνο με γρίφους. Πίσω από τον τρομακτικό βρυχηθμό του κρύβεται μια μοναχική καρδιά, και η καλοσύνη του Ριλλακιού τον βοηθά να ανακαλύψει ότι η φιλία αξίζει περισσότερο από όλο το χρυσάφι που προστατεύει." }
};

const storyCardTextGr = {
  1:"Ο μικρός Θεοτόκης και ο Αριστοτέλης συναντιούνται για πρώτη φορά — και ανακαλύπτουν ότι οι μεγαλύτερες περιπέτειες αρχίζουν με μία καινούρια φιλία.",
  2:"Όταν ο Θεοτόκης και ο Αριστοτέλης επισκέπτονται τον ζωολογικό κήπο, ένας πολύ ασυνήθιστος γορίλλας τούς ψιθυρίζει πίσω από τα κάγκελα και ζητά τη βοήθειά τους για το πιο τολμηρό σχέδιο απόδρασης που άκουσαν ποτέ.",
  3:"Ο Ρίλλας μεταμφιέζεται σε παλαιστή και μπαίνει στην αρένα του ACW — και κανείς δεν μπορεί να τον σταματήσει. Ούτε ο πορτιέρης, ούτε τριάντα αθλητές, ούτε καν δέκα παλαιστές μαζί!",
  4:"Τα αγόρια ακολουθούν ένα μονοπάτι στη ζούγκλα και καταλήγουν στο δεντρόσπιτο του Βασιλιά Κονγκ — όπου αιχμαλωτίζονται! Μπορεί η θρυλική αστεία γκριμάτσα του Αριστοτέλη να σώσει την κατάσταση;",
  5:"Ο Γορίλλατσος, ο ξάδελφος του Ρίλλα, απήχθη από λαθροκυνηγούς! Τα αγόρια και ο Ρίλλας πρέπει να τον εντοπίσουν σε ένα οχυρωμένο κρησφύγετο — αλλά για να μπουν μέσα θα χρειαστούν έναν ιππότη με πανοπλία και δύο αγόρια που κινούνται σαν νίντζα.",
  6:"Ο μεγαλύτερος κασκαντέρ του κόσμου έρχεται στην Κύπρο — αλλά όταν σκάει το λάστιχο της μοτοσικλέτας του λίγο πριν από το μεγάλο άλμα, τα αγόρια και ο μεταμφιεσμένος Ρίλλας πρέπει να σώσουν την παράσταση.",
  7:"Ο Ρίλλας αποφασίζει να κάνει έκπληξη στα αγόρια στην πόλη. Επειδή δεν ξέρει πού μένουν, κάνει το μόνο λογικό: ανεβαίνει στον ψηλότερο ουρανοξύστη. Τώρα έχει παγιδευτεί στην κορυφή, η αστυνομία τον έχει περικυκλώσει και τα αγόρια χρειάζονται ένα πολύ δημιουργικό σχέδιο.",
  8:"Ο Ρίλλας αγαπά τη Ριλένα αλλά ντρέπεται να της μιλήσει, κι έτσι ο Θεοτόκης και ο Αριστοτέλης αποφασίζουν να τον βοηθήσουν. Όταν η Ριλένα πέφτει σε μια λίμνη και εμφανίζεται ένας κροκόδειλος, ο Ρίλλας βρίσκει επιτέλους την ευκαιρία να δείξει το θάρρος του.",
  9:"Ο Ρίλλας είναι έτοιμος να κάνει πρόταση γάμου, αλλά το άγχος του είναι τεράστιο. Ενώ τα αγόρια οργανώνουν κρυφά έναν γάμο-έκπληξη στη λίμνη, ο Ρίλλας πρέπει να βρει το θάρρος να κάνει τη μεγάλη ερώτηση. Και μία απρόσκλητη επισκέπτρια πρόκειται να αλλάξει τα πάντα για τον Μαϊμουδάκη.",
  10:"Ο Ρίλλας και η Ριλένα περιμένουν μωρό και ο Ρίλλας δεν σταματά να ανησυχεί. Όταν φτάνει η μεγάλη μέρα, ο Θεοτόκης και ο Αριστοτέλης τρέχουν να βοηθήσουν — αλλά τελικά ο Ρίλλας είναι αυτός που χρειάζεται τη μεγαλύτερη στήριξη. Γνωρίστε το Ριλάκι!",
  11:"Ο Θεοτόκης και ο Αριστοτέλης επισκέπτονται τον Ρίλλα, τη Ριλένα και το μικρό Ριλάκι, φέρνοντας μαζί τον Μαϊμουδάκη, τη Μαϊμουδακένα και τους δύο σκανταλιάρηδες γιους τους, τον Δάκη και τον Άκη. Μια μπανανομαχία, λίγα μαγικά κόλπα και μία επική ενέδρα γίνονται η αρχή μιας υπέροχης φιλίας.",
  12:"Ο Θεοτόκης και ο Αριστοτέλης δοκιμάζουν για πρώτη φορά το κάμπινγκ, με τον Ρίλλα, τον Μαϊμουδάκη και τα παιδιά να τους δείχνουν τα μυστικά της ζωής δίπλα στη λίμνη. Όταν όμως το Ριλάκι, ο Δάκης και ο Άκης προσπαθούν να τους τρομάξουν με ήχους ζώων, οι μεγάλοι ετοιμάζουν τη δική τους τρομακτική εκδίκηση.",
  13:"Το Ριλάκι πείθει τον Δάκη και τον Άκη να παίξουν κρυφτό, ανεβαίνει στο ψηλότερο δέντρο της ζούγκλας για την τέλεια κρυψώνα και αποκοιμιέται. Καθώς νυχτώνει και το Ριλάκι δεν εμφανίζεται, ολόκληρη η οικογένεια αρχίζει να το ψάχνει με τετράτροχα και φακούς.",
  14:"Ο Θεοτόκης και ο Αριστοτέλης παίρνουν κρυφά τον Ρίλλα και τον Μαϊμουδάκη στην παραλία, μεταμφιεσμένους με μαγιό, καπέλα και γυαλιά ηλίου. Όλα πηγαίνουν καλά μέχρι που ο Ρίλλας χάνει τη μεταμφίεσή του μέσα στο νερό, προκαλώντας πανικό και μία ξέφρενη καταδίωξη από την αστυνομία.",
  15:"Η Ριλένα και η Μαϊμουδακένα κουράστηκαν να κάνουν όλες τις δουλειές και καταστρώνουν ένα μυστικό σχέδιο με τον Θεοτόκη και τον Αριστοτέλη: θα εξαφανιστούν για δύο μέρες και θα αφήσουν τους συζύγους να τα βγάλουν πέρα μόνοι τους. Μετά από χάος, δημητριακά και ένα λούνα παρκ στη ζούγκλα, οι άντρες μαθαίνουν επιτέλους το μάθημά τους.",
  16:"Το Ριλάκι αρχίζει να διατάζει τους καλύτερους φίλους του, τον Δάκη και τον Άκη, και σύντομα μένει ολομόναχο. Με τη βοήθεια του Ρίλλα, του Θεοτόκη και του Αριστοτέλη, πρέπει να καταλάβει μια δύσκολη αλήθεια για το τι σημαίνει να είσαι πραγματικά καλός φίλος.",
  17:"Όταν ένας πύραυλος ετοιμάζεται να εκτοξευτεί προς το φεγγάρι, όλη η παρέα τρυπώνει για να παρακολουθήσει — αλλά το Ριλάκι ανεβαίνει κρυφά στο σκάφος για μία μπανάνα. Η αποστολή διάσωσης καταλήγει σε απρόσμενη προσεδάφιση στο φεγγάρι, όπου γνωρίζουν τον πονηρό Αρχηγέα, τον εξωγήινο που λατρεύει τα διαμάντια.",
  18:"Όταν μια οικοδομή απειλεί να καταστρέψει τη ζούγκλα, τα αγόρια έχουν επτά ημέρες για να αποδείξουν ότι εκεί ζει ακόμη ένα θρυλικό προστατευόμενο είδος. Με το μοναδικό βιβλίο του Άκη και μία προσεκτικά τοποθετημένη κάμερα, αναζητούν το τεράστιο και μυστηριώδες Πουλί της Γνώσης πριν να είναι πολύ αργά.",
  19:"Ο Αρχηγέας βαριέται στην Αφροδίτη και επισκέπτεται τους φίλους του στη Γη — αλλά ξεχνά να κρύψει το διαστημόπλοιό του και ο αμερικανικός στρατός ορμά στη ζούγκλα. Τα αγόρια πρέπει να επινοήσουν ένα τεράστιο εξωγήινο ψέμα για να βοηθήσουν τον φίλο τους να ξεφύγει με ασφάλεια.",
  20:"Μολυσμένο νερό μεταμορφώνει έναν χαμαιλέοντα σε τέρας στο μέγεθος πολυκατοικίας. Τα ζώα της ζούγκλας ενώνουν τις δυνάμεις τους, ενώ ο Θεοτόκης δημιουργεί ένα αντίδοτο και ο Αριστοτέλης ετοιμάζεται για τρεις αδύνατες βολές.",
  21:"Ένα ταξίδι-έκπληξη προς την Αφροδίτη βγαίνει τελείως εκτός πορείας και η παρέα παγιδεύεται στον βροχερό Πλανήτη 650. Εκεί γνωρίζουν την Αρχηγένα, μια ατρόμητη φρουρό που ίσως γίνει ένα πολύ ξεχωριστό πρόσωπο για τον Αρχηγέα.",
  22:"Ο Ριλλάκι, ο Δάκης και ο Άκης ανακαλύπτουν μια πόρτα που ανοίγει με γρίφους και κρύβει ένα χρυσό λιβάδι με έναν τρομερό φύλακα. Όμως ο μεγαλύτερος θησαυρός ίσως είναι ένας μοναχικός δράκος που βρίσκει τους πρώτους αληθινούς του φίλους.",
  25:"Ο Ριλάκης, ο Δάκης και ο Άκης χάνονται στη ζούγκλα και τους κυνηγά ένας τεράστιος θυμωμένος ελέφαντας. Ο φίλος τους, ο Ντάκης, τους προστατεύει μέχρι να φτάσει η ομάδα αναζήτησης.",
  26:"Ο Θεοτόκης και ο Αριστοτέλης παίρνουν τον Ρίλλα και τους φίλους του σε ένα συναρπαστικό ράλι WRC, όπου ένα απρόσμενο ατύχημα στέλνει όλη την παρέα σε έναν ξέφρενο αγώνα μέχρι τη γραμμή τερματισμού."
};


// ── ORFEAS STORY 20 ──────────────────────────────────────────────────────
audioFiles[20] = { en: 'story20/story20_en.mp3', gr: 'story20/story20_gr.mp3' };
storyText[20] = {
  en: { title: "The Poisoned Jungle", text: "The Poisoned Jungle\n\nOnce upon a time, deep in the jungle, there was a terrible problem. The jungle had become polluted. Near the trees, there was a small spring with contaminated water. One day, a chameleon came to the spring and drank from it. But he didn't just take a sip—he drank all of it.\n\nOh my! Suddenly, he became enormous. He grew as big as an apartment building! The giant chameleon was so huge that he started destroying everything. He trampled trees, demolished paths, and crashed through the jungle like a wrecking ball.\n\nWhen the jungle animals heard the news, Rillas the gorilla grabbed his friend Maimoudakis the monkey. \"Maimoudakis! What are we going to do? This giant creature is going to destroy our entire home!\"\n\nMaimoudakis nodded. \"We need help. Let's call Theotokis and Aristotelis!\"\n\nSo they called the boys on the telephone. \"Theotokis! Aristotelis! A chameleon got infected by the poisoned water, and now he's huge and destroying everything! We need your help!\"\n\nTheotokis thought hard. \"A chameleon? That's serious. And he can camouflage himself—one moment he looks like a mountain, the next he's green. We won't be able to find him easily.\"\n\n\"We need to find an antidote,\" said Theotokis. \"We're coming right now!\"\n\nTheotokis called Aristotelis. \"Come on, Aristotelis! We have to go to the jungle. There's a giant chameleon destroying everything!\"\n\nAt first, Aristotelis was hesitant. \"No, no, leave me alone! A giant chameleon? That sounds scary!\"\n\nBut Theotokis was firm. \"Aristotelis, we have to help our friends. They need us!\"\n\nAristotelis took a deep breath. \"You're right. Let's go!\"\n\nSoon, the two boys were on their scooters, racing toward the jungle. \"Vroom, vroom, vroom!\" When they arrived at Rillas's house, they found all the jungle animals gathered together, trembling with fear.\n\n\"Everyone, listen,\" said Theotokis. \"Rillas, I need you to take me back to where that spring was.\"\n\nAt the spring, they found one last drop of water. Theotokis carefully collected it. \"I'm taking this to my laboratory. I need to analyze it and find out what caused this mutation. Then I can create an antidote.\"\n\n\"But what should we do while you're working?\" asked Rillas.\n\nTheotokis smiled. \"Here's the plan: chameleons eat flies and mosquitoes. We'll catch as many as we can and set up a bait trail. We can't stop the giant chameleon by force—he's too strong—but we can guide him toward the gorge. The cliff will be his trap.\"\n\n\"The gorge! That's perfect!\" said Maimoudakis.\n\nFor the first time ever, the jungle animals worked together as a team. The lion worked alongside the gazelle. The tiger hunted alongside the frog. Everyone, from the smallest creature to the largest, gathered to catch flies and mosquitoes. They worked so hard, catching hundreds of insects and forming them into little balls of bait.\n\nThen they laid out a long, winding trail of bait leading straight toward the gorge.\n\nMeanwhile, back in his makeshift lab, Theotokis worked feverishly to analyze the poison and create an antidote. He mixed chemicals, tested theories, and finally—\"Eureka! I found it! I've created the antidote!\"\n\n\"But there's a problem,\" he told Aristotelis when the boys reunited at the gorge. \"The antidote only works three times. We have three chances. After that, we're out of options.\"\n\n\"Three chances,\" repeated Aristotelis nervously. \"We have to make them count.\"\n\nSuddenly, the ground began to shake. The giant chameleon was coming! He followed the bait trail perfectly, getting closer and closer to the edge of the gorge. His massive feet thundered against the earth.\n\nThen—CRASH! The chameleon tumbled into the gorge below, confused and angry.\n\nAristotelis loaded the first dart into his blowgun. He aimed carefully and fired. The dart struck the chameleon's thick belly. But the creature's skin was too hard—the antidote vial shattered on impact, breaking harmlessly against his scales.\n\n\"No! His skin is too tough!\" cried Aristotelis.\n\n\"Try again,\" said Theotokis calmly. \"You're the best marksman here. You can do this.\"\n\nAristotelis loaded the second dart with shaking hands. He took a deep breath, steadied his aim, and fired. This time, the dart hit the chameleon's eyebrow—close, but not quite the target. The vial shattered again.\n\n\"One more chance,\" whispered Theotokis. \"This is it.\"\n\nAristotelis took the final dart. His hands trembled as he loaded it. He closed his eyes for a moment, centering himself. Then he took a long, slow breath. Time seemed to slow down. He steadied the blowgun, pulled back, and fired.\n\nThe dart flew through the air in slow motion, spinning gracefully. It sailed down, down, down toward the chameleon's face.\n\nDING!\n\nThe dart struck perfectly—right in the chameleon's eye. The antidote entered his bloodstream immediately. Within ten seconds, the giant chameleon began to shrink. Smaller... smaller... smaller... until he was back to his normal, tiny size. He scurried away into the jungle, confused and harmless once more.\n\nThe jungle erupted in cheers. All the animals celebrated together.\n\n\"Thank you, Theotokis! Thank you, Aristotelis! You saved us!\" cried Rillas, translating so all the animals could understand.\n\n\"You're the heroes!\" shouted Maimoudakis. \"You saved our home!\"\n\nTheotokis smiled. \"We're just glad we could help our friends.\"\n\nAristotelis grinned. \"That was quite the adventure!\"\n\nAnd so, for the first time, all the jungle animals had worked together—not as enemies or strangers, but as friends. The lion and the gazelle had become allies. The tiger and the frog had fought side by side. And the jungle was safe once more.\n\nAs the sun set, the boys rode their scooters home, waving goodbye to their friends. The jungle animals waved back, grateful and happy.\n\nAnd they all lived happily ever after." },
  gr: { title: "Η Μολυσμένη Ζούγκλα", text: "Η Μολυσμένη Ζούγκλα\n\nΜια φορά κι έναν καιρό, βαθιά στη ζούγκλα, υπήρχε ένα τρομερό πρόβλημα. Η ζούγκλα είχε μολυνθεί. Κοντά στα δέντρα, υπήρχε μια μικρή πηγή με μολυσμένο νερό. Μια μέρα, ένας χαμαιλέοντας ήρθε στην πηγή και πίε από αυτήν. Αλλά δεν έπιε μόνο λίγο—έπιε όλο το νερό.\n\nΘεέ μου! Ξαφνικά, έγινε τεράστιος. Μεγαλώθηκε όσο ένα πολυκατοικία! Ο γιγάντιος χαμαιλέοντας ήταν τόσο μεγάλος που άρχισε να καταστρέφει τα πάντα. Καταπάτησε δέντρα, κατέστρεψε μονοπάτια και έσπασε μέσα από τη ζούγκλα σαν μηχανή κατεδάφισης.\n\nΌταν τα ζώα της ζούγκλας άκουσαν τα νέα, ο Ρίλλας ο γορίλλας άρπαξε τον φίλο του Μαϊμουδάκη το μαϊμουδάκι. «Μαϊμουδάκη! Τι πρόκειται να κάνουμε; Αυτό το τεράστιο πλάσμα θα καταστρέψει όλο μας το σπίτι!»\n\nΟ Μαϊμουδάκης κούνησε το κεφάλι. «Χρειαζόμαστε βοήθεια. Ας καλέσουμε τον Θεοτόκη και τον Αριστοτέλη!»\n\nΈτσι τηλεφώνησαν στα αγόρια. «Θεοτόκη! Αριστοτέλη! Ένας χαμαιλέοντας μολύνθηκε από το μολυσμένο νερό, και τώρα είναι τεράστιος και καταστρέφει τα πάντα! Χρειαζόμαστε τη βοήθειά σας!»\n\nΟ Θεοτόκης σκέφτηκε προσεκτικά. «Ένας χαμαιλέοντας; Αυτό είναι σοβαρό. Και μπορεί να καμουφλάρεται—το ένα λεπτό μοιάζει σαν βουνό, το επόμενο είναι πράσινος. Δεν θα μπορούμε να τον βρούμε εύκολα.»\n\n«Πρέπει να βρούμε ένα αντίδοτο,» είπε ο Θεοτόκης. «Έρχομαι αμέσως!»\n\nΟ Θεοτόκης τηλεφώνησε στον Αριστοτέλη. «Έλα, Αριστοτέλη! Πρέπει να πάμε στη ζούγκλα. Υπάρχει ένας γιγάντιος χαμαιλέοντας που καταστρέφει τα πάντα!»\n\nΣτην αρχή, ο Αριστοτέλης ήταν διστακτικός. «Όχι, όχι, αφήστε με ήσυχο! Ένας γιγάντιος χαμαιλέοντας; Αυτό φαίνεται τρομακτικό!»\n\nΑλλά ο Θεοτόκης ήταν αποφασιστικός. «Αριστοτέλη, πρέπει να βοηθήσουμε τους φίλους μας. Μας χρειάζονται!»\n\nΟ Αριστοτέλης πήρε μια βαθιά ανάσα. «Έχεις δίκιο. Ας πάμε!»\n\nΣύντομα, τα δύο αγόρια ήταν στα σκούτερ τους, ορμώντας προς τη ζούγκλα. «Ντιριν, ντιριν, ντιριν!» Όταν έφτασαν στο σπίτι του Ρίλλα, βρήκαν όλα τα ζώα της ζούγκλας συγκεντρωμένα μαζί, τρέμοντας από φόβο.\n\n«Όλοι, ακούστε,» είπε ο Θεοτόκης. «Ρίλλα, χρειάζομαι να με πας πίσω εκεί όπου ήταν εκείνη η πηγή.»\n\nΣτην πηγή, βρήκαν μόνο μια τελευταία σταγόνα νερού. Ο Θεοτόκης τη συλλέγει προσεκτικά. «Το παίρνω στο εργαστήριό μου. Πρέπει να το αναλύσω και να κατανοήσω τι προκάλεσε αυτή τη μετάλλαξη. Τότε μπορώ να δημιουργήσω ένα αντίδοτο.»\n\n«Τι πρέπει να κάνουμε ενώ δουλεύεις;» ρώτησε ο Ρίλλας.\n\nΟ Θεοτόκης χαμογέλασε. «Ακούστε το σχέδιό μου: οι χαμαιλέοντες τρώνε μύγες και κουνούπια. Θα πιάσουμε όσο περισσότερα μπορούμε και θα δημιουργήσουμε μια σειρά δολώματος. Δεν μπορούμε να σταματήσουμε τον γιγάντιο χαμαιλέοντα με δύναμη—είναι πολύ ισχυρός—αλλά μπορούμε να τον οδηγήσουμε προς τη χαράδρα. Ο γκρεμός θα είναι η παγίδα του.»\n\n«Η χαράδρα! Αυτό είναι τέλειο!» είπε ο Μαϊμουδάκης.\n\nΓια πρώτη φορά, τα ζώα της ζούγκλας δούλευαν μαζί ως ομάδα. Το λιοντάρι δούλευε δίπλα στη γαζέλα. Η τίγρις κυνηγούσε δίπλα στον βάτραχο. Όλοι, από το μικρότερο πλάσμα έως το μεγαλύτερο, συγκεντρώθηκαν για να πιάσουν μύγες και κουνούπια. Δούλευαν τόσο σκληρά, πιάνοντας εκατοντάδες έντομα και δημιουργώντας μικρές σφαίρες δολώματος.\n\nΣτη συνέχεια, έστησαν μια μεγάλη, ελικοειδή σειρά δολώματος που οδηγούσε κατευθείαν προς τη χαράδρα.\n\nΕν τω μεταξύ, πίσω στο αυτοσχέδιο εργαστήριό του, ο Θεοτόκης δούλευε μανιωδώς για να αναλύσει το δηλητήριο και να δημιουργήσει ένα αντίδοτο. Ανάμιξε χημικές ουσίες, δοκίμασε θεωρίες, και τέλος—«Εύρηκα! Το βρήκα! Δημιούργησα το αντίδοτο!»\n\n«Αλλά υπάρχει ένα πρόβλημα,» είπε στον Αριστοτέλη όταν τα αγόρια ξανασυναντήθηκαν στη χαράδρα. «Το αντίδοτο δουλεύει μόνο τρεις φορές. Έχουμε τρεις ευκαιρίες. Μετά από αυτό, δεν έχουμε άλλες επιλογές.»\n\n«Τρεις ευκαιρίες,» επανέλαβε ο Αριστοτέλης νευρικά. «Πρέπει να τις κάνουμε όλες να μετρούν.»\n\nΞαφνικά, το έδαφος άρχισε να δονείται. Ο γιγάντιος χαμαιλέοντας ερχόταν! Ακολούθησε τη σειρά δολώματος τέλεια, πλησιάζοντας όλο και περισσότερο στο άκρο της χαράδρας. Τα τεράστια πόδια του βρόντησαν αλλά γη.\n\nΣτη συνέχεια—ΚΡΑΣ! Ο χαμαιλέοντας έπεσε στη χαράδρα παρακάτω, συγκεχυμένος και θυμωμένος.\n\nΟ Αριστοτέλης φόρτωσε το πρώτο δάρτο στο βελόφυ του. Σκόπευσε προσεκτικά και έπυσε. Το δάρτο χτύπησε την παχιά κοιλιά του χαμαιλέοντα. Αλλά το δέρμα της κτίστης ήταν πολύ σκληρό—η φιάλη αντίδοτο σπάει κατά τη σύγκρουση, σπάσε αβλαβή στα λέπια του.\n\n«Όχι! Το δέρμα του είναι πολύ σκληρό!» φώναξε ο Αριστοτέλης.\n\n«Προσπάθησε ξανά,» είπε ο Θεοτόκης ήρεμα. «Είσαι ο καλύτερος σκοπευτής εδώ. Μπορείς να το κάνεις.»\n\nΟ Αριστοτέλης φόρτωσε το δεύτερο δάρτο με τρεμάμενα χέρια. Πήρε μια βαθιά ανάσα, σταθεροποίησε τη σκοπιά του, και έπυσε. Αυτή τη φορά, το δάρτο χτύπησε το φρύδι του χαμαιλέοντα—κοντά, αλλά όχι ακριβώς στον στόχο. Η φιάλη σπάκε ξανά.\n\n«Μια ακόμη ευκαιρία,» ψιθύρισε ο Θεοτόκης. «Αυτή είναι η τελευταία.»\n\nΟ Αριστοτέλης πήρε το τελευταίο δάρτο. Τα χέρια του τρεμόσαν καθώς το φόρτωνε. Έκλεισε τα μάτια του για μια στιγμή, συγκεντρώθηκε. Στη συνέχεια πήρε μια μακριά, αργή ανάσα. Ο χρόνος φαινόταν να επιβραδύνεται. Σταθεροποίησε το βελόφυ, τράβηξε πίσω, και έπυσε.\n\nΤο δάρτο πέταξε μέσα στον αέρα σε αργή κίνηση, περιστρέφοντας χαριτωμένα. Πέταξε κάτω, κάτω, κάτω προς το πρόσωπο του χαμαιλέοντα.\n\nΝΤΙΝΓΚ!\n\nΤο δάρτο χτύπησε τέλεια—ακριβώς στο μάτι του χαμαιλέοντα. Το αντίδοτο εισήλθε αμέσως στο αίμα του. Σε δέκα δευτερόλεπτα, ο γιγάντιος χαμαιλέοντας άρχισε να συρρικνώνεται. Μικρότερος... μικρότερος... μικρότερος... μέχρι που επέστρεψε στο κανονικό του, μικρό μέγεθος. Έτρεξε μακριά στη ζούγκλα, συγκεχυμένος και ακίνδυνος.\n\nΗ ζούγκλα εξερράγη σε κραυγές χαράς. Όλα τα ζώα γιόρταζαν μαζί.\n\n«Ευχαριστώ, Θεοτόκη! Ευχαριστώ, Αριστοτέλη! Μας σώσατε!» φώναξε ο Ρίλλας, μεταφράζοντας ώστε όλα τα ζώα να μπορούν να καταλάβουν.\n\n«Είστε οι ήρωες!» φώναξε ο Μαϊμουδάκης. «Σώσατε το σπίτι μας!»\n\nΟ Θεοτόκης χαμογέλασε. «Απλώς χαιρόμαστε που μπορέσαμε να βοηθήσουμε τους φίλους μας.»\n\nΟ Αριστοτέλης γέλασε. «Αυτό ήταν αρκετά μια περιπέτεια!»\n\nΚαι έτσι, για πρώτη φορά, όλα τα ζώα της ζούγκλας είχαν δουλέψει μαζί—όχι ως εχθροί ή ξένοι, αλλά ως φίλοι. Το λιοντάρι και η γαζέλα είχαν γίνει σύμμαχοι. Η τίγρις και ο βάτραχος είχαν πολεμήσει πλάι-πλάι. Και η ζούγκλα ήταν ξανά ασφαλής.\n\nΚαθώς ο ήλιος δύει, τα αγόρια έκαναν τα σκούτερ τους, κυματίζοντας αντίο στους φίλους τους. Τα ζώα της ζούγκλας κύματιζαν πίσω, ευγνώμων και ευτυχή.\n\nΚαι έζησαν πολύ ευτυχισμένα για πάντα." }
};
storyImages[20] = [
  { after: 1 , src: 'story20/panels/s20p01.png' },
  { after: 1 , src: 'story20/panels/s20p02.png' },
  { after: 1 , src: 'story20/panels/s20p03.png' },
  { after: 2 , src: 'story20/panels/s20p04.png' },
  { after: 2 , src: 'story20/panels/s20p05.png' },
  { after: 3 , src: 'story20/panels/s20p06.png' },
  { after: 4 , src: 'story20/panels/s20p07.png' },
  { after: 5 , src: 'story20/panels/s20p08.png' },
  { after: 6 , src: 'story20/panels/s20p09.png' },
  { after: 9 , src: 'story20/panels/s20p10.png' },
  { after: 12, src: 'story20/panels/s20p11.png' },
  { after: 12, src: 'story20/panels/s20p12.png' },
  { after: 14, src: 'story20/panels/s20p13.png' },
  { after: 16, src: 'story20/panels/s20p14.png' },
  { after: 16, src: 'story20/panels/s20p15.png' },
  { after: 18, src: 'story20/panels/s20p16.png' },
  { after: 18, src: 'story20/panels/s20p17.png' },
  { after: 19, src: 'story20/panels/s20p18.png' },
  { after: 20, src: 'story20/panels/s20p19.png' },
  { after: 23, src: 'story20/panels/s20p20.png' },
  { after: 24, src: 'story20/panels/s20p21.png' },
  { after: 25, src: 'story20/panels/s20p22.png' },
  { after: 25, src: 'story20/panels/s20p23.png' },
  { after: 28, src: 'story20/panels/s20p24.png' },
  { after: 30, src: 'story20/panels/s20p25.png' },
  { after: 31, src: 'story20/panels/s20p26.png' },
  { after: 33, src: 'story20/panels/s20p27.png' },
  { after: 34, src: 'story20/panels/s20p28.png' },
  { after: 41, src: 'story20/panels/s20p29.png' }
];


// ── ORFEAS STORY 21 ──────────────────────────────────────────────────────
audioFiles[21] = { en: 'story21/story21_en.mp3', gr: 'story21/story21_gr.mp3' };
storyText[21] = {
  en: { title: "Planet 650", text: "Planet 650\n\nOne sunny Friday, Aristotelis called Theotokis on the phone, bursting with excitement. \"Hey! Let's go find the Chief on planet Aphrodite! Remember the spaceship he left us?\"\n\nTheotokis laughed. \"Alright, let's go! But we can't go alone — let's ask Rillas, Rilaki, Maimoudakis, Dakis, and Akis if they want to come too.\"\n\n\"Great idea! We'll surprise him — let's not tell him we're coming!\"\n\nThe next morning, the boys hopped on their quad bikes and rode straight to Rillas's house. \"Guess what,\" Aristotelis grinned, \"we're going on a trip — to Aphrodite, to visit the Chief!\"\n\nRillas's eyes lit up. \"An expedition to Aphrodite? Count us all in!\" Rilaki cheered, Maimoudakis stroked his moustache thoughtfully, and Dakis and Akis were already bouncing with excitement.\n\nEveryone climbed aboard the Chief's spaceship. Aristotelis jumped into the pilot's seat. \"Don't worry, I'm the best pilot there is!\"\n\n\"Are you sure you know what you're doing?\" asked Theotokis nervously, watching Aristotelis press button after button.\n\n\"Relax! I've got this!\" Aristotelis pressed one more button just to see what it did — and with a giant WHOOSH, the ship rocketed off the ground and shot straight up into space!\n\nThey zoomed past planet after planet. \"Is this it?\" Aristotelis kept asking. \"No, no, that's not it either,\" Theotokis kept answering, checking the coordinates on the ship's little computer.\n\nFinally, they landed on a planet that looked just like Aphrodite. \"We made it!\" Aristotelis cheered.\n\nBut before anyone could celebrate, another spaceship swooped down out of the sky. Its doors slid open, and out stepped an alien with a blaster raised high. \"Freeze! Who are you, and what are you doing on my planet?\"\n\nThe boys froze, hands in the air. \"Please don't shoot!\" squeaked Theotokis. \"We're so sorry — could you tell us which planet this is?\"\n\n\"This is Planet 650,\" said the alien. \"Now tell me the truth, or I'll take you all to prison!\"\n\n\"My name is Theotokis, and this is Aristotelis. We're not enemies — we're from planet Earth! We were trying to reach our friend the Chief on Aphrodite, but our pilot,\" he glanced at Aristotelis, \"got us a little lost.\"\n\n\"Hey! I got the coordinates right — somebody must have bumped the controls!\" Aristotelis protested.\n\nThe alien lowered her blaster slightly, curious now. \"I am Arxigeena. I've heard of Earth, but never visited. And Aphrodite is much nicer than this rainy old rock, believe me.\"\n\nTheotokis introduced everyone — Rillas, Rilaki, Maimoudakis, Dakis, and Akis — and explained they only wanted to surprise their friend the Chief.\n\nArxigeena thought for a moment, then smiled. \"Here's the deal. Help me finish today's chores on Planet 650, and afterward, I'll fly you all to Aphrodite myself.\"\n\n\"Deal!\" everyone agreed at once.\n\nIt rained the whole day on Planet 650. The friends hauled heavy stones, scrubbed the slippery rain-soaked terraces clean, and gathered baskets full of strange glowing alien fruit. By evening, everyone was completely worn out — but the work was done.\n\n\"Come on, climb aboard,\" said Arxigeena, and her spaceship lifted off into the starry sky, heading for Aphrodite at last.\n\nPartway through the flight, Theotokis picked up the radio. \"Come in, Chief — this is Theotokis, over! We're almost at Aphrodite — we're coming to visit!\"\n\nThe Chief, fast asleep, jolted awake at the crackling voice. \"Wait — you're already on your way?! Why didn't anyone warn me?\"\n\n\"Surprise!\" shouted Aristotelis.\n\nMoments later, Arxigeena's ship touched down on Aphrodite. The boys climbed out first, followed by Rillas, Rilaki, Maimoudakis, Dakis, and Akis. \"We brought a friend along too,\" Theotokis said with a smile — and Arxigeena stepped down the ramp behind them.\n\nThe Chief froze. He stared at Arxigeena as if he had never seen anything so wonderful in his whole life. \"Oh my goodness,\" he whispered. \"I don't believe I have ever seen anyone quite like you.\"\n\n\"This is Arxigeena, from Planet 650,\" Theotokis explained. \"She rescued us when we got lost, and she's the reason we made it here at all.\"\n\n\"Well then,\" said the Chief, bowing grandly, \"welcome to Aphrodite, Arxigeena. It is truly the loveliest planet in the galaxy — though I must say, it just got a little lovelier.\"\n\nThat evening, everyone celebrated together. They ate the Chief's favourite feast, played games under two shimmering moons, and gathered baskets of sparkling diamonds as souvenirs. The Chief could hardly take his eyes off Arxigeena all night.\n\nEventually, Theotokis stretched and yawned. \"As much fun as this has been, we've been away three whole days now — it's time we headed home.\"\n\n\"Of course, of course,\" said the Chief. \"I've already set the spaceship's autopilot — it'll fly you all straight home to Earth. Aristotelis, please, don't touch a single button this time!\"\n\n\"No promises,\" Aristotelis grinned, but everyone laughed and climbed aboard for the journey home.\n\n\"And you, Arxigeena,\" the Chief said softly, \"allow me to fly you home myself, in my very own ship.\"\n\nArxigeena smiled. \"I would like that very much, Chief.\"\n\nAs the boys' spaceship rose into the night sky, waving goodbye through the windows, the Chief and Arxigeena climbed into his smaller ship and flew off together, side by side, toward Planet 650.\n\nAnd from that very day, the Chief visited Planet 650 more often than any planet in the galaxy — and everyone on Aphrodite began to wonder whether a very special day might be coming soon.\n\nAnd they all lived happily ever after." },
  gr: { title: "Ο Πλανήτης 650", text: "Ο Πλανήτης 650\n\nΜια ηλιόλουστη Παρασκευή, ο Αριστοτέλης τηλεφώνησε στον Θεοτόκη, γεμάτος ενθουσιασμό. «Έλα! Ας πάμε να βρούμε τον Αρχηγό στον πλανήτη Αφροδίτη! Θυμάσαι το διαστημόπλοιο που μας άφησε;»\n\nΟ Θεοτόκης γέλασε. «Εντάξει, πάμε! Αλλά δεν μπορούμε να πάμε μόνοι μας — ας ρωτήσουμε τον Ρίλλα, τον Ριλάκη, τον Μαϊμουδάκη, τον Δάκη και τον Άκη αν θέλουν να έρθουν κι αυτοί.»\n\n«Τέλεια ιδέα! Θα του κάνουμε έκπληξη — ας μην του πούμε ότι ερχόμαστε!»\n\nΤο επόμενο πρωί, τα αγόρια ανέβηκαν στα τετράτροχά τους και πήγαν κατευθείαν στο σπίτι του Ρίλλα. «Μάντεψε τι,» χαμογέλασε ο Αριστοτέλης, «πάμε ταξίδι — στην Αφροδίτη, να επισκεφτούμε τον Αρχηγό!»\n\nΤα μάτια του Ρίλλα άστραψαν. «Μια αποστολή στην Αφροδίτη; Όλοι μέσα!» Ο Ριλάκης φώναξε από χαρά, ο Μαϊμουδάκης χάιδεψε σκεφτικός το μουστάκι του, ενώ ο Δάκης και ο Άκης χοροπηδούσαν ήδη από ενθουσιασμό.\n\nΌλοι επιβιβάστηκαν στο διαστημόπλοιο του Αρχηγού. Ο Αριστοτέλης πήδηξε στη θέση του πιλότου. «Μην ανησυχείτε, είμαι ο καλύτερος πιλότος που υπάρχει!»\n\n«Είσαι σίγουρος ότι ξέρεις τι κάνεις;» ρώτησε ανήσυχος ο Θεοτόκης, βλέποντάς τον να πατά το ένα κουμπί μετά το άλλο.\n\n«Χαλάρωσε! Τα έχω όλα υπό έλεγχο!» Ο Αριστοτέλης πάτησε ακόμη ένα κουμπί για να δει τι κάνει — και με ένα τεράστιο ΦΟΥΣΣ, το διαστημόπλοιο εκτοξεύτηκε από το έδαφος και χάθηκε κατευθείαν στο διάστημα!\n\nΠέρασαν με ιλιγγιώδη ταχύτητα δίπλα από πλανήτη μετά από πλανήτη. «Εδώ είναι;» ρωτούσε συνέχεια ο Αριστοτέλης. «Όχι, όχι, ούτε αυτός είναι,» απαντούσε συνέχεια ο Θεοτόκης, ελέγχοντας τις συντεταγμένες στον μικρό υπολογιστή του πλοίου.\n\nΤελικά, προσγειώθηκαν σε έναν πλανήτη που έμοιαζε ακριβώς με την Αφροδίτη. «Τα καταφέραμε!» φώναξε ενθουσιασμένος ο Αριστοτέλης.\n\nΑλλά πριν προλάβουν να γιορτάσουν, ένα άλλο διαστημόπλοιο κατέβηκε απότομα από τον ουρανό. Οι πόρτες του άνοιξαν, και βγήκε μια εξωγήινη με ένα όπλο υψωμένο. «Ακίνητοι! Ποιοι είστε, και τι κάνετε στον πλανήτη μου;»\n\nΤα αγόρια πάγωσαν, με τα χέρια ψηλά. «Σας παρακαλούμε, μη ρίξετε!» τσίριξε ο Θεοτόκης. «Συγγνώμη πολύ — μπορείτε να μας πείτε ποιος πλανήτης είναι αυτός;»\n\n«Αυτός είναι ο Πλανήτης 650,» είπε η εξωγήινη. «Και τώρα πείτε μου την αλήθεια, αλλιώς θα σας πάρω όλους φυλακή!»\n\n«Με λένε Θεοτόκη, κι αυτός είναι ο Αριστοτέλης. Δεν είμαστε εχθροί — είμαστε από τον πλανήτη Γη! Προσπαθούσαμε να φτάσουμε στον φίλο μας τον Αρχηγό, στην Αφροδίτη, αλλά ο πιλότος μας,» κοίταξε τον Αριστοτέλη, «μας μπέρδεψε λίγο τον δρόμο.»\n\n«Έι! Εγώ έβαλα τις σωστές συντεταγμένες — κάποιος πρέπει να χτύπησε τα κουμπιά!» διαμαρτυρήθηκε ο Αριστοτέλης.\n\nΗ εξωγήινη κατέβασε λίγο το όπλο της, τώρα περίεργη. «Είμαι η Αρχηγένα. Έχω ακούσει για τη Γη, αλλά δεν την έχω επισκεφτεί ποτέ. Και η Αφροδίτη είναι πολύ πιο όμορφη από αυτόν εδώ τον βρεγμένο βράχο, να ξέρετε.»\n\nΟ Θεοτόκης σύστησε όλους — τον Ρίλλα, τον Ριλάκη, τον Μαϊμουδάκη, τον Δάκη και τον Άκη — και εξήγησε ότι ήθελαν μόνο να κάνουν έκπληξη στον φίλο τους τον Αρχηγό.\n\nΗ Αρχηγένα σκέφτηκε για λίγο, και μετά χαμογέλασε. «Ορίστε η συμφωνία. Βοηθήστε με να τελειώσω τις σημερινές μου δουλειές στον Πλανήτη 650, και μετά θα σας πάω η ίδια στην Αφροδίτη.»\n\n«Σύμφωνοι!» απάντησαν όλοι μαζί.\n\nΈβρεχε όλη μέρα στον Πλανήτη 650. Οι φίλοι κουβάλησαν βαριές πέτρες, καθάρισαν τις γλιστερές, βρεγμένες ταράτσες, και μάζεψαν καλάθια γεμάτα με παράξενα, φωσφορίζοντα εξωγήινα φρούτα. Μέχρι το βράδυ, όλοι ήταν εξαντλημένοι — αλλά η δουλειά είχε τελειώσει.\n\n«Ελάτε, ανεβείτε,» είπε η Αρχηγένα, και το διαστημόπλοιό της απογειώθηκε στον έναστρο ουρανό, κατευθυνόμενο επιτέλους προς την Αφροδίτη.\n\nΣτη μέση του ταξιδιού, ο Θεοτόκης πήρε τον ασύρματο. «Έλα, Αρχηγέ — εδώ Θεοτόκης, όβερ! Πλησιάζουμε στην Αφροδίτη — ερχόμαστε να σε επισκεφτούμε!»\n\nΟ Αρχηγός, που κοιμόταν βαθιά, ξύπνησε απότομα από τη φωνή στον ασύρματο. «Στάσου — είστε ήδη καθ' οδόν;! Γιατί δεν μου το είπε κανείς;»\n\n«Έκπληξη!» φώναξε ο Αριστοτέλης.\n\nΛίγο αργότερα, το διαστημόπλοιο της Αρχηγένας προσγειώθηκε στην Αφροδίτη. Τα αγόρια κατέβηκαν πρώτα, και ακολούθησαν ο Ρίλλας, ο Ριλάκης, ο Μαϊμουδάκης, ο Δάκης και ο Άκης. «Φέραμε και μια φίλη μαζί μας,» είπε χαμογελαστός ο Θεοτόκης — και η Αρχηγένα κατέβηκε τη ράμπα πίσω τους.\n\nΟ Αρχηγός πάγωσε. Κοίταξε την Αρχηγένα σαν να μην είχε ξαναδεί ποτέ κάτι τόσο υπέροχο σε όλη του τη ζωή. «Θεέ μου,» ψιθύρισε. «Δεν νομίζω πως έχω ξαναδεί κάποια τόσο όμορφη.»\n\n«Αυτή είναι η Αρχηγένα, από τον Πλανήτη 650,» εξήγησε ο Θεοτόκης. «Μας έσωσε όταν χαθήκαμε, και χάρη σε αυτήν φτάσαμε ως εδώ.»\n\n«Τότε,» είπε ο Αρχηγός, υποκλινόμενος επίσημα, «καλώς ήρθες στην Αφροδίτη, Αρχηγένα. Είναι πραγματικά ο πιο όμορφος πλανήτης στον γαλαξία — αν και, πρέπει να πω, μόλις έγινε λίγο πιο όμορφος.»\n\nΕκείνο το βράδυ, όλοι γιόρτασαν μαζί. Έφαγαν το αγαπημένο γεύμα του Αρχηγού, έπαιξαν παιχνίδια κάτω από δύο λαμπερά φεγγάρια, και μάζεψαν καλάθια με αστραφτερά διαμάντια για ενθύμιο. Ο Αρχηγός δύσκολα μπορούσε να πάρει τα μάτια του από την Αρχηγένα όλο το βράδυ.\n\nΣτο τέλος, ο Θεοτόκης τεντώθηκε και χασμουρήθηκε. «Όσο κι αν διασκεδάσαμε, λείπουμε ήδη τρεις ολόκληρες μέρες — ώρα να γυρίσουμε σπίτι.»\n\n«Φυσικά, φυσικά,» είπε ο Αρχηγός. «Έχω ήδη προγραμματίσει τον αυτόματο πιλότο του διαστημόπλοιου — θα σας πάει κατευθείαν στη Γη. Αριστοτέλη, σε παρακαλώ, μην αγγίξεις ούτε ένα κουμπί αυτή τη φορά!»\n\n«Δεν υπόσχομαι τίποτα,» χαμογέλασε ο Αριστοτέλης, αλλά όλοι γέλασαν και επιβιβάστηκαν για το ταξίδι της επιστροφής.\n\n«Κι εσένα, Αρχηγένα,» είπε απαλά ο Αρχηγός, «άσε με να σε πάω εγώ ο ίδιος σπίτι, με το δικό μου διαστημόπλοιο.»\n\nΗ Αρχηγένα χαμογέλασε. «Θα το ήθελα πολύ, Αρχηγέ.»\n\nΚαθώς το διαστημόπλοιο των αγοριών ανέβαινε στον νυχτερινό ουρανό, με όλους να κουνούν το χέρι από τα παράθυρα, ο Αρχηγός και η Αρχηγένα επιβιβάστηκαν στο μικρότερο διαστημόπλοιό του και πέταξαν μαζί, ο ένας δίπλα στον άλλον, προς τον Πλανήτη 650.\n\nΚαι από εκείνη τη μέρα, ο Αρχηγός επισκεπτόταν τον Πλανήτη 650 πιο συχνά από κάθε άλλο πλανήτη στον γαλαξία — και όλοι στην Αφροδίτη άρχισαν να αναρωτιούνται μήπως κάτι πολύ ξεχωριστό ερχόταν σύντομα.\n\nΚαι έζησαν όλοι αυτοί ευτυχισμένοι για πάντα." }
};
storyImages[21] = [
  { after: 1 , src: 'story21/panels/s21p01.webp' },
  { after: 4 , src: 'story21/panels/s21p02.webp' },
  { after: 5 , src: 'story21/panels/s21p03.webp' },
  { after: 5 , src: 'story21/panels/s21p04.webp' },
  { after: 5 , src: 'story21/panels/s21p05.webp' },
  { after: 6 , src: 'story21/panels/s21p06.webp' },
  { after: 6 , src: 'story21/panels/s21p07.webp' },
  { after: 7 , src: 'story21/panels/s21p08.webp' },
  { after: 8 , src: 'story21/panels/s21p09.webp' },
  { after: 9 , src: 'story21/panels/s21p10.webp' },
  { after: 10, src: 'story21/panels/s21p11.webp' },
  { after: 11, src: 'story21/panels/s21p12.webp' },
  { after: 12, src: 'story21/panels/s21p13.webp' },
  { after: 13, src: 'story21/panels/s21p14.webp' },
  { after: 14, src: 'story21/panels/s21p15.webp' },
  { after: 16, src: 'story21/panels/s21p16.webp' },
  { after: 18, src: 'story21/panels/s21p17.webp' },
  { after: 20, src: 'story21/panels/s21p18.webp' },
  { after: 20, src: 'story21/panels/s21p19.webp' },
  { after: 20, src: 'story21/panels/s21p20.webp' },
  { after: 20, src: 'story21/panels/s21p21.webp' },
  { after: 20, src: 'story21/panels/s21p22.webp' },
  { after: 20, src: 'story21/panels/s21p23.webp' },
  { after: 21, src: 'story21/panels/s21p24.webp' },
  { after: 22, src: 'story21/panels/s21p25.webp' },
  { after: 23, src: 'story21/panels/s21p26.webp' },
  { after: 23, src: 'story21/panels/s21p27.webp' },
  { after: 25, src: 'story21/panels/s21p28.webp' },
  { after: 25, src: 'story21/panels/s21p29.webp' },
  { after: 26, src: 'story21/panels/s21p30.webp' },
  { after: 28, src: 'story21/panels/s21p31.webp' },
  { after: 29, src: 'story21/panels/s21p32.webp' },
  { after: 29, src: 'story21/panels/s21p33.webp' },
  { after: 31, src: 'story21/panels/s21p34.webp' },
  { after: 33, src: 'story21/panels/s21p35.webp' },
  { after: 35, src: 'story21/panels/s21p36.webp' },
  { after: 37, src: 'story21/panels/s21p37.webp' }
];

// ── ORFEAS STORY 22 ──────────────────────────────────────────────────────
audioFiles[22] = { en: 'story22/story22_en.mp3', gr: 'story22/story22_gr.aac' };
storyText[22] = {
  en: {
    title: "The Treasure Dragon",
    textFile: "story22/story22_en.txt",
    text: "Rilaki and his friends discover a magical treasure door guarded by a lonely dragon. By choosing kindness over gold, they turn a frightening encounter into a wonderful new friendship."
  },
  gr: {
    title: "Ο Δράκος του Θησαυρού",
    textFile: "story22/story22_gr.txt",
    text: "Ο Ριλλάκι και οι φίλοι του ανακαλύπτουν μια μαγική πόρτα θησαυρού που φυλάει ένας μοναχικός δράκος. Επιλέγοντας την καλοσύνη αντί για το χρυσάφι, μετατρέπουν μια τρομακτική συνάντηση σε μια υπέροχη καινούρια φιλία."
  }
};
storyImages[22] = [
  { after: 1,  src: 'story22/panels/s22p01.webp' },
  { after: 1,  src: 'story22/panels/s22p02.webp' },
  { after: 2,  src: 'story22/panels/s22p03.webp' },
  { after: 2,  src: 'story22/panels/s22p04.webp' },
  { after: 2,  src: 'story22/panels/s22p05.webp' },
  { after: 3,  src: 'story22/panels/s22p06.webp' },
  { after: 3,  src: 'story22/panels/s22p07.webp' },
  { after: 3,  src: 'story22/panels/s22p08.webp' },
  { after: 4,  src: 'story22/panels/s22p09.webp' },
  { after: 5,  src: 'story22/panels/s22p10.webp' },
  { after: 6,  src: 'story22/panels/s22p11.webp' },
  { after: 6,  src: 'story22/panels/s22p12.webp' },
  { after: 7,  src: 'story22/panels/s22p13.webp' },
  { after: 9,  src: 'story22/panels/s22p14.webp' },
  { after: 10, src: 'story22/panels/s22p15.webp' },
  { after: 10, src: 'story22/panels/s22p16.webp' },
  { after: 10, src: 'story22/panels/s22p17.webp' },
  { after: 11, src: 'story22/panels/s22p18.webp' },
  { after: 11, src: 'story22/panels/s22p19.webp' },
  { after: 11, src: 'story22/panels/s22p20.webp' },
  { after: 12, src: 'story22/panels/s22p21.webp' },
  { after: 13, src: 'story22/panels/s22p22.webp' },
  { after: 14, src: 'story22/panels/s22p23.webp' },
  { after: 14, src: 'story22/panels/s22p24.webp' },
  { after: 15, src: 'story22/panels/s22p25.webp' },
  { after: 17, src: 'story22/panels/s22p26.webp' },
  { after: 19, src: 'story22/panels/s22p27.webp' },
  { after: 19, src: 'story22/panels/s22p28.webp' },
  { after: 20, src: 'story22/panels/s22p29.webp' },
  { after: 24, src: 'story22/panels/s22p30.webp' }
];

// ── ORFEAS STORY 23 ──────────────────────────────────────────────────────
audioFiles[23] = { en: 'story23/story23_en.mp3', gr: 'story23/story23_gr.aac' };
storyText[23] = {
  en: {
    title: "The Race for Her Heart",
    textFile: "story23/story23_en.txt",
    text: "The Chief finally asks Arxigeena on a date at Planet 67's greatest spaceship race. Their friendly wager comes down to a flashy favourite and one tiny underdog."
  },
  gr: {
    title: "Ο Αγώνας για την Καρδιά της",
    textFile: "story23/story23_gr.txt",
    text: "Ο Αρχηγός καλεί επιτέλους την Αρχηγένα σε ραντεβού στον μεγαλύτερο αγώνα διαστημοπλοίων του Πλανήτη 67. Το φιλικό τους στοίχημα κρίνεται ανάμεσα σε ένα εντυπωσιακό φαβορί και ένα μικρό αουτσάιντερ."
  }
};
storyImages[23] = [
  { after: 1,  src: 'story23/panels/s23p01.webp' },
  { after: 2,  src: 'story23/panels/s23p02.webp' },
  { after: 3,  src: 'story23/panels/s23p03.webp' },
  { after: 5,  src: 'story23/panels/s23p04.webp' },
  { after: 7,  src: 'story23/panels/s23p05.webp' },
  { after: 10, src: 'story23/panels/s23p06.webp' },
  { after: 11, src: 'story23/panels/s23p07.webp' },
  { after: 17, src: 'story23/panels/s23p08.webp' },
  { after: 18, src: 'story23/panels/s23p09.webp' },
  { after: 19, src: 'story23/panels/s23p10.webp' },
  { after: 20, src: 'story23/panels/s23p11.webp' },
  { after: 21, src: 'story23/panels/s23p12.webp' },
  { after: 24, src: 'story23/panels/s23p13.webp' },
  { after: 25, src: 'story23/panels/s23p14.webp' },
  { after: 26, src: 'story23/panels/s23p15.webp' },
  { after: 27, src: 'story23/panels/s23p16.webp' },
  { after: 27, src: 'story23/panels/s23p17.webp' },
  { after: 27, src: 'story23/panels/s23p18.webp' },
  { after: 27, src: 'story23/panels/s23p19.webp' },
  { after: 29, src: 'story23/panels/s23p20.webp' },
  { after: 30, src: 'story23/panels/s23p21.webp' },
  { after: 31, src: 'story23/panels/s23p22.webp' },
  { after: 31, src: 'story23/panels/s23p23.webp' },
  { after: 32, src: 'story23/panels/s23p24.webp' },
  { after: 33, src: 'story23/panels/s23p25.webp' },
  { after: 34, src: 'story23/panels/s23p26.webp' },
  { after: 35, src: 'story23/panels/s23p27.webp' },
  { after: 36, src: 'story23/panels/s23p28.webp' },
  { after: 37, src: 'story23/panels/s23p29.webp' }
];

// ── ORFEAS STORY 24 ──────────────────────────────────────────────────────
audioFiles[24] = { en: 'story24/story24_en.mp3', gr: 'story24/story24_gr.mp3' };
storyText[24] = {
  en: {
    title: "The Lost Little Elephant",
    textFile: "story24/story24_en.txt",
    text: "Theotokis and Aristotelis discover Ntakis, a frightened little elephant trapped in a deep jungle hole. Rescuing him will take clever ideas, Rillas's strength, and an entire elephant herd working together."
  },
  gr: {
    title: "Το Χαμένο Ελεφαντάκι",
    textFile: "story24/story24_gr.txt",
    text: "Ο Θεοτόκης και ο Αριστοτέλης βρίσκουν τον Ντάκη, ένα φοβισμένο ελεφαντάκι παγιδευμένο σε μια βαθιά τρύπα στη ζούγκλα. Για να τον σώσουν θα χρειαστούν έξυπνες ιδέες, τη δύναμη του Ρίλλα και τη συνεργασία ολόκληρου του κοπαδιού."
  }
};
storyImages[24] = [
  { after: 1,  src: 'story24/panels/s24p01.webp' },
  { after: 1,  src: 'story24/panels/s24p02.webp' },
  { after: 2,  src: 'story24/panels/s24p03.webp' },
  { after: 2,  src: 'story24/panels/s24p04.webp' },
  { after: 2,  src: 'story24/panels/s24p05.webp' },
  { after: 2,  src: 'story24/panels/s24p06.webp' },
  { after: 2,  src: 'story24/panels/s24p07.webp' },
  { after: 3,  src: 'story24/panels/s24p08.webp' },
  { after: 3,  src: 'story24/panels/s24p09.webp' },
  { after: 4,  src: 'story24/panels/s24p10.webp' },
  { after: 4,  src: 'story24/panels/s24p11.webp' },
  { after: 5,  src: 'story24/panels/s24p12.webp' },
  { after: 5,  src: 'story24/panels/s24p13.webp' },
  { after: 5,  src: 'story24/panels/s24p14.webp' },
  { after: 5,  src: 'story24/panels/s24p15.webp' },
  { after: 5,  src: 'story24/panels/s24p16.webp' },
  { after: 6,  src: 'story24/panels/s24p17.webp' },
  { after: 6,  src: 'story24/panels/s24p18.webp' },
  { after: 6,  src: 'story24/panels/s24p19.webp' },
  { after: 6,  src: 'story24/panels/s24p20.webp' },
  { after: 6,  src: 'story24/panels/s24p21.webp' },
  { after: 6,  src: 'story24/panels/s24p22.webp' },
  { after: 7,  src: 'story24/panels/s24p23.webp' },
  { after: 8,  src: 'story24/panels/s24p24.webp' },
  { after: 10, src: 'story24/panels/s24p25.webp' }
];

// ── ORFEAS STORY 25 ──────────────────────────────────────────────────────
// English intentionally has no MP3: Watch & Listen falls back to browser
// speech synthesis using the corrected source-of-truth English text.
audioFiles[25] = { gr: 'story25/story25_gr.mp3?v=2' };
storyText[25] = {
  en: {
    title: "Lost Friends, Found Friends",
    textFile: "story25/story25_en.txt?v=2",
    text: "Rilaki, Dakis, and Akis become lost in the jungle and are chased by a huge angry elephant. Their old friend Ntakis helps protect them until the search party arrives."
  },
  gr: {
    title: "Χαμένοι Φίλοι, Νέοι Φίλοι",
    textFile: "story25/story25_gr.txt?v=2",
    text: "Ο Ριλάκης, ο Δάκης και ο Άκης χάνονται στη ζούγκλα και τους κυνηγά ένας τεράστιος θυμωμένος ελέφαντας. Ο παλιός τους φίλος, ο Ντάκης, τους προστατεύει μέχρι να φτάσει η ομάδα αναζήτησης."
  }
};
storyImages[25] = [
  { after: 1,  src: 'story25/panels/s25p01.png' },
  { after: 1,  src: 'story25/panels/s25p02.png' },
  { after: 1,  src: 'story25/panels/s25p03.png' },
  { after: 2,  src: 'story25/panels/s25p04.png' },
  { after: 6,  src: 'story25/panels/s25p05.png' },
  { after: 7,  src: 'story25/panels/s25p06.png' },
  { after: 8,  src: 'story25/panels/s25p07.png' },
  { after: 13, src: 'story25/panels/s25p08.png' },
  { after: 13, src: 'story25/panels/s25p09.png' },
  { after: 14, src: 'story25/panels/s25p10.png' },
  { after: 15, src: 'story25/panels/s25p11.png' },
  { after: 17, src: 'story25/panels/s25p12.png' },
  { after: 20, src: 'story25/panels/s25p13.png' },
  { after: 22, src: 'story25/panels/s25p14.png' },
  { after: 23, src: 'story25/panels/s25p15.png' },
  { after: 24, src: 'story25/panels/s25p16.png' },
  { after: 27, src: 'story25/panels/s25p17.png' },
  { after: 28, src: 'story25/panels/s25p18.png' },
  { after: 32, src: 'story25/panels/s25p19.png' },
  { after: 34, src: 'story25/panels/s25p20.png' },
  { after: 35, src: 'story25/panels/s25p21.png' },
  { after: 37, src: 'story25/panels/s25p22.png' },
  { after: 38, src: 'story25/panels/s25p23.png' },
  { after: 42, src: 'story25/panels/s25p24.png' },
  { after: 45, src: 'story25/panels/s25p25.png' },
  { after: 46, src: 'story25/panels/s25p26.png' },
  { after: 48, src: 'story25/panels/s25p27.png' }
];

// ── ORFEAS STORY 26 ──────────────────────────────────────────────────────
audioFiles[26] = {
  en: 'story26/story26_en.mp3?v=1',
  gr: 'story26/story26_gr.aac?v=1'
};
storyText[26] = {
  en: {
    title: "The Wild Rally",
    textFile: "story26/story26_en.txt?v=1",
    text: "The boys take Rillas and his friends to a thrilling WRC rally, where an unexpected crash sends the whole gang racing toward the finish line."
  },
  gr: {
    title: "Το Τρελό Ράλι",
    textFile: "story26/story26_gr.txt?v=1",
    text: "Τα παιδιά πηγαίνουν τον Ρίλλα και τους φίλους του σε ένα συναρπαστικό ράλι WRC, όπου ένα απρόσμενο ατύχημα στέλνει όλη την παρέα σε έναν ξέφρενο αγώνα μέχρι τη γραμμή τερματισμού."
  }
};
storyImages[26] = [
  { after: 2,  src: 'story26/panels/s26p01.png' },
  { after: 2,  src: 'story26/panels/s26p02.png' },
  { after: 5,  src: 'story26/panels/s26p03.png' },
  { after: 8,  src: 'story26/panels/s26p04.png' },
  { after: 10, src: 'story26/panels/s26p05.png' },
  { after: 16, src: 'story26/panels/s26p06.png' },
  { after: 19, src: 'story26/panels/s26p07.png' },
  { after: 20, src: 'story26/panels/s26p08.png' },
  { after: 22, src: 'story26/panels/s26p09.png' },
  { after: 22, src: 'story26/panels/s26p10.png' },
  { after: 23, src: 'story26/panels/s26p11.png' },
  { after: 24, src: 'story26/panels/s26p12.png' },
  { after: 24, src: 'story26/panels/s26p13.png' },
  { after: 24, src: 'story26/panels/s26p14.png' },
  { after: 25, src: 'story26/panels/s26p15.png' },
  { after: 26, src: 'story26/panels/s26p16.png' },
  { after: 27, src: 'story26/panels/s26p17.png' },
  { after: 28, src: 'story26/panels/s26p18.png' },
  { after: 32, src: 'story26/panels/s26p19.png' },
  { after: 31, src: 'story26/panels/s26p20.png' },
  { after: 35, src: 'story26/panels/s26p21.png' },
  { after: 37, src: 'story26/panels/s26p22.png' },
  { after: 38, src: 'story26/panels/s26p23.png' },
  { after: 39, src: 'story26/panels/s26p24.png' },
  { after: 42, src: 'story26/panels/s26p25.png' },
  { after: 46, src: 'story26/panels/s26p26.png' },
  { after: 47, src: 'story26/panels/s26p27.png' },
  { after: 50, src: 'story26/panels/s26p28.png' },
  { after: 52, src: 'story26/panels/s26p29.png' }
];

// Story 27 — The Ring in the Rock
audioFiles[27] = {"en": "story27/story27_en.mp3?v=1", "gr": "story27/story27_gr.aac?v=1"};
storyText[27] = {
  "en": {
    "title": "The Ring in the Rock",
    "textFile": "story27/story27_en.txt?v=1",
    "text": "Arxigeas plans a romantic surprise for Arxigeena on the highest mountain on Planet 650, but finding the ring proves harder than the climb!"
  },
  "gr": {
    "title": "Το Δαχτυλίδι στην Πέτρα",
    "textFile": "story27/story27_gr.txt?v=2",
    "text": "Ο Αρχηγέας ετοιμάζει μια ρομαντική έκπληξη για την Αρχηγένα στο ψηλότερο βουνό του Πλανήτη 650, αλλά η αναζήτηση του δαχτυλιδιού αποδεικνύεται πιο δύσκολη από την ανάβαση!"
  }
};
storyImages[27] = [
  {
    "after": 2,
    "src": "story27/panels/s27p01.webp"
  },
  {
    "after": 4,
    "src": "story27/panels/s27p02.webp"
  },
  {
    "after": 6,
    "src": "story27/panels/s27p03.webp"
  },
  {
    "after": 11,
    "src": "story27/panels/s27p04.webp"
  },
  {
    "after": 12,
    "src": "story27/panels/s27p05.webp"
  },
  {
    "after": 14,
    "src": "story27/panels/s27p06.webp"
  },
  {
    "after": 16,
    "src": "story27/panels/s27p07.webp"
  },
  {
    "after": 17,
    "src": "story27/panels/s27p08.webp"
  },
  {
    "after": 17,
    "src": "story27/panels/s27p09.webp"
  },
  {
    "after": 18,
    "src": "story27/panels/s27p10.webp"
  },
  {
    "after": 18,
    "src": "story27/panels/s27p11.webp"
  },
  {
    "after": 20,
    "src": "story27/panels/s27p12.webp"
  },
  {
    "after": 26,
    "src": "story27/panels/s27p13.webp"
  },
  {
    "after": 28,
    "src": "story27/panels/s27p14.webp"
  },
  {
    "after": 31,
    "src": "story27/panels/s27p15.webp"
  },
  {
    "after": 32,
    "src": "story27/panels/s27p16.webp"
  },
  {
    "after": 32,
    "src": "story27/panels/s27p17.webp"
  },
  {
    "after": 39,
    "src": "story27/panels/s27p18.webp"
  },
  {
    "after": 41,
    "src": "story27/panels/s27p19.webp"
  },
  {
    "after": 42,
    "src": "story27/panels/s27p20.webp"
  },
  {
    "after": 44,
    "src": "story27/panels/s27p21.webp"
  },
  {
    "after": 49,
    "src": "story27/panels/s27p22.webp"
  },
  {
    "after": 52,
    "src": "story27/panels/s27p23.webp"
  },
  {
    "after": 56,
    "src": "story27/panels/s27p24.webp"
  },
  {
    "after": 59,
    "src": "story27/panels/s27p25.webp"
  },
  {
    "after": 60,
    "src": "story27/panels/s27p26.webp"
  },
  {
    "after": 62,
    "src": "story27/panels/s27p27.webp"
  },
  {
    "after": 65,
    "src": "story27/panels/s27p28.webp"
  }
];

// Greek card synopsis must be wired as well as the reader text.
storyCardTextGr[27] = storyText[27].gr.text;

// Story 28 — Saving the Dragon
audioFiles[28] = {"en": "story28/story28_en.mp3?v=1", "gr": "story28/story28_gr.aac?v=1"};
storyText[28] = {
  "en": {
    "title": "Saving the Dragon",
    "textFile": "story28/story28_en.txt?v=1",
    "text": "When the Dragon goes missing, Rilaki and his friends solve magical riddles, follow mysterious tracks, and work together to save their injured friend."
  },
  "gr": {
    "title": "Σώζοντας τον Δράκο",
    "textFile": "story28/story28_gr.txt?v=1",
    "text": "Όταν ο Δράκος εξαφανίζεται, ο Ριλάκης και οι φίλοι του λύνουν μαγικά αινίγματα, ακολουθούν μυστηριώδη ίχνη και ενώνουν τις δυνάμεις τους για να σώσουν τον τραυματισμένο φίλο τους."
  }
};
storyImages[28] = [
  {
    "after": 2,
    "src": "story28/panels/s28p01.webp"
  },
  {
    "after": 7,
    "src": "story28/panels/s28p02.webp"
  },
  {
    "after": 9,
    "src": "story28/panels/s28p03.webp"
  },
  {
    "after": 11,
    "src": "story28/panels/s28p04.webp"
  },
  {
    "after": 15,
    "src": "story28/panels/s28p05.webp"
  },
  {
    "after": 19,
    "src": "story28/panels/s28p06.webp"
  },
  {
    "after": 23,
    "src": "story28/panels/s28p07.webp"
  },
  {
    "after": 31,
    "src": "story28/panels/s28p08.webp"
  },
  {
    "after": 34,
    "src": "story28/panels/s28p09.webp"
  },
  {
    "after": 38,
    "src": "story28/panels/s28p10.webp"
  },
  {
    "after": 39,
    "src": "story28/panels/s28p11.webp"
  },
  {
    "after": 42,
    "src": "story28/panels/s28p12.webp"
  },
  {
    "after": 45,
    "src": "story28/panels/s28p13.webp"
  },
  {
    "after": 46,
    "src": "story28/panels/s28p14.webp"
  },
  {
    "after": 49,
    "src": "story28/panels/s28p15.webp"
  },
  {
    "after": 50,
    "src": "story28/panels/s28p16.webp"
  },
  {
    "after": 52,
    "src": "story28/panels/s28p17.webp"
  },
  {
    "after": 55,
    "src": "story28/panels/s28p18.webp"
  },
  {
    "after": 57,
    "src": "story28/panels/s28p19.webp"
  },
  {
    "after": 60,
    "src": "story28/panels/s28p20.webp"
  },
  {
    "after": 64,
    "src": "story28/panels/s28p21.webp"
  },
  {
    "after": 67,
    "src": "story28/panels/s28p22.webp"
  },
  {
    "after": 72,
    "src": "story28/panels/s28p23.webp"
  },
  {
    "after": 77,
    "src": "story28/panels/s28p24.webp"
  },
  {
    "after": 80,
    "src": "story28/panels/s28p25.webp"
  },
  {
    "after": 83,
    "src": "story28/panels/s28p26.webp"
  },
  {
    "after": 84,
    "src": "story28/panels/s28p27.webp"
  },
  {
    "after": 85,
    "src": "story28/panels/s28p28.webp"
  },
  {
    "after": 88,
    "src": "story28/panels/s28p29.webp"
  },
  {
    "after": 89,
    "src": "story28/panels/s28p30.webp"
  }
];
storyCardTextGr[28] = storyText[28].gr.text;

// Story 29 — The Costume Festival
audioFiles[29] = {"en": "story29/story29_en.mp3?v=1", "gr": "story29/story29_gr.aac?v=1"};
storyText[29] = {
  "en": {
    "title": "The Costume Festival",
    "textFile": "story29/story29_en.txt?v=1",
    "text": "A costume festival brings music, wrestling, games and a hilarious contest. Can Rillas and Dakis win without dressing up?"
  },
  "gr": {
    "title": "Το Φεστιβάλ Μεταμφιέσεων",
    "textFile": "story29/story29_gr.txt?v=1",
    "text": "Ένα φεστιβάλ μεταμφιέσεων φέρνει μουσική, πάλη, παιχνίδια και έναν ξεκαρδιστικό διαγωνισμό. Μπορούν ο Ρίλλας και ο Δάκης να κερδίσουν χωρίς να μεταμφιεστούν;"
  }
};
storyImages[29] = [
  {
    "after": 1,
    "src": "story29/panels/s29p01.webp"
  },
  {
    "after": 2,
    "src": "story29/panels/s29p02.webp"
  },
  {
    "after": 3,
    "src": "story29/panels/s29p03.webp"
  },
  {
    "after": 5,
    "src": "story29/panels/s29p04.webp"
  },
  {
    "after": 6,
    "src": "story29/panels/s29p05.webp"
  },
  {
    "after": 7,
    "src": "story29/panels/s29p06.webp"
  },
  {
    "after": 8,
    "src": "story29/panels/s29p07.webp"
  },
  {
    "after": 9,
    "src": "story29/panels/s29p08.webp"
  },
  {
    "after": 11,
    "src": "story29/panels/s29p09.webp"
  },
  {
    "after": 12,
    "src": "story29/panels/s29p10.webp"
  },
  {
    "after": 12,
    "src": "story29/panels/s29p11.webp"
  },
  {
    "after": 14,
    "src": "story29/panels/s29p12.webp"
  },
  {
    "after": 14,
    "src": "story29/panels/s29p13.webp"
  },
  {
    "after": 15,
    "src": "story29/panels/s29p14.webp"
  },
  {
    "after": 16,
    "src": "story29/panels/s29p15.webp"
  },
  {
    "after": 16,
    "src": "story29/panels/s29p16.webp"
  },
  {
    "after": 17,
    "src": "story29/panels/s29p17.webp"
  },
  {
    "after": 18,
    "src": "story29/panels/s29p18.webp"
  },
  {
    "after": 19,
    "src": "story29/panels/s29p19.webp"
  },
  {
    "after": 19,
    "src": "story29/panels/s29p20.webp"
  },
  {
    "after": 22,
    "src": "story29/panels/s29p21.webp"
  },
  {
    "after": 23,
    "src": "story29/panels/s29p22.webp"
  },
  {
    "after": 25,
    "src": "story29/panels/s29p23.webp"
  },
  {
    "after": 26,
    "src": "story29/panels/s29p24.webp"
  },
  {
    "after": 27,
    "src": "story29/panels/s29p25.webp"
  },
  {
    "after": 28,
    "src": "story29/panels/s29p26.webp"
  },
  {
    "after": 29,
    "src": "story29/panels/s29p27.webp"
  },
  {
    "after": 30,
    "src": "story29/panels/s29p28.webp"
  },
  {
    "after": 33,
    "src": "story29/panels/s29p29.webp"
  }
];
storyCardTextGr[29] = storyText[29].gr.text;

// Story 30 — Lost in Limassol
audioFiles[30] = {"en": "story30/story30_en.mp3?v=1", "gr": "story30/story30_gr.aac?v=1"};
storyText[30] = {
  "en": {
    "title": "Lost in Limassol",
    "textFile": "story30/story30_en.txt?v=1",
    "text": "Rillas sets off to visit his friends but gets lost in Limassol. Can Aristotelis and Theotokis find him and bring him safely home?"
  },
  "gr": {
    "title": "Χαμένος στη Λεμεσό",
    "textFile": "story30/story30_gr.txt?v=1",
    "text": "Ο Ρίλλας ξεκινά να επισκεφτεί τους φίλους του, αλλά χάνεται στη Λεμεσό. Θα καταφέρουν ο Αριστοτέλης και ο Θεοτόκης να τον βρουν και να τον φέρουν με ασφάλεια στο σπίτι;"
  }
};
storyImages[30] = [
  {
    "after": 2,
    "src": "story30/panels/s30p01.webp"
  },
  {
    "after": 3,
    "src": "story30/panels/s30p02.webp"
  },
  {
    "after": 8,
    "src": "story30/panels/s30p03.webp"
  },
  {
    "after": 9,
    "src": "story30/panels/s30p04.webp"
  },
  {
    "after": 11,
    "src": "story30/panels/s30p05.webp"
  },
  {
    "after": 12,
    "src": "story30/panels/s30p06.webp"
  },
  {
    "after": 13,
    "src": "story30/panels/s30p07.webp"
  },
  {
    "after": 14,
    "src": "story30/panels/s30p08.webp"
  },
  {
    "after": 16,
    "src": "story30/panels/s30p09.webp"
  },
  {
    "after": 22,
    "src": "story30/panels/s30p10.webp"
  },
  {
    "after": 23,
    "src": "story30/panels/s30p11.webp"
  },
  {
    "after": 24,
    "src": "story30/panels/s30p12.webp"
  },
  {
    "after": 25,
    "src": "story30/panels/s30p13.webp"
  },
  {
    "after": 28,
    "src": "story30/panels/s30p14.webp"
  },
  {
    "after": 33,
    "src": "story30/panels/s30p15.webp"
  },
  {
    "after": 34,
    "src": "story30/panels/s30p16.webp"
  },
  {
    "after": 35,
    "src": "story30/panels/s30p17.webp"
  },
  {
    "after": 38,
    "src": "story30/panels/s30p18.webp"
  },
  {
    "after": 39,
    "src": "story30/panels/s30p19.webp"
  },
  {
    "after": 46,
    "src": "story30/panels/s30p20.webp"
  },
  {
    "after": 47,
    "src": "story30/panels/s30p21.webp"
  },
  {
    "after": 51,
    "src": "story30/panels/s30p22.webp"
  },
  {
    "after": 55,
    "src": "story30/panels/s30p23.webp"
  },
  {
    "after": 56,
    "src": "story30/panels/s30p24.webp"
  },
  {
    "after": 59,
    "src": "story30/panels/s30p25.webp"
  },
  {
    "after": 61,
    "src": "story30/panels/s30p26.webp"
  },
  {
    "after": 62,
    "src": "story30/panels/s30p27.webp"
  },
  {
    "after": 65,
    "src": "story30/panels/s30p28.webp"
  },
  {
    "after": 67,
    "src": "story30/panels/s30p29.webp"
  },
  {
    "after": 77,
    "src": "story30/panels/s30p30.webp"
  },
  {
    "after": 80,
    "src": "story30/panels/s30p31.webp"
  },
  {
    "after": 81,
    "src": "story30/panels/s30p32.webp"
  },
  {
    "after": 82,
    "src": "story30/panels/s30p33.webp"
  }
];
storyCardTextGr[30] = storyText[30].gr.text;

// Story 31 — The Great Banana Contest
characters.push(...[{"id": 21, "name": "King Kong", "role": "Gorilla — The Strongest Rival", "file": "characters/portraits-20261218/king-kong.webp", "unlocked": true, "desc": "A huge black gorilla who first crossed paths with the boys in Story 4. Proud of his strength and very fond of bananas, he challenges Rillas to a contest and learns that sharing makes everyone a winner."}, {"id": 22, "name": "Old Evripidis", "role": "Gorilla — The Wise Judge", "file": "characters/portraits-20261218/old-euripidis.webp", "unlocked": true, "desc": "A wise elderly gorilla with a white beard and a wooden walking stick. He judges the Great Banana Contest and helps Rillas and King Kong learn to share."}]);
Object.assign(characterTextGr, {"21": {"name": "Βασιλιάς Κονγκ", "role": "Γορίλλας — Ο Δυνατός Αντίπαλος", "desc": "Ένας τεράστιος μαύρος γορίλλας που συνάντησε πρώτη φορά τα παιδιά στην Ιστορία 4. Περήφανος για τη δύναμή του και λάτρης της μπανάνας, προκαλεί τον Ρίλλα σε διαγωνισμό και μαθαίνει την αξία του μοιράσματος."}, "22": {"name": "Γέροντας Ευριπίδης", "role": "Γορίλλας — Ο Σοφός Κριτής", "desc": "Ένας σοφός ηλικιωμένος γορίλλας με άσπρη γενειάδα και ξύλινο μπαστούνι. Κρίνει τον μεγάλο διαγωνισμό και βοηθά τον Ρίλλα και τον Βασιλιά Κονγκ να μάθουν να μοιράζονται."}});
audioFiles[31] = {"en": "story31/story31_en.mp3?v=1", "gr": "story31/story31_gr.aac?v=1"};
storyText[31] = {
  "en": {
    "title": "The Great Banana Contest",
    "textFile": "story31/story31_en.txt?v=1",
    "text": "Rillas and King Kong compete for a huge bunch of bananas. Can speed, strength or brains settle their quarrel, or will they learn to share?"
  },
  "gr": {
    "title": "Ο Μεγάλος Διαγωνισμός για τις Μπανάνες",
    "textFile": "story31/story31_gr.txt?v=1",
    "text": "Ο Ρίλλας και ο Βασιλιάς Κονγκ διαγωνίζονται για ένα τεράστιο τσαμπί μπανάνες. Θα λύσουν τη διαφωνία τους με ταχύτητα, δύναμη και εξυπνάδα ή θα μάθουν να μοιράζονται;"
  }
};
storyImages[31] = [
  {
    "after": 2,
    "src": "story31/panels/s31p01.webp"
  },
  {
    "after": 3,
    "src": "story31/panels/s31p02.webp"
  },
  {
    "after": 4,
    "src": "story31/panels/s31p03.webp"
  },
  {
    "after": 5,
    "src": "story31/panels/s31p04.webp"
  },
  {
    "after": 7,
    "src": "story31/panels/s31p05.webp"
  },
  {
    "after": 10,
    "src": "story31/panels/s31p06.webp"
  },
  {
    "after": 13,
    "src": "story31/panels/s31p07.webp"
  },
  {
    "after": 17,
    "src": "story31/panels/s31p08.webp"
  },
  {
    "after": 18,
    "src": "story31/panels/s31p09.webp"
  },
  {
    "after": 23,
    "src": "story31/panels/s31p10.webp"
  },
  {
    "after": 25,
    "src": "story31/panels/s31p11.webp"
  },
  {
    "after": 26,
    "src": "story31/panels/s31p12.webp"
  },
  {
    "after": 27,
    "src": "story31/panels/s31p13.webp"
  },
  {
    "after": 29,
    "src": "story31/panels/s31p14.webp"
  },
  {
    "after": 33,
    "src": "story31/panels/s31p15.webp"
  },
  {
    "after": 38,
    "src": "story31/panels/s31p16.webp"
  },
  {
    "after": 40,
    "src": "story31/panels/s31p17.webp"
  },
  {
    "after": 41,
    "src": "story31/panels/s31p18.webp"
  },
  {
    "after": 42,
    "src": "story31/panels/s31p19.webp"
  },
  {
    "after": 43,
    "src": "story31/panels/s31p20.webp"
  },
  {
    "after": 49,
    "src": "story31/panels/s31p21.webp"
  },
  {
    "after": 49,
    "src": "story31/panels/s31p22.webp"
  },
  {
    "after": 50,
    "src": "story31/panels/s31p23.webp"
  },
  {
    "after": 51,
    "src": "story31/panels/s31p24.webp"
  },
  {
    "after": 54,
    "src": "story31/panels/s31p25.webp"
  },
  {
    "after": 56,
    "src": "story31/panels/s31p26.webp"
  },
  {
    "after": 58,
    "src": "story31/panels/s31p27.webp"
  },
  {
    "after": 60,
    "src": "story31/panels/s31p28.webp"
  },
  {
    "after": 65,
    "src": "story31/panels/s31p29.webp"
  },
  {
    "after": 66,
    "src": "story31/panels/s31p30.webp"
  },
  {
    "after": 72,
    "src": "story31/panels/s31p31.webp"
  },
  {
    "after": 79,
    "src": "story31/panels/s31p32.webp"
  },
  {
    "after": 80,
    "src": "story31/panels/s31p33.webp"
  },
  {
    "after": 84,
    "src": "story31/panels/s31p34.webp"
  },
  {
    "after": 85,
    "src": "story31/panels/s31p35.webp"
  },
  {
    "after": 86,
    "src": "story31/panels/s31p36.webp"
  },
  {
    "after": 89,
    "src": "story31/panels/s31p37.webp"
  },
  {
    "after": 90,
    "src": "story31/panels/s31p38.webp"
  },
  {
    "after": 91,
    "src": "story31/panels/s31p39.webp"
  },
  {
    "after": 92,
    "src": "story31/panels/s31p40.webp"
  }
];
storyCardTextGr[31] = storyText[31].gr.text;

// Story 32 — The Fish of the Jungle
audioFiles[32] = {"en": "story32/story32_en.mp3?v=1", "gr": "story32/story32_gr.aac?v=1"};
storyText[32] = {
  "en": {
    "title": "The Fish of the Jungle",
    "textFile": "story32/story32_en.txt?v=1",
    "text": "A quiet fishing trip with Rilaki turns into a wild ride when a giant fish pulls Theotokis across the jungle lake. Can his friends bring him safely ashore?"
  },
  "gr": {
    "title": "Το Ψάρι της Ζούγκλας",
    "textFile": "story32/story32_gr.txt?v=1",
    "text": "Ένα ήσυχο ψάρεμα με τον Ριλάκη γίνεται τρελή περιπέτεια όταν ένα τεράστιο ψάρι παρασύρει τον Θεοτόκη στη λίμνη της ζούγκλας. Θα καταφέρουν οι φίλοι του να τον φέρουν με ασφάλεια στη στεριά;"
  }
};
storyImages[32] = [
  {
    "after": 2,
    "src": "story32/panels/s32p01.webp"
  },
  {
    "after": 6,
    "src": "story32/panels/s32p02.webp"
  },
  {
    "after": 9,
    "src": "story32/panels/s32p03.webp"
  },
  {
    "after": 14,
    "src": "story32/panels/s32p04.webp"
  },
  {
    "after": 16,
    "src": "story32/panels/s32p05.webp"
  },
  {
    "after": 20,
    "src": "story32/panels/s32p06.webp"
  },
  {
    "after": 24,
    "src": "story32/panels/s32p07.webp"
  },
  {
    "after": 26,
    "src": "story32/panels/s32p08.webp"
  },
  {
    "after": 27,
    "src": "story32/panels/s32p09.webp"
  },
  {
    "after": 32,
    "src": "story32/panels/s32p10.webp"
  },
  {
    "after": 38,
    "src": "story32/panels/s32p11.webp"
  },
  {
    "after": 39,
    "src": "story32/panels/s32p12.webp"
  },
  {
    "after": 41,
    "src": "story32/panels/s32p13.webp"
  },
  {
    "after": 43,
    "src": "story32/panels/s32p14.webp"
  },
  {
    "after": 44,
    "src": "story32/panels/s32p15.webp"
  },
  {
    "after": 48,
    "src": "story32/panels/s32p16.webp"
  },
  {
    "after": 53,
    "src": "story32/panels/s32p17.webp"
  },
  {
    "after": 54,
    "src": "story32/panels/s32p18.webp"
  },
  {
    "after": 56,
    "src": "story32/panels/s32p19.webp"
  },
  {
    "after": 60,
    "src": "story32/panels/s32p20.webp"
  },
  {
    "after": 62,
    "src": "story32/panels/s32p21.webp"
  },
  {
    "after": 64,
    "src": "story32/panels/s32p22.webp"
  },
  {
    "after": 67,
    "src": "story32/panels/s32p23.webp"
  },
  {
    "after": 68,
    "src": "story32/panels/s32p24.webp"
  },
  {
    "after": 70,
    "src": "story32/panels/s32p25.webp"
  },
  {
    "after": 71,
    "src": "story32/panels/s32p26.webp"
  },
  {
    "after": 73,
    "src": "story32/panels/s32p27.webp"
  }
];
storyCardTextGr[32] = storyText[32].gr.text;

// Story 33 — The Missing Bride
audioFiles[33] = {"en": "story33/story33_en.mp3?v=1", "gr": "story33/story33_gr.aac?v=1"};
storyText[33] = {
  "en": {
    "title": "The Missing Bride",
    "textFile": "story33/story33_en.txt?v=1",
    "text": "Everyone travels to Aphrodite for Arxigeas and Arxigeena's wedding, but the bride never arrives. Can the boys find her spaceship and save the big day?"
  },
  "gr": {
    "title": "Η Νύφη που Χάθηκε",
    "textFile": "story33/story33_gr.txt?v=1",
    "text": "Όλοι ταξιδεύουν στην Αφροδίτη για τον γάμο του Αρχηγέα και της Αρχηγένας, αλλά η νύφη δεν φτάνει ποτέ. Θα βρουν τα αγόρια το διαστημόπλοιό της και θα σώσουν τη μεγάλη μέρα;"
  }
};
storyImages[33] = [
  {
    "after": 2,
    "src": "story33/panels/s33p01.webp"
  },
  {
    "after": 7,
    "src": "story33/panels/s33p02.webp"
  },
  {
    "after": 15,
    "src": "story33/panels/s33p03.webp"
  },
  {
    "after": 20,
    "src": "story33/panels/s33p04.webp"
  },
  {
    "after": 21,
    "src": "story33/panels/s33p05.webp"
  },
  {
    "after": 22,
    "src": "story33/panels/s33p06.webp"
  },
  {
    "after": 24,
    "src": "story33/panels/s33p07.webp"
  },
  {
    "after": 26,
    "src": "story33/panels/s33p08.webp"
  },
  {
    "after": 30,
    "src": "story33/panels/s33p09.webp"
  },
  {
    "after": 31,
    "src": "story33/panels/s33p10.webp"
  },
  {
    "after": 33,
    "src": "story33/panels/s33p11.webp"
  },
  {
    "after": 35,
    "src": "story33/panels/s33p12.webp"
  },
  {
    "after": 39,
    "src": "story33/panels/s33p13.webp"
  },
  {
    "after": 40,
    "src": "story33/panels/s33p14.webp"
  },
  {
    "after": 44,
    "src": "story33/panels/s33p15.webp"
  },
  {
    "after": 46,
    "src": "story33/panels/s33p16.webp"
  },
  {
    "after": 50,
    "src": "story33/panels/s33p17.webp"
  },
  {
    "after": 52,
    "src": "story33/panels/s33p18.webp"
  },
  {
    "after": 53,
    "src": "story33/panels/s33p19.webp"
  },
  {
    "after": 58,
    "src": "story33/panels/s33p20.webp"
  },
  {
    "after": 59,
    "src": "story33/panels/s33p21.webp"
  },
  {
    "after": 63,
    "src": "story33/panels/s33p22.webp"
  },
  {
    "after": 68,
    "src": "story33/panels/s33p23.webp"
  },
  {
    "after": 70,
    "src": "story33/panels/s33p24.webp"
  },
  {
    "after": 72,
    "src": "story33/panels/s33p25.webp"
  },
  {
    "after": 72,
    "src": "story33/panels/s33p26.webp"
  },
  {
    "after": 79,
    "src": "story33/panels/s33p27.webp"
  },
  {
    "after": 82,
    "src": "story33/panels/s33p28.webp"
  }
];
storyCardTextGr[33] = storyText[33].gr.text;

// Story 34 — The Banana Thief
audioFiles[34] = {"en": "story34/story34_en.mp3?v=1", "gr": "story34/story34_gr.aac?v=1"};
storyText[34] = {
  "en": {
    "title": "The Banana Thief",
    "textFile": "story34/story34_en.txt?v=1",
    "text": "Rillas and Rilaki's bananas have vanished! Detectives Theotokis and Aristotelis follow the clues through the jungle and discover a thief with an unexpected story."
  },
  "gr": {
    "title": "Ο Κλέφτης των Μπανανών",
    "textFile": "story34/story34_gr.txt?v=1",
    "text": "Οι μπανάνες του Ρίλλα και του Ριλάκη εξαφανίστηκαν! Οι ντετέκτιβ Θεοτόκης και Αριστοτέλης ακολουθούν τα ίχνη στη ζούγκλα και ανακαλύπτουν έναν κλέφτη με μια απρόσμενη ιστορία."
  }
};
storyImages[34] = [
  {
    "after": 1,
    "src": "story34/panels/s34p01.webp"
  },
  {
    "after": 3,
    "src": "story34/panels/s34p02.webp"
  },
  {
    "after": 4,
    "src": "story34/panels/s34p03.webp"
  },
  {
    "after": 9,
    "src": "story34/panels/s34p04.webp"
  },
  {
    "after": 12,
    "src": "story34/panels/s34p05.webp"
  },
  {
    "after": 15,
    "src": "story34/panels/s34p06.webp"
  },
  {
    "after": 16,
    "src": "story34/panels/s34p07.webp"
  },
  {
    "after": 19,
    "src": "story34/panels/s34p08.webp"
  },
  {
    "after": 20,
    "src": "story34/panels/s34p09.webp"
  },
  {
    "after": 23,
    "src": "story34/panels/s34p10.webp"
  },
  {
    "after": 25,
    "src": "story34/panels/s34p11.webp"
  },
  {
    "after": 26,
    "src": "story34/panels/s34p12.webp"
  },
  {
    "after": 29,
    "src": "story34/panels/s34p13.webp"
  },
  {
    "after": 31,
    "src": "story34/panels/s34p14.webp"
  },
  {
    "after": 34,
    "src": "story34/panels/s34p15.webp"
  },
  {
    "after": 37,
    "src": "story34/panels/s34p16.webp"
  },
  {
    "after": 39,
    "src": "story34/panels/s34p17.webp"
  },
  {
    "after": 46,
    "src": "story34/panels/s34p18.webp"
  },
  {
    "after": 47,
    "src": "story34/panels/s34p19.webp"
  },
  {
    "after": 48,
    "src": "story34/panels/s34p20.webp"
  },
  {
    "after": 55,
    "src": "story34/panels/s34p21.webp"
  },
  {
    "after": 60,
    "src": "story34/panels/s34p22.webp"
  },
  {
    "after": 62,
    "src": "story34/panels/s34p23.webp"
  },
  {
    "after": 69,
    "src": "story34/panels/s34p24.webp"
  },
  {
    "after": 70,
    "src": "story34/panels/s34p25.webp"
  },
  {
    "after": 73,
    "src": "story34/panels/s34p26.webp"
  },
  {
    "after": 75,
    "src": "story34/panels/s34p27.webp"
  }
];
storyCardTextGr[34] = storyText[34].gr.text;

// Story 35 — The Law of the Duel
audioFiles[35] = {"en": "story35/story35_en.mp3?v=1", "gr": "story35/story35_gr.aac?v=1"};
storyText[35] = {
  "en": {
    "title": "The Law of the Duel",
    "textFile": "story35/story35_en.txt?v=1",
    "text": "Kakeas has captured Planet 650 and Arxigeena! Theotokis discovers an ancient law that gives Arxigeas one chance to save them: a duel against the biggest villain in the universe."
  },
  "gr": {
    "title": "Ο Νόμος της Μονομαχίας",
    "textFile": "story35/story35_gr.txt?v=1",
    "text": "Ο Κακέας αιχμαλώτισε τον Πλανήτη 650 και την Αρχηγένα! Ο Θεοτόκης ανακαλύπτει έναν αρχαίο νόμο που δίνει στον Αρχηγέα μια ευκαιρία να τους σώσει: μια μονομαχία με τον μεγαλύτερο κακό του σύμπαντος."
  }
};
storyImages[35] = [
  {
    "after": 4,
    "src": "story35/panels/s35p01.webp"
  },
  {
    "after": 4,
    "src": "story35/panels/s35p02.webp"
  },
  {
    "after": 6,
    "src": "story35/panels/s35p03.webp"
  },
  {
    "after": 7,
    "src": "story35/panels/s35p04.webp"
  },
  {
    "after": 19,
    "src": "story35/panels/s35p05.webp"
  },
  {
    "after": 21,
    "src": "story35/panels/s35p06.webp"
  },
  {
    "after": 22,
    "src": "story35/panels/s35p07.webp"
  },
  {
    "after": 31,
    "src": "story35/panels/s35p08.webp"
  },
  {
    "after": 33,
    "src": "story35/panels/s35p09.webp"
  },
  {
    "after": 39,
    "src": "story35/panels/s35p10.webp"
  },
  {
    "after": 40,
    "src": "story35/panels/s35p11.webp"
  },
  {
    "after": 45,
    "src": "story35/panels/s35p12.webp"
  },
  {
    "after": 49,
    "src": "story35/panels/s35p13.webp"
  },
  {
    "after": 54,
    "src": "story35/panels/s35p14.webp"
  },
  {
    "after": 55,
    "src": "story35/panels/s35p15.webp"
  },
  {
    "after": 60,
    "src": "story35/panels/s35p16.webp"
  },
  {
    "after": 63,
    "src": "story35/panels/s35p17.webp"
  },
  {
    "after": 68,
    "src": "story35/panels/s35p18.webp"
  },
  {
    "after": 69,
    "src": "story35/panels/s35p19.webp"
  },
  {
    "after": 70,
    "src": "story35/panels/s35p20.webp"
  },
  {
    "after": 73,
    "src": "story35/panels/s35p21.webp"
  },
  {
    "after": 75,
    "src": "story35/panels/s35p22.webp"
  },
  {
    "after": 78,
    "src": "story35/panels/s35p23.webp"
  },
  {
    "after": 79,
    "src": "story35/panels/s35p24.webp"
  },
  {
    "after": 81,
    "src": "story35/panels/s35p25.webp"
  },
  {
    "after": 85,
    "src": "story35/panels/s35p26.webp"
  },
  {
    "after": 89,
    "src": "story35/panels/s35p27.webp"
  },
  {
    "after": 90,
    "src": "story35/panels/s35p28.webp"
  },
  {
    "after": 93,
    "src": "story35/panels/s35p29.webp"
  }
];
storyCardTextGr[35] = storyText[35].gr.text;

// Story 36 — The Twins Are Coming!
audioFiles[36] = {"en":"story36/story36_en.mp3?v=1","gr":"story36/story36_gr.aac?v=1"};
storyText[36] = {
  "en": {
    "title": "The Twins Are Coming!",
    "textFile": "story36/story36_en.txt?v=1",
    "text": "Arxigeas and Arxigeena are expecting twin boys! When his spaceship is stolen just as the babies arrive, can the nervous dad get home in time?"
  },
  "gr": {
    "title": "Έρχονται τα Δίδυμα!",
    "textFile": "story36/story36_gr.txt?v=1",
    "text": "Ο Αρχηγέας και η Αρχηγένα περιμένουν δίδυμα αγοράκια! Όταν του κλέβουν το διαστημόπλοιο την ώρα που έρχονται τα μωρά, θα προλάβει ο αγχωμένος μπαμπάς να γυρίσει σπίτι;"
  }
};
storyImages[36] = [
  {
    "after": 2,
    "src": "story36/panels/s36p01.webp"
  },
  {
    "after": 12,
    "src": "story36/panels/s36p02.webp"
  },
  {
    "after": 15,
    "src": "story36/panels/s36p03.webp"
  },
  {
    "after": 21,
    "src": "story36/panels/s36p04.webp"
  },
  {
    "after": 22,
    "src": "story36/panels/s36p05.webp"
  },
  {
    "after": 26,
    "src": "story36/panels/s36p06.webp"
  },
  {
    "after": 32,
    "src": "story36/panels/s36p07.webp"
  },
  {
    "after": 33,
    "src": "story36/panels/s36p08.webp"
  },
  {
    "after": 34,
    "src": "story36/panels/s36p09.webp"
  },
  {
    "after": 39,
    "src": "story36/panels/s36p10.webp"
  },
  {
    "after": 43,
    "src": "story36/panels/s36p11.webp"
  },
  {
    "after": 53,
    "src": "story36/panels/s36p12.webp"
  },
  {
    "after": 54,
    "src": "story36/panels/s36p13.webp"
  },
  {
    "after": 57,
    "src": "story36/panels/s36p14.webp"
  },
  {
    "after": 59,
    "src": "story36/panels/s36p15.webp"
  },
  {
    "after": 59,
    "src": "story36/panels/s36p16.webp"
  },
  {
    "after": 60,
    "src": "story36/panels/s36p17.webp"
  },
  {
    "after": 63,
    "src": "story36/panels/s36p18.webp"
  },
  {
    "after": 65,
    "src": "story36/panels/s36p19.webp"
  },
  {
    "after": 68,
    "src": "story36/panels/s36p20.webp"
  },
  {
    "after": 71,
    "src": "story36/panels/s36p21.webp"
  },
  {
    "after": 73,
    "src": "story36/panels/s36p22.webp"
  },
  {
    "after": 75,
    "src": "story36/panels/s36p23.webp"
  },
  {
    "after": 76,
    "src": "story36/panels/s36p24.webp"
  },
  {
    "after": 78,
    "src": "story36/panels/s36p25.webp"
  },
  {
    "after": 82,
    "src": "story36/panels/s36p26.webp"
  },
  {
    "after": 83,
    "src": "story36/panels/s36p27.webp"
  }
];
storyCardTextGr[36] = storyText[36].gr.text;

// Story 37 — Rillas Goes to Africa!
audioFiles[37] = {"en":"story37/story37_en.mp3?v=1","gr":"story37/story37_gr.aac?v=1"};
storyText[37] = {
  "en": {
    "title": "Rillas Goes to Africa!",
    "textFile": "story37/story37_en.txt?v=1",
    "text": "The boys take Rillas to Africa to meet his gorilla relatives. A ridiculous disguise, an airplane mix-up and a wild safari lead him to discover there is no place like home."
  },
  "gr": {
    "title": "Ο Ρίλλας πάει στην Αφρική!",
    "textFile": "story37/story37_gr.txt?v=1",
    "text": "Τα παιδιά παίρνουν τον Ρίλλα στην Αφρική για να γνωρίσει τους συγγενείς του. Μια αστεία μεταμφίεση, μια αναστάτωση στο αεροπλάνο και ένα ξέφρενο σαφάρι τον βοηθούν να ανακαλύψει πως σαν το σπίτι του δεν έχει."
  }
};
storyImages[37] = [
  {
    "after": 4,
    "src": "story37/panels/s37p01.webp"
  },
  {
    "after": 13,
    "src": "story37/panels/s37p02.webp"
  },
  {
    "after": 20,
    "src": "story37/panels/s37p03.webp"
  },
  {
    "after": 25,
    "src": "story37/panels/s37p04.webp"
  },
  {
    "after": 31,
    "src": "story37/panels/s37p05.webp"
  },
  {
    "after": 35,
    "src": "story37/panels/s37p06.webp"
  },
  {
    "after": 42,
    "src": "story37/panels/s37p07.webp"
  },
  {
    "after": 43,
    "src": "story37/panels/s37p08.webp"
  },
  {
    "after": 49,
    "src": "story37/panels/s37p09.webp"
  },
  {
    "after": 54,
    "src": "story37/panels/s37p10.webp"
  },
  {
    "after": 57,
    "src": "story37/panels/s37p11.webp"
  },
  {
    "after": 59,
    "src": "story37/panels/s37p12.webp"
  },
  {
    "after": 60,
    "src": "story37/panels/s37p13.webp"
  },
  {
    "after": 62,
    "src": "story37/panels/s37p14.webp"
  },
  {
    "after": 64,
    "src": "story37/panels/s37p15.webp"
  },
  {
    "after": 68,
    "src": "story37/panels/s37p16.webp"
  },
  {
    "after": 71,
    "src": "story37/panels/s37p17.webp"
  },
  {
    "after": 73,
    "src": "story37/panels/s37p18.webp"
  },
  {
    "after": 77,
    "src": "story37/panels/s37p19.webp"
  },
  {
    "after": 78,
    "src": "story37/panels/s37p20.webp"
  },
  {
    "after": 91,
    "src": "story37/panels/s37p21.webp"
  },
  {
    "after": 95,
    "src": "story37/panels/s37p22.webp"
  },
  {
    "after": 101,
    "src": "story37/panels/s37p23.webp"
  },
  {
    "after": 104,
    "src": "story37/panels/s37p24.webp"
  },
  {
    "after": 112,
    "src": "story37/panels/s37p25.webp"
  },
  {
    "after": 114,
    "src": "story37/panels/s37p26.webp"
  },
  {
    "after": 115,
    "src": "story37/panels/s37p27.webp"
  }
];
storyCardTextGr[37] = storyText[37].gr.text;

// Story 38 — The Diamonds of Aphrodite
audioFiles[38] = {"en":"story38/story38_en.mp3?v=1","gr":"story38/story38_gr.aac?v=1"};
storyText[38] = {
  "en": {
    "title": "The Diamonds of Aphrodite",
    "textFile": "story38/story38_en.txt?v=1",
    "text": "Kakeas kidnaps Arxigeas and demands every diamond on Aphrodite. Theotokis discovers a magical recipe, and the whole village joins a dazzling plan to bring their friend home."
  },
  "gr": {
    "title": "Τα Διαμάντια της Αφροδίτης",
    "textFile": "story38/story38_gr.txt?v=1",
    "text": "Ο Κακέας απάγει τον Αρχηγέα και απαιτεί όλα τα διαμάντια της Αφροδίτης. Ο Θεοτόκης ανακαλύπτει μια μαγική συνταγή και όλο το χωριό βοηθά σε ένα λαμπερό σχέδιο για να φέρουν τον φίλο τους πίσω."
  }
};
storyImages[38] = [
  {
    "after": 4,
    "src": "story38/panels/s38p01.webp"
  },
  {
    "after": 5,
    "src": "story38/panels/s38p02.webp"
  },
  {
    "after": 8,
    "src": "story38/panels/s38p03.webp"
  },
  {
    "after": 11,
    "src": "story38/panels/s38p04.webp"
  },
  {
    "after": 14,
    "src": "story38/panels/s38p05.webp"
  },
  {
    "after": 20,
    "src": "story38/panels/s38p06.webp"
  },
  {
    "after": 22,
    "src": "story38/panels/s38p07.webp"
  },
  {
    "after": 28,
    "src": "story38/panels/s38p08.webp"
  },
  {
    "after": 32,
    "src": "story38/panels/s38p09.webp"
  },
  {
    "after": 44,
    "src": "story38/panels/s38p10.webp"
  },
  {
    "after": 48,
    "src": "story38/panels/s38p11.webp"
  },
  {
    "after": 52,
    "src": "story38/panels/s38p12.webp"
  },
  {
    "after": 54,
    "src": "story38/panels/s38p13.webp"
  },
  {
    "after": 59,
    "src": "story38/panels/s38p14.webp"
  },
  {
    "after": 61,
    "src": "story38/panels/s38p15.webp"
  },
  {
    "after": 62,
    "src": "story38/panels/s38p16.webp"
  },
  {
    "after": 65,
    "src": "story38/panels/s38p17.webp"
  },
  {
    "after": 68,
    "src": "story38/panels/s38p18.webp"
  },
  {
    "after": 69,
    "src": "story38/panels/s38p19.webp"
  },
  {
    "after": 70,
    "src": "story38/panels/s38p20.webp"
  },
  {
    "after": 79,
    "src": "story38/panels/s38p21.webp"
  },
  {
    "after": 80,
    "src": "story38/panels/s38p22.webp"
  },
  {
    "after": 92,
    "src": "story38/panels/s38p23.webp"
  },
  {
    "after": 100,
    "src": "story38/panels/s38p24.webp"
  }
];
storyCardTextGr[38] = storyText[38].gr.text;

// Story 39 — The Birthday Riddles
audioFiles[39] = {"en":"story39/story39_en.mp3?v=1","gr":"story39/story39_gr.aac?v=1"};
storyText[39] = {
  "en": {
    "title": "The Birthday Riddles",
    "textFile": "story39/story39_en.txt?v=1",
    "text": "Theotokis thinks everyone has forgotten his birthday. A mysterious box sends him on a trail of riddles, daring challenges and hidden doors, while his friends prepare the biggest surprise of all."
  },
  "gr": {
    "title": "Οι Γρίφοι των Γενεθλίων",
    "textFile": "story39/story39_gr.txt?v=1",
    "text": "Ο Θεοτόκης νομίζει πως όλοι ξέχασαν τα γενέθλιά του. Ένα μυστηριώδες κουτί τον οδηγεί σε γρίφους, δύσκολες δοκιμασίες και κρυφές πόρτες, ενώ οι φίλοι του ετοιμάζουν τη μεγαλύτερη έκπληξη."
  }
};
storyImages[39] = [
  {
    "after": 2,
    "src": "story39/panels/s39p01.webp"
  },
  {
    "after": 12,
    "src": "story39/panels/s39p02.webp"
  },
  {
    "after": 18,
    "src": "story39/panels/s39p03.webp"
  },
  {
    "after": 21,
    "src": "story39/panels/s39p04.webp"
  },
  {
    "after": 22,
    "src": "story39/panels/s39p05.webp"
  },
  {
    "after": 25,
    "src": "story39/panels/s39p06.webp"
  },
  {
    "after": 30,
    "src": "story39/panels/s39p07.webp"
  },
  {
    "after": 36,
    "src": "story39/panels/s39p08.webp"
  },
  {
    "after": 38,
    "src": "story39/panels/s39p09.webp"
  },
  {
    "after": 41,
    "src": "story39/panels/s39p10.webp"
  },
  {
    "after": 44,
    "src": "story39/panels/s39p11.webp"
  },
  {
    "after": 46,
    "src": "story39/panels/s39p12.webp"
  },
  {
    "after": 47,
    "src": "story39/panels/s39p13.webp"
  },
  {
    "after": 50,
    "src": "story39/panels/s39p14.webp"
  },
  {
    "after": 55,
    "src": "story39/panels/s39p15.webp"
  },
  {
    "after": 57,
    "src": "story39/panels/s39p16.webp"
  },
  {
    "after": 60,
    "src": "story39/panels/s39p17.webp"
  },
  {
    "after": 64,
    "src": "story39/panels/s39p18.webp"
  },
  {
    "after": 69,
    "src": "story39/panels/s39p19.webp"
  },
  {
    "after": 72,
    "src": "story39/panels/s39p20.webp"
  },
  {
    "after": 81,
    "src": "story39/panels/s39p21.webp"
  },
  {
    "after": 83,
    "src": "story39/panels/s39p22.webp"
  },
  {
    "after": 85,
    "src": "story39/panels/s39p23.webp"
  }
];
storyCardTextGr[39] = storyText[39].gr.text;

// Story 40 — The Jungle’s First Christmas
audioFiles[40] = {"en":"story40/story40_en.mp3?v=1","gr":"story40/story40_gr.aac?v=1"};
storyText[40] = {
  "en": {
    "title": "The Jungle’s First Christmas",
    "textFile": "story40/story40_en.txt?v=1",
    "text": "The boys discover that their jungle friends have never heard of Christmas. With homemade decorations, letters to Santa and a thousand bananas on the wish list, they get ready for a magical first Christmas."
  },
  "gr": {
    "title": "Τα Πρώτα Χριστούγεννα της Ζούγκλας",
    "textFile": "story40/story40_gr.txt?v=1",
    "text": "Τα παιδιά ανακαλύπτουν πως οι φίλοι τους στη ζούγκλα δεν έχουν ακούσει ποτέ για τα Χριστούγεννα. Με χειροποίητα στολίδια, γράμματα στον Άγιο Βασίλη και χίλιες μπανάνες στη λίστα των δώρων, ετοιμάζονται για τα πρώτα τους μαγικά Χριστούγεννα."
  }
};
storyImages[40] = [
  {
    "after": 3,
    "src": "story40/panels/s40p01.webp"
  },
  {
    "after": 5,
    "src": "story40/panels/s40p02.webp"
  },
  {
    "after": 11,
    "src": "story40/panels/s40p03.webp"
  },
  {
    "after": 20,
    "src": "story40/panels/s40p04.webp"
  },
  {
    "after": 24,
    "src": "story40/panels/s40p05.webp"
  },
  {
    "after": 27,
    "src": "story40/panels/s40p06.webp"
  },
  {
    "after": 31,
    "src": "story40/panels/s40p07.webp"
  },
  {
    "after": 32,
    "src": "story40/panels/s40p08.webp"
  },
  {
    "after": 38,
    "src": "story40/panels/s40p09.webp"
  },
  {
    "after": 49,
    "src": "story40/panels/s40p10.webp"
  },
  {
    "after": 49,
    "src": "story40/panels/s40p11.webp"
  },
  {
    "after": 49,
    "src": "story40/panels/s40p12.webp"
  },
  {
    "after": 54,
    "src": "story40/panels/s40p13.webp"
  },
  {
    "after": 60,
    "src": "story40/panels/s40p14.webp"
  },
  {
    "after": 63,
    "src": "story40/panels/s40p15.webp"
  },
  {
    "after": 65,
    "src": "story40/panels/s40p16.webp"
  },
  {
    "after": 71,
    "src": "story40/panels/s40p17.webp"
  },
  {
    "after": 82,
    "src": "story40/panels/s40p18.webp"
  },
  {
    "after": 94,
    "src": "story40/panels/s40p19.webp"
  },
  {
    "after": 99,
    "src": "story40/panels/s40p20.webp"
  },
  {
    "after": 100,
    "src": "story40/panels/s40p21.webp"
  },
  {
    "after": 105,
    "src": "story40/panels/s40p22-v2.webp"
  },
  {
    "after": 107,
    "src": "story40/panels/s40p23-v2.webp"
  },
  {
    "after": 108,
    "src": "story40/panels/s40p24.webp"
  },
  {
    "after": 109,
    "src": "story40/panels/s40p25.webp"
  }
];
storyCardTextGr[40] = storyText[40].gr.text;

// Story 41 — Everything’s Under Control!
audioFiles[41] = {"en":"story41/story41_en.mp3?v=1","gr":"story41/story41_gr.aac?v=1"};
storyText[41] = {
  "en": {
    "title": "Everything’s Under Control!",
    "textFile": "story41/story41_en.txt?v=1",
    "text": "Aristotelis promises a fun boat trip with everything under control. But when a gigantic whale carries their speedboat out of the water, Theotokis, Rillas and Rilaki must find a way back to shore."
  },
  "gr": {
    "title": "Όλα υπό Έλεγχο!",
    "textFile": "story41/story41_gr.txt?v=1",
    "text": "Ο Αριστοτέλης υπόσχεται μια διασκεδαστική βαρκάδα με όλα υπό έλεγχο. Όταν όμως μια τεράστια φάλαινα σηκώνει το ταχύπλοό τους από το νερό, ο Θεοτόκης, ο Ρίλλας και ο Ριλάκης πρέπει να βρουν τρόπο να επιστρέψουν στη στεριά."
  }
};
storyImages[41] = [
  {
    "after": 3,
    "src": "story41/panels/s41p01.webp"
  },
  {
    "after": 12,
    "src": "story41/panels/s41p02.webp"
  },
  {
    "after": 28,
    "src": "story41/panels/s41p03.webp"
  },
  {
    "after": 31,
    "src": "story41/panels/s41p04.webp"
  },
  {
    "after": 33,
    "src": "story41/panels/s41p05.webp"
  },
  {
    "after": 35,
    "src": "story41/panels/s41p06.webp"
  },
  {
    "after": 36,
    "src": "story41/panels/s41p07.webp"
  },
  {
    "after": 38,
    "src": "story41/panels/s41p08.webp"
  },
  {
    "after": 39,
    "src": "story41/panels/s41p09.webp"
  },
  {
    "after": 42,
    "src": "story41/panels/s41p10.webp"
  },
  {
    "after": 48,
    "src": "story41/panels/s41p11.webp"
  },
  {
    "after": 52,
    "src": "story41/panels/s41p12.webp"
  },
  {
    "after": 55,
    "src": "story41/panels/s41p13.webp"
  },
  {
    "after": 60,
    "src": "story41/panels/s41p14.webp"
  },
  {
    "after": 64,
    "src": "story41/panels/s41p15.webp"
  },
  {
    "after": 77,
    "src": "story41/panels/s41p16.webp"
  },
  {
    "after": 80,
    "src": "story41/panels/s41p17.webp"
  },
  {
    "after": 92,
    "src": "story41/panels/s41p18.webp"
  },
  {
    "after": 98,
    "src": "story41/panels/s41p19.webp"
  },
  {
    "after": 102,
    "src": "story41/panels/s41p20.webp"
  },
  {
    "after": 103,
    "src": "story41/panels/s41p21.webp"
  },
  {
    "after": 108,
    "src": "story41/panels/s41p22.webp"
  },
  {
    "after": 109,
    "src": "story41/panels/s41p23.webp"
  },
  {
    "after": 113,
    "src": "story41/panels/s41p24.webp"
  }
];
storyCardTextGr[41] = storyText[41].gr.text;

// Story 42 — Banana Maths!
audioFiles[42] = {"en":"story42/story42_en.mp3?v=1","gr":"story42/story42_gr.aac?v=1"};
storyText[42] = {
  "en": {
    "title": "Banana Maths!",
    "textFile": "story42/story42_en.txt?v=1",
    "text": "Aristotelis is worried about his maths test. Theotokis and their jungle friends turn bananas into a funny lesson, while Rillas tries to protect every last one!"
  },
  "gr": {
    "title": "Μαθηματικά με Μπανάνες!",
    "textFile": "story42/story42_gr.txt?v=1",
    "text": "Ο Αριστοτέλης αγχώνεται για το διαγώνισμα στα μαθηματικά. Ο Θεοτόκης και οι φίλοι τους στη ζούγκλα μετατρέπουν τις μπανάνες σε ένα αστείο μάθημα, ενώ ο Ρίλλας προσπαθεί να τις προστατέψει όλες!"
  }
};
storyImages[42] = [
  {
    "after": 2,
    "src": "story42/panels/s42p01.webp"
  },
  {
    "after": 8,
    "src": "story42/panels/s42p02.webp"
  },
  {
    "after": 19,
    "src": "story42/panels/s42p03.webp"
  },
  {
    "after": 23,
    "src": "story42/panels/s42p04.webp"
  },
  {
    "after": 33,
    "src": "story42/panels/s42p05.webp"
  },
  {
    "after": 37,
    "src": "story42/panels/s42p06.webp"
  },
  {
    "after": 39,
    "src": "story42/panels/s42p07.webp"
  },
  {
    "after": 45,
    "src": "story42/panels/s42p08.webp"
  },
  {
    "after": 47,
    "src": "story42/panels/s42p09.webp"
  },
  {
    "after": 49,
    "src": "story42/panels/s42p10.webp"
  },
  {
    "after": 52,
    "src": "story42/panels/s42p11.webp"
  },
  {
    "after": 53,
    "src": "story42/panels/s42p12.webp"
  },
  {
    "after": 69,
    "src": "story42/panels/s42p13.webp"
  },
  {
    "after": 75,
    "src": "story42/panels/s42p14.webp"
  },
  {
    "after": 82,
    "src": "story42/panels/s42p15.webp"
  },
  {
    "after": 104,
    "src": "story42/panels/s42p16.webp"
  },
  {
    "after": 105,
    "src": "story42/panels/s42p17.webp"
  },
  {
    "after": 106,
    "src": "story42/panels/s42p18.webp"
  },
  {
    "after": 111,
    "src": "story42/panels/s42p19.webp"
  },
  {
    "after": 120,
    "src": "story42/panels/s42p20.webp"
  },
  {
    "after": 123,
    "src": "story42/panels/s42p21.webp"
  },
  {
    "after": 125,
    "src": "story42/panels/s42p22.webp"
  },
  {
    "after": 127,
    "src": "story42/panels/s42p23.webp"
  },
  {
    "after": 127,
    "src": "story42/panels/s42p24.webp"
  }
];
storyCardTextGr[42] = storyText[42].gr.text;

// Story 43 — The Time Machine!
audioFiles[43] = {"en":"story43/story43_en.mp3?v=1","gr":"story43/story43_gr.aac?v=1"};
storyText[43] = {
  "en": {
    "title": "The Time Machine!",
    "textFile": "story43/story43_en.txt?v=1",
    "text": "Theotokis builds a time machine, and Aristotelis cannot wait to meet the dinosaurs. But their prehistoric adventure soon becomes a race to get home—with help from a very strong new friend!"
  },
  "gr": {
    "title": "Η Μηχανή του Χρόνου!",
    "textFile": "story43/story43_gr.txt?v=1",
    "text": "Ο Θεοτόκης φτιάχνει μια μηχανή του χρόνου και ο Αριστοτέλης ανυπομονεί να δει τους δεινόσαυρους. Όμως η προϊστορική τους περιπέτεια γίνεται αγώνας για να γυρίσουν σπίτι, με τη βοήθεια ενός πολύ δυνατού νέου φίλου!"
  }
};
storyImages[43] = [
  {
    "after": 4,
    "src": "story43/panels/s43p01.webp"
  },
  {
    "after": 11,
    "src": "story43/panels/s43p02.webp"
  },
  {
    "after": 15,
    "src": "story43/panels/s43p03.webp"
  },
  {
    "after": 43,
    "src": "story43/panels/s43p04.webp"
  },
  {
    "after": 44,
    "src": "story43/panels/s43p05.webp"
  },
  {
    "after": 51,
    "src": "story43/panels/s43p06.webp"
  },
  {
    "after": 56,
    "src": "story43/panels/s43p07.webp"
  },
  {
    "after": 59,
    "src": "story43/panels/s43p08.webp"
  },
  {
    "after": 65,
    "src": "story43/panels/s43p09.webp"
  },
  {
    "after": 70,
    "src": "story43/panels/s43p10.webp"
  },
  {
    "after": 73,
    "src": "story43/panels/s43p11.webp"
  },
  {
    "after": 75,
    "src": "story43/panels/s43p12.webp"
  },
  {
    "after": 78,
    "src": "story43/panels/s43p13.webp"
  },
  {
    "after": 84,
    "src": "story43/panels/s43p14.webp"
  },
  {
    "after": 85,
    "src": "story43/panels/s43p15.webp"
  },
  {
    "after": 89,
    "src": "story43/panels/s43p16.webp"
  },
  {
    "after": 93,
    "src": "story43/panels/s43p17.webp"
  },
  {
    "after": 99,
    "src": "story43/panels/s43p18.webp"
  },
  {
    "after": 112,
    "src": "story43/panels/s43p19.webp"
  },
  {
    "after": 115,
    "src": "story43/panels/s43p20.webp"
  },
  {
    "after": 130,
    "src": "story43/panels/s43p21.webp"
  },
  {
    "after": 146,
    "src": "story43/panels/s43p22.webp"
  },
  {
    "after": 148,
    "src": "story43/panels/s43p23.webp"
  },
  {
    "after": 156,
    "src": "story43/panels/s43p24.webp"
  }
];
storyCardTextGr[43] = storyText[43].gr.text;

// Story 44 — Basketball for the Banana Tree!
audioFiles[44] = {"en":"story44/story44_en.mp3?v=1","gr":"story44/story44_gr.m4a?v=1"};
storyText[44] = {
  "en": {
    "title": "Basketball for the Banana Tree!",
    "textFile": "story44/story44_en.txt?v=1",
    "text": "Rillas and King Kong both claim a gigantic banana tree. A jungle basketball match will decide who wins it—but clever teamwork may teach them something even better than winning!"
  },
  "gr": {
    "title": "Μπάσκετ για την Μπανανιά!",
    "textFile": "story44/story44_gr.txt?v=1",
    "text": "Ο Ρίλλας και ο Βασιλιάς Κονγκ διεκδικούν μια τεράστια μπανανιά. Ένας αγώνας μπάσκετ στη ζούγκλα θα κρίνει ποιος θα την κερδίσει, αλλά η έξυπνη συνεργασία μπορεί να τους μάθει κάτι καλύτερο από τη νίκη!"
  }
};
storyImages[44] = [
  {
    "after": 1,
    "src": "story44/panels/web/s44p01.webp"
  },
  {
    "after": 4,
    "src": "story44/panels/web/s44p02.webp"
  },
  {
    "after": 9,
    "src": "story44/panels/web/s44p03.webp"
  },
  {
    "after": 21,
    "src": "story44/panels/web/s44p04.webp"
  },
  {
    "after": 34,
    "src": "story44/panels/web/s44p05.webp"
  },
  {
    "after": 45,
    "src": "story44/panels/web/s44p06.webp"
  },
  {
    "after": 48,
    "src": "story44/panels/web/s44p07.webp"
  },
  {
    "after": 51,
    "src": "story44/panels/web/s44p08.webp"
  },
  {
    "after": 54,
    "src": "story44/panels/web/s44p09.webp"
  },
  {
    "after": 57,
    "src": "story44/panels/web/s44p10.webp"
  },
  {
    "after": 58,
    "src": "story44/panels/web/s44p11.webp"
  },
  {
    "after": 64,
    "src": "story44/panels/web/s44p12.webp"
  },
  {
    "after": 67,
    "src": "story44/panels/web/s44p13.webp"
  },
  {
    "after": 74,
    "src": "story44/panels/web/s44p14.webp"
  },
  {
    "after": 79,
    "src": "story44/panels/web/s44p15.webp"
  },
  {
    "after": 88,
    "src": "story44/panels/web/s44p16.webp"
  },
  {
    "after": 91,
    "src": "story44/panels/web/s44p17.webp"
  },
  {
    "after": 97,
    "src": "story44/panels/web/s44p18.webp"
  },
  {
    "after": 99,
    "src": "story44/panels/web/s44p19.webp"
  },
  {
    "after": 100,
    "src": "story44/panels/web/s44p20.webp"
  },
  {
    "after": 102,
    "src": "story44/panels/web/s44p21.webp"
  },
  {
    "after": 104,
    "src": "story44/panels/web/s44p22.webp"
  },
  {
    "after": 106,
    "src": "story44/panels/web/s44p23.webp"
  }
];
storyCardTextGr[44] = storyText[44].gr.text;

// Story 45 — Kakeas Comes to Earth!
audioFiles[45] = {"en":"story45/story45_en.mp3?v=1","gr":"story45/story45_gr.m4a?v=1"};
storyText[45] = {
  "en": {
    "title": "Kakeas Comes to Earth!",
    "textFile": "story45/story45_en.txt?v=1",
    "text": "Kakeas is coming to conquer Earth! With Arxigeas’s warning, Aristotelis’s idea and Theotokis’s inventions, the friends race to build a secret defence before the villain arrives."
  },
  "gr": {
    "title": "Ο Κακέας Έρχεται στη Γη!",
    "textFile": "story45/story45_gr.txt?v=1",
    "text": "Ο Κακέας έρχεται να κατακτήσει τη Γη! Με την προειδοποίηση του Αρχηγέα, την ιδέα του Αριστοτέλη και τις εφευρέσεις του Θεοτόκη, οι φίλοι προσπαθούν να φτιάξουν μια μυστική άμυνα πριν φτάσει ο κακός."
  }
};
storyImages[45] = [
  {
    "after": 1,
    "src": "story45/panels/web/s45p01.webp",
    "frameZoom": 1.057
  },
  {
    "after": 6,
    "src": "story45/panels/web/s45p02.webp",
    "frameZoom": 1.045
  },
  {
    "after": 13,
    "src": "story45/panels/web/s45p03.webp",
    "frameZoom": 1.053
  },
  {
    "after": 19,
    "src": "story45/panels/web/s45p04.webp",
    "frameZoom": 1
  },
  {
    "after": 30,
    "src": "story45/panels/web/s45p05.webp",
    "frameZoom": 1
  },
  {
    "after": 31,
    "src": "story45/panels/web/s45p06.webp",
    "frameZoom": 1
  },
  {
    "after": 36,
    "src": "story45/panels/web/s45p07.webp",
    "frameZoom": 1
  },
  {
    "after": 39,
    "src": "story45/panels/web/s45p08.webp",
    "frameZoom": 1.057
  },
  {
    "after": 44,
    "src": "story45/panels/web/s45p09.webp",
    "frameZoom": 1
  },
  {
    "after": 44,
    "src": "story45/panels/web/s45p10.webp",
    "frameZoom": 1
  },
  {
    "after": 45,
    "src": "story45/panels/web/s45p11.webp",
    "frameZoom": 1
  },
  {
    "after": 48,
    "src": "story45/panels/web/s45p12.webp",
    "frameZoom": 1.066
  },
  {
    "after": 54,
    "src": "story45/panels/web/s45p13.webp?v=2",
    "frameZoom": 1
  },
  {
    "after": 56,
    "src": "story45/panels/web/s45p14.webp",
    "frameZoom": 1
  },
  {
    "after": 58,
    "src": "story45/panels/web/s45p15.webp",
    "frameZoom": 1
  },
  {
    "after": 59,
    "src": "story45/panels/web/s45p16.webp",
    "frameZoom": 1
  },
  {
    "after": 67,
    "src": "story45/panels/web/s45p17.webp",
    "frameZoom": 1.053
  },
  {
    "after": 68,
    "src": "story45/panels/web/s45p18.webp?v=2",
    "frameZoom": 1
  },
  {
    "after": 71,
    "src": "story45/panels/web/s45p19.webp",
    "frameZoom": 1
  },
  {
    "after": 73,
    "src": "story45/panels/web/s45p20.webp?v=2",
    "frameZoom": 1.095
  },
  {
    "after": 74,
    "src": "story45/panels/web/s45p21.webp",
    "frameZoom": 1.131
  },
  {
    "after": 86,
    "src": "story45/panels/web/s45p22.webp",
    "frameZoom": 1.159
  },
  {
    "after": 87,
    "src": "story45/panels/web/s45p23.webp?v=2",
    "frameZoom": 1.14
  },
  {
    "after": 89,
    "src": "story45/panels/web/s45p24.webp",
    "frameZoom": 1.131
  }
];
storyCardTextGr[45] = storyText[45].gr.text;

// Story 46 — Save the Moon!
audioFiles[46] = {"en":"story46/story46_en.mp3?v=1","gr":"story46/story46_gr.m4a?v=1"};
storyText[46] = {
  "en": {
    "title": "Save the Moon!",
    "textFile": "story46/story46_en.txt?v=1",
    "text": "Kakeas plans to destroy the Moon! Aristotelis, Theotokis and their friends race into space to build a clever trap, while Arxigeas leads the villain into a daring chase."
  },
  "gr": {
    "title": "Σώστε το Φεγγάρι!",
    "textFile": "story46/story46_gr.txt?v=1",
    "text": "Ο Κακέας σχεδιάζει να καταστρέψει το φεγγάρι! Ο Αριστοτέλης, ο Θεοτόκης και οι φίλοι τους ταξιδεύουν στο διάστημα για να στήσουν μια έξυπνη παγίδα, ενώ ο Αρχηγέας παρασύρει τον κακό σε μια τολμηρή καταδίωξη."
  }
};
storyImages[46] = [
  {
    "after": 3,
    "src": "story46/panels/web/s46p01.webp",
    "frameZoom": 1.049
  },
  {
    "after": 5,
    "src": "story46/panels/web/s46p02.webp",
    "frameZoom": 1.059
  },
  {
    "after": 13,
    "src": "story46/panels/web/s46p03.webp",
    "frameZoom": 1.062
  },
  {
    "after": 30,
    "src": "story46/panels/web/s46p04.webp",
    "frameZoom": 1
  },
  {
    "after": 32,
    "src": "story46/panels/web/s46p05.webp",
    "frameZoom": 1
  },
  {
    "after": 33,
    "src": "story46/panels/web/s46p06.webp",
    "frameZoom": 1.051
  },
  {
    "after": 36,
    "src": "story46/panels/web/s46p07.webp",
    "frameZoom": 1.052
  },
  {
    "after": 37,
    "src": "story46/panels/web/s46p08.webp",
    "frameZoom": 1.059
  },
  {
    "after": 37,
    "src": "story46/panels/web/s46p09.webp",
    "frameZoom": 1.053
  },
  {
    "after": 39,
    "src": "story46/panels/web/s46p10.webp",
    "frameZoom": 1.13
  },
  {
    "after": 40,
    "src": "story46/panels/web/s46p11.webp",
    "frameZoom": 1.057
  },
  {
    "after": 46,
    "src": "story46/panels/web/s46p12.webp",
    "frameZoom": 1.062
  },
  {
    "after": 47,
    "src": "story46/panels/web/s46p13.webp",
    "frameZoom": 1.062
  },
  {
    "after": 49,
    "src": "story46/panels/web/s46p14.webp",
    "frameZoom": 1
  },
  {
    "after": 54,
    "src": "story46/panels/web/s46p15.webp",
    "frameZoom": 1.074
  },
  {
    "after": 54,
    "src": "story46/panels/web/s46p16.webp",
    "frameZoom": 1.064
  },
  {
    "after": 54,
    "src": "story46/panels/web/s46p17.webp",
    "frameZoom": 1.133
  },
  {
    "after": 60,
    "src": "story46/panels/web/s46p18.webp",
    "frameZoom": 1.068
  },
  {
    "after": 61,
    "src": "story46/panels/web/s46p19.webp",
    "frameZoom": 1.059
  },
  {
    "after": 63,
    "src": "story46/panels/web/s46p20.webp",
    "frameZoom": 1.059
  },
  {
    "after": 64,
    "src": "story46/panels/web/s46p21.webp",
    "frameZoom": 1.059
  },
  {
    "after": 65,
    "src": "story46/panels/web/s46p22.webp",
    "frameZoom": 1.062
  },
  {
    "after": 68,
    "src": "story46/panels/web/s46p23.webp",
    "frameZoom": 1.057
  },
  {
    "after": 73,
    "src": "story46/panels/web/s46p24.webp",
    "frameZoom": 1.082
  },
  {
    "after": 81,
    "src": "story46/panels/web/s46p25.webp",
    "frameZoom": 1.059
  },
  {
    "after": 82,
    "src": "story46/panels/web/s46p26.webp",
    "frameZoom": 1.064
  },
  {
    "after": 84,
    "src": "story46/panels/web/s46p27.webp",
    "frameZoom": 1.059
  },
  {
    "after": 85,
    "src": "story46/panels/web/s46p28.webp",
    "frameZoom": 1.057
  },
  {
    "after": 95,
    "src": "story46/panels/web/s46p29.webp",
    "frameZoom": 1.062
  },
  {
    "after": 95,
    "src": "story46/panels/web/s46p30.webp",
    "frameZoom": 1.059
  },
  {
    "after": 96,
    "src": "story46/panels/web/s46p31.webp",
    "frameZoom": 1.061
  },
  {
    "after": 98,
    "src": "story46/panels/web/s46p32.webp",
    "frameZoom": 1.061
  },
  {
    "after": 98,
    "src": "story46/panels/web/s46p33.webp",
    "frameZoom": 1.051
  }
];
storyCardTextGr[46] = storyText[46].gr.text;

// Story 47 — The Flower of Life!
audioFiles[47] = {"en":"story47/story47_en.mp3?v=1","gr":"story47/story47_gr.aac?v=1"};
storyText[47] = {
  "en": {
    "title": "The Flower of Life!",
    "textFile": "story47/story47_en.txt?v=1",
    "text": "Rilaki is terribly sick, and only the Flower of Life can help him. Rillas, Aristotelis and Theotokis cross the jungle and desert to face Cerberus, the three-headed guardian, and his difficult tests."
  },
  "gr": {
    "title": "Το Λουλούδι της Ζωής!",
    "textFile": "story47/story47_gr.txt?v=1",
    "text": "Ο Ριλάκης είναι πολύ άρρωστος και μόνο το Λουλούδι της Ζωής μπορεί να τον βοηθήσει. Ο Ρίλλας, ο Αριστοτέλης και ο Θεοτόκης διασχίζουν τη ζούγκλα και την έρημο για να αντιμετωπίσουν τον Κέρβερο, τον τρικέφαλο φύλακα, και τις δύσκολες δοκιμασίες του."
  }
};
storyImages[47] = [
  {
    "after": 1,
    "src": "story47/panels/s47p01.webp",
    "frameZoom": 1.068
  },
  {
    "after": 2,
    "src": "story47/panels/s47p02.webp",
    "frameZoom": 1.013
  },
  {
    "after": 5,
    "src": "story47/panels/s47p03.webp",
    "frameZoom": 1.013
  },
  {
    "after": 11,
    "src": "story47/panels/s47p04.webp",
    "frameZoom": 1.013
  },
  {
    "after": 19,
    "src": "story47/panels/s47p05.webp",
    "frameZoom": 1.013
  },
  {
    "after": 26,
    "src": "story47/panels/s47p06.webp",
    "frameZoom": 1.049
  },
  {
    "after": 29,
    "src": "story47/panels/s47p07.webp",
    "frameZoom": 1.049
  },
  {
    "after": 31,
    "src": "story47/panels/s47p08.webp",
    "frameZoom": 1.049
  },
  {
    "after": 32,
    "src": "story47/panels/s47p09.webp",
    "frameZoom": 1.052
  },
  {
    "after": 41,
    "src": "story47/panels/s47p10.webp",
    "frameZoom": 1.049
  },
  {
    "after": 43,
    "src": "story47/panels/s47p11.webp",
    "frameZoom": 1.057
  },
  {
    "after": 47,
    "src": "story47/panels/s47p12.webp",
    "frameZoom": 1.068
  },
  {
    "after": 48,
    "src": "story47/panels/s47p13.webp",
    "frameZoom": 1.068
  },
  {
    "after": 50,
    "src": "story47/panels/s47p14.webp",
    "frameZoom": 1.047
  },
  {
    "after": 54,
    "src": "story47/panels/s47p15.webp",
    "frameZoom": 1.013
  },
  {
    "after": 56,
    "src": "story47/panels/s47p16.webp",
    "frameZoom": 1.052
  },
  {
    "after": 58,
    "src": "story47/panels/s47p17.webp",
    "frameZoom": 1.013
  },
  {
    "after": 67,
    "src": "story47/panels/s47p18.webp",
    "frameZoom": 1.013
  },
  {
    "after": 77,
    "src": "story47/panels/s47p19.webp",
    "frameZoom": 1.013
  },
  {
    "after": 80,
    "src": "story47/panels/s47p20.webp",
    "frameZoom": 1.042
  },
  {
    "after": 85,
    "src": "story47/panels/s47p21.webp",
    "frameZoom": 1.049
  },
  {
    "after": 87,
    "src": "story47/panels/s47p22.webp",
    "frameZoom": 1.013
  },
  {
    "after": 88,
    "src": "story47/panels/s47p23.webp",
    "frameZoom": 1.073
  },
  {
    "after": 89,
    "src": "story47/panels/s47p24.webp",
    "frameZoom": 1.052
  },
  {
    "after": 92,
    "src": "story47/panels/s47p25.webp",
    "frameZoom": 1.013
  },
  {
    "after": 96,
    "src": "story47/panels/s47p26.webp",
    "frameZoom": 1.049
  },
  {
    "after": 102,
    "src": "story47/panels/s47p27.webp",
    "frameZoom": 1.013
  },
  {
    "after": 104,
    "src": "story47/panels/s47p28.webp",
    "frameZoom": 1.013
  },
  {
    "after": 111,
    "src": "story47/panels/s47p29.webp",
    "frameZoom": 1.049
  }
];
storyCardTextGr[47] = storyText[47].gr.text;

// Story 48 — Protector Robot!
audioFiles[48] = {"en":"story48/story48_en.mp3?v=title-477336d55c53","gr":"story48/story48_gr.m4a"};
storyText[48] = {
  "en": {
    "title": "Protector Robot!",
    "textFile": "story48/story48_en.txt?v=1",
    "text": "A giant alien mantis attacks Aphrodite just as Arxigeena is about to have her baby! Arxigeas must gather one hundred soldiers, remember the magic words and become Protector Robot to save his family and his planet."
  },
  "gr": {
    "title": "Προστάτης Ρομπότ!",
    "textFile": "story48/story48_gr.txt?v=1",
    "text": "Ένα τεράστιο εξωγήινο αλογάκι της Παναγίας επιτίθεται στην Αφροδίτη, την ώρα που η Αρχηγένα ετοιμάζεται να γεννήσει! Ο Αρχηγέας πρέπει να συγκεντρώσει εκατό στρατιώτες, να θυμηθεί τα μαγικά λόγια και να γίνει Προστάτης Ρομπότ για να σώσει την οικογένεια και τον πλανήτη του."
  }
};
storyImages[48] = [
  {
    "after": 0,
    "src": "story48/panels/s48p04.webp"
  },
  {
    "after": 6,
    "src": "story48/panels/s48p05.webp"
  },
  {
    "after": 12,
    "src": "story48/panels/s48p06.webp"
  },
  {
    "after": 15,
    "src": "story48/panels/s48p07.webp"
  },
  {
    "after": 18,
    "src": "story48/panels/s48p08.webp"
  },
  {
    "after": 22,
    "src": "story48/panels/s48p09.webp"
  },
  {
    "after": 31,
    "src": "story48/panels/s48p10.webp"
  },
  {
    "after": 34,
    "src": "story48/panels/s48p01.webp"
  },
  {
    "after": 35,
    "src": "story48/panels/s48p11.webp"
  },
  {
    "after": 37,
    "src": "story48/panels/s48p12.webp"
  },
  {
    "after": 43,
    "src": "story48/panels/s48p13.webp"
  },
  {
    "after": 45,
    "src": "story48/panels/s48p14.webp"
  },
  {
    "after": 46,
    "src": "story48/panels/s48p15.webp"
  },
  {
    "after": 52,
    "src": "story48/panels/s48p03.webp"
  },
  {
    "after": 59,
    "src": "story48/panels/s48p16.webp"
  },
  {
    "after": 60,
    "src": "story48/panels/s48p17.webp"
  },
  {
    "after": 68,
    "src": "story48/panels/s48p18.webp"
  },
  {
    "after": 70,
    "src": "story48/panels/s48p19.webp"
  },
  {
    "after": 75,
    "src": "story48/panels/s48p20.webp"
  },
  {
    "after": 79,
    "src": "story48/panels/s48p21.webp"
  },
  {
    "after": 81,
    "src": "story48/panels/s48p22.webp"
  },
  {
    "after": 82,
    "src": "story48/panels/s48p23.webp"
  },
  {
    "after": 85,
    "src": "story48/panels/s48p24.webp"
  },
  {
    "after": 86,
    "src": "story48/panels/s48p25.webp"
  },
  {
    "after": 89,
    "src": "story48/panels/s48p26.webp"
  },
  {
    "after": 90,
    "src": "story48/panels/s48p27.webp"
  },
  {
    "after": 92,
    "src": "story48/panels/s48p28.webp"
  },
  {
    "after": 99,
    "src": "story48/panels/s48p29.webp"
  },
  {
    "after": 103,
    "src": "story48/panels/s48p30.webp"
  }
];
storyCardTextGr[48] = storyText[48].gr.text;
characters.find(c=>c.id===14).unlocked = true;
characters.find(c=>c.id===14).desc = "Arxigeas and Arxigeena’s daughter, born in Story 48 after Protector Robot saves Aphrodite. Her name honours the family’s friends on Earth. Geas and Eas are her older brothers.";
characterTextGr[14].desc = "Η κόρη του Αρχηγέα και της Αρχηγένας, που γεννιέται στην Ιστορία 48, αφού ο Προστάτης Ρομπότ σώσει την Αφροδίτη. Το όνομά της τιμά τους φίλους της οικογένειας στη Γη. Ο Γέας και ο Έας είναι οι μεγαλύτεροι αδελφοί της.";
