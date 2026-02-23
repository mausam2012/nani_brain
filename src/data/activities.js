// Each activity: { id, realm, emoji, title, desc, duration (min), xp, ageRange, steps[] }
// step: { title, content (html string), funFact?, quiz?, challenge?, interactive? }
// quiz: { question, options[], correctIndex, explanation }
// interactive: { type, config } — types: memory, dragSort, wordScramble, colorMixer, patternComplete, spotTheMatch, drawing

const ACTIVITIES = [
  // ========== SCIENCE LAB ==========
  {
    id: 'sci-1',
    realm: 'science',
    emoji: '🌋',
    title: 'Volcano Chemistry',
    desc: 'Learn why volcanoes erupt and build a mini eruption model at home.',
    duration: 25,
    xp: 120,
    ageRange: '7–12',
    steps: [
      {
        title: 'What Is a Volcano?',
        content: `A volcano is an opening in the Earth's surface where <strong>magma</strong> (molten rock) escapes from deep underground.\n\nWhen magma reaches the surface, it's called <strong>lava</strong>. The pressure builds up over time, like shaking a soda bottle — eventually, it erupts!\n\nThere are about <strong>1,500 active volcanoes</strong> on Earth right now. Some are even under the ocean!`,
        funFact: 'The word "volcano" comes from Vulcan, the Roman god of fire.',
        interactive: {
          type: 'memory',
          config: {
            pairs: [
              { a: '🌋', b: 'Volcano' },
              { a: '🔥', b: 'Magma' },
              { a: '🌊', b: 'Lava Flow' },
              { a: '💨', b: 'Eruption' },
              { a: '🪨', b: 'Igneous Rock' },
              { a: '💎', b: 'Obsidian' },
            ],
          },
        },
      },
      {
        title: 'Types of Eruptions',
        content: `Not all volcanoes erupt the same way!\n\n<strong>Effusive eruptions</strong> are gentle — lava flows slowly like honey. Hawaii's volcanoes often erupt this way.\n\n<strong>Explosive eruptions</strong> are violent — they blast rock, ash, and gas high into the sky. Mount St. Helens (1980) was like this.\n\nThe difference depends on how thick the magma is and how much gas is trapped inside.`,
        quiz: {
          question: 'Which type of eruption sends ash and rock high into the sky?',
          options: ['Effusive eruption', 'Explosive eruption', 'Calm eruption', 'Water eruption'],
          correctIndex: 1,
          explanation: 'Explosive eruptions happen when thick magma traps gas, building pressure until it blasts out violently!',
        },
      },
      {
        title: 'The Chemistry Inside',
        content: `The eruption is all about <strong>chemical reactions</strong> and <strong>pressure</strong>.\n\nDeep underground, extreme heat melts rock into magma. Gases like <strong>carbon dioxide (CO₂)</strong> and <strong>water vapor (H₂O)</strong> dissolve in the magma.\n\nAs magma rises, pressure drops, and gas bubbles expand — just like opening a soda can. This expanding gas is what drives the eruption!`,
        funFact: 'Magma can be hotter than 1,200°C (2,200°F) — hot enough to melt steel!',
        interactive: {
          type: 'wordScramble',
          config: {
            words: [
              { word: 'MAGMA', hint: 'Molten rock underground' },
              { word: 'LAVA', hint: 'Magma on the surface' },
              { word: 'CARBON', hint: 'Element in CO₂' },
              { word: 'PRESSURE', hint: 'Force that builds up' },
            ],
          },
        },
      },
      {
        title: 'DIY Mini Eruption',
        content: `Let's make our own eruption using kitchen chemistry!\n\n<strong>You'll need:</strong>\n• Baking soda (2 tablespoons)\n• Vinegar (½ cup)\n• Dish soap (a squirt)\n• Food coloring (red/orange)\n• A bottle or cup\n\n<strong>What to do:</strong>\n1. Put baking soda in the bottle\n2. Add a squirt of dish soap and food coloring\n3. Pour in the vinegar and watch it erupt!\n\n<strong>The science:</strong> Baking soda (NaHCO₃) + Vinegar (CH₃COOH) → CO₂ gas + water + sodium acetate. The gas creates the bubbling eruption!`,
        quiz: {
          question: 'What gas is produced when baking soda meets vinegar?',
          options: ['Oxygen (O₂)', 'Carbon dioxide (CO₂)', 'Nitrogen (N₂)', 'Helium (He)'],
          correctIndex: 1,
          explanation: 'The reaction between baking soda and vinegar produces carbon dioxide gas — the same gas that makes soda fizzy!',
        },
      },
      {
        title: 'Volcanoes Around the World',
        content: `Most volcanoes are found along the <strong>Ring of Fire</strong> — a horseshoe-shaped zone around the Pacific Ocean.\n\nFamous volcanoes:\n• <strong>Mount Fuji</strong> (Japan) — last erupted in 1707\n• <strong>Mount Vesuvius</strong> (Italy) — buried the city of Pompeii in 79 AD\n• <strong>Mauna Loa</strong> (Hawaii) — the world's largest active volcano\n• <strong>Mount Erebus</strong> (Antarctica) — yes, there's a volcano in Antarctica!\n\nVolcanoes also create new land. The Hawaiian islands were formed entirely by volcanic eruptions over millions of years.`,
        quiz: {
          question: 'Where are most of Earth\'s volcanoes located?',
          options: ['The Arctic Circle', 'The Ring of Fire', 'The Sahara Desert', 'The Atlantic Ocean'],
          correctIndex: 1,
          explanation: 'About 75% of the world\'s active volcanoes are along the Ring of Fire around the Pacific Ocean!',
        },
        interactive: {
          type: 'spotTheMatch',
          config: {
            instruction: 'Tap all the volcanoes!',
            items: ['🌋', '🏔️', '🌋', '🏠', '🌋', '🌳', '🗻', '🌋', '🏢', '🌊', '🌋', '🏖️'],
            correctItems: ['🌋'],
            timeLimit: 15,
          },
        },
      },
    ],
  },
  {
    id: 'sci-2',
    realm: 'science',
    emoji: '🧬',
    title: 'Secret World of DNA',
    desc: 'Discover the code of life that makes you uniquely YOU.',
    duration: 25,
    xp: 130,
    ageRange: '10–15',
    steps: [
      {
        title: 'What Is DNA?',
        content: `<strong>DNA</strong> stands for <strong>Deoxyribonucleic Acid</strong>. It's a molecule that carries the instructions for building and running every living thing.\n\nThink of DNA like a <strong>recipe book</strong> — but instead of recipes for food, it has recipes for building YOU. It tells your body what color your eyes should be, how tall you'll grow, and even whether you can roll your tongue!\n\nEvery cell in your body contains about <strong>2 meters (6 feet)</strong> of DNA, coiled up tightly.`,
        funFact: 'If you stretched out all the DNA in your body end to end, it would reach the Sun and back over 600 times!',
      },
      {
        title: 'The Double Helix',
        content: `DNA looks like a twisted ladder called a <strong>double helix</strong>. It was discovered by James Watson and Francis Crick in 1953, with crucial help from <strong>Rosalind Franklin</strong>, whose X-ray images revealed DNA's shape.\n\nThe "sides" of the ladder are made of sugar and phosphate molecules. The "rungs" are made of <strong>base pairs</strong>:\n\n• <strong>A</strong> (Adenine) always pairs with <strong>T</strong> (Thymine)\n• <strong>C</strong> (Cytosine) always pairs with <strong>G</strong> (Guanine)\n\nThese four letters — A, T, C, G — are the entire alphabet of life!`,
        quiz: {
          question: 'Which base always pairs with Adenine (A)?',
          options: ['Cytosine (C)', 'Guanine (G)', 'Thymine (T)', 'Uracil (U)'],
          correctIndex: 2,
          explanation: 'A always pairs with T, and C always pairs with G. This base-pairing rule is what allows DNA to copy itself!',
        },
        interactive: {
          type: 'memory',
          config: {
            pairs: [
              { a: 'A', b: 'T' },
              { a: 'T', b: 'A' },
              { a: 'C', b: 'G' },
              { a: 'G', b: 'C' },
              { a: '🧬', b: 'Double Helix' },
              { a: '🔬', b: 'Microscope' },
            ],
          },
        },
      },
      {
        title: 'Genes & Chromosomes',
        content: `A <strong>gene</strong> is a section of DNA that contains the instructions for making one protein. Humans have about <strong>20,000–25,000 genes</strong>.\n\nGenes are organized into <strong>chromosomes</strong> — tightly coiled bundles of DNA. Humans have <strong>46 chromosomes</strong> (23 pairs). You get 23 from your mom and 23 from your dad.\n\nFun comparison:\n• Humans: 46 chromosomes\n• Dogs: 78 chromosomes\n• Bananas: 22 chromosomes\n• A fern called Ophioglossum: 1,260 chromosomes (the most of any organism!)`,
        quiz: {
          question: 'How many chromosomes do humans have?',
          options: ['23', '46', '78', '100'],
          correctIndex: 1,
          explanation: 'Humans have 46 chromosomes — 23 pairs, with one set from each parent!',
        },
      },
      {
        title: 'DNA Extraction Experiment',
        content: `You can actually <strong>extract DNA at home</strong> from a strawberry!\n\n<strong>You'll need:</strong>\n• 1 strawberry\n• Dish soap (1 tsp)\n• Salt (¼ tsp)\n• Rubbing alcohol (cold — put it in the freezer first)\n• A plastic bag and a cup\n\n<strong>Steps:</strong>\n1. Mash the strawberry in the bag\n2. Mix in dish soap + salt + 2 tbsp warm water\n3. Mash more for 2 minutes\n4. Strain the liquid into a cup through a coffee filter\n5. Slowly pour cold rubbing alcohol on top\n6. Watch! White stringy stuff appears — that's DNA!\n\nThe soap breaks open cell walls, salt clumps proteins together, and alcohol makes DNA visible!`,
        funFact: 'Strawberries are great for this experiment because they have 8 copies of each chromosome — so they have tons of DNA!',
        interactive: {
          type: 'dragSort',
          config: {
            instruction: 'Put the DNA extraction steps in order!',
            items: [
              'Mash the strawberry',
              'Add dish soap + salt + water',
              'Strain through coffee filter',
              'Pour cold rubbing alcohol',
              'Observe the DNA strands',
            ],
          },
        },
      },
      {
        title: 'DNA in the Modern World',
        content: `DNA science is changing the world:\n\n<strong>Medicine:</strong> Gene therapy can fix broken genes that cause diseases like sickle cell anemia.\n\n<strong>Forensics:</strong> Crime scene DNA can identify a person with 99.99% accuracy.\n\n<strong>Ancestry:</strong> DNA tests can trace your family's journey across continents over thousands of years.\n\n<strong>CRISPR:</strong> Scientists can now "edit" DNA like editing a document — removing, adding, or changing specific genes. This could help cure genetic diseases!\n\nYou share <strong>99.9%</strong> of your DNA with every other human on Earth. The 0.1% difference is what makes you unique!`,
        quiz: {
          question: 'What percentage of DNA do all humans share?',
          options: ['50%', '75%', '95%', '99.9%'],
          correctIndex: 3,
          explanation: 'All humans share 99.9% of their DNA. We also share about 60% of our DNA with bananas!',
        },
        interactive: {
          type: 'wordScramble',
          config: {
            words: [
              { word: 'GENE', hint: 'Section of DNA' },
              { word: 'HELIX', hint: 'Spiral shape' },
              { word: 'CRISPR', hint: 'DNA editing tool' },
              { word: 'CHROMOSOME', hint: 'Bundle of DNA' },
            ],
          },
        },
      },
    ],
  },

  // ========== WORD FORGE ==========
  {
    id: 'word-1',
    realm: 'words',
    emoji: '🔤',
    title: 'Etymology Explorer',
    desc: 'Discover the wild origin stories behind everyday English words.',
    duration: 20,
    xp: 100,
    ageRange: '9–15',
    steps: [
      {
        title: 'What Is Etymology?',
        content: `<strong>Etymology</strong> is the study of where words come from and how they changed over time.\n\nEvery word has a story! Some words are thousands of years old. Some were invented recently. Some came from mistakes!\n\nEnglish is a "borrowing" language — it has taken words from over <strong>350 different languages</strong>. That's why English spelling is so wild. The words "knight" and "night" are spelled differently because they came from different roots!`,
        funFact: 'The word "etymology" itself comes from Greek: "etymon" (true meaning) + "logos" (study).',
      },
      {
        title: 'Words From Mistakes',
        content: `Some of our favorite words exist because of errors!\n\n<strong>"Nickname"</strong> — Originally "an eke-name" (eke = additional). People heard "a neke-name" and it became "nickname."\n\n<strong>"Apron"</strong> — Used to be "a napron" (from French "naperon"). People heard "an apron" instead.\n\n<strong>"Umpire"</strong> — Came from French "noumpere" (not equal/referee). "A noumpere" became "an oumpere" → umpire.\n\nThis process is called <strong>misdivision</strong> — when the boundary between words gets confused!`,
        quiz: {
          question: 'What was the original word for "nickname"?',
          options: ['Eke-name', 'Nick-name', 'Knick-name', 'Knack-name'],
          correctIndex: 0,
          explanation: '"An eke-name" (eke = additional) got misdivided into "a neke-name" and eventually became "nickname"!',
        },
        interactive: {
          type: 'memory',
          config: {
            pairs: [
              { a: 'Nickname', b: 'Eke-name' },
              { a: 'Apron', b: 'Napron' },
              { a: 'Umpire', b: 'Noumpere' },
              { a: 'Hamburger', b: 'Hamburg' },
              { a: 'Sandwich', b: 'Earl of Sandwich' },
              { a: 'Marathon', b: 'Greek Town' },
            ],
          },
        },
      },
      {
        title: 'Words From People & Places',
        content: `Many words come from real people and places!\n\n<strong>"Sandwich"</strong> — Named after the Earl of Sandwich, who wanted to eat meat between bread so he wouldn't have to leave his card game.\n\n<strong>"Jeans"</strong> — Named after Genoa (Genua in Italian), the city where the fabric was made.\n\n<strong>"Marathon"</strong> — A Greek soldier ran from the town of Marathon to Athens (~40 km) to deliver a message about a battle victory.\n\n<strong>"Bluetooth"</strong> — Named after Harald Bluetooth, a Viking king who united Danish tribes, just like the technology unites devices!`,
        funFact: 'The Bluetooth logo is actually the Viking runes for H and B (Harald Bluetooth\'s initials) merged together!',
      },
      {
        title: 'Word Detective Challenge',
        content: `Can you guess the origins? Think before checking!\n\n<strong>"Robot"</strong> — From Czech "robota" meaning forced labor. Used in a 1920 play by Karel Čapek.\n\n<strong>"Salary"</strong> — From Latin "salarium" — Roman soldiers were sometimes paid in salt ("sal"), which was extremely valuable.\n\n<strong>"Disaster"</strong> — From Italian "disastro" = bad star. People believed that bad star alignments caused catastrophes.\n\n<strong>"Quarantine"</strong> — From Italian "quaranta giorni" = 40 days. Ships had to wait 40 days at port during plague outbreaks.\n\n<strong>"Ketchup"</strong> — Likely from Chinese (Hokkien) "kê-tsiap" — a fermented fish sauce! It originally had no tomatoes.`,
        quiz: {
          question: 'What does the Latin root of "salary" relate to?',
          options: ['Gold', 'Salt', 'Silver', 'Bread'],
          correctIndex: 1,
          explanation: 'Salary comes from "salarium" — salt was so valuable in ancient Rome that it was used as payment!',
        },
        interactive: {
          type: 'wordScramble',
          config: {
            words: [
              { word: 'ROBOT', hint: 'Czech word for forced labor' },
              { word: 'SALARY', hint: 'Related to salt' },
              { word: 'DISASTER', hint: 'Bad star in Italian' },
              { word: 'QUARANTINE', hint: '40 days in Italian' },
            ],
          },
        },
      },
      {
        title: 'Create Your Own Words',
        content: `New words are invented all the time! Here's how:\n\n<strong>Blending:</strong> Smash two words together\n• Breakfast + Lunch = Brunch\n• Smoke + Fog = Smog\n• Spoon + Fork = Spork\n\n<strong>Your turn!</strong> Try creating a blend word:\n• Chill + Relax = ?\n• Hungry + Angry = ? (This one already exists — "hangry"!)\n\n<strong>Clipping:</strong> Shorten a word\n• Advertisement → Ad\n• Telephone → Phone\n• Influenza → Flu\n\nEvery word in the dictionary was made up by someone at some point. Language is alive — and YOU can contribute to it!`,
        challenge: {
          type: 'text',
          prompt: 'Invent a new blend word! Combine two words into one and explain what it means:',
          placeholder: 'Example: "Procrastibaking" — baking to avoid doing work',
        },
      },
    ],
  },
  {
    id: 'word-2',
    realm: 'words',
    emoji: '📝',
    title: 'Story Architect',
    desc: 'Learn the secret structures behind every great story.',
    duration: 25,
    xp: 110,
    ageRange: '8–14',
    steps: [
      {
        title: 'The Story Skeleton',
        content: `Every great story — from ancient myths to modern movies — follows a pattern. Understanding these patterns gives you the <strong>superpower</strong> of storytelling.\n\nThe most basic structure is:\n\n<strong>1. Beginning</strong> — Introduce a character with a normal life\n<strong>2. Problem</strong> — Something disrupts their world\n<strong>3. Struggle</strong> — They face challenges trying to fix it\n<strong>4. Climax</strong> — The biggest challenge of all\n<strong>5. Resolution</strong> — The problem is solved; the character has changed\n\nThis is called the <strong>narrative arc</strong> — and it works because our brains are wired to find this pattern satisfying!`,
        funFact: 'Studies show that stories activate more parts of the brain than facts alone — including areas that process smell, movement, and emotions!',
        interactive: {
          type: 'dragSort',
          config: {
            instruction: 'Put the story structure in the right order!',
            items: [
              'Beginning — Normal life',
              'Problem — Something goes wrong',
              'Struggle — Facing challenges',
              'Climax — The biggest moment',
              'Resolution — Problem solved',
            ],
          },
        },
      },
      {
        title: 'The Hero\'s Journey',
        content: `Scholar Joseph Campbell discovered that myths from every culture follow the same pattern — the <strong>Hero's Journey</strong>:\n\n<strong>1. Ordinary World</strong> — Hero lives a normal life (Harry Potter lives under the stairs)\n<strong>2. Call to Adventure</strong> — Something invites them to a quest (Hogwarts letter arrives)\n<strong>3. Refusal</strong> — They hesitate (Uncle Vernon hides the letters)\n<strong>4. Mentor</strong> — A guide appears (Hagrid shows up)\n<strong>5. Crossing the Threshold</strong> — They enter a new world (Platform 9¾)\n<strong>6. Tests & Allies</strong> — They face challenges and make friends\n<strong>7. The Ordeal</strong> — The biggest test\n<strong>8. Reward & Return</strong> — They bring something valuable back\n\nStar Wars, The Lion King, Finding Nemo, Moana — they ALL follow this pattern!`,
        quiz: {
          question: 'In the Hero\'s Journey, what typically happens after the Call to Adventure?',
          options: ['The hero immediately succeeds', 'The hero refuses or hesitates', 'The villain appears', 'The story ends'],
          correctIndex: 1,
          explanation: 'Heroes almost always resist the call at first — this makes the eventual decision to go on the adventure more meaningful!',
        },
        interactive: {
          type: 'memory',
          config: {
            pairs: [
              { a: 'Ordinary World', b: 'Normal life' },
              { a: 'Call to Adventure', b: 'Quest begins' },
              { a: 'Mentor', b: 'Guide appears' },
              { a: 'Threshold', b: 'New world entered' },
              { a: 'Ordeal', b: 'Biggest test' },
              { a: 'Return', b: 'Hero comes home' },
            ],
          },
        },
      },
      {
        title: 'Characters That Feel Real',
        content: `Great characters need:\n\n<strong>1. A Want</strong> — What they're chasing (Elsa wants to be free)\n<strong>2. A Need</strong> — What they actually need to learn (Elsa needs to accept herself)\n<strong>3. A Flaw</strong> — Something that holds them back (Elsa fears her own power)\n\nThe magic happens when the Want and Need are <strong>different</strong>. The character thinks they want one thing but actually need something else.\n\n<strong>Conflict types:</strong>\n• Character vs. Character (hero vs. villain)\n• Character vs. Nature (survival stories)\n• Character vs. Self (overcoming fear or doubt)\n• Character vs. Society (fighting unfair rules)\n\nThe best stories combine multiple conflict types!`,
        quiz: {
          question: 'What makes a character feel real and interesting?',
          options: ['Being perfect at everything', 'Having a flaw that holds them back', 'Always winning', 'Never changing'],
          correctIndex: 1,
          explanation: 'Flaws make characters relatable! A perfect character is boring — we root for characters who struggle and grow.',
        },
      },
      {
        title: 'Show, Don\'t Tell',
        content: `The most powerful writing rule: <strong>Show, don't tell</strong>.\n\n<strong>Telling:</strong> "Sarah was scared."\n<strong>Showing:</strong> "Sarah's hands trembled. She pressed her back against the cold wall, listening to the footsteps getting closer."\n\nShowing uses <strong>sensory details</strong> — sight, sound, touch, smell, taste — to put the reader INSIDE the story.\n\nMore examples:\n• <strong>Tell:</strong> "The food was delicious."\n• <strong>Show:</strong> "The warm cheese stretched between her fingers, and the garlic butter made her close her eyes and sigh."\n\n• <strong>Tell:</strong> "He was angry."\n• <strong>Show:</strong> "He slammed his fist on the table. The glasses rattled."`,
        challenge: {
          type: 'text',
          prompt: 'Rewrite this "telling" sentence using "showing": "The old house was creepy."',
          placeholder: 'Describe what you see, hear, feel, or smell that makes it creepy...',
        },
      },
      {
        title: 'Build Your Story',
        content: `Now put it all together! Use this quick framework to build a story outline:\n\n<strong>1. Hero:</strong> Who is your main character? What's their flaw?\n<strong>2. Ordinary World:</strong> What's their normal life like?\n<strong>3. The Disruption:</strong> What unexpected event changes everything?\n<strong>4. The Quest:</strong> What must they do now?\n<strong>5. The Twist:</strong> What makes the quest harder than expected?\n<strong>6. The Growth:</strong> How does the hero change inside?\n<strong>7. The Climax:</strong> The biggest moment — success or failure?\n<strong>8. The New Normal:</strong> How is life different now?\n\nRemember: the best stories aren't about events — they're about how events <strong>change a person</strong>.`,
        challenge: {
          type: 'text',
          prompt: 'Write a quick story outline using the framework above. Just 2-3 sentences for each point!',
          placeholder: 'Hero: A shy robot who...\nDisruption: One day...\nQuest: It must...',
        },
      },
    ],
  },

  // ========== MATH ARENA ==========
  {
    id: 'math-1',
    realm: 'math',
    emoji: '🔢',
    title: 'Number Patterns & Sequences',
    desc: 'Crack the codes hidden inside number patterns.',
    duration: 25,
    xp: 130,
    ageRange: '8–13',
    steps: [
      {
        title: 'Patterns Are Everywhere',
        content: `Mathematics is really the study of <strong>patterns</strong>. Once you learn to see them, you'll find them everywhere!\n\nLook at this sequence:\n<strong>2, 4, 6, 8, 10, ...</strong>\n\nThe rule? Add 2 each time. Easy!\n\nNow try this one:\n<strong>1, 1, 2, 3, 5, 8, 13, 21, ...</strong>\n\nThe rule? Each number is the sum of the two before it! This famous sequence is called the <strong>Fibonacci Sequence</strong>, and it appears in nature everywhere — sunflower spirals, seashell curves, pinecone patterns, and even hurricane shapes!`,
        funFact: 'Sunflowers have 34 spirals going one way and 55 going the other — both are Fibonacci numbers!',
        interactive: {
          type: 'patternComplete',
          config: {
            rounds: [
              { sequence: ['2', '4', '6', '8', '?'], options: ['9', '10', '12', '14'], correctIndex: 1 },
              { sequence: ['1', '1', '2', '3', '5', '?'], options: ['6', '7', '8', '10'], correctIndex: 2 },
              { sequence: ['3', '6', '9', '12', '?'], options: ['14', '15', '16', '18'], correctIndex: 1 },
              { sequence: ['1', '4', '9', '16', '?'], options: ['20', '25', '30', '36'], correctIndex: 1 },
            ],
          },
        },
      },
      {
        title: 'Arithmetic Sequences',
        content: `An <strong>arithmetic sequence</strong> adds the same number each time.\n\n<strong>3, 7, 11, 15, 19, ...</strong> (adding 4)\n<strong>100, 90, 80, 70, ...</strong> (subtracting 10)\n\nThe number you add is called the <strong>common difference (d)</strong>.\n\nYou can find ANY term without listing them all:\n<strong>nth term = first term + (n-1) × d</strong>\n\nExample: What's the 50th term of 3, 7, 11, 15...?\n• First term = 3, d = 4\n• 50th term = 3 + (50-1) × 4 = 3 + 196 = <strong>199</strong>\n\nYou just skipped ahead 50 terms in one calculation!`,
        quiz: {
          question: 'In the sequence 5, 12, 19, 26, ... what is the common difference?',
          options: ['5', '6', '7', '8'],
          correctIndex: 2,
          explanation: '12 - 5 = 7, 19 - 12 = 7, 26 - 19 = 7. The common difference is 7!',
        },
      },
      {
        title: 'Geometric Sequences',
        content: `A <strong>geometric sequence</strong> multiplies by the same number each time.\n\n<strong>2, 6, 18, 54, 162, ...</strong> (×3 each time)\n<strong>1000, 100, 10, 1, ...</strong> (×0.1 each time)\n\nThe multiplier is called the <strong>common ratio (r)</strong>.\n\nGeometric sequences grow FAST. This is called <strong>exponential growth</strong>.\n\nFamous example — the <strong>chessboard problem</strong>:\nA king promised to put 1 grain of rice on the first square of a chessboard, 2 on the second, 4 on the third, doubling each time.\n\nBy square 64, there would be <strong>18,446,744,073,709,551,615</strong> grains — more rice than exists on Earth!`,
        quiz: {
          question: 'What is the common ratio in 5, 20, 80, 320, ...?',
          options: ['2', '3', '4', '15'],
          correctIndex: 2,
          explanation: '20 ÷ 5 = 4, 80 ÷ 20 = 4, 320 ÷ 80 = 4. Each term is multiplied by 4!',
        },
      },
      {
        title: 'Pattern Cracker Challenge',
        content: `Time to test your pattern-spotting skills!\n\n<strong>Level 1:</strong> 1, 4, 9, 16, 25, ?\nHint: These are 1², 2², 3², 4², 5²... Answer: <strong>36</strong> (6²)\n\n<strong>Level 2:</strong> 1, 8, 27, 64, 125, ?\nThese are 1³, 2³, 3³, 4³, 5³... Answer: <strong>216</strong> (6³)\n\n<strong>Level 3:</strong> 2, 3, 5, 7, 11, 13, ?\nThese are prime numbers! Answer: <strong>17</strong>\n\n<strong>Level 4:</strong> 1, 11, 21, 1211, 111221, ?\nThis is the "look and say" sequence — each term describes the previous one!\n1 → "one 1" → 11 → "two 1s" → 21 → "one 2, one 1" → 1211\nAnswer: <strong>312211</strong> ("three 1s, two 2s, one 1")`,
        quiz: {
          question: 'What comes next: 1, 3, 6, 10, 15, ?',
          options: ['18', '20', '21', '25'],
          correctIndex: 2,
          explanation: 'These are triangular numbers: +2, +3, +4, +5, +6. So 15 + 6 = 21!',
        },
        interactive: {
          type: 'patternComplete',
          config: {
            rounds: [
              { sequence: ['2', '3', '5', '7', '11', '?'], options: ['12', '13', '15', '17'], correctIndex: 1 },
              { sequence: ['1', '8', '27', '64', '?'], options: ['100', '125', '150', '200'], correctIndex: 1 },
              { sequence: ['1', '3', '6', '10', '?'], options: ['12', '14', '15', '20'], correctIndex: 2 },
            ],
          },
        },
      },
      {
        title: 'Patterns in Nature & Art',
        content: `Patterns aren't just math homework — they're the universe's secret code!\n\n<strong>Fibonacci in Nature:</strong>\n• Flower petals: lilies have 3, buttercups 5, daisies 34 or 55\n• Tree branches split in Fibonacci patterns\n• Your DNA helix measures 21 by 34 angstroms per cycle (both Fibonacci!)\n\n<strong>The Golden Ratio (φ ≈ 1.618):</strong>\nDivide any Fibonacci number by the previous one, and you get closer and closer to 1.618... This ratio appears in:\n• Ancient Greek architecture (the Parthenon)\n• Famous paintings (the Mona Lisa)\n• Your own body (the ratio of your forearm to hand)\n• Spiral galaxies!\n\nMath is literally the language of the universe.`,
        funFact: 'The Golden Ratio appears in the spiral of nautilus shells, hurricanes, and even the Milky Way galaxy!',
        interactive: {
          type: 'spotTheMatch',
          config: {
            instruction: 'Tap all the Fibonacci numbers!',
            items: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '13', '15', '21'],
            correctItems: ['1', '2', '3', '5', '8', '13', '21'],
            timeLimit: 20,
          },
        },
      },
    ],
  },
  {
    id: 'math-2',
    realm: 'math',
    emoji: '🧩',
    title: 'Logic Puzzle Lab',
    desc: 'Train your brain with puzzles that teach logical thinking.',
    duration: 25,
    xp: 140,
    ageRange: '9–15',
    steps: [
      {
        title: 'Think Like a Detective',
        content: `Logical thinking is about using <strong>clues</strong> and <strong>rules</strong> to figure out what must be true.\n\nHere's a simple logic puzzle:\n\n<strong>Three friends — Alex, Blake, and Casey — each have a different pet: a cat, a dog, and a fish.</strong>\n• Alex is allergic to fur.\n• Blake's pet can do tricks.\n\nCan you figure out who has which pet?\n\n<strong>Solution:</strong>\n• Alex is allergic to fur → Alex has the <strong>fish</strong> (no fur)\n• Blake's pet does tricks → Blake has the <strong>dog</strong> (dogs do tricks, fish don't)\n• That leaves Casey with the <strong>cat</strong>\n\nThis method is called <strong>process of elimination</strong> — ruling out what's impossible to find what's true!`,
        funFact: 'Sherlock Holmes used a method called "deduction" — eliminating impossible options until only the truth remains!',
      },
      {
        title: 'Truth Tables & Logic Gates',
        content: `Computers think using logic! The building blocks are <strong>AND</strong>, <strong>OR</strong>, and <strong>NOT</strong>.\n\n<strong>AND</strong> — Both must be true\n• "I'll go outside IF it's sunny AND I've finished homework"\n• Sunny ✓ + Homework done ✓ = Go outside ✓\n• Sunny ✓ + Homework not done ✗ = Stay inside ✗\n\n<strong>OR</strong> — At least one must be true\n• "I'll have juice OR water"\n• Either one (or both) works!\n\n<strong>NOT</strong> — Flips true to false\n• NOT raining = dry\n\nEvery computer chip in the world — in your phone, game console, car — is built from billions of these simple logic gates!`,
        quiz: {
          question: 'If a rule says "You can play IF homework is done AND room is clean," what happens if only homework is done?',
          options: ['You can play', 'You cannot play', 'Only on weekends', 'Depends on mood'],
          correctIndex: 1,
          explanation: 'With AND, BOTH conditions must be true. If only one is true, the result is false — no playing!',
        },
        interactive: {
          type: 'spotTheMatch',
          config: {
            instruction: 'Tap all the TRUE statements for AND logic!',
            items: [
              '☀️ AND ✅ = Go out',
              '☀️ AND ❌ = Go out',
              '❌ AND ❌ = Go out',
              '☀️ AND ✅ = Stay',
              '❌ AND ✅ = Go out',
              '✅ AND ✅ = TRUE',
            ],
            correctItems: ['☀️ AND ✅ = Go out', '✅ AND ✅ = TRUE'],
            timeLimit: 20,
          },
        },
      },
      {
        title: 'The River Crossing Puzzle',
        content: `This is one of the oldest logic puzzles in history (from the year 800 AD!):\n\n<strong>A farmer must cross a river with a fox, a chicken, and a bag of grain.</strong>\n• The boat fits only the farmer + one item\n• If left alone: the fox eats the chicken, or the chicken eats the grain\n• How do you get everything across safely?\n\n<strong>Solution:</strong>\n1. Take the <strong>chicken</strong> across\n2. Go back alone\n3. Take the <strong>fox</strong> across\n4. Bring the <strong>chicken back</strong> (this is the trick!)\n5. Take the <strong>grain</strong> across\n6. Go back alone\n7. Take the <strong>chicken</strong> across\n\n<strong>7 trips!</strong> The key insight is step 4 — sometimes you have to go backwards to move forward!`,
        quiz: {
          question: 'In the river crossing puzzle, what is the key trick?',
          options: ['Leaving the fox with the grain', 'Bringing the chicken back after taking the fox', 'Taking two items at once', 'Swimming across'],
          correctIndex: 1,
          explanation: 'The counterintuitive step of bringing the chicken BACK is what makes the puzzle solvable!',
        },
        interactive: {
          type: 'dragSort',
          config: {
            instruction: 'Put the river crossing steps in order!',
            items: [
              'Take chicken across',
              'Go back alone',
              'Take fox across',
              'Bring chicken back',
              'Take grain across',
              'Go back alone',
              'Take chicken across',
            ],
          },
        },
      },
      {
        title: 'Lateral Thinking Puzzles',
        content: `These puzzles need creative thinking — looking at things from unexpected angles!\n\n<strong>Puzzle 1:</strong> A man pushes his car to a hotel and tells the owner he's bankrupt. Why?\nAnswer: He's playing <strong>Monopoly</strong>!\n\n<strong>Puzzle 2:</strong> How can you drop a raw egg onto a concrete floor without cracking it?\nAnswer: Concrete floors are pretty hard to crack! (The floor won't crack.)\n\n<strong>Puzzle 3:</strong> A man is found dead in a field with an unopened package. What happened?\nAnswer: His <strong>parachute</strong> didn't open.\n\n<strong>The lesson:</strong> Your brain makes assumptions automatically. Lateral thinking means questioning those assumptions. When you're stuck, ask: "What am I assuming that might not be true?"`,
        funFact: 'Edward de Bono coined the term "lateral thinking" in 1967. He argued it\'s just as important as traditional logical thinking!',
      },
      {
        title: 'Create & Solve',
        content: `Now try this logic grid puzzle!\n\n<strong>Four students — Kim, Leo, Mia, and Noah — each play a different instrument: drums, flute, guitar, and piano.</strong>\n\nClues:\n1. Kim doesn't play any string instruments\n2. Mia plays an instrument you blow into\n3. Noah and the guitar player are best friends (so Noah doesn't play guitar)\n4. Leo hates percussion instruments\n\n<strong>Work it out:</strong>\n• Clue 2: Mia plays <strong>flute</strong> (the only instrument you blow into)\n• Clue 1: Kim doesn't play guitar (strings) → Kim plays drums or piano\n• Clue 4: Leo doesn't play drums → Leo plays guitar or piano\n• Clue 3: Noah doesn't play guitar → Since Leo could play guitar, Leo plays <strong>guitar</strong>\n• That leaves drums and piano for Kim and Noah\n• Clue 1: Kim doesn't play strings, but both drums and piano aren't strings... Kim plays <strong>drums</strong> (percussion fits), Noah plays <strong>piano</strong>!`,
        quiz: {
          question: 'In the puzzle above, what instrument does Leo play?',
          options: ['Drums', 'Guitar', 'Piano', 'Flute'],
          correctIndex: 1,
          explanation: 'By elimination: Mia has flute, Leo can\'t have drums (hates percussion), and Noah can\'t have guitar. So Leo plays guitar!',
        },
      },
    ],
  },

  // ========== ART STUDIO ==========
  {
    id: 'art-1',
    realm: 'art',
    emoji: '🎨',
    title: 'Color Theory Magic',
    desc: 'Master the science of color and create stunning combinations.',
    duration: 20,
    xp: 100,
    ageRange: '7–13',
    steps: [
      {
        title: 'The Color Wheel',
        content: `Colors aren't random — they follow rules! The <strong>color wheel</strong> organizes all colors in a circle.\n\n<strong>Primary Colors:</strong> Red, Blue, Yellow\nThese can't be made by mixing other colors.\n\n<strong>Secondary Colors:</strong> Orange, Green, Purple\nMade by mixing two primary colors:\n• Red + Yellow = <strong>Orange</strong>\n• Blue + Yellow = <strong>Green</strong>\n• Red + Blue = <strong>Purple</strong>\n\n<strong>Tertiary Colors:</strong> Made by mixing primary + secondary\n• Red-Orange, Yellow-Green, Blue-Purple, etc.\n\nThe color wheel was invented by <strong>Sir Isaac Newton</strong> in 1666 — yes, the gravity guy also figured out colors!`,
        funFact: 'Dogs see colors, but only blue and yellow. They can\'t see red or green — they see them as shades of yellow and blue!',
      },
      {
        title: 'Warm vs. Cool Colors',
        content: `Colors have "temperatures"!\n\n<strong>Warm Colors:</strong> Red, Orange, Yellow\n• Feel energetic, exciting, cozy\n• Seem to "come forward" in a picture\n• Used for: sunsets, fire, excitement, hunger (McDonald's uses red and yellow!)\n\n<strong>Cool Colors:</strong> Blue, Green, Purple\n• Feel calm, peaceful, mysterious\n• Seem to "go back" in a picture\n• Used for: water, sky, forest, relaxation\n\n<strong>Pro tip:</strong> Artists use this to create <strong>depth</strong>. Paint foreground objects in warm colors and background in cool colors — the picture instantly looks 3D!`,
        quiz: {
          question: 'Why do many fast-food restaurants use red and yellow in their logos?',
          options: ['They\'re the cheapest colors to print', 'Warm colors stimulate appetite and energy', 'They\'re the only colors kids can see', 'No reason — it\'s random'],
          correctIndex: 1,
          explanation: 'Red and yellow are warm colors that increase excitement and appetite — perfect for making you hungry!',
        },
        interactive: {
          type: 'spotTheMatch',
          config: {
            instruction: 'Tap all the WARM colors!',
            items: ['🔴 Red', '🔵 Blue', '🟠 Orange', '🟢 Green', '🟡 Yellow', '🟣 Purple', '🟤 Brown', '⚪ White'],
            correctItems: ['🔴 Red', '🟠 Orange', '🟡 Yellow'],
            timeLimit: 15,
          },
        },
      },
      {
        title: 'Color Harmonies',
        content: `Certain color combinations always look great together. These are called <strong>color harmonies</strong>:\n\n<strong>Complementary:</strong> Colors opposite on the wheel\n• Red + Green, Blue + Orange, Yellow + Purple\n• High contrast, eye-catching (used in superhero costumes!)\n\n<strong>Analogous:</strong> Colors next to each other\n• Blue + Blue-Green + Green\n• Peaceful, natural feeling\n\n<strong>Triadic:</strong> Three colors equally spaced\n• Red + Yellow + Blue\n• Vibrant and balanced\n\n<strong>Monochromatic:</strong> One color in different shades\n• Light blue + Medium blue + Dark blue\n• Elegant and clean\n\nEvery beautiful design, painting, and movie scene uses one of these harmonies!`,
        quiz: {
          question: 'What are complementary colors?',
          options: ['Colors that are next to each other on the wheel', 'Colors that are opposite each other on the wheel', 'Any three colors', 'Shades of the same color'],
          correctIndex: 1,
          explanation: 'Complementary colors sit directly across from each other on the color wheel, creating maximum contrast!',
        },
        interactive: {
          type: 'memory',
          config: {
            pairs: [
              { a: 'Red', b: 'Green' },
              { a: 'Blue', b: 'Orange' },
              { a: 'Yellow', b: 'Purple' },
              { a: '🎨', b: 'Complementary' },
              { a: '🌈', b: 'Analogous' },
              { a: '△', b: 'Triadic' },
            ],
          },
        },
      },
      {
        title: 'Colors & Emotions',
        content: `Colors affect how we <strong>feel</strong> — artists and designers use this on purpose!\n\n<strong>Red:</strong> Energy, passion, danger, excitement\n<strong>Blue:</strong> Trust, calm, sadness, reliability (used by banks and social media)\n<strong>Yellow:</strong> Happiness, optimism, caution\n<strong>Green:</strong> Nature, growth, health, money\n<strong>Purple:</strong> Creativity, mystery, royalty\n<strong>Orange:</strong> Fun, warmth, enthusiasm\n<strong>Black:</strong> Elegance, power, mystery\n<strong>White:</strong> Purity, simplicity, space\n\n<strong>Movie directors use color all the time:</strong>\n• Pixar's "Inside Out" — each emotion IS a color\n• The Matrix — green tint = inside the simulation\n• Frozen — blue = Elsa's ice magic\n\nNext time you watch a movie, notice the dominant colors in each scene!`,
        funFact: 'In ancient Rome, purple dye was so expensive (made from sea snails) that only emperors could wear it. That\'s why purple represents royalty!',
      },
      {
        title: 'Design Your Palette',
        content: `Now it's your turn to create a color palette!\n\n<strong>Mission:</strong> Design a color scheme for one of these:\n\n<strong>Option A:</strong> A calming bedroom app\nThink: What colors feel peaceful? (Hint: cool + muted)\n\n<strong>Option B:</strong> A sports energy drink brand\nThink: What colors feel exciting? (Hint: warm + bold)\n\n<strong>Option C:</strong> A nature documentary poster\nThink: What colors feel natural? (Hint: earth tones + greens)\n\nFor each, pick:\n• 1 main color\n• 1 supporting color\n• 1 accent (small pop of contrast)\n\nRemember the rules: use a harmony (complementary, analogous, or triadic) and think about the emotions you want to create!`,
        challenge: {
          type: 'text',
          prompt: 'Describe your color palette: which option did you pick, and what 3 colors did you choose? Explain why!',
          placeholder: 'I chose Option B (energy drink). My main color is...',
        },
        interactive: {
          type: 'colorMixer',
          config: {
            targets: [
              { name: 'Sunset Orange', r: 255, g: 140, b: 50 },
              { name: 'Ocean Blue', r: 30, g: 144, b: 255 },
              { name: 'Forest Green', r: 34, g: 139, b: 34 },
            ],
          },
        },
      },
    ],
  },
  {
    id: 'art-2',
    realm: 'art',
    emoji: '✏️',
    title: 'Pixel Art Workshop',
    desc: 'Learn digital art fundamentals by creating pixel art characters.',
    duration: 25,
    xp: 110,
    ageRange: '7–14',
    steps: [
      {
        title: 'What Is Pixel Art?',
        content: `<strong>Pixel art</strong> is a form of digital art where images are made by placing individual colored squares (pixels) on a grid.\n\nIt's the art style that built the video game industry! Games like:\n• <strong>Super Mario Bros</strong> (1985) — Mario was only 16×16 pixels\n• <strong>Pokémon</strong> (1996) — Each Pokémon was a tiny pixel sprite\n• <strong>Minecraft</strong> — The entire game is pixel-based!\n\nPixel art is great for beginners because:\n1. You don't need drawing skills — just place colored squares\n2. Small canvas = less overwhelming\n3. Limitations spark creativity\n4. It looks awesome!`,
        funFact: 'Mario has a mustache and cap because in 1981, with only 16 pixels, it was easier to draw a hat than hair, and a mustache than a mouth!',
        interactive: {
          type: 'memory',
          config: {
            pairs: [
              { a: '🎮', b: '16×16 pixels' },
              { a: '👾', b: 'Space Invaders' },
              { a: '🍄', b: 'Super Mario' },
              { a: '⚡', b: 'Pokémon' },
              { a: '⛏️', b: 'Minecraft' },
              { a: '🟫', b: 'Pixel Grid' },
            ],
          },
        },
      },
      {
        title: 'The Basics: Shapes & Outlines',
        content: `Start every pixel art piece with an <strong>outline</strong>.\n\n<strong>Key rules:</strong>\n\n1. <strong>Avoid jaggies</strong> — Staircase patterns look rough. Instead of jumping 1-2-1-2 pixels, use smooth sequences: 1-2-3-3-2-1\n\n2. <strong>Single-pixel outlines</strong> — Keep outlines 1 pixel thick for a clean look\n\n3. <strong>Start simple</strong> — Begin with basic shapes:\n   • Circle: Hard to draw! Use a pattern like 4-2-1-1-1-1-2-4 for the curve\n   • Square: Easy — just fill a rectangle\n   • Triangle: Step up diagonally\n\n4. <strong>Work small</strong> — Start with a 16×16 or 32×32 grid. The constraint forces you to be creative!\n\nProfessional pixel artists say: if it doesn't look good at 1x zoom, no amount of detail will fix it.`,
        quiz: {
          question: 'Why did early game designers use pixel art?',
          options: ['They thought it looked cool', 'Computers had very limited memory and resolution', 'It was faster to make than 3D', 'They didn\'t know about other art styles'],
          correctIndex: 1,
          explanation: 'Early computers and consoles had very limited memory, so every pixel had to count. This limitation became an art form!',
        },
      },
      {
        title: 'Color & Shading',
        content: `Pixel art uses <strong>limited color palettes</strong> — usually 4 to 16 colors.\n\n<strong>Shading with just 3 colors per object:</strong>\n1. <strong>Base color</strong> — The main color\n2. <strong>Shadow</strong> — A darker, slightly different hue\n3. <strong>Highlight</strong> — A lighter version\n\n<strong>Pro tips:</strong>\n• Don't just make darker = more black. Instead, shift the hue:\n  - Light skin: yellow highlight → peach base → reddish shadow\n  - Green leaf: yellow-green highlight → green base → blue-green shadow\n\n• <strong>Pick a light direction</strong> and stay consistent (usually top-left)\n\n• <strong>Dithering</strong>: Alternate two colors in a checkerboard pattern to create a blended look — like how old newspapers printed photos!\n\n<strong>Tip:</strong> Fewer colors = more cohesive art. Limit yourself!`,
        funFact: 'The original Game Boy could only display 4 shades of green-gray. Artists created incredible games within this limitation!',
      },
      {
        title: 'Character Design in Pixels',
        content: `Let's design a character! Follow this process:\n\n<strong>Step 1: Silhouette (8×8 grid)</strong>\nSketch the basic shape using only black. Can you recognize the character from just the outline? If yes, it's a good design!\n\n<strong>Step 2: Base Colors</strong>\nFill in 2-3 main colors. Keep it simple.\n\n<strong>Step 3: Details</strong>\nAdd eyes (1-2 pixels each), mouth, hair, clothing.\n\n<strong>Step 4: Shading</strong>\nAdd shadow and highlight colors.\n\n<strong>Common character types to try:</strong>\n• A brave knight (helmet + sword)\n• A cute animal (round shape + ears)\n• A wizard (pointed hat + staff)\n• A robot (square body + antenna)\n\nRemember: with pixel art, <strong>suggestion is better than detail</strong>. Two dots and a line can read as a face!`,
        challenge: {
          type: 'text',
          prompt: 'Describe a pixel art character you would create! What would they look like? What colors would you use?',
          placeholder: 'My character is a tiny space explorer with a round blue helmet...',
        },
        interactive: {
          type: 'drawing',
          config: {
            prompt: 'Draw your own pixel art character! Use big squares for a pixel look.',
          },
        },
      },
      {
        title: 'Animation: Bringing Pixels to Life',
        content: `Pixel art animation uses <strong>frames</strong> — slightly different images shown rapidly to create motion.\n\n<strong>A simple walk cycle needs 4 frames:</strong>\n1. Standing (neutral)\n2. Right leg forward\n3. Standing (passing)\n4. Left leg forward\n\nLoop those 4 frames and your character walks!\n\n<strong>Animation principles:</strong>\n• <strong>Squash & stretch</strong>: Make things squash on impact and stretch when jumping\n• <strong>Anticipation</strong>: Before jumping, crouch down first\n• <strong>Follow-through</strong>: Hair and capes keep moving after the character stops\n\n<strong>Start simple:</strong>\n• A blinking eye (2 frames: open, closed)\n• A bouncing ball (4 frames: up, squash, up, stretch)\n• A flickering flame (3 frames with shifting pixels)\n\nFree tools to try: <strong>Piskel</strong> (browser-based), <strong>Aseprite</strong>, or <strong>Lospec</strong> for palettes!`,
        quiz: {
          question: 'How many frames does a basic walk cycle typically need?',
          options: ['2 frames', '4 frames', '12 frames', '24 frames'],
          correctIndex: 1,
          explanation: 'A basic walk cycle uses 4 frames — neutral, right step, neutral, left step — and loops them continuously!',
        },
      },
    ],
  },

  // ========== CODE CAVE ==========
  {
    id: 'code-1',
    realm: 'code',
    emoji: '🤖',
    title: 'Think Like a Computer',
    desc: 'Learn how computers make decisions using algorithms.',
    duration: 25,
    xp: 130,
    ageRange: '8–14',
    steps: [
      {
        title: 'What Is an Algorithm?',
        content: `An <strong>algorithm</strong> is just a set of step-by-step instructions to solve a problem. You already use algorithms every day!\n\n<strong>Making a sandwich is an algorithm:</strong>\n1. Get two slices of bread\n2. Spread peanut butter on one slice\n3. Spread jelly on the other\n4. Press slices together\n5. Cut diagonally (the correct way!)\n\nComputers need VERY specific algorithms because they can't guess what you mean. If you say "spread peanut butter," a computer might spread it on the table, the floor, or its own face.\n\n<strong>A good algorithm is:</strong>\n• Clear — no ambiguity\n• Ordered — steps happen in the right sequence\n• Finite — it ends at some point (an algorithm that runs forever is a bug!)`,
        funFact: 'The word "algorithm" comes from the name of a 9th-century Persian mathematician, Muhammad ibn Musa al-Khwarizmi!',
        interactive: {
          type: 'dragSort',
          config: {
            instruction: 'Put the sandwich-making algorithm in order!',
            items: [
              'Get two slices of bread',
              'Spread peanut butter on one',
              'Spread jelly on the other',
              'Press slices together',
              'Cut diagonally',
            ],
          },
        },
      },
      {
        title: 'Conditionals: If-Then-Else',
        content: `Computers make decisions using <strong>conditionals</strong> — if-then-else rules.\n\n<strong>Example: Getting dressed algorithm</strong>\nIF it's raining THEN grab an umbrella\nELSE IF it's sunny THEN wear sunglasses\nELSE wear a hat\n\n<strong>Nesting conditionals:</strong>\nIF you're hungry THEN\n  IF there's pizza THEN eat pizza\n  ELSE IF there's fruit THEN eat fruit\n  ELSE make a sandwich\nELSE keep playing\n\nEvery app on your phone uses thousands of these decisions:\n• IF password correct THEN log in ELSE show error\n• IF battery < 20% THEN show warning\n• IF message received THEN show notification\n\nConditionals are binary — the answer is always YES (true) or NO (false). There's no "maybe" in computer logic!`,
        quiz: {
          question: 'What does a conditional (if-then-else) do?',
          options: ['Repeats an action', 'Makes a decision based on a condition', 'Stores information', 'Connects to the internet'],
          correctIndex: 1,
          explanation: 'Conditionals check if something is true or false, then choose which action to take based on the answer!',
        },
      },
      {
        title: 'Loops: Repeat It!',
        content: `Instead of writing the same instruction 100 times, we use <strong>loops</strong>!\n\n<strong>Types of loops:</strong>\n\n<strong>FOR loop</strong> — Repeat a specific number of times\nFOR each student in the class:\n  Say "Good morning, [name]!"\n\n<strong>WHILE loop</strong> — Repeat while a condition is true\nWHILE there are dishes in the sink:\n  Wash one dish\n\n<strong>Real examples:</strong>\n• A game loop: WHILE player is alive → update screen, check inputs, move enemies\n• Social media feed: FOR each post → display it on screen\n• Music player: WHILE playlist is not empty → play next song\n\n<strong>Danger!</strong> If you forget to change the condition, you get an <strong>infinite loop</strong>:\nWHILE 1 + 1 = 2:\n  Print "hello"\n(This never stops because 1+1 always equals 2!)`,
        quiz: {
          question: 'What causes an infinite loop?',
          options: ['Running out of memory', 'The loop condition never becomes false', 'Using too many variables', 'Forgetting the ELSE statement'],
          correctIndex: 1,
          explanation: 'An infinite loop happens when the condition is always true, so the loop never has a reason to stop!',
        },
      },
      {
        title: 'Sorting Algorithms',
        content: `How do you sort a messy list of numbers? Computers have clever methods!\n\n<strong>Bubble Sort</strong> (simple but slow):\nCompare pairs and swap if they're out of order. Repeat until sorted.\n\nList: [5, 3, 8, 1]\n• Compare 5,3 → swap → [3, 5, 8, 1]\n• Compare 5,8 → fine → [3, 5, 8, 1]\n• Compare 8,1 → swap → [3, 5, 1, 8]\n• Start over... [3, 1, 5, 8]\n• Start over... [1, 3, 5, 8] ✓ Done!\n\n<strong>Why it matters:</strong>\n• Google sorts billions of search results in milliseconds\n• Your contacts are sorted alphabetically\n• Spotify sorts songs by popularity\n• Video games sort scores for leaderboards\n\nBetter algorithms (like <strong>Quick Sort</strong>) can sort millions of items in seconds, while Bubble Sort would take hours!`,
        funFact: 'Barack Obama was once asked in a tech interview how to sort a million numbers. He answered "bubble sort" — which isn\'t the best answer, but showed he knew some computer science!',
        interactive: {
          type: 'dragSort',
          config: {
            instruction: 'Sort these numbers from smallest to largest!',
            items: ['42', '17', '8', '95', '23', '61', '3'],
          },
        },
      },
      {
        title: 'Debug the Code!',
        content: `<strong>Debugging</strong> means finding and fixing errors in code. It's what programmers spend most of their time doing!\n\nThe word "debugging" came from <strong>Grace Hopper</strong>, who found an actual moth stuck in a computer in 1947!\n\n<strong>Try to find the bugs:</strong>\n\n<strong>Bug 1:</strong>\nFOR number from 1 to 10:\n  IF number is even THEN print number\nOutput: 2, 4, 6, 8, 10\nLooks right! No bug here.\n\n<strong>Bug 2:</strong>\nSet total = 0\nFOR number from 1 to 5:\n  Set total = number\nPrint total\nExpected: 15 (sum of 1+2+3+4+5)\nActual output: 5\n<strong>Bug:</strong> Should be "total = total + number" not "total = number"!\n\n<strong>Bug 3:</strong>\nWHILE temperature > 100:\n  Turn on fan\nBug: We never update the temperature inside the loop! The fan turns on forever because temperature never changes. We need: "Check temperature again" inside the loop.`,
        quiz: {
          question: 'Where does the word "debugging" come from?',
          options: ['A video game character', 'A real moth found in a computer', 'A programming language name', 'A math formula'],
          correctIndex: 1,
          explanation: 'Grace Hopper found an actual moth causing errors in a Harvard computer in 1947 and taped it in the logbook as the "first actual case of bug being found"!',
        },
        interactive: {
          type: 'spotTheMatch',
          config: {
            instruction: 'Tap all the lines that contain BUGS!',
            items: [
              'total = 0',
              'FOR i = 1 to 5',
              'total = i',
              'print total',
              'WHILE temp > 100',
              'turn on fan',
              'temp = temp - 1',
              'IF x > 0 print x',
            ],
            correctItems: ['total = i', 'turn on fan'],
            timeLimit: 25,
          },
        },
      },
    ],
  },
  {
    id: 'code-2',
    realm: 'code',
    emoji: '🎮',
    title: 'Game Design Basics',
    desc: 'Learn the principles behind how video games are created.',
    duration: 25,
    xp: 120,
    ageRange: '9–15',
    steps: [
      {
        title: 'The Game Loop',
        content: `Every video game runs on one simple concept: the <strong>game loop</strong>.\n\n60 times per second, the game does three things:\n\n<strong>1. INPUT</strong> — Check what the player is doing\n   (pressing buttons, moving mouse, touching screen)\n\n<strong>2. UPDATE</strong> — Calculate what happens next\n   (move characters, check collisions, update scores)\n\n<strong>3. RENDER</strong> — Draw everything on screen\n   (backgrounds, characters, effects, UI)\n\nThen repeat. Forever. At 60 frames per second, this loop runs <strong>216,000 times per hour</strong>!\n\nWhen a game "lags," it means the UPDATE step is taking too long, and the loop can't complete 60 times per second. That's why powerful computers can run games more smoothly.`,
        funFact: 'The human eye can process about 30-60 frames per second, which is why 60 FPS feels smooth. Some competitive gamers play at 240 FPS for even tinier advantages!',
        interactive: {
          type: 'dragSort',
          config: {
            instruction: 'Put the game loop steps in the right order!',
            items: [
              'INPUT — Check player actions',
              'UPDATE — Calculate game state',
              'RENDER — Draw to screen',
            ],
          },
        },
      },
      {
        title: 'Collision Detection',
        content: `How does a game know when Mario lands on a platform or a bullet hits an enemy?\n\n<strong>Collision detection!</strong> The game checks if any objects are overlapping.\n\n<strong>Simple method — Bounding Box:</strong>\nDraw invisible rectangles around every object. If two rectangles overlap, it's a collision!\n\nIF player.right > enemy.left AND\n   player.left < enemy.right AND\n   player.bottom > enemy.top AND\n   player.top < enemy.bottom\nTHEN collision detected!\n\n<strong>This runs every frame</strong> — for every pair of objects that could collide. In a complex game with 100 objects, that's potentially 4,950 collision checks per frame, 60 times per second = <strong>297,000 checks per second</strong>!\n\nThat's why game developers spend so much time optimizing collision detection.`,
        quiz: {
          question: 'What is the simplest form of collision detection?',
          options: ['Pixel-perfect checking', 'Bounding box (rectangle overlap)', 'AI prediction', 'Sound detection'],
          correctIndex: 1,
          explanation: 'Bounding boxes draw invisible rectangles around objects and check if they overlap — fast and simple!',
        },
        interactive: {
          type: 'memory',
          config: {
            pairs: [
              { a: 'Bounding Box', b: 'Rectangle collision' },
              { a: 'Pixel Perfect', b: 'Exact shape match' },
              { a: '60 FPS', b: 'Frames per second' },
              { a: 'Hitbox', b: 'Collision area' },
              { a: 'Physics', b: 'Gravity & movement' },
              { a: 'Sprite', b: 'Game character image' },
            ],
          },
        },
      },
      {
        title: 'Game Feel & Juice',
        content: `What makes a game feel <strong>satisfying</strong> to play? Game designers call this <strong>"game juice"</strong>!\n\n<strong>Screen shake</strong> — The screen vibrates on impacts\n<strong>Particles</strong> — Sparkles, dust, explosions on actions\n<strong>Squash & stretch</strong> — Characters squish when landing\n<strong>Sound effects</strong> — Punchy sounds for every action\n<strong>Freeze frames</strong> — A tiny pause (1-3 frames) on big hits\n<strong>Color flash</strong> — Enemies flash white when hit\n\nCompare:\n• <strong>Without juice:</strong> You press jump. Character moves up, then down.\n• <strong>With juice:</strong> Character crouches slightly, springs up with a dust cloud, swooshes through the air, squashes on landing with particles, and a satisfying "boing" sound plays.\n\nSame action. Completely different <strong>feeling</strong>. This is why some games feel amazing and others feel flat!`,
        funFact: 'The famous "oof" sound effect from Roblox (originally from a game called Messiah) was heard billions of times before being replaced in 2022!',
      },
      {
        title: 'Level Design Principles',
        content: `Great level design <strong>teaches without words</strong>.\n\n<strong>Nintendo's philosophy (from Mario):</strong>\n1. <strong>Introduce</strong> — Show a new mechanic in a safe environment\n   (First goomba appears with room to react)\n2. <strong>Develop</strong> — Add complexity\n   (Goombas near pits)\n3. <strong>Twist</strong> — Surprise the player\n   (Goombas paired with other enemies)\n4. <strong>Conclude</strong> — Test mastery\n   (A challenging sequence using everything learned)\n\n<strong>Other principles:</strong>\n• <strong>Leading the eye</strong> — Use coins, lights, or color to guide players\n• <strong>Risk vs. reward</strong> — Dangerous paths should have better rewards\n• <strong>Rest areas</strong> — Give players safe spots between challenges\n• <strong>The "3 rule"</strong> — Players usually understand a pattern after seeing it 3 times`,
        quiz: {
          question: 'What is Nintendo\'s first step when introducing a new game mechanic?',
          options: ['Make it really hard immediately', 'Show it in a safe environment first', 'Give written instructions', 'Let players figure it out randomly'],
          correctIndex: 1,
          explanation: 'Nintendo introduces new mechanics in safe environments first, so players can learn without the pressure of dying!',
        },
      },
      {
        title: 'Design Your Own Game',
        content: `Let's design a game concept using everything we've learned!\n\n<strong>Your Game Design Document (GDD):</strong>\n\n<strong>1. Core Mechanic</strong> — What's the one main action? (jumping, shooting, building, solving)\n\n<strong>2. Goal</strong> — What is the player trying to achieve?\n\n<strong>3. Challenge</strong> — What makes it hard? (enemies, time, puzzles, resource management)\n\n<strong>4. Juice</strong> — What makes actions feel satisfying? (sounds, particles, screen shake)\n\n<strong>5. Progression</strong> — How does it get harder? (new enemies, faster speed, bigger levels)\n\n<strong>6. Unique Hook</strong> — What makes YOUR game different from everything else?\n\nThe best game ideas are simple to understand but deep to master. "Easy to learn, hard to master" — that's the golden rule of game design!`,
        challenge: {
          type: 'text',
          prompt: 'Design your game concept! Fill in each of the 6 points above.',
          placeholder: 'Core Mechanic: The player can reverse gravity...\nGoal: Reach the exit of each room...',
        },
      },
    ],
  },

  // ========== HISTORY VOYAGER ==========
  {
    id: 'hist-1',
    realm: 'history',
    emoji: '🏛️',
    title: 'Ancient Inventions',
    desc: 'Discover mind-blowing inventions from thousands of years ago.',
    duration: 25,
    xp: 110,
    ageRange: '8–14',
    steps: [
      {
        title: 'Ancient Engineering Marvels',
        content: `Ancient people were far more clever than we give them credit for. They solved incredible engineering problems without computers, electricity, or modern tools!\n\n<strong>The Great Pyramid of Giza (2560 BC)</strong>\n• 2.3 million stone blocks, each weighing 2.5 tons\n• So precisely built that the base is level to within 2.1 centimeters across 230 meters\n• Aligned almost perfectly with true north\n• Was the tallest structure on Earth for 3,800 years!\n\nHow did they do it? Using ramps, levers, water lubrication, and incredible organization. About 20,000-30,000 workers (NOT slaves — they were paid and well-fed) worked in rotating teams.`,
        funFact: 'Cleopatra lived closer in time to the Moon landing (1969) than to the building of the Great Pyramid. The pyramid was already 2,500 years old when she was born!',
        interactive: {
          type: 'memory',
          config: {
            pairs: [
              { a: '🏛️', b: 'Pyramid of Giza' },
              { a: '⚙️', b: 'Antikythera' },
              { a: '🔋', b: 'Baghdad Battery' },
              { a: '🚰', b: 'Roman Plumbing' },
              { a: '📜', b: 'Paper (China)' },
              { a: '🧭', b: 'Compass' },
            ],
          },
        },
      },
      {
        title: 'The Antikythera Mechanism',
        content: `In 1901, divers found a corroded lump of bronze in a Roman shipwreck near the Greek island of Antikythera. It turned out to be the <strong>world's first computer</strong> — built around <strong>100 BC</strong>!\n\nThe <strong>Antikythera Mechanism</strong> was a hand-cranked device with at least 30 interlocking bronze gears. It could:\n\n• Predict <strong>solar and lunar eclipses</strong>\n• Track the <strong>positions of the Sun, Moon, and planets</strong>\n• Calculate the dates of the <strong>Olympic Games</strong>\n• Display the <strong>phase of the Moon</strong>\n\nNothing this complex was built again for over <strong>1,400 years</strong>!\n\nScientists used X-ray imaging to study the gears inside without opening it. The craftsmanship is so precise that it's comparable to 18th-century clockwork.`,
        quiz: {
          question: 'What could the Antikythera Mechanism predict?',
          options: ['Earthquakes', 'Solar and lunar eclipses', 'The weather', 'Volcanic eruptions'],
          correctIndex: 1,
          explanation: 'This ancient "computer" from 100 BC could predict eclipses and track planetary positions using intricate bronze gears!',
        },
      },
      {
        title: 'Ancient Batteries & Plumbing',
        content: `<strong>The Baghdad Battery (250 BC)</strong>\nArchaeologists found clay jars in Iraq containing a copper cylinder and iron rod. When filled with vinegar or lemon juice, they produce about <strong>1 volt of electricity</strong>!\n\nWere these ancient batteries? We're not sure — they might have been used for electroplating (coating objects with thin metal layers) or for some other purpose. The mystery continues!\n\n<strong>Roman Plumbing (300 BC – 400 AD)</strong>\nThe Romans built an incredible water system:\n• <strong>Aqueducts</strong> carried water over 50+ miles using only gravity\n• Lead and terracotta <strong>pipes</strong> delivered water to homes\n• Public <strong>flush toilets</strong> (with running water underneath!)\n• <strong>Heated floors</strong> (hypocaust system — hot air circulated under raised floors)\n\nAfter Rome fell, Europe didn't have plumbing this good again for over 1,000 years!`,
        quiz: {
          question: 'How did Roman aqueducts move water over long distances?',
          options: ['Electric pumps', 'Gravity and precise engineering', 'Animal power', 'Wind turbines'],
          correctIndex: 1,
          explanation: 'Romans designed aqueducts with a very slight downward slope so gravity would move water naturally — no pumps needed!',
        },
      },
      {
        title: 'Chinese Inventions That Changed the World',
        content: `Ancient China produced inventions that transformed human civilization:\n\n<strong>Paper (105 AD)</strong>\nCai Lun created paper from tree bark, rags, and fishing nets. Before this, writing was done on bamboo strips, silk, or animal skins. Paper made knowledge accessible to everyone.\n\n<strong>Printing (1040 AD)</strong>\nBi Sheng invented <strong>movable type printing</strong> — 400 years before Gutenberg in Europe! Individual character blocks could be rearranged to print any text.\n\n<strong>Gunpowder (850 AD)</strong>\nIronically, Chinese alchemists discovered gunpowder while trying to create a potion for <strong>immortality</strong>. They mixed saltpeter, sulfur, and charcoal — and got explosions instead of eternal life!\n\n<strong>Compass (200 BC)</strong>\nFirst compasses used lodestone (natural magnets) and were originally used for fortune-telling, not navigation!`,
        funFact: 'Ancient Chinese sailors discovered that a magnetized needle floating in water always points north — this led to the magnetic compass that enabled global exploration!',
        interactive: {
          type: 'dragSort',
          config: {
            instruction: 'Put these Chinese inventions in chronological order!',
            items: [
              'Compass (200 BC)',
              'Paper (105 AD)',
              'Gunpowder (850 AD)',
              'Printing (1040 AD)',
            ],
          },
        },
      },
      {
        title: 'Lost Technologies',
        content: `Some ancient technologies were so advanced that we STILL can't fully replicate them:\n\n<strong>Roman Concrete</strong>\n• Roman harbors built 2,000 years ago are still standing underwater\n• Modern concrete crumbles in decades in seawater\n• Their secret? Volcanic ash mixed with seawater created a mineral that actually gets <strong>stronger</strong> over time!\n\n<strong>Damascus Steel</strong>\n• Medieval sword steel with distinctive wavy patterns\n• Incredibly sharp and flexible — could cut a falling silk scarf\n• The exact manufacturing process was lost around 1750 AD\n• Scientists recently found carbon nanotubes in Damascus steel — nanotechnology from 800 years ago!\n\n<strong>Greek Fire</strong>\n• The Byzantine Empire's secret weapon — a liquid fire that burned on water\n• Could not be extinguished with water (it burned even harder!)\n• The formula was so secret it was lost forever when Constantinople fell\n\nSometimes progress isn't a straight line — knowledge can be lost and must be rediscovered.`,
        quiz: {
          question: 'What makes Roman concrete special compared to modern concrete?',
          options: ['It\'s lighter', 'It gets stronger when exposed to seawater over time', 'It dries faster', 'It\'s cheaper to make'],
          correctIndex: 1,
          explanation: 'Roman concrete actually gets stronger in seawater over time, thanks to volcanic ash creating minerals that fill cracks. Modern concrete crumbles in the same conditions!',
        },
        interactive: {
          type: 'wordScramble',
          config: {
            words: [
              { word: 'CONCRETE', hint: 'Roman building material' },
              { word: 'DAMASCUS', hint: 'Famous steel city' },
              { word: 'GREEK', hint: '_____ Fire weapon' },
              { word: 'VOLCANIC', hint: 'Type of ash in Roman concrete' },
            ],
          },
        },
      },
    ],
  },
  {
    id: 'hist-2',
    realm: 'history',
    emoji: '🗺️',
    title: 'Incredible Explorers',
    desc: 'Journey with the brave explorers who mapped the unknown world.',
    duration: 25,
    xp: 110,
    ageRange: '8–14',
    steps: [
      {
        title: 'Why Explore?',
        content: `Humans have always been explorers. But why risk everything to travel into the unknown?\n\n<strong>Curiosity</strong> — "What's over that mountain?"\n<strong>Resources</strong> — Finding new trade routes, gold, spices\n<strong>Survival</strong> — Escaping drought, war, or overcrowding\n<strong>Glory</strong> — Being the first to discover something new\n\nExploration has shaped every aspect of our world — the food you eat, the language you speak, the borders on maps.\n\nBut it's important to remember: places that were "discovered" by explorers were usually already <strong>home to people</strong> who had lived there for thousands of years. "Discovery" often meant "the first time Europeans found it."`,
        funFact: 'The oldest known map is a Babylonian clay tablet from around 600 BC. It shows the Earth as a flat disc surrounded by ocean!',
        interactive: {
          type: 'memory',
          config: {
            pairs: [
              { a: '🧭', b: 'Compass' },
              { a: '🗺️', b: 'Map' },
              { a: '⛵', b: 'Ship' },
              { a: '⭐', b: 'Navigation star' },
              { a: '📖', b: 'Travel journal' },
              { a: '🏔️', b: 'New land' },
            ],
          },
        },
      },
      {
        title: 'Ibn Battuta — The Ultimate Traveler',
        content: `<strong>Ibn Battuta (1304–1369)</strong> was a Moroccan explorer who traveled <strong>75,000 miles</strong> over 29 years — three times farther than Marco Polo!\n\nHe visited:\n• North Africa, the Middle East, East Africa\n• Central Asia, India, Southeast Asia, China\n• Spain and West Africa\n\n<strong>Amazing moments:</strong>\n• He was shipwrecked and robbed multiple times but kept going\n• He served as a judge in India for 8 years\n• He witnessed the Black Death plague sweeping across nations\n• He traveled to places no other known traveler had been\n\nHe dictated his adventures into a book called the <strong>"Rihla"</strong> (The Journey), which is one of the most detailed accounts of the medieval world.\n\nHe traveled across 44 modern-day countries — all without planes, cars, or GPS!`,
        quiz: {
          question: 'How far did Ibn Battuta travel in his lifetime?',
          options: ['10,000 miles', '30,000 miles', '75,000 miles', '100,000 miles'],
          correctIndex: 2,
          explanation: 'Ibn Battuta traveled approximately 75,000 miles over 29 years — about three times the distance Marco Polo covered!',
        },
      },
      {
        title: 'Zheng He — Admiral of the Treasure Fleet',
        content: `<strong>Zheng He (1371–1433)</strong> commanded the largest fleet the world had ever seen — decades before Columbus sailed.\n\n<strong>His fleet:</strong>\n• Over <strong>300 ships</strong> and 28,000 crew members\n• His largest ships were <strong>400 feet long</strong> — Columbus's Santa María was only 62 feet!\n• Called "treasure ships" because they carried silk, porcelain, and gold for trade\n\n<strong>Seven epic voyages (1405–1433):</strong>\nHe sailed to Southeast Asia, India, the Persian Gulf, and the east coast of Africa.\n\n<strong>His missions were about diplomacy, not conquest:</strong>\n• He established trade relationships\n• He brought back giraffes, zebras, and other exotic animals to China\n• He created the most detailed maritime maps of the era\n\nTragically, after Zheng He died, China's government burned most of his ships and records, ending China's age of exploration.`,
        quiz: {
          question: 'How did Zheng He\'s ships compare to Columbus\'s?',
          options: ['They were about the same size', 'Columbus\'s were larger', 'Zheng He\'s were over 6 times longer', 'They were submarines'],
          correctIndex: 2,
          explanation: 'Zheng He\'s treasure ships were about 400 feet long, while Columbus\'s Santa María was only 62 feet — Zheng He\'s ships were over 6 times longer!',
        },
        interactive: {
          type: 'dragSort',
          config: {
            instruction: 'Order by ship size, smallest to largest!',
            items: [
              "Columbus's Santa María (62 ft)",
              'Viking Longship (75 ft)',
              'Spanish Galleon (130 ft)',
              "Zheng He's Treasure Ship (400 ft)",
            ],
          },
        },
      },
      {
        title: 'The Race to the South Pole',
        content: `One of history's most dramatic exploration stories: the race to reach the <strong>South Pole</strong> in 1911.\n\n<strong>The competitors:</strong>\n• <strong>Roald Amundsen</strong> (Norway) — Experienced polar explorer\n• <strong>Robert Falcon Scott</strong> (England) — Naval officer\n\n<strong>Amundsen's strategy:</strong>\n• Used sled dogs (fast and efficient)\n• Wore Inuit-style fur clothing\n• Left supply depots along the route\n• Smaller team (5 men), moved fast\n\n<strong>Scott's strategy:</strong>\n• Used ponies and man-hauling (pulling sleds by hand)\n• Wore wool clothing (gets wet and heavy)\n• Larger team, slower pace\n\n<strong>Result:</strong> Amundsen reached the Pole on December 14, 1911 — <strong>34 days</strong> before Scott. When Scott arrived, he found Amundsen's tent and a polite note.\n\nTragically, Scott's entire team died on the return journey from cold, exhaustion, and starvation. The lesson: proper preparation and respecting nature are more important than bravery alone.`,
        funFact: 'Antarctica is the coldest place on Earth — the lowest temperature ever recorded was -89.2°C (-128.6°F) at the Soviet Vostok Station in 1983!',
      },
      {
        title: 'Modern Exploration',
        content: `Exploration didn't stop — it changed direction!\n\n<strong>Ocean exploration:</strong>\n• We've explored less than <strong>5%</strong> of the ocean floor\n• The Mariana Trench (deepest point: 36,000 feet) has been visited by fewer people than the Moon!\n• New species are discovered in the deep ocean every year\n\n<strong>Space exploration:</strong>\n• 1969: First humans on the Moon (Apollo 11)\n• 1990: Hubble Space Telescope launched\n• 2012: Voyager 1 left our solar system (launched 1977!)\n• Mars rovers are exploring the Red Planet right now\n\n<strong>Microscopic exploration:</strong>\n• CRISPR lets us "explore" and edit DNA\n• Electron microscopes show us individual atoms\n• We're mapping the human brain's 86 billion neurons\n\nThe next great explorers might explore:\n• Mars colonies\n• Deep ocean civilizations of creatures we haven't found yet\n• The human brain — still our greatest mystery\n\n<strong>Maybe one of those explorers will be you!</strong>`,
        quiz: {
          question: 'How much of the ocean floor have we explored?',
          options: ['About 50%', 'About 25%', 'About 80%', 'Less than 5%'],
          correctIndex: 3,
          explanation: 'We\'ve explored less than 5% of the ocean floor — there\'s more unexplored territory underwater than on land or even in nearby space!',
        },
        interactive: {
          type: 'spotTheMatch',
          config: {
            instruction: 'Tap all the SPACE exploration milestones!',
            items: [
              'Moon Landing 1969',
              'Mariana Trench',
              'Hubble Telescope',
              'DNA Discovery',
              'Voyager 1',
              'Deep Sea Vents',
              'Mars Rover',
              'Electron Microscope',
            ],
            correctItems: ['Moon Landing 1969', 'Hubble Telescope', 'Voyager 1', 'Mars Rover'],
            timeLimit: 20,
          },
        },
      },
    ],
  },

  // ========== BONUS: CROSS-REALM ==========
  {
    id: 'sci-3',
    realm: 'science',
    emoji: '🌌',
    title: 'Space & The Solar System',
    desc: 'Tour our cosmic neighborhood — from the Sun to the edge of the solar system.',
    duration: 25,
    xp: 125,
    ageRange: '7–13',
    steps: [
      {
        title: 'Our Star: The Sun',
        content: `The <strong>Sun</strong> is a star — a giant ball of hot gas (mostly hydrogen and helium) that produces energy through <strong>nuclear fusion</strong>.\n\n<strong>Mind-blowing Sun facts:</strong>\n• The Sun is <strong>4.6 billion years old</strong>\n• It's <strong>109 times</strong> wider than Earth\n• You could fit <strong>1.3 million Earths</strong> inside the Sun\n• Surface temperature: <strong>5,500°C</strong> (9,932°F)\n• Core temperature: <strong>15 million°C</strong>!\n• Light from the Sun takes <strong>8 minutes 20 seconds</strong> to reach Earth\n\nThe Sun converts 600 million tons of hydrogen into helium every second. This process releases the energy that lights up our entire solar system and makes life on Earth possible.\n\nThe Sun will continue burning for about <strong>5 billion more years</strong> before it runs out of fuel.`,
        funFact: 'A photon of light created in the Sun\'s core can take 100,000 years to reach the Sun\'s surface, bouncing around inside — but then only 8 minutes to reach Earth!',
      },
      {
        title: 'The Rocky Planets',
        content: `The four inner planets are made of rock and metal — the <strong>terrestrial planets</strong>.\n\n<strong>Mercury</strong> — The smallest planet and closest to the Sun\n• No atmosphere → temperatures swing from 430°C (day) to -180°C (night)!\n• A year on Mercury = 88 Earth days\n• But a day = 176 Earth days (it rotates VERY slowly)\n\n<strong>Venus</strong> — Earth's "evil twin"\n• Similar size to Earth but surface temperature is <strong>465°C</strong> (hotter than Mercury!)\n• Thick CO₂ atmosphere creates a runaway greenhouse effect\n• It rains <strong>sulfuric acid</strong>\n• Spins backwards compared to other planets\n\n<strong>Earth</strong> — The only known planet with life!\n• Perfect distance from the Sun ("Goldilocks zone")\n• Liquid water, oxygen atmosphere, magnetic field for protection\n\n<strong>Mars</strong> — The Red Planet\n• Red because of iron oxide (rust) in the soil\n• Has the solar system's tallest volcano: Olympus Mons (3× taller than Everest!)`,
        quiz: {
          question: 'Why is Venus hotter than Mercury even though Mercury is closer to the Sun?',
          options: ['Venus has more volcanoes', 'Venus has a thick atmosphere that traps heat', 'Venus is bigger', 'Venus spins faster'],
          correctIndex: 1,
          explanation: 'Venus\'s thick CO₂ atmosphere creates an extreme greenhouse effect, trapping heat and making it the hottest planet at 465°C!',
        },
        interactive: {
          type: 'dragSort',
          config: {
            instruction: 'Order the rocky planets from closest to farthest from the Sun!',
            items: ['Mercury', 'Venus', 'Earth', 'Mars'],
          },
        },
      },
      {
        title: 'The Gas Giants',
        content: `The outer planets are massive balls of gas and ice.\n\n<strong>Jupiter</strong> — The King of Planets\n• So big that <strong>1,300 Earths</strong> could fit inside\n• The Great Red Spot is a storm <strong>bigger than Earth</strong> — and it's been raging for 350+ years!\n• Has <strong>95 known moons</strong>. Europa may have an ocean under its ice with possible alien life!\n\n<strong>Saturn</strong> — The Ringed Beauty\n• Those famous rings are made of billions of ice and rock pieces\n• Saturn is so light it would <strong>float in water</strong> (if you had a big enough bathtub!)\n• Its moon Titan has lakes — but of liquid methane, not water\n\n<strong>Uranus</strong> — The Sideways Planet\n• Tilted 98° — it rolls around the Sun like a ball!\n• Possibly knocked sideways by a collision billions of years ago\n\n<strong>Neptune</strong> — The Windy World\n• Wind speeds reach <strong>2,100 km/h</strong> — the fastest in the solar system\n• Beautiful deep blue color from methane in its atmosphere`,
        quiz: {
          question: 'Which planet could theoretically float in water?',
          options: ['Jupiter', 'Saturn', 'Uranus', 'Neptune'],
          correctIndex: 1,
          explanation: 'Saturn\'s density is less than water (0.687 g/cm³), so it would actually float — if you could find a bathtub big enough!',
        },
        interactive: {
          type: 'memory',
          config: {
            pairs: [
              { a: 'Jupiter', b: 'Great Red Spot' },
              { a: 'Saturn', b: 'Rings of ice' },
              { a: 'Uranus', b: 'Tilted sideways' },
              { a: 'Neptune', b: 'Fastest winds' },
              { a: 'Europa', b: 'Hidden ocean' },
              { a: 'Titan', b: 'Methane lakes' },
            ],
          },
        },
      },
      {
        title: 'Beyond the Planets',
        content: `Our solar system doesn't end at Neptune!\n\n<strong>The Kuiper Belt</strong>\n• A ring of icy objects beyond Neptune\n• Pluto lives here (reclassified from planet to "dwarf planet" in 2006)\n• Contains trillions of icy bodies\n\n<strong>The Oort Cloud</strong>\n• A theoretical sphere of icy objects surrounding the ENTIRE solar system\n• Extends up to 2 light-years from the Sun\n• Where long-period comets come from\n\n<strong>Voyager 1 & 2</strong>\n• Launched in 1977 — still sending data!\n• Voyager 1 is the farthest human-made object from Earth\n• It's now in <strong>interstellar space</strong> — beyond the Sun's influence\n• It carries a <strong>Golden Record</strong> with sounds and images from Earth, just in case aliens find it\n\nThe nearest star to us (after the Sun) is <strong>Proxima Centauri</strong> — 4.24 light-years away. At Voyager's speed, it would take about 73,000 years to get there!`,
        funFact: 'The Golden Record on Voyager includes greetings in 55 languages, music from Chuck Berry to Beethoven, and the sound of a mother kissing her baby!',
      },
      {
        title: 'Could We Live on Another Planet?',
        content: `Scientists are seriously studying how humans could live on Mars!\n\n<strong>Challenges of Mars:</strong>\n• No breathable atmosphere (95% CO₂)\n• Average temperature: <strong>-60°C</strong>\n• Thin atmosphere = no protection from radiation\n• No liquid water on the surface (but ice exists!)\n\n<strong>Solutions being developed:</strong>\n• <strong>Habitats</strong> — Pressurized domes or underground bases\n• <strong>Growing food</strong> — Martian soil + fertilizer could grow potatoes (The Martian got this right!)\n• <strong>Making oxygen</strong> — NASA's MOXIE experiment already turned Mars CO₂ into oxygen in 2021!\n• <strong>Water</strong> — Melt underground ice or extract from atmosphere\n• <strong>Terraforming</strong> — Long-term: gradually warming Mars and creating an atmosphere (would take thousands of years)\n\n<strong>The Moon as a stepping stone:</strong>\nNASA's Artemis program plans to build a permanent base on the Moon — practice for Mars!\n\nThe first humans on Mars might be alive today — maybe even reading this right now.`,
        quiz: {
          question: 'What did NASA\'s MOXIE experiment successfully do on Mars?',
          options: ['Grew a plant', 'Found alien life', 'Converted CO₂ into oxygen', 'Built a shelter'],
          correctIndex: 2,
          explanation: 'MOXIE (Mars Oxygen In-Situ Resource Utilization Experiment) successfully produced oxygen from Mars\'s CO₂ atmosphere — a crucial step for future human missions!',
        },
        interactive: {
          type: 'spotTheMatch',
          config: {
            instruction: 'Tap all the things needed to live on Mars!',
            items: [
              'Oxygen',
              'Pizza delivery',
              'Water',
              'Habitat dome',
              'WiFi router',
              'Radiation shield',
              'Soil for farming',
              'Shopping mall',
              'Solar panels',
              'Swimming pool',
            ],
            correctItems: ['Oxygen', 'Water', 'Habitat dome', 'Radiation shield', 'Soil for farming', 'Solar panels'],
            timeLimit: 25,
          },
        },
      },
    ],
  },
  {
    id: 'math-3',
    realm: 'math',
    emoji: '📐',
    title: 'Geometry Secrets',
    desc: 'Discover hidden shapes, dimensions, and impossible figures.',
    duration: 20,
    xp: 115,
    ageRange: '9–14',
    steps: [
      {
        title: 'Shapes Have Superpowers',
        content: `Geometry is everywhere — every building, every screen, every snowflake follows geometric rules.\n\n<strong>Why triangles are the strongest shape:</strong>\nA triangle can't be deformed without changing the length of its sides. Push on a square and it collapses into a diamond. Push on a triangle? It holds firm.\n\nThat's why you see triangles in:\n• Bridge structures (trusses)\n• Roof supports\n• Crane arms\n• Bicycle frames\n\n<strong>Why circles are the most efficient:</strong>\nA circle encloses the <strong>most area for the least perimeter</strong> of any shape.\nThat's why bubbles are round — they minimize surface tension.\nThat's why pizzas are round — maximum pizza for minimum crust edge!\n\n<strong>Hexagons — nature's favorite:</strong>\nHoneybees use hexagons because they tile perfectly with zero wasted space while using the least wax. Genius!`,
        funFact: 'Snowflakes are always hexagonal because of how water molecules bond together at the atomic level — geometry at the smallest scale!',
        interactive: {
          type: 'memory',
          config: {
            pairs: [
              { a: '△', b: 'Strongest shape' },
              { a: '○', b: 'Most efficient' },
              { a: '⬡', b: 'Nature favorite' },
              { a: '□', b: '4 equal sides' },
              { a: '⬟', b: '5 sides' },
              { a: '⬣', b: 'Honeycomb' },
            ],
          },
        },
      },
      {
        title: 'The Power of Pi (π)',
        content: `<strong>Pi (π ≈ 3.14159...)</strong> is the ratio of a circle's circumference to its diameter. It's the same for EVERY circle in the universe!\n\n• Circumference = π × diameter\n• Area = π × radius²\n\n<strong>Pi is irrational</strong> — its digits go on forever without repeating:\n3.14159265358979323846...\n\nPeople have calculated pi to over <strong>100 trillion digits</strong> and it still doesn't repeat!\n\n<strong>Pi appears everywhere:</strong>\n• Calculating orbits of planets\n• GPS navigation\n• Music (sound waves are circular)\n• Probability (amazingly, pi shows up in coin flips!)\n• River lengths — the ratio of a river's winding length to its straight-line length averages... π!\n\n<strong>March 14 (3/14)</strong> is Pi Day — celebrated with pie, of course!`,
        quiz: {
          question: 'What makes Pi (π) an "irrational" number?',
          options: ['It gets angry easily', 'Its digits never end and never repeat in a pattern', 'It can\'t be divided', 'It\'s imaginary'],
          correctIndex: 1,
          explanation: 'Pi is irrational because its decimal digits go on infinitely without ever settling into a repeating pattern!',
        },
      },
      {
        title: 'Impossible Figures',
        content: `Some shapes can exist on paper but <strong>not in real life</strong>!\n\n<strong>The Penrose Triangle:</strong>\nA triangle where each corner looks normal, but the whole thing is impossible — the sides connect in a way that can't exist in 3D space. Artist M.C. Escher used this in his famous "impossible staircase" drawings.\n\n<strong>The Klein Bottle:</strong>\nA bottle that has <strong>no inside or outside</strong>! It's a surface that loops through itself. You can't actually build one in 3D — it only truly works in 4D space.\n\n<strong>The Möbius Strip:</strong>\nThis one you CAN make! Take a strip of paper, give it one half-twist, and tape the ends together. Now try drawing a line along one side without lifting your pen... you'll draw on "both" sides! It only has <strong>ONE side and ONE edge</strong>.\n\nTry it right now with a strip of paper — it'll blow your mind!`,
        quiz: {
          question: 'What is special about a Möbius strip?',
          options: ['It has 3 sides', 'It has no edges', 'It has only 1 side and 1 edge', 'It\'s invisible'],
          correctIndex: 2,
          explanation: 'A Möbius strip has only one side and one edge — if an ant walked along it, it would walk over the entire surface and return to its starting point!',
        },
        interactive: {
          type: 'drawing',
          config: {
            prompt: 'Try drawing a Möbius strip or an impossible triangle!',
          },
        },
      },
      {
        title: 'Fractals — Infinity in a Shape',
        content: `A <strong>fractal</strong> is a pattern that repeats itself at every scale — zoom in and you see the same pattern again and again, forever!\n\n<strong>The Mandelbrot Set:</strong>\nThe most famous fractal. Generated by a simple math formula, but it creates infinitely complex patterns. You can zoom in forever and always find new detail.\n\n<strong>Fractals in nature:</strong>\n• <strong>Fern leaves</strong> — Each branch looks like a mini version of the whole fern\n• <strong>Broccoli/cauliflower</strong> — Each floret is shaped like the whole vegetable\n• <strong>Coastlines</strong> — Zoom into a map and the coast looks equally jagged at every scale\n• <strong>Lightning bolts</strong> — Branch patterns repeat at every size\n• <strong>Blood vessels</strong> — Branch and re-branch in fractal patterns\n• <strong>Rivers from above</strong> — Main river → tributaries → smaller streams\n\nFractals bridge math and art. They show that simple rules, repeated, can create infinite complexity.`,
        funFact: 'The total length of your blood vessels, branching in fractal patterns, is about 60,000 miles — enough to wrap around Earth 2.5 times!',
        interactive: {
          type: 'patternComplete',
          config: {
            rounds: [
              { sequence: ['🌿', '🌿🌿', '🌿🌿🌿🌿', '?'], options: ['🌿🌿🌿🌿🌿', '🌿🌿🌿🌿🌿🌿🌿🌿', '🌿🌿🌿', '🌿🌿🌿🌿🌿🌿'], correctIndex: 1 },
              { sequence: ['1', '3', '9', '27', '?'], options: ['36', '54', '81', '100'], correctIndex: 2 },
              { sequence: ['2', '4', '8', '16', '?'], options: ['24', '28', '32', '64'], correctIndex: 2 },
            ],
          },
        },
      },
      {
        title: 'Dimensions Beyond 3D',
        content: `We live in 3 dimensions: length, width, and height. But mathematicians work with MORE.\n\n<strong>0D:</strong> A point — no size at all\n<strong>1D:</strong> A line — only length\n<strong>2D:</strong> A flat shape — length + width (like a drawing)\n<strong>3D:</strong> A solid — length + width + height (like a ball)\n<strong>4D:</strong> Add TIME — a ball moving through time\n\n<strong>The Tesseract (4D cube):</strong>\nA 3D cube has 6 faces, 12 edges, and 8 corners.\nA 4D hypercube (tesseract) has 24 faces, 32 edges, and 16 corners!\n\nWe can't truly see 4D objects, but we can see their 3D "shadows" — just like a 3D cube casts a 2D shadow.\n\n<strong>Einstein showed us</strong> that we actually DO live in 4D — spacetime! Space and time are woven together into a single fabric. Gravity bends this fabric, which is why massive objects like stars curve the path of light.\n\nGeometry isn't just shapes on paper — it's the structure of reality itself!`,
        quiz: {
          question: 'How many faces does a tesseract (4D cube) have?',
          options: ['6', '12', '24', '48'],
          correctIndex: 2,
          explanation: 'A tesseract has 24 square faces, 32 edges, and 16 corners — quite a step up from the 3D cube\'s 6 faces!',
        },
      },
    ],
  },
];

export const REALMS = [
  { id: 'science', name: 'Science Lab', emoji: '🔬', color: '#6ee7b7' },
  { id: 'words', name: 'Word Forge', emoji: '📖', color: '#93c5fd' },
  { id: 'math', name: 'Math Arena', emoji: '🧮', color: '#fbbf24' },
  { id: 'art', name: 'Art Studio', emoji: '🎨', color: '#f9a8d4' },
  { id: 'code', name: 'Code Cave', emoji: '💻', color: '#a78bfa' },
  { id: 'history', name: 'History Voyager', emoji: '🏛️', color: '#fdba74' },
];

export default ACTIVITIES;
