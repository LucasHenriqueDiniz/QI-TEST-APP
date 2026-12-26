export const en = {
  translation: {
    common: {
      cancel: "Cancel",
      close: "Close",
      home: "Home",
      tapToClose: "Tap to close",
    },
    categories: {
      similarities: "Similarities",
      vocabulary: "Vocabulary",
      matrix: "Number logic",
      comprehension: "Comprehension",
      patterns: "Visual reasoning",
    },
    classifications: {
      veryHigh: "Very superior",
      high: "Superior",
      aboveAverage: "Above average",
      average: "Average",
      belowAverage: "Low average",
      borderline: "Below average",
      veryLow: "Well below average",
    },
    home: {
      title: "Astuto",
      subtitle: "{{count}} questions on logic, visual patterns and vocabulary.",
      start: "Start test",
      resume: {
        button: "Continue test",
      },
      tagline: "Discover your IQ",
      newTest: "Take a new test",
      newQuestions: "New questions every round.",
      hello: "Hi, I'm Astuto! Up for the challenge?",
      challenge: "New questions every round. Shall we beat your {{best}}?",
      howItWorks: "How it works",
      trust: {
        complete: "Full result, nothing locked",
        noSignup: "No sign-up",
        untimed: "No timer",
      },
      record: {
        overline: "Your record",
        summary: "Last: {{last}} · Tests taken: {{count}}",
      },
      progress: {
        label: "Test in progress — pick up where you left off",
        cheer: "Good to see you again! Shall we finish?",
        a11y: "{{done}} of {{total}} questions answered",
        restart: "Start over",
        confirm: {
          title: "Start the test over?",
          message: "The answers of the test in progress will be discarded.",
          confirm: "Start over",
          cancel: "Keep the test",
        },
      },
      modes: {
        rapido: {
          label: "Quick",
          description: "{{count}} questions. A first idea of your IQ.",
          a11y: "Quick, {{count}} questions",
        },
        normal: {
          label: "Normal",
          description: "{{count}} questions. More precise, with an optional speed test.",
          a11y: "Normal, {{count}} questions",
        },
        detalhado: {
          label: "Detailed",
          description: "{{count}} questions. The most precise, with Reasoning and Verbal scores.",
          a11y: "Detailed, {{count}} questions",
        },
      },
    },
    test: {
      counter: "{{current}}/{{total}}",
      counterA11y: "Question {{current}} of {{total}}",
      progressA11y: "Test progress",
      remaining: "{{count}} left",
      remainingOne: "1 left",
      lastQuestion: "last one",
      confirm: "Confirm",
      finish: "See my result",
      error: "We couldn't load this question.",
      pause: {
        open: "Pause the test",
        title: "Pause the test?",
        message: "Your progress is saved.",
        resume: "Keep going",
        leave: "Leave and continue later",
      },
      milestones: {
        start: "Good start!",
        blockOne: "1 of {{total}} blocks done",
        block: "{{done}} of {{total}} blocks done",
        blockLast: "{{done}} of {{total}} — almost there",
      },
    },
    speed: {
      overline: "Optional · 90 seconds",
      offer: {
        title: "Speed test",
        body: "Tell, as fast as you can, whether the two rows of symbols are the same or different. It is scored separately and does not change your IQ.",
        start: "Take the speed test",
      },
      ready: {
        title: "Now for real",
        body: "You have 90 seconds. Answer fast, but don't guess: each mistake takes away one correct answer.",
        start: "Start",
      },
      skip: "Skip",
      restarted: "The app left the screen during the countdown, so the block started over.",
      practice: "Practice {{current}} of {{total}}",
      timeLeft: "{{seconds}} s",
      question: "Are the rows the same?",
      same: "Same",
      different: "Different",
      right: "Right!",
      wrong: "Not that one",
    },
    share: {
      overline: "My estimated IQ",
      betterThan: "Better than {{percentile}}% of people",
      strength: "Strongest area: {{area}}",
      cta: "Search Astuto on Google Play",
    },
    finishing: {
      title: "Test complete!",
      adNotice: "A quick ad and then we'll show your result.",
    },
    results: {
      title: "Your result",
      overline: "Your estimated IQ",
      betterThan: "You did better than {{percentile}}% of people",
      strongest: "Your strength: {{area}} ({{correct}}\u00a0of\u00a0{{total}})",
      strip: {
        correct: "{{correct}}/{{total}} correct",
        minutes: "{{count}} min",
        seconds: "{{count}} s",
        areas: "{{count}} areas",
      },
      whereYouAre: "Where you stand",
      you: "You · {{score}}",
      populationMean: "Population average: 100",
      share: "Share result",
      retake: "Retake with new questions",
      profile: "Your profile",
      strength: "Strength",
      skipReveal: "Skip the animation",
      shareScore: "I scored {{score}} on Astuto, the IQ test.",
      shareScoreBand: "I scored {{score}} (range {{lower}}–{{upper}}) on Astuto, the IQ test.",
      sharePercentile: "Better than {{percentile}}% of people.",
      shareDare: "Can you beat it?",
      band: "Likely range: {{lower}}–{{upper}}",
      indices: {
        title: "Indices",
        reasoning: "Reasoning",
        verbal: "Verbal",
        value: "range {{lower}}–{{upper}}",
      },
      speed: {
        title: "Speed (experimental)",
        counts: "{{correct}} right and {{wrong}} wrong in {{seconds}} s",
        note: "Not part of your IQ: there is no population reference for it yet.",
      },
      missing: "We couldn't find this result.",
    },
    review: {
      title: "Your answers",
      open: "Review answers",
      summary: "{{correct}} of {{total}} correct. Tap a question to see the answer.",
      question: "Question {{number}}",
      right: "Correct",
      see: "See answer",
      yours: "Your answer",
      correct: "Correct answer",
      yoursCorrect: "Your answer, correct",
      unknown: "The option you picked was not saved: you answered this question before the app was updated.",
      previous: "Previous",
      next: "Next",
      explain: "See explanation",
      explanation: "Why this one is right",
      explainAd: "A short ad unlocks the explanation of every question in this test.",
      missing: "The answers of this test were not saved.",
    },
    history: {
      title: "History",
      average: "Average",
      count: "Tests",
      allTests: "All tests",
      itemDetail: "{{correct}}/{{total}} right · better than {{percentile}}%",
      empty: {
        title: "No tests yet",
        message: "Take your first test to start tracking your progress.",
      },
      mean: "average",
      oneTest: "Take another test to see your progress.",
      averageTime: "Average time",
      rowA11y: "IQ {{score}}, {{date}}, {{detail}}",
    },
    settings: {
      title: "Settings",
      section: {
        test: "Test",
        appearance: "Appearance",
        language: "Language",
        about: "About",
      },
      age: {
        label: "Age",
        value: "{{age}} years old",
        unset: "Not set",
        hint: "Used for a slight adjustment to the score. Stays on your device.",
      },
      theme: {
        system: "System",
        light: "Light",
        dark: "Dark",
      },
      haptics: {
        label: "Vibration",
        hint: "A light tap when you pick and confirm answers.",
      },
      rate: "Rate on the Play Store",
      privacyOptions: "Ad privacy options",
      clear: {
        button: "Clear history",
        title: "Delete your history?",
        message: "All saved results will be removed. This cannot be undone.",
        confirm: "Clear",
        done: "History cleared.",
      },
      version: "Version {{version}}",
    },
    about: {
      title: "About the test",
      intro: "Astuto is a reasoning test inspired by classic intelligence assessments, covering visual patterns, number logic, vocabulary and comprehension.",
      bullets: [
        "Questions are drawn at random each time, so no two runs are alike.",
        "Your score is mapped onto a normal curve with mean 100 and standard deviation 15.",
        "Your answers and results stay on your device. Ads come from Google AdMob, which collects its own data.",
      ],
      disclaimerTitle: "This is entertainment",
      disclaimerFull: "This app is not a validated psychometric instrument and does not replace a professional assessment. For a real evaluation, consult a psychologist.",
      disclaimerShort: "For entertainment only — not a psychological assessment.",
      privacy: "Privacy policy",
      terms: "Terms of service",
      measures: "What the test measures",
      areas: {
        patterns: "Finding the rule of a matrix of figures.",
        matrix: "Working out the next number in a sequence.",
        similarities: "Saying what two things have in common.",
        vocabulary: "Knowing what a word means.",
        comprehension: "Explaining why we do certain things.",
      },
    },
    questions: {
      patterns: {
        prompt: "Complete the sequence",
        zoom: "Zoom",
        option: "Option {{number}}",
      },
      items: {
        similarities: {
          q1: {
            question: "How are a dog and a lion alike?",
            options: ["Both are animals", "Both roar", "Both are domestic", "Both live in the savanna"],
            explanation: "Both are animals. Roaring and living in the savanna are true only of the lion, and being domestic only of the dog.",
          },
          q2: {
            question: "What do water and ice have in common?",
            options: ["They are made of the same substance", "They keep a fixed shape of their own", "They flow when they are poured", "They are compounds of carbon"],
            explanation: "Ice is frozen water: both are the same substance in different states. Only ice keeps a fixed shape, only water flows, and neither contains carbon.",
          },
          q3: {
            question: "What do a book and a newspaper have in common?",
            options: ["Both contain information", "Both come out every day", "Both have a hard cover", "Both are written by hand"],
            explanation: "Both exist to give information to whoever reads them. Only the newspaper comes out every day, and newspapers have no hard cover.",
          },
          q4: {
            question: "What do a bicycle and a car have in common?",
            options: ["They are means of transport", "They need fuel to run", "They have four wheels", "They are powered by pedals"],
            explanation: "Both carry people from one place to another: they are means of transport. A bicycle needs no fuel and does not have four wheels, and a car is not pedaled.",
          },
          q5: {
            question: "What do the sun and a lamp have in common?",
            options: ["Both are sources of light", "Both are stars in the sky", "Both can be switched off", "Both run on electricity"],
            explanation: "Both give light: they are sources of light. Only the sun is a star, and only the lamp runs on electricity and can be switched off.",
          },
          q6: {
            question: "What do human memory and a computer have in common?",
            options: ["Both store information", "Both are made of silicon", "Both get tired after heavy use", "Both are sold in stores"],
            explanation: "Both keep information to be used later. Only the computer is made of silicon and sold in stores.",
          },
          q7: {
            question: "What do anxiety and fear have in common?",
            options: ["Both are emotional states", "Both are diseases", "Both are conscious choices", "Both are exclusive to humans"],
            explanation: "Both are emotional states. Fear is not a disease or a conscious choice, and animals feel fear too, so the other options do not fit both.",
          },
          q8: {
            question: "What do music and painting have in common?",
            options: ["Both are forms of artistic expression", "Both need a canvas and brushes to exist", "Both are perceived through the ears", "Both rely on wind instruments"],
            explanation: "Both are forms of art, ways of expressing ideas and feelings. Canvas and brushes belong to painting, only music is perceived through the ears, and not all music uses wind instruments.",
          },
          q9: {
            question: "What do wisdom and experience have in common?",
            options: ["Both are acquired over time", "Both are present from birth", "Both are learned only from books", "Both are used up when applied"],
            explanation: "Both come with time, as we live and learn. Nobody is born with them, they do not come only from books, and using them does not wear them out.",
          },
          q10: {
            question: "What do freedom and responsibility have in common?",
            options: ["They are interdependent", "One rules out the other", "They mean exactly the same thing", "They apply only to adults"],
            explanation: "Each depends on the other: whoever is free to choose answers for what they choose. So one does not rule out the other, and they do not mean the same thing.",
          },
          q11: {
            question: "What do democracy and justice have in common?",
            options: ["Both aim for the common good", "Both have an owner", "Both arose in the twentieth century", "Both depend on a single ruler"],
            explanation: "Both seek the good of everyone, not of one person. They have no owner, do not depend on a single ruler, and are ideas far older than the twentieth century.",
          },
          q12: {
            question: "What do intuition and reason have in common?",
            options: ["They are forms of knowledge", "They are organs of the human body", "They follow explicit logical steps", "They work only during sleep"],
            explanation: "Both are ways of knowing and reaching conclusions. Only reason follows explicit logical steps, and neither is an organ of the body.",
          },
          q13: {
            question: "What do praise and punishment have in common?",
            options: ["They are ways of influencing behavior", "They cause pain to whoever receives them", "Only parents and teachers can give them", "They make a person more confident"],
            explanation: "Both are used to change someone's behavior: praise encourages it, punishment discourages it. Praise causes no pain, and punishment does not make anyone more confident.",
          },
          q14: {
            question: "What do an echo and a mirror have in common?",
            options: ["Both send back what reaches them", "Both are made of polished glass", "Both exist only near mountains", "Both produce their own light and sound"],
            explanation: "Both send back what reaches them: an echo sends back sound, and a mirror, light. An echo is not made of glass, and neither produces light or sound by itself.",
          },
          q15: {
            question: "What do a virus and a rumor have in common?",
            options: ["Both can spread from person to person", "Both can be seen by anyone with the naked eye", "Both are cured with antibiotics", "Both travel only over the internet"],
            explanation: "Both can spread from person to person. A virus cannot be seen with the naked eye, antibiotics cure neither viruses nor rumors, and rumors also spread offline.",
          },
          q16: {
            question: "What do a bridge and an interpreter have in common?",
            options: ["Both link two sides that would otherwise be apart", "Both are built of concrete, iron and steel", "Both speak more than one language", "Both charge a toll to everyone who goes across them"],
            explanation: "Both link two sides that would otherwise be apart: a bridge links two banks, and an interpreter, people who speak different languages. Only the interpreter speaks languages, and only the bridge is made of concrete and steel.",
          },
          q17: {
            question: "What do a map and a compass have in common?",
            options: ["Both help you find your way", "Both show the names of streets", "Both have a needle that points north", "Both need batteries to work"],
            explanation: "Both help you find your way. Only the map shows street names, and only the compass has a needle that points north.",
          },
          q18: {
            question: "What do the moon and the sun have in common?",
            options: ["Both are celestial bodies", "Both are planets", "Both give off their own light", "Both orbit the Earth"],
            explanation: "Both are celestial bodies, objects in space. Neither is a planet, only the sun gives off its own light, and only the moon orbits the Earth.",
          },
          q19: {
            question: "What do a guitar and a piano have in common?",
            options: ["Both are musical instruments", "Both are played by blowing", "Both have black and white keys", "Both are played with a bow"],
            explanation: "Both are musical instruments. Neither is played by blowing or with a bow, and only the piano has black and white keys.",
          },
          q20: {
            question: "What do a school and a library have in common?",
            options: ["Both are places of learning", "Both sell books to the public", "Both have teachers giving lessons", "Both charge an admission fee"],
            explanation: "Both are places of learning. A library lends books instead of selling them and has no lessons, and a school does not sell books to the public.",
          },
          q21: {
            question: "What do an apple and an orange have in common?",
            options: ["Both are the same color", "Both are fruits", "Both grow underground", "Both are bitter"],
            explanation: "Both are fruits. They usually differ in color, they grow on trees, and neither is normally bitter.",
          },
          q22: {
            question: "What do a hammer and a saw have in common?",
            options: ["Both cut wood", "Both have a blade", "Both are tools", "Both are made of plastic"],
            explanation: "Both are tools. Only the saw cuts wood and has a blade, and both are usually made of metal and wood, not plastic.",
          },
          q23: {
            question: "What do a shirt and a pair of pants have in common?",
            options: ["Both are items of clothing", "Both have pockets", "Both cover the legs", "Both are made of leather"],
            explanation: "Both are items of clothing. Only the pants cover the legs, and not every shirt or pair of pants has pockets.",
          },
          q24: {
            question: "What do milk and juice have in common?",
            options: ["Both contain caffeine", "Both come from fruit", "Both are sweet", "Both are drinks"],
            explanation: "Both are drinks. Milk does not come from fruit, neither contains caffeine, and not every juice is sweet, lemon juice for one.",
          },
          q25: {
            question: "What do a spoon and a fork have in common?",
            options: ["Both are used for cutting", "Both are eating utensils", "Both are sharp", "Both are made of wood"],
            explanation: "Both are eating utensils. Neither is sharp or used for cutting: that is the knife's job.",
          },
          q26: {
            question: "What do Monday and Friday have in common?",
            options: ["Both are weekend days", "Both come right after Sunday", "Both are holidays", "Both are weekdays"],
            explanation: "Both are weekdays, days of work and school. Neither is a weekend day, and only Monday comes right after Sunday.",
          },
          q27: {
            question: "What do an eye and an ear have in common?",
            options: ["Both pick up sounds around us", "Both are bones of the skull", "Both are sense organs", "Both produce tears"],
            explanation: "Both are sense organs: the eye picks up light, and the ear, sound. Only the ear picks up sound, only the eyes have tears, and neither is a bone.",
          },
          q28: {
            question: "What do a clock and a calendar have in common?",
            options: ["Both show the twelve months of the year", "Both are used to keep track of time", "Both have hands that turn around a dial", "Both show the room temperature"],
            explanation: "Both are used to keep track of time: a clock shows the hours, and a calendar, the days and months. Only the calendar shows the months, and a calendar has no hands.",
          },
          q29: {
            question: "What do a seed and an egg have in common?",
            options: ["Both have a yolk and a white inside", "Both need to be buried in soil to sprout", "Both come from flowering plants", "Both give rise to a new living being"],
            explanation: "A new living being comes from both: a plant from the seed, an animal from the egg. Only the egg has a yolk and a white, and only the seed sprouts from the soil.",
          },
          q30: {
            question: "What do a thermometer and a ruler have in common?",
            options: ["Both are measuring instruments", "Both are used to draw straight lines", "Both measure the weight of an object", "Both measure fever"],
            explanation: "Both are measuring instruments: a thermometer measures temperature, and a ruler, length. Neither measures weight, and only the ruler draws straight lines.",
          },
        },
        vocabulary: {
          q1: {
            question: 'What does "resilient" mean?',
            options: ["Resists any kind of change", "Bounces back from adversity", "Says little and watches a lot", "Avoids conflict at all costs"],
            explanation: "Resilient describes someone who recovers from hardship and is fine again afterwards. It does not mean resisting all change: a resilient person adapts.",
          },
          q2: {
            question: 'What does "pragmatic" mean?',
            options: ["Follows the rules to the letter", "Thinks long and hard before acting", "Acts in a practical, objective way", "Changes mood very easily"],
            explanation: "Pragmatic describes someone who acts in a practical way, with an eye on results. Following rules to the letter or thinking long before acting are other things.",
          },
          q3: {
            question: 'What does "empathetic" mean?',
            options: ["Agrees with everything they hear", "Manages their own time very well", "Understands what others are feeling", "Strikes up a chat with anyone easily"],
            explanation: "Empathetic describes someone who understands what others feel, as if they were in their shoes. Agreeing with everything or chatting easily is something else.",
          },
          q4: {
            question: 'What does "perceptive" mean?',
            options: ["Speaks in a clear, direct way", "Memorizes anything with ease", "Worries too much about the future", "Notices things very quickly"],
            explanation: "Perceptive describes someone who notices things quickly, even what is not obvious. It has nothing to do with speaking clearly or memorizing.",
          },
          q5: {
            question: 'What does "altruistic" mean?',
            options: ["Thinks only of their own interest", "Likes to always have company", "Concerned with the good of others", "Plans everything in advance"],
            explanation: "Altruistic describes someone concerned with the good of others. Thinking only of one's own interest is the opposite: being selfish.",
          },
          q6: {
            question: 'What does "paradoxical" mean?',
            options: ["Serves as a model to follow", "Seems to contradict itself", "Happens all of a sudden", "Was copied from another work"],
            explanation: "Paradoxical means seeming to contradict itself, like saying that less is more. It has nothing to do with examples, suddenness or copying.",
          },
          q7: {
            question: 'What does "ephemeral" mean?',
            options: ["Never comes to an end", "Lasts only a short time", "Comes back from time to time", "Costs a great deal of money"],
            explanation: "Ephemeral means lasting only a short time, like a soap bubble. What never ends is eternal, the opposite.",
          },
          q8: {
            question: 'What does "dichotomy" mean?',
            options: ["Conversation between two people", "Division into two parts", "Repetition of words", "Mixture of concepts"],
            explanation: "A dichotomy is a division into two parts, usually opposed, like body and mind. The word comes from Greek: dicho-, in two, and -tomy, cutting.",
          },
          q9: {
            question: 'What does "ubiquitous" mean?',
            options: ["Changes location frequently", "Has no definite shape", "Present everywhere at once", "Has existed for a very long time"],
            explanation: "Ubiquitous means present everywhere. Changing location often is not the same as being in every place.",
          },
          q10: {
            question: 'What does "paradigm" mean?',
            options: ["Contradictory statement", "Model to be followed", "Opening speech", "Contagious disease"],
            explanation: "A paradigm is a model, a pattern to be followed. A contradictory statement is a paradox, a word that looks similar but means something else.",
          },
          q11: {
            question: 'What does "axiom" mean?',
            options: ["Statement that still needs proof", "Truth that is evident by itself", "Highest point of a mountain", "Exaggerated figure of speech"],
            explanation: "An axiom is a truth so evident that it is accepted without proof and serves as a starting point. A statement that still needs proof is a hypothesis.",
          },
          q12: {
            question: 'What does "idiosyncrasy" mean?',
            options: ["Word that exists in only one language", "Set of rules for a game", "Peculiar trait of an individual", "Belief shared by a whole people"],
            explanation: "An idiosyncrasy is a peculiar trait of someone, a particular way of being or reacting. A belief, even one shared by a whole people, is not a trait of character, and the rules of a game have nothing to do with it.",
          },
          q13: {
            question: "What does 'tenacious' mean?",
            options: ["Gets irritated easily", "Persists until they succeed", "Makes friends easily", "Changes their mind all the time"],
            explanation: "Tenacious describes someone who does not give up and keeps at it until they succeed. Changing one's mind all the time is the very opposite.",
          },
          q14: {
            question: "What does 'meticulous' mean?",
            options: ["Does everything any old way", "Takes care over every detail", "Finishes everything quickly", "Likes giving orders"],
            explanation: "Meticulous describes someone who takes care over every detail. Doing everything any old way is the opposite.",
          },
          q15: {
            question: "What does 'vehement' mean?",
            options: ["Gets angry over the smallest thing", "Expresses views with great force", "Always speaks calmly and slowly", "Is always in a hurry"],
            explanation: "Vehement describes expressing something with great force and intensity, as in a vehement protest. It does not mean angry: you can argue vehemently without anger.",
          },
          q16: {
            question: "What does 'prolific' mean?",
            options: ["Produces a great deal", "Talks for a long time", "Lives far from the city", "Makes money easily"],
            explanation: "Prolific describes someone who produces a great deal, like an author who writes many books. It has nothing to do with talking a lot or making money.",
          },
          q17: {
            question: "What does 'antagonistic' mean?",
            options: ["Opposed to something else", "Is the main character", "Comes from ancient times", "Was made entirely by hand"],
            explanation: "Antagonistic means opposed to something, as in antagonistic interests. The main character is the protagonist; the antagonist is the one who opposes them.",
          },
          q18: {
            question: 'What does "resigned" mean?',
            options: ["Accepts things without a fight", "Stays calm no matter what happens", "Was appointed to a position", "Writes with the left hand"],
            explanation: "Resigned describes someone who accepts a bad situation without fighting it. Staying calm no matter what is serenity, and being appointed to a position is being designated.",
          },
          q19: {
            question: 'What does "indocile" mean?',
            options: ["Cannot be tamed or controlled", "Was born and raised in another country", "Falls ill very frequently", "Cannot stand to be left alone at home"],
            explanation: "Indocile is the opposite of docile: not letting oneself be tamed or controlled. The prefix in- negates the word docile.",
          },
          q20: {
            question: 'What does "esoteric" mean?',
            options: ["Understood by only a few", "Comes from a foreign country", "Frightens people", "Was written many centuries ago"],
            explanation: "Esoteric describes something only a small group of initiates understands. Coming from another country is being foreign, and frightening people is being scary.",
          },
          q21: {
            question: 'What does "generous" mean?',
            options: ["Spending without a thought for tomorrow", "Giving and helping willingly", "Chatting and smiling with everyone", "Fond of receiving presents"],
            explanation: "Generous describes someone who gives and helps willingly. Spending without thinking of tomorrow is being wasteful, and liking presents is not giving.",
          },
          q22: {
            question: 'What does "swift" mean?',
            options: ["Slow", "Heavy", "Fast", "Strong"],
            explanation: "Swift means fast, as in a swift reply. Slow is the opposite.",
          },
          q23: {
            question: 'What does "sincere" mean?',
            options: ["Trusting everyone", "Being well-mannered", "Talking more than listening", "Telling the truth"],
            explanation: "Sincere describes someone who tells the truth, without pretending. Trusting everyone or being polite is not the same thing.",
          },
          q24: {
            question: 'What does "enormous" mean?',
            options: ["Very large", "Very small", "Very light", "Very old"],
            explanation: "Enormous means very large. Very small is the opposite.",
          },
          q25: {
            question: 'What does "brave" mean?',
            options: ["Fond of adventure and travel", "Facing danger", "Very loud", "Getting flustered easily"],
            explanation: "Brave describes someone who faces danger, even when afraid. Liking adventure or talking loudly is not the same as courage.",
          },
          q26: {
            question: 'What does "fragile" mean?',
            options: ["Made of glass", "Weighing more than it looks", "Easily broken", "Very cheap"],
            explanation: "Fragile means easily broken. Glass is fragile, but the word applies to any material that breaks easily.",
          },
          q27: {
            question: 'What does "rare" mean?',
            options: ["Famous", "Valuable", "Old", "Uncommon"],
            explanation: "Rare means uncommon, something that appears seldom. A rare thing may also be valuable, but that is not what the word means.",
          },
          q28: {
            question: 'What does "humble" mean?',
            options: ["Obeying without ever questioning", "Not seeing oneself as superior to others", "Too embarrassed to speak in front of other people", "Avoiding any kind of effort"],
            explanation: "Humble describes someone who does not see themselves as superior to others. Obeying without question and being shy in public are other things.",
          },
          q29: {
            question: 'What does "cautious" mean?',
            options: ["Afraid of almost everything", "Planning every detail in advance", "Acting carefully to avoid risks", "Delaying and putting off whatever possible"],
            explanation: "Cautious describes someone who acts carefully to avoid risks. Being afraid of everything goes too far, and putting things off is something else: procrastination.",
          },
          q30: {
            question: 'What does "naive" mean?',
            options: ["Kind to everyone", "Believing things too easily", "Solving any problem cleverly", "Treating others rudely"],
            explanation: "Naive describes someone who believes things too easily, without suspicion. Being kind to everyone is not the same thing.",
          },
          q31: {
            question: 'What does "skeptical" mean?',
            options: ["Doubting and demanding evidence", "Criticizing everything in sight", "Expecting the best and trusting the future", "Never changing one's mind"],
            explanation: "Skeptical describes someone who doubts and only believes when shown evidence. Criticizing everything is being critical, and expecting the best is being optimistic.",
          },
          q32: {
            question: 'What does "ambiguous" mean?',
            options: ["Using words that are hard to understand", "Stating something that is not true", "Going on too long", "Open to more than one meaning"],
            explanation: "Ambiguous means open to more than one meaning, like a sentence that can be read two ways. Using hard words or going on too long are other problems.",
          },
          q33: {
            question: 'What does "obsolete" mean?',
            options: ["Modern", "Broken", "Outdated", "Costly"],
            explanation: "Obsolete means outdated and no longer used, like the typewriter. Modern is the opposite.",
          },
          q34: {
            question: 'What does "concise" mean?',
            options: ["Easy to read", "Confusing and hard to follow", "Formal and full of ceremony", "Brief and to the point"],
            explanation: "Concise means brief and to the point. A text can be easy to read and still long, but a concise one is always short.",
          },
          q35: {
            question: 'What does "hostile" mean?',
            options: ["Friendly", "Aggressive", "Indifferent", "Shy"],
            explanation: "Hostile means acting aggressively, like an enemy. Friendly is the opposite.",
          },
          q36: {
            question: 'What does "arduous" mean?',
            options: ["Easy", "Time-consuming", "Difficult", "Dangerous"],
            explanation: "Arduous means difficult and demanding effort, as in arduous work. Time-consuming is not the same: a task can be long and easy.",
          },
          q37: {
            question: 'What does "serene" mean?',
            options: ["Peaceful", "Restless", "Sorrowful", "Noisy"],
            explanation: "Serene means calm and peaceful. Restless is the opposite.",
          },
          q38: {
            question: 'What does "noxious" mean?',
            options: ["Harmful", "Noisy", "Bitter", "Useless"],
            explanation: "Noxious means harmful, like smoking for your health. It has nothing to do with noise, taste or usefulness.",
          },
        },
        matrix: {
          q1: {
            question: "What number completes the sequence: 1, 3, 6, 11, 18, 29, __?",
            options: ["40", "42", "39", "47"],
            explanation: "The differences between the numbers are the primes: +2, +3, +5, +7, +11. The next is +13, and 29 + 13 = 42.",
          },
          q2: {
            question: "Complete the sequence: 3, 6, 12, 24, __",
            options: ["30", "36", "42", "48"],
            explanation: "Each number is double the one before. 24 × 2 = 48.",
          },
          q3: {
            question: "Complete the sequence: 1, 3, 6, 10, __",
            options: ["13", "15", "16", "18"],
            explanation: "Each step adds one more than the last: +2, +3, +4. Next comes +5, and 10 + 5 = 15.",
          },
          q4: {
            question: "What number completes the pattern: 2, 6, 3, 9, 6, 18, __?",
            options: ["12", "9", "15", "21"],
            explanation: "The operations alternate: ×3, −3, ×3, −3, ×3. Next comes −3, and 18 − 3 = 15.",
          },
          q5: {
            question: "Complete the sequence: 2, 6, 12, 20, __",
            options: ["26", "28", "30", "32"],
            explanation: "The differences grow by 2: +4, +6, +8. Next comes +10, and 20 + 10 = 30.",
          },
          q6: {
            question: "What number completes the pattern: 1, 4, 13, 40, __?",
            options: ["80", "120", "121", "160"],
            explanation: "Each number is the one before times 3, plus 1: 1 × 3 + 1 = 4, 4 × 3 + 1 = 13. So 40 × 3 + 1 = 121.",
          },
          q7: {
            question: "Complete the sequence: 5, 10, 20, 35, __",
            options: ["45", "50", "55", "60"],
            explanation: "The differences grow by 5: +5, +10, +15. Next comes +20, and 35 + 20 = 55.",
          },
          q8: {
            question: "Complete the sequence: 1, 1, 2, 4, 7, 13, __",
            options: ["20", "22", "24", "26"],
            explanation: "From the fourth number on, each is the sum of the three before it: 1 + 2 + 4 = 7, 2 + 4 + 7 = 13. So 4 + 7 + 13 = 24.",
          },
          q9: {
            question: "Complete the sequence: 1, 8, 27, 64, __",
            options: ["96", "100", "128", "125"],
            explanation: "These are the cubes: 1 × 1 × 1, 2 × 2 × 2, 3 × 3 × 3, 4 × 4 × 4. The next is 5 × 5 × 5 = 125.",
          },
          q10: {
            question: "Complete: 13, 21, 34, 55, __",
            options: ["76", "84", "89", "91"],
            explanation: "Each number is the sum of the two before it: 13 + 21 = 34, 21 + 34 = 55. So 34 + 55 = 89.",
          },
          q11: {
            question: "What number completes the sequence: 3, 4, 8, 17, 33, __?",
            options: ["49", "58", "66", "54"],
            explanation: "The differences are the squares: +1, +4, +9, +16. Next comes +25, and 33 + 25 = 58.",
          },
          q12: {
            question: "Complete the sequence: 8, 11, 15, 20, 26, __",
            options: ["31", "32", "33", "35"],
            explanation: "The differences grow by 1: +3, +4, +5, +6. Next comes +7, and 26 + 7 = 33.",
          },
          q13: {
            question: "Complete the sequence: 1, 4, 16, 64, __",
            options: ["256", "128", "192", "320"],
            explanation: "Each number is the one before times 4. 64 × 4 = 256.",
          },
          q14: {
            question: "What number completes the pattern: 2, 5, 10, 17, 26, __?",
            options: ["35", "36", "37", "39"],
            explanation: "Each number is a square plus 1: 1 + 1, 4 + 1, 9 + 1, 16 + 1, 25 + 1. The next is 36 + 1 = 37.",
          },
          q15: {
            question: "Complete the sequence: 3, 6, 9, 12, __",
            options: ["15", "18", "21", "24"],
            explanation: "Each step adds 3. 12 + 3 = 15.",
          },
          q16: {
            question: "What number completes the pattern: 1, 1, 2, 3, 5, __?",
            options: ["8", "7", "9", "6"],
            explanation: "Each number is the sum of the two before it: 1 + 1 = 2, 1 + 2 = 3, 2 + 3 = 5. So 3 + 5 = 8.",
          },
          q17: {
            question: "Complete the sequence: 2, 4, 8, 16, __",
            options: ["32", "20", "24", "40"],
            explanation: "Each number is double the one before. 16 × 2 = 32.",
          },
          q18: {
            question: "Complete the sequence: 1, 2, 3, 4, __",
            options: ["5", "6", "7", "8"],
            explanation: "Each step adds 1. 4 + 1 = 5.",
          },
          q19: {
            question: "Complete the sequence: 4, 8, 12, 16, __",
            options: ["20", "24", "18", "32"],
            explanation: "Each step adds 4. 16 + 4 = 20.",
          },
          q20: {
            question: "What number completes the sequence: 2, 5, 8, 11, __?",
            options: ["14", "12", "13", "15"],
            explanation: "Each step adds 3. 11 + 3 = 14.",
          },
          q21: {
            question: "Complete the sequence: 30, 25, 20, 15, __",
            options: ["5", "10", "12", "14"],
            explanation: "Each step subtracts 5. 15 − 5 = 10.",
          },
          q22: {
            question: "What number completes the sequence: 80, 40, 20, 10, __?",
            options: ["0", "2", "5", "8"],
            explanation: "Each number is half the one before. 10 ÷ 2 = 5.",
          },
          q23: {
            question: "Complete the sequence: 1, 10, 100, 1000, __",
            options: ["1900", "2000", "11000", "10000"],
            explanation: "Each number is the one before times 10. 1000 × 10 = 10000.",
          },
          q24: {
            question: "What number completes the sequence: 1, 3, 5, 7, 9, __?",
            options: ["11", "10", "12", "13"],
            explanation: "These are the odd numbers: each step adds 2. 9 + 2 = 11.",
          },
          q25: {
            question: "Complete the sequence: 2, 7, 2, 7, 2, __",
            options: ["2", "5", "7", "9"],
            explanation: "The numbers 2 and 7 take turns. After a 2 comes a 7.",
          },
          q26: {
            question: "What number completes the sequence: 1, 1, 2, 2, 3, 3, 4, __?",
            options: ["3", "4", "5", "6"],
            explanation: "Each number appears twice in a row. The 4 has appeared only once, so another 4 comes next.",
          },
          q27: {
            question: "Complete the sequence: 7, 14, 21, 28, __",
            options: ["35", "30", "32", "42"],
            explanation: "Each step adds 7, as in the 7 times table. 28 + 7 = 35.",
          },
          q28: {
            question: "What number completes the sequence: 2, 6, 18, 54, __?",
            options: ["108", "144", "150", "162"],
            explanation: "Each number is the one before times 3. 54 × 3 = 162.",
          },
          q29: {
            question: "Complete the sequence: 3, 5, 10, 12, 24, __",
            options: ["26", "28", "36", "48"],
            explanation: "The operations alternate: +2, ×2, +2, ×2. Next comes +2, and 24 + 2 = 26.",
          },
          q30: {
            question: "What number completes the sequence: 2, 50, 4, 40, 6, 30, 8, __?",
            options: ["10", "20", "25", "28"],
            explanation: "Two sequences are interleaved: 2, 4, 6, 8 goes up by 2, and 50, 40, 30 goes down by 10. It is the second one's turn, so 30 − 10 = 20.",
          },
          q31: {
            question: "Complete the sequence: 50, 49, 47, 44, 40, __",
            options: ["30", "34", "35", "36"],
            explanation: "Each step subtracts one more than the last: −1, −2, −3, −4. Next comes −5, and 40 − 5 = 35.",
          },
          q32: {
            question: "What number completes the sequence: 1, 2, 6, 24, __?",
            options: ["48", "72", "96", "120"],
            explanation: "The multiplier goes up by 1 at each step: ×2, ×3, ×4. Next comes ×5, and 24 × 5 = 120.",
          },
          q33: {
            question: "Complete the sequence: 2, 3, 5, 7, 11, 13, __",
            options: ["14", "15", "16", "17"],
            explanation: "These are the prime numbers, divisible only by 1 and themselves. After 13, the next prime is 17.",
          },
          q34: {
            question: "What number completes the sequence: 1, 3, 7, 15, 31, __?",
            options: ["63", "62", "64", "47"],
            explanation: "Each number is double the one before, plus 1: 1 × 2 + 1 = 3, 3 × 2 + 1 = 7. So 31 × 2 + 1 = 63.",
          },
          q35: {
            question: "Complete the sequence: 5, 9, 8, 12, 11, 15, __",
            options: ["12", "13", "14", "16"],
            explanation: "The operations alternate: +4, −1, +4, −1, +4. Next comes −1, and 15 − 1 = 14.",
          },
          q36: {
            question: "What number completes the sequence: 4, 9, 25, 49, 121, __?",
            options: ["144", "169", "196", "225"],
            explanation: "These are the squares of the primes: 2², 3², 5², 7², 11². The next prime is 13, and 13² = 169.",
          },
        },
        comprehension: {
          q1: {
            question: "Why is it important to wash hands before eating?",
            options: ["So germs on the hands don't reach the mouth", "To show respect for whoever prepared the meal", "To get the smell of spices off the hands", "To keep the skin of the hands soft and nice"],
            explanation: "Hands pick up germs from everything they touch, and the germs reach the mouth along with the food. Washing your hands before eating helps prevent illness.",
          },
          q2: {
            question: "Why should we save water?",
            options: ["Because water sitting in the pipes goes bad", "Because water fit for drinking is a limited resource", "So that water comes out of the tap with more pressure", "Because the water we use never returns to nature"],
            explanation: "Water fit for drinking is limited and has to be enough for everyone. Used water returns to nature through the water cycle, but not ready to drink.",
          },
          q3: {
            question: "Why is it important to study?",
            options: ["To learn and expand what we are able to do", "So that schools don't run out of students", "To keep the mind busy and away from trouble", "To prove to others that we are capable"],
            explanation: "Studying is how we learn and gain new abilities that last a lifetime. Keeping the mind busy or proving something to others is not the goal.",
          },
          q4: {
            question: "Why should we respect laws?",
            options: ["So that life in society has order and safety", "Because laws always reflect what is fair", "Because those who wrote the laws know more than we do", "To preserve our country's legal tradition"],
            explanation: "Laws organize life together: with rules that apply to everyone, there is order and safety. This holds even though not every law is fair.",
          },
          q5: {
            question: "Why is it important to exercise?",
            options: ["To keep both the body and the mind healthy", "To be able to eat anything without gaining weight", "To tire the body out and fall asleep earlier", "To get the look that is in fashion"],
            explanation: "Exercise is good for body and mind: it strengthens the heart and muscles and improves mood. Eating anything without gaining weight or following fashion is not the goal.",
          },
          q6: {
            question: "Why should we preserve the environment?",
            options: ["So that cities stop growing and spreading out", "Because our lives, now and in the future, depend on it", "So that the country has a good image abroad", "So that the planet's climate goes back to how it used to be"],
            explanation: "The environment gives us the water, air and food we need to live, now and in the future. The other reasons are secondary or are not things preservation actually achieves.",
          },
          q7: {
            question: "Why is it important to sleep well?",
            options: ["So that body and mind recover from fatigue", "To use less electricity during the night", "To dream and understand what the unconscious means", "So as not to disturb the people we live with"],
            explanation: "During sleep, body and mind recover from the day's fatigue. Without it, attention, memory and health get worse.",
          },
          q8: {
            question: "Why should we respect differences between people?",
            options: ["Because no one is worth less for being different", "Because people who differ from us are usually right", "Because differences disappear once they are respected", "So that we are not accused of prejudice"],
            explanation: "Being different does not make anyone worth less: everyone deserves the same respect. Being different does not make anyone right, and differences do not vanish when respected.",
          },
          q9: {
            question: "Why is it important to develop critical thinking?",
            options: ["To weigh information before accepting it", "To always hold an opinion different from the majority", "To memorize more content in less time", "To defend our opinions without having to change them"],
            explanation: "Thinking critically means weighing a piece of information, where it comes from and whether it makes sense, before accepting it. That includes changing your mind for good reasons.",
          },
          q10: {
            question: "Why is cultural diversity important?",
            options: ["Because it guarantees that traditions never change over time", "Because different cultures yield new ideas and solutions", "Because it makes selling products abroad easier", "Because people from different cultures never clash"],
            explanation: "Different cultures see problems in different ways, and that mix produces new ideas and solutions. Diversity does not freeze traditions or prevent conflicts.",
          },
          q11: {
            question: "Why is it important to develop empathy?",
            options: ["To understand what others feel and treat them better", "To talk people into things more easily", "To carry other people's problems as if they were ours", "To be remembered as a kind and pleasant person"],
            explanation: "With empathy we understand what the other person feels and can treat them better. Empathy is not carrying other people's problems or a technique for persuading.",
          },
          q12: {
            question: "Why is education fundamental to society?",
            options: ["Because it keeps children busy while their parents work", "Because it forms people who think and improve society", "Because without degrees firms wouldn't know whom to hire", "Because it moves the country up world rankings"],
            explanation: "Education forms people who can think for themselves and improve the society they live in. The other reasons are secondary.",
          },
          q13: {
            question: "Why should we recycle waste?",
            options: ["So that less waste ends up in landfills and rivers", "So that the household trash stops smelling bad", "So that the city charges a lower waste collection fee", "To set an example of environmental awareness to neighbors"],
            explanation: "Recycling puts the material back into use, so less waste ends up in landfills and rivers, where it pollutes the environment. The other effects are not the reason.",
          },
          q14: {
            question: "Why is sleep important?",
            options: ["Because in sleep the body repairs and memory settles", "Because the night is too dark to get anything done", "So that the days don't seem to drag on so long", "Because humans spend about a third of their lives asleep"],
            explanation: "During sleep the body repairs itself and the brain stores what we learned. Spending a third of our lives asleep is a fact, but it does not explain why sleep matters.",
          },
          q15: {
            question: "Why is it important to save water?",
            options: ["So that water doesn't run out in dry periods", "Because the price of tap water goes up every year", "So that the sea level doesn't keep on rising", "So that the rains start falling regularly again"],
            explanation: "Saving water now helps ensure there is water in dry periods, when it runs short. Saving water does not change sea level or make it rain.",
          },
          q16: {
            question: "Why should we exercise?",
            options: ["To strengthen the heart, muscles and bones", "To have a reason to leave the house on weekends", "So the doctor doesn't scold us at the next check-up", "To win medals and trophies in competitions"],
            explanation: "Exercise strengthens the heart, muscles and bones, which protects health. Medals or outings may come with it, but they are not the reason.",
          },
          q17: {
            question: "Why are insects important for the environment?",
            options: ["Because they pollinate plants and are food for many animals", "Because they regulate the temperature and the rainfall", "Because they keep larger animals away from crops", "Because engineers and roboticists use them as design models"],
            explanation: "Insects pollinate many plants, including ones that give us food, and they are food for many animals. Without them, many plants would bear no fruit and many animals would go hungry.",
          },
          q18: {
            question: "Why do plants need sunlight?",
            options: ["Because they use light to make their own food", "To warm up and not freeze on cold nights", "To absorb the water they need through the leaves", "So that the flowers get brighter colors"],
            explanation: "Plants use sunlight to make their own food, through photosynthesis. They take in water mainly through their roots.",
          },
          q19: {
            question: "Why should we separate recyclable waste?",
            options: ["So that those materials can be reused", "So that the garbage truck comes by less often", "So that the trash bags are lighter", "So that the city knows how much each household consumes"],
            explanation: "Kept apart, recyclable material does not mix with ordinary trash and can be reused. Mixed in, it gets dirty and ends up in a landfill.",
          },
          q20: {
            question: "Why is it important to respect differences between people?",
            options: ["So that different people can live together in peace", "So that everyone ends up thinking the same way", "To seem like a modern, well-informed person", "Because disagreeing with someone is always bad manners"],
            explanation: "Respecting differences lets people who think and live in different ways live together in peace. Respect does not mean making everyone think alike.",
          },
          q21: {
            question: "Why should we look both ways before crossing the street?",
            options: ["Because it is a rule", "To check whether a vehicle is coming", "To set an example for people nearby", "To choose the best spot to cross the street"],
            explanation: "We look both ways to see whether a car, motorbike or bicycle is coming, so we are not hit. That is why the rule exists.",
          },
          q22: {
            question: "Why do we keep perishable food in the refrigerator?",
            options: ["To make it taste better", "So it takes up less space in the kitchen", "To keep it from spoiling quickly", "Because it is the custom in most homes"],
            explanation: "Cold slows down the microbes that spoil food, so it lasts longer. The refrigerator does not improve the taste or save space.",
          },
          q23: {
            question: "Why is it useful to make a list before going grocery shopping?",
            options: ["So as not to forget what you need to buy", "To get a discount at checkout for bringing a list", "So that the store restocks the products that ran out", "So that the store delivers the groceries home"],
            explanation: "With a list you do not forget what you need and do not have to go back to the store. The store gives no discount and restocks nothing because of your list.",
          },
          q24: {
            question: "Why do we wear a seat belt in the car?",
            options: ["To be able to drive at higher speeds", "Because the car does not start if the belt is unfastened", "Because the seat feels more comfortable", "To reduce injuries in case of an accident"],
            explanation: "In a crash, the seat belt holds the body in the seat and reduces injuries. It is not for driving faster, and the car starts without it.",
          },
          q25: {
            question: "Why is it important to arrive on time for an appointment?",
            options: ["To look important", "To respect other people's time", "To be able to leave the appointment earlier", "Because the clock dictates what we do"],
            explanation: "Arriving on time shows respect for the people who are waiting. When we are late, others lose time because of us.",
          },
          q26: {
            question: "Why should we keep the receipt after buying something?",
            options: ["To keep it as a souvenir of the purchase", "Because the store requires every customer to keep it", "To be able to exchange the product if it is faulty", "To show friends what we bought"],
            explanation: "The receipt shows that you bought the product at that store, and it is what you need to exchange a faulty product. That is why it is worth keeping.",
          },
          q27: {
            question: "Why should we read the instructions before assembling a piece of furniture?",
            options: ["To assemble it correctly and avoid mistakes", "To find out what wood the furniture is made of", "Because the manual comes inside the product box", "To find out how much the furniture cost in the store"],
            explanation: "The instructions show the right order of assembly, which avoids mistakes and parts in the wrong place. Knowing the wood or the price does not help assemble it.",
          },
          q28: {
            question: "Why should we apologize when we make a mistake?",
            options: ["To end an unpleasant conversation quickly", "To shift the blame for what happened onto the other person", "To look well-mannered and be praised", "To take responsibility and preserve the relationship"],
            explanation: "Apologizing means owning up to your mistake and showing that the other person matters, which preserves the relationship. It is not for shifting the blame or only for being praised.",
          },
          q29: {
            question: "Why should promises be kept?",
            options: ["Because keeping promises makes people smarter", "Because trust between people depends on it", "Because it is what parents teach from an early age", "Because anyone who breaks a promise goes to jail"],
            explanation: "People who keep their promises earn the trust of others, and living together depends on that trust. Nobody goes to jail for breaking an ordinary promise.",
          },
          q30: {
            question: "Why does working as a team often achieve more than working alone?",
            options: ["Because it combines different skills and shares the effort", "Because in a group nobody really has to make an effort", "Because in a group everyone thinks exactly the same way", "Because in a group each person only does the part they like"],
            explanation: "In a team, each person brings a different skill and the effort is shared, so the group achieves more. It works precisely because people do not all think alike.",
          },
        },
        patterns: {
          p1: {
            explanation: "The background alternates horizontal and vertical dashes, always at the same spacing. The correct piece continues this pattern without breaking it.",
          },
          p2: {
            explanation: "The background is a fine, regular diagonal crosshatch. The correct piece has the same lines, with the same thickness and the same spacing.",
          },
          p3: {
            explanation: "The background is a black grid with small white squares that covers everything. The correct piece continues the whole grid, with no blank parts or stripes.",
          },
          p4: {
            explanation: "The background is a grid of black dots in regular rows and columns. The correct piece continues the dots with the same size and spacing.",
          },
          p5: {
            explanation: "The background repeats the same four-pointed star in rows and columns with the same spacing. The correct piece continues this repetition.",
          },
          p6: {
            explanation: "The background has horizontal black stripes, all equally thick and equally far apart. The correct piece continues these stripes without changing their thickness.",
          },
          p7: {
            explanation: "The hole sits where the right-hand vertical band crosses the lower horizontal band. So the correct piece shows a cross made of the two bands.",
          },
          p8: {
            explanation: "The hole sits where the double vertical band crosses the double horizontal band. So the correct piece has two vertical and two horizontal bars crossing each other.",
          },
          p9: {
            explanation: "The white stripes get thinner and thinner from left to right. Where the hole is they are already very thin, and the right piece continues the ones that show above and below it.",
          },
          p10: {
            explanation: "The black wedges start thin on the left and widen toward the right. The correct piece continues each wedge from where it meets the hole, getting wider toward the right.",
          },
          p11: {
            explanation: "Where two fans of lines cross, the crossing area is black. The hole covers the crossing of the right-hand fan coming down from the top with the lower fan, so the correct piece has that black quadrilateral, with lines as thick as the rest.",
          },
          p12: {
            explanation: "In the lower half of the picture, the thick vertical bands bow apart in the middle; in the right half, the double horizontal lines come together in the middle. The correct piece combines both.",
          },
          p13: {
            explanation: "The three figures are the same fleur-de-lis, all the same size. The missing one is identical to them.",
          },
          p14: {
            explanation: "The three figures are the same rectangle with a black cross. The missing one is identical to them, with the same size and shape.",
          },
          p15: {
            explanation: "In the left column the triangle points left, and in the right column, right. The missing one is the black triangle pointing right, of the same size.",
          },
          p16: {
            explanation: "From left to right the figure is mirrored, and from top to bottom as well. So the missing one has the black quarter circle in the top left corner.",
          },
          p17: {
            explanation: "In the right column the band is mirrored and gets a sharp corner; in the bottom row it is turned upside down. The missing one is the sharp-cornered band that comes in from the left and goes up on the right.",
          },
          p18: {
            explanation: "From left to right the triangle is mirrored and turns from black to striped; from top to bottom it is turned upside down. So the missing one is striped, in the bottom right corner.",
          },
          p19: {
            explanation: "From left to right the triangle is mirrored; from top to bottom it is turned upside down and becomes striped. The missing one is the striped triangle with its right angle in the top left corner.",
          },
          p20: {
            explanation: "The left column has circles and the right column squares; in every figure the top half is white and the bottom half black. The missing one is the square, white on top and black below.",
          },
          p21: {
            explanation: "The top row has diamonds and the bottom row squares; the left column is striped and the right column black. The missing one is the all-black square.",
          },
          p22: {
            explanation: "The right column swaps the diamond for the four-pointed star, and the bottom row adds a dot in the middle. The missing one is the star with the dot.",
          },
          p23: {
            explanation: "The top row has diamonds and the bottom row squares; in the right column the inner cross disappears. The missing one is the empty square.",
          },
          p24: {
            explanation: "Going right, the circle disappears; going down, the diamond disappears. In the missing one both disappear, leaving only the square.",
          },
          p25: {
            explanation: "The number of circles, one inside the other, is the row number: one in the first row, two in the second, three in the third. The missing one has three circles.",
          },
          p26: {
            explanation: "The cross grows with each step to the right and each step down. The missing one is the largest of all, still with four arms.",
          },
          p27: {
            explanation: "The number of dot columns follows the figure's column, and the number of dot rows follows its row. In the last position that is 3 by 3, or 9 dots.",
          },
          p28: {
            explanation: "The number of horizontal lines is the column number, and the number of vertical lines is the row number. The missing one has three of each.",
          },
          p29: {
            explanation: "With each step right or down, the flower gains a petal. The missing one has five petals, one more than its neighbors.",
          },
          p30: {
            explanation: "Going right, the horizontal arm loses one square per step; going down, the vertical arm does too. In the last position only the corner square is left.",
          },
          p31: {
            explanation: "In each row, the arrow rotates a quarter turn clockwise from one figure to the next. In the last row it points down, then left, and finally up.",
          },
          p32: {
            explanation: "In each row, the T rotates an eighth of a turn (45°) clockwise from one figure to the next. The missing one is its left neighbor rotated another 45°.",
          },
          p33: {
            explanation: "Each row and each column has one, two and three arrows, and in each row the arrows rotate a quarter turn clockwise. The missing one has a single arrow pointing down and to the left.",
          },
          p34: {
            explanation: "In each row, the dot moves a quarter turn clockwise around the square. In the last row it goes from the right to the bottom and ends on the left.",
          },
          p35: {
            explanation: "In each row, the dot moves a quarter turn counterclockwise around the circle. In the last row it goes from bottom left to bottom right and ends at top right.",
          },
          p36: {
            explanation: "Each row and each column has a triangle, a cross and a star, and a square, a hexagonal and a round frame. The last row is missing the triangle and the hexagon.",
          },
          p37: {
            explanation: "In each row, the third figure keeps only the lines that appear in just one of the first two; lines that appear in both disappear. In the last row, the left line and the diagonal going down from left to right remain.",
          },
          p38: {
            explanation: "In each row, the third figure combines all the lines of the first two. In the last row it has the top, left and bottom lines and the diagonal going up from left to right.",
          },
          p39: {
            explanation: "In each row, the third figure keeps only the dots that appear in just one of the first two; dots that appear in both disappear. In the last row, the center dot and the two top dots remain.",
          },
          p40: {
            explanation: "In each row, the third figure combines the dots of the first two. In the last row it has the center dot, the top right one and the bottom left one.",
          },
          p41: {
            explanation: "In each row the number of figures goes up by one, and each row and each column has a circle, a square and a diamond. The missing one has four circles.",
          },
          p42: {
            explanation: "In each column the number of triangles goes up by one from top to bottom, and each row and each column has empty, dotted and black triangles. The missing one has three triangles with a dot in the middle.",
          },
          p43: {
            explanation: "Each row and each column has a hexagon, a square and a diamond, and a striped, an empty and a black figure. The missing one is the striped square.",
          },
          p44: {
            explanation: "In each row the number of arrows goes up by one, and from one row to the next the arrows rotate a quarter turn clockwise. The missing one has three arrows pointing up and to the left, like the others in its row.",
          },
          p45: {
            explanation: "In each row the number of circles goes up by one, and each row and each column has black, empty and dotted circles. The missing one has four empty circles.",
          },
          p46: {
            explanation: "Each row and each column has diamonds, squares and triangles, and dotted, empty and black figures. The missing one has two empty diamonds.",
          },
          p47: {
            explanation: "In each row the arrow rotates a quarter turn clockwise, and each row and each column has a striped, a black and an empty arrow. The missing one is striped and points up and to the left.",
          },
          p48: {
            explanation: "In each row the arrow rotates a quarter turn clockwise, and each row and each column has a round, a hexagonal and a square frame. The missing one has a round frame and the arrow pointing left.",
          },
          p49: {
            explanation: "In each row, the third figure keeps only the dots that appear in just one of the first two, and each row and each column has one frame of each kind. The missing one has a square frame and the two dots on the right.",
          },
          p50: {
            explanation: "In each row the dot moves a quarter turn clockwise around the frame, and each row and each column has a square, a round and a diamond frame. The missing one has a round frame and the dot on the right.",
          },
          p51: {
            explanation: "In each row the number of arrows goes up by one, and they rotate a quarter turn counterclockwise. The missing one has three arrows pointing left.",
          },
          p52: {
            explanation: "Each row and each column has an arrow, a T and a circle with a slice cut out, and a striped, a black and an empty figure. In each row the figures rotate a quarter turn clockwise, so the missing one is the black arrow pointing up and to the right.",
          },
          p53: {
            explanation: "In each row, the third figure combines the dots of the first two, and each row and each column has one frame of each kind. The missing one has a round frame and the center, top right and bottom left dots.",
          },
          p54: {
            explanation: "In each row the T rotates an eighth of a turn (45°) clockwise, and each row and each column has a black, an empty and a striped T. The missing one is the empty T, upright, with the bar on top.",
          },
        },
      },
    },
    notFound: {
      title: "Page not found",
      message: "This screen doesn't exist.",
    },
  },
};
