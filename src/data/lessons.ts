export type ChallengeType = 'vocab' | 'audio-guess' | 'scenario' | 'translate';
export type Difficulty = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
export type City = 'berlin' | 'munich' | 'frankfurt' | 'hamburg' | 'cologne';

export interface Challenge {
  id: string;
  type: ChallengeType;
  german: string;
  english: string;
  options?: string[];
  explanation: string;
  audioHint?: string;
}

export interface Lesson {
  id: string;
  title: string;
  city: City;
  difficulty: Difficulty;
  challenges: Challenge[];
  xpReward: number;
}

export interface Module {
  id: string;
  city: City;
  name: string;
  description: string;
  lessons: Lesson[];
}

// Berlin Module - Arrival & Greetings (A1)
const berlinLessons: Lesson[] = [
  {
    id: 'berlin-1',
    title: 'First Greetings',
    city: 'berlin',
    difficulty: 'A1',
    xpReward: 50,
    challenges: [
      {
        id: 'b1-c1',
        type: 'vocab',
        german: 'Hallo',
        english: 'Hello',
        options: ['Hello', 'Goodbye', 'Please', 'Thank you'],
        explanation: '"Hallo" is an informal greeting used throughout Germany. It\'s similar to "Hi" in English and can be used in most casual situations.',
      },
      {
        id: 'b1-c2',
        type: 'vocab',
        german: 'Guten Morgen',
        english: 'Good morning',
        options: ['Good morning', 'Good evening', 'Good night', 'Good afternoon'],
        explanation: '"Guten Morgen" literally means "Good morning" and is used until around noon. Germans are quite specific about time-based greetings!',
      },
      {
        id: 'b1-c3',
        type: 'vocab',
        german: 'Auf Wiedersehen',
        english: 'Goodbye',
        options: ['Goodbye', 'Hello', 'See you later', 'Good morning'],
        explanation: '"Auf Wiedersehen" is a formal way to say goodbye. It literally means "Until we see each other again." For informal situations, you can use "Tschuss!"',
      },
      {
        id: 'b1-c4',
        type: 'translate',
        german: 'Wie geht es Ihnen?',
        english: 'How are you? (formal)',
        options: ['How are you? (formal)', 'What is your name?', 'Where are you from?', 'Nice to meet you'],
        explanation: '"Ihnen" is the formal "you" in German. Use this with strangers, in business settings, or with older people. The informal version is "Wie geht es dir?"',
      },
      {
        id: 'b1-c5',
        type: 'vocab',
        german: 'Danke',
        english: 'Thank you',
        options: ['Thank you', 'Please', 'Sorry', 'Excuse me'],
        explanation: '"Danke" is essential in German culture. You can also say "Danke schon" (Thank you kindly) or "Vielen Dank" (Many thanks) for extra politeness.',
      },
    ],
  },
  {
    id: 'berlin-2',
    title: 'Introducing Yourself',
    city: 'berlin',
    difficulty: 'A1',
    xpReward: 60,
    challenges: [
      {
        id: 'b2-c1',
        type: 'vocab',
        german: 'Ich heisse...',
        english: 'My name is...',
        options: ['My name is...', 'I am from...', 'I like...', 'I need...'],
        explanation: '"Ich heisse" literally means "I am called." It\'s the most common way to introduce yourself. You can also say "Mein Name ist..." (My name is...)',
      },
      {
        id: 'b2-c2',
        type: 'translate',
        german: 'Ich komme aus Deutschland',
        english: 'I come from Germany',
        options: ['I come from Germany', 'I live in Germany', 'I love Germany', 'I work in Germany'],
        explanation: '"Kommen aus" means "to come from." When talking about your origin, Germans use this phrase. "Ich wohne in..." means "I live in..."',
      },
      {
        id: 'b2-c3',
        type: 'vocab',
        german: 'Freut mich',
        english: 'Nice to meet you',
        options: ['Nice to meet you', 'See you later', 'How are you?', 'Goodbye'],
        explanation: '"Freut mich" is short for "Es freut mich, Sie kennenzulernen" (It pleases me to meet you). It\'s commonly used when meeting someone for the first time.',
      },
      {
        id: 'b2-c4',
        type: 'translate',
        german: 'Woher kommen Sie?',
        english: 'Where are you from? (formal)',
        options: ['Where are you from? (formal)', 'Where do you live?', 'Where are you going?', 'How old are you?'],
        explanation: '"Woher" means "from where." This formal question uses "Sie" (formal you). The informal version would be "Woher kommst du?"',
      },
      {
        id: 'b2-c5',
        type: 'vocab',
        german: 'Ich spreche ein bisschen Deutsch',
        english: 'I speak a little German',
        options: ['I speak a little German', 'I don\'t speak German', 'I speak German fluently', 'I want to learn German'],
        explanation: '"Ein bisschen" means "a little bit." This phrase is very useful when you\'re learning! Germans appreciate any effort to speak their language.',
      },
      {
        id: 'b2-c6',
        type: 'audio-guess',
        german: 'Entschuldigung',
        english: 'Excuse me / Sorry',
        options: ['Excuse me / Sorry', 'Thank you', 'Please', 'Hello'],
        explanation: '"Entschuldigung" can mean both "Excuse me" (to get attention) and "Sorry" (to apologize). It\'s one of the most useful words to know!',
        audioHint: 'Listen for the word used to politely get someone\'s attention or apologize.',
      },
    ],
  },
  {
    id: 'berlin-3',
    title: 'At the Airport',
    city: 'berlin',
    difficulty: 'A1',
    xpReward: 70,
    challenges: [
      {
        id: 'b3-c1',
        type: 'vocab',
        german: 'der Flughafen',
        english: 'the airport',
        options: ['the airport', 'the train station', 'the bus stop', 'the hotel'],
        explanation: '"Flughafen" combines "Flug" (flight) and "Hafen" (harbor/port). German often creates compound words like this!',
      },
      {
        id: 'b3-c2',
        type: 'vocab',
        german: 'der Koffer',
        english: 'the suitcase',
        options: ['the suitcase', 'the bag', 'the passport', 'the ticket'],
        explanation: '"Der Koffer" is masculine in German. Articles (der, die, das) are essential in German - each noun has a grammatical gender!',
      },
      {
        id: 'b3-c3',
        type: 'translate',
        german: 'Wo ist die Gepackausgabe?',
        english: 'Where is the baggage claim?',
        options: ['Where is the baggage claim?', 'Where is the exit?', 'Where is the toilet?', 'Where is the gate?'],
        explanation: '"Gepackausgabe" = "Gepack" (luggage) + "Ausgabe" (output/dispensing). "Wo ist...?" is your go-to question for finding things!',
      },
      {
        id: 'b3-c4',
        type: 'vocab',
        german: 'der Ausgang',
        english: 'the exit',
        options: ['the exit', 'the entrance', 'the gate', 'the counter'],
        explanation: '"Ausgang" comes from "aus" (out) + "Gang" (going/walking). The opposite is "Eingang" (entrance) - "ein" (in) + "Gang".',
      },
      {
        id: 'b3-c5',
        type: 'scenario',
        german: 'Kann ich Ihnen helfen?',
        english: 'Can I help you?',
        options: [
          'Ja, wo ist der Ausgang?',
          'Ich heisse Max.',
          'Auf Wiedersehen!',
        ],
        explanation: 'When someone asks "Can I help you?", responding with your question or need is appropriate. "Ja, wo ist der Ausgang?" means "Yes, where is the exit?"',
      },
      {
        id: 'b3-c6',
        type: 'translate',
        german: 'Ich brauche ein Taxi',
        english: 'I need a taxi',
        options: ['I need a taxi', 'I have a taxi', 'I want a taxi', 'I see a taxi'],
        explanation: '"Brauchen" means "to need." It\'s a regular verb: ich brauche, du brauchst, er/sie braucht. Very useful for expressing needs!',
      },
    ],
  },
  {
    id: 'berlin-4',
    title: 'Numbers & Time',
    city: 'berlin',
    difficulty: 'A1',
    xpReward: 65,
    challenges: [
      {
        id: 'b4-c1',
        type: 'vocab',
        german: 'eins, zwei, drei',
        english: 'one, two, three',
        options: ['one, two, three', 'four, five, six', 'seven, eight, nine', 'ten, eleven, twelve'],
        explanation: 'German numbers 1-3. Note that "eins" becomes "ein" when counting objects: "ein Buch" (one book).',
      },
      {
        id: 'b4-c2',
        type: 'audio-guess',
        german: 'Wie spat ist es?',
        english: 'What time is it?',
        options: ['What time is it?', 'How old are you?', 'Where is the clock?', 'When do we leave?'],
        explanation: '"Spat" means "late" - so you\'re literally asking "How late is it?" Germans use both 12-hour and 24-hour time formats.',
        audioHint: 'Listen for a common question about telling time.',
      },
      {
        id: 'b4-c3',
        type: 'vocab',
        german: 'halb drei',
        english: 'half past two (2:30)',
        options: ['half past two (2:30)', 'half past three (3:30)', 'quarter past two (2:15)', 'quarter to three (2:45)'],
        explanation: 'German time is tricky! "Halb drei" means halfway TO three, not half past three. So it\'s 2:30, not 3:30!',
      },
      {
        id: 'b4-c4',
        type: 'translate',
        german: 'Es ist funf Uhr',
        english: 'It is five o\'clock',
        options: ['It is five o\'clock', 'It is quarter past five', 'It is half past five', 'It is five minutes'],
        explanation: '"Uhr" means both "clock" and "o\'clock." When telling time, you always include "Uhr" after the hour.',
      },
      {
        id: 'b4-c5',
        type: 'vocab',
        german: 'heute, morgen, gestern',
        english: 'today, tomorrow, yesterday',
        options: ['today, tomorrow, yesterday', 'now, later, before', 'morning, afternoon, evening', 'Monday, Tuesday, Wednesday'],
        explanation: 'These time words are essential for making plans. "Heute" (today), "morgen" (tomorrow), "gestern" (yesterday).',
      },
    ],
  },
  {
    id: 'berlin-5',
    title: 'Getting Around',
    city: 'berlin',
    difficulty: 'A1',
    xpReward: 70,
    challenges: [
      {
        id: 'b5-c1',
        type: 'vocab',
        german: 'die U-Bahn',
        english: 'the subway/metro',
        options: ['the subway/metro', 'the bus', 'the train', 'the tram'],
        explanation: '"U-Bahn" stands for "Untergrundbahn" (underground railway). Berlin has one of the oldest metro systems in Germany!',
      },
      {
        id: 'b5-c2',
        type: 'translate',
        german: 'Wo ist die nachste Haltestelle?',
        english: 'Where is the next stop?',
        options: ['Where is the next stop?', 'Where is the train station?', 'Where is the bus?', 'Where is the ticket?'],
        explanation: '"Haltestelle" means "stop" for public transport. "Nachste" means "next" or "nearest."',
      },
      {
        id: 'b5-c3',
        type: 'vocab',
        german: 'die Fahrkarte',
        english: 'the ticket',
        options: ['the ticket', 'the map', 'the schedule', 'the platform'],
        explanation: '"Fahrkarte" combines "fahren" (to drive/travel) and "Karte" (card/ticket). You must validate your ticket before riding!',
      },
      {
        id: 'b5-c4',
        type: 'scenario',
        german: 'Fahrt dieser Zug zum Hauptbahnhof?',
        english: 'Does this train go to the main station?',
        options: [
          'Ja, steigen Sie ein!',
          'Guten Morgen!',
          'Ich heisse Anna.',
        ],
        explanation: '"Steigen Sie ein" means "Get on/board." "Hauptbahnhof" is the main train station, usually abbreviated as "Hbf."',
      },
      {
        id: 'b5-c5',
        type: 'vocab',
        german: 'links, rechts, geradeaus',
        english: 'left, right, straight ahead',
        options: ['left, right, straight ahead', 'up, down, around', 'near, far, here', 'fast, slow, stop'],
        explanation: 'Essential direction words! "Links" (left), "rechts" (right), "geradeaus" (straight ahead).',
      },
      {
        id: 'b5-c6',
        type: 'audio-guess',
        german: 'Einsteigen bitte!',
        english: 'Please board!',
        options: ['Please board!', 'Please exit!', 'Please wait!', 'Please stop!'],
        explanation: 'You\'ll hear this announcement on trains and buses. "Einsteigen" means to board/get on, "aussteigen" means to exit/get off.',
        audioHint: 'Listen for an announcement you might hear on public transport.',
      },
    ],
  },
];

// Munich Module - Food & Culture (A1-A2)
const munichLessons: Lesson[] = [
  {
    id: 'munich-1',
    title: 'At the Restaurant',
    city: 'munich',
    difficulty: 'A1',
    xpReward: 60,
    challenges: [
      {
        id: 'm1-c1',
        type: 'vocab',
        german: 'die Speisekarte',
        english: 'the menu',
        options: ['the menu', 'the bill', 'the table', 'the waiter'],
        explanation: '"Speisekarte" combines "Speise" (food/dish) and "Karte" (card/chart). German menus are often quite detailed!',
      },
      {
        id: 'm1-c2',
        type: 'translate',
        german: 'Ich mochte bestellen',
        english: 'I would like to order',
        options: ['I would like to order', 'I would like to pay', 'I would like to sit', 'I would like to leave'],
        explanation: '"Mochte" is the polite form of "want" - similar to "would like" in English. Always use this in restaurants for politeness!',
      },
      {
        id: 'm1-c3',
        type: 'vocab',
        german: 'das Wasser',
        english: 'the water',
        options: ['the water', 'the beer', 'the wine', 'the juice'],
        explanation: 'In Germany, you usually need to specify "Leitungswasser" (tap water) or "Mineralwasser" (mineral water). Tap water is often free but not automatically served.',
      },
      {
        id: 'm1-c4',
        type: 'vocab',
        german: 'die Rechnung',
        english: 'the bill',
        options: ['the bill', 'the menu', 'the tip', 'the receipt'],
        explanation: 'To ask for the bill, say "Die Rechnung, bitte!" Tipping in Germany is usually rounding up or adding 5-10%.',
      },
      {
        id: 'm1-c5',
        type: 'scenario',
        german: 'Was darf es sein?',
        english: 'What would you like?',
        options: [
          'Ein Bier, bitte.',
          'Ich heisse Anna.',
          'Danke, auf Wiedersehen.',
        ],
        explanation: '"Was darf es sein?" is a common way waiters ask for your order. Respond with your order followed by "bitte" (please)!',
      },
    ],
  },
  {
    id: 'munich-2',
    title: 'Bavarian Specialties',
    city: 'munich',
    difficulty: 'A2',
    xpReward: 75,
    challenges: [
      {
        id: 'm2-c1',
        type: 'vocab',
        german: 'die Brezel',
        english: 'the pretzel',
        options: ['the pretzel', 'the bread', 'the cake', 'the cookie'],
        explanation: 'The Bavarian pretzel is an icon! In Bavaria, they often say "Brezn" instead of "Brezel." Usually served with sweet mustard.',
      },
      {
        id: 'm2-c2',
        type: 'vocab',
        german: 'das Schnitzel',
        english: 'the schnitzel',
        options: ['the schnitzel', 'the sausage', 'the steak', 'the fish'],
        explanation: 'Schnitzel is a breaded and fried cutlet, usually pork (Schweineschnitzel) or veal (Wiener Schnitzel). A German classic!',
      },
      {
        id: 'm2-c3',
        type: 'translate',
        german: 'Das schmeckt sehr gut!',
        english: 'That tastes very good!',
        options: ['That tastes very good!', 'That looks very good!', 'That smells very good!', 'That sounds very good!'],
        explanation: '"Schmecken" is the verb for taste. Complimenting food with this phrase will make any German cook happy!',
      },
      {
        id: 'm2-c4',
        type: 'vocab',
        german: 'der Biergarten',
        english: 'the beer garden',
        options: ['the beer garden', 'the restaurant', 'the bar', 'the park'],
        explanation: 'Beer gardens are a Bavarian tradition! You can often bring your own food but must buy drinks there. Very social and family-friendly.',
      },
      {
        id: 'm2-c5',
        type: 'audio-guess',
        german: 'Prost!',
        english: 'Cheers!',
        options: ['Cheers!', 'Hello!', 'Goodbye!', 'Thank you!'],
        explanation: '"Prost!" is how Germans toast. Make eye contact when clinking glasses - it\'s considered rude not to!',
        audioHint: 'Listen for the word Germans say when raising their glasses.',
      },
    ],
  },
  {
    id: 'munich-3',
    title: 'Shopping for Food',
    city: 'munich',
    difficulty: 'A1',
    xpReward: 65,
    challenges: [
      {
        id: 'm3-c1',
        type: 'vocab',
        german: 'der Supermarkt',
        english: 'the supermarket',
        options: ['the supermarket', 'the bakery', 'the butcher', 'the market'],
        explanation: 'German supermarkets include chains like ALDI, LIDL, EDEKA, and REWE. Most close by 8 PM and are closed on Sundays!',
      },
      {
        id: 'm3-c2',
        type: 'translate',
        german: 'Was kostet das?',
        english: 'How much does that cost?',
        options: ['How much does that cost?', 'Where is that?', 'What is that?', 'Can I have that?'],
        explanation: '"Kosten" means "to cost." This is the most common way to ask about prices. You can also say "Wie viel kostet das?"',
      },
      {
        id: 'm3-c3',
        type: 'vocab',
        german: 'das Brot',
        english: 'the bread',
        options: ['the bread', 'the butter', 'the cheese', 'the meat'],
        explanation: 'Germany has over 3,000 types of bread! "Brotchen" are bread rolls, and fresh bread is a daily essential for most Germans.',
      },
      {
        id: 'm3-c4',
        type: 'vocab',
        german: 'die Kasse',
        english: 'the checkout/cash register',
        options: ['the checkout/cash register', 'the shopping cart', 'the shelf', 'the entrance'],
        explanation: '"An der Kasse" means "at the checkout." Remember to bring your own bags - plastic bags cost money in Germany!',
      },
      {
        id: 'm3-c5',
        type: 'scenario',
        german: 'Mochten Sie eine Tute?',
        english: 'Would you like a bag?',
        options: [
          'Nein, danke. Ich habe eine Tasche.',
          'Guten Tag!',
          'Ich mochte bezahlen.',
        ],
        explanation: '"Tute" is a paper bag. Many Germans bring reusable "Taschen" (bags). Saying "Nein, danke" politely declines.',
      },
    ],
  },
  {
    id: 'munich-4',
    title: 'At the Cafe',
    city: 'munich',
    difficulty: 'A1',
    xpReward: 60,
    challenges: [
      {
        id: 'm4-c1',
        type: 'vocab',
        german: 'der Kaffee',
        english: 'the coffee',
        options: ['the coffee', 'the tea', 'the juice', 'the milk'],
        explanation: 'German coffee culture is strong! "Kaffee und Kuchen" (coffee and cake) is a beloved afternoon tradition.',
      },
      {
        id: 'm4-c2',
        type: 'translate',
        german: 'Einen Kaffee mit Milch, bitte',
        english: 'A coffee with milk, please',
        options: ['A coffee with milk, please', 'A coffee with sugar, please', 'A black coffee, please', 'A tea with milk, please'],
        explanation: 'When ordering, use "einen" (masculine accusative) for masculine nouns like Kaffee. "Mit" means "with."',
      },
      {
        id: 'm4-c3',
        type: 'vocab',
        german: 'der Kuchen',
        english: 'the cake',
        options: ['the cake', 'the cookie', 'the pie', 'the pastry'],
        explanation: '"Kuchen" refers to cake in general. Popular German cakes include "Schwarzwalder Kirschtorte" (Black Forest cake) and "Apfelstrudel."',
      },
      {
        id: 'm4-c4',
        type: 'audio-guess',
        german: 'Zum Mitnehmen oder hier essen?',
        english: 'To go or eat here?',
        options: ['To go or eat here?', 'Cash or card?', 'Large or small?', 'Hot or cold?'],
        explanation: '"Zum Mitnehmen" means "to take away/to go." "Hier essen" means "to eat here."',
        audioHint: 'Listen for a question about where you want to consume your order.',
      },
      {
        id: 'm4-c5',
        type: 'vocab',
        german: 'die Sahne',
        english: 'the cream/whipped cream',
        options: ['the cream/whipped cream', 'the milk', 'the sugar', 'the butter'],
        explanation: 'Germans love "Schlagsahne" (whipped cream) on their desserts and hot chocolate. "Mit Sahne?" is a common question!',
      },
    ],
  },
];

// Frankfurt Module - Work & Finance (A2-B1)
const frankfurtLessons: Lesson[] = [
  {
    id: 'frankfurt-1',
    title: 'At the Bank',
    city: 'frankfurt',
    difficulty: 'A2',
    xpReward: 80,
    challenges: [
      {
        id: 'f1-c1',
        type: 'vocab',
        german: 'die Bank',
        english: 'the bank',
        options: ['the bank', 'the office', 'the shop', 'the hotel'],
        explanation: '"Die Bank" can mean both "the bank" (financial institution) and "the bench" (seating). Context makes it clear which one!',
      },
      {
        id: 'f1-c2',
        type: 'vocab',
        german: 'das Konto',
        english: 'the account',
        options: ['the account', 'the money', 'the card', 'the loan'],
        explanation: '"Konto" comes from Italian "conto." To open an account, you say "ein Konto eroffnen."',
      },
      {
        id: 'f1-c3',
        type: 'translate',
        german: 'Ich mochte Geld abheben',
        english: 'I would like to withdraw money',
        options: ['I would like to withdraw money', 'I would like to deposit money', 'I would like to transfer money', 'I would like to exchange money'],
        explanation: '"Abheben" means to withdraw/lift off. The opposite is "einzahlen" (to deposit). These are separable verbs in German!',
      },
      {
        id: 'f1-c4',
        type: 'vocab',
        german: 'der Geldautomat',
        english: 'the ATM',
        options: ['the ATM', 'the bank counter', 'the safe', 'the cash register'],
        explanation: '"Geldautomat" = "Geld" (money) + "Automat" (machine). You might also hear "Bankautomat" in some regions.',
      },
      {
        id: 'f1-c5',
        type: 'scenario',
        german: 'Kann ich Ihnen helfen?',
        english: 'Can I help you?',
        options: [
          'Ja, ich mochte ein Konto eroffnen.',
          'Das Wetter ist schon heute.',
          'Ich esse gerne Pizza.',
        ],
        explanation: 'At the bank, respond to this greeting with your banking need. "Ein Konto eroffnen" means "to open an account."',
      },
    ],
  },
  {
    id: 'frankfurt-2',
    title: 'Office German',
    city: 'frankfurt',
    difficulty: 'A2',
    xpReward: 85,
    challenges: [
      {
        id: 'f2-c1',
        type: 'vocab',
        german: 'das Buro',
        english: 'the office',
        options: ['the office', 'the factory', 'the shop', 'the warehouse'],
        explanation: '"Buro" is a neuter noun (das). The plural is "Buros." "Im Buro" means "in the office."',
      },
      {
        id: 'f2-c2',
        type: 'translate',
        german: 'Ich habe einen Termin',
        english: 'I have an appointment',
        options: ['I have an appointment', 'I have a question', 'I have a problem', 'I have time'],
        explanation: '"Termin" can mean appointment, deadline, or scheduled date. Very common in business contexts.',
      },
      {
        id: 'f2-c3',
        type: 'vocab',
        german: 'die Besprechung',
        english: 'the meeting',
        options: ['the meeting', 'the presentation', 'the call', 'the email'],
        explanation: '"Besprechung" comes from "besprechen" (to discuss). It\'s a formal word for business meetings.',
      },
      {
        id: 'f2-c4',
        type: 'audio-guess',
        german: 'Konnten Sie das wiederholen?',
        english: 'Could you repeat that?',
        options: ['Could you repeat that?', 'Could you help me?', 'Could you wait?', 'Could you come here?'],
        explanation: 'A polite way to ask someone to repeat. "Wiederholen" means to repeat. Very useful in meetings!',
        audioHint: 'Listen for a polite request commonly used when you didn\'t catch something.',
      },
      {
        id: 'f2-c5',
        type: 'scenario',
        german: 'Haben Sie die E-Mail bekommen?',
        english: 'Did you receive the email?',
        options: [
          'Ja, ich habe sie gelesen.',
          'Guten Morgen!',
          'Ich mochte Kaffee.',
        ],
        explanation: '"Bekommen" means "to receive" (not "to become"!). "Gelesen" is the past participle of "lesen" (to read).',
      },
    ],
  },
  {
    id: 'frankfurt-3',
    title: 'Business Vocabulary',
    city: 'frankfurt',
    difficulty: 'B1',
    xpReward: 90,
    challenges: [
      {
        id: 'f3-c1',
        type: 'vocab',
        german: 'die Firma',
        english: 'the company',
        options: ['the company', 'the factory', 'the branch', 'the department'],
        explanation: '"Firma" means company or firm. "Unternehmen" is another word for company, often used for larger corporations.',
      },
      {
        id: 'f3-c2',
        type: 'translate',
        german: 'Ich arbeite bei einer Bank',
        english: 'I work at a bank',
        options: ['I work at a bank', 'I own a bank', 'I need a bank', 'I visited a bank'],
        explanation: 'Use "bei" + dative when saying where you work. "Bei einer Bank" = at a bank. "Bei Siemens" = at Siemens.',
      },
      {
        id: 'f3-c3',
        type: 'vocab',
        german: 'der Vertrag',
        english: 'the contract',
        options: ['the contract', 'the invoice', 'the report', 'the letter'],
        explanation: '"Vertrag" comes from "tragen" (to carry). Contracts are essential in German business culture.',
      },
      {
        id: 'f3-c4',
        type: 'vocab',
        german: 'die Rechnung',
        english: 'the invoice/bill',
        options: ['the invoice/bill', 'the contract', 'the receipt', 'the order'],
        explanation: '"Rechnung" means both invoice (business) and bill (restaurant). Context determines the meaning.',
      },
      {
        id: 'f3-c5',
        type: 'translate',
        german: 'Wann ist die Deadline?',
        english: 'When is the deadline?',
        options: ['When is the deadline?', 'What is the deadline?', 'Where is the deadline?', 'How is the deadline?'],
        explanation: 'Germans commonly use "Deadline" as a loanword. The German equivalent would be "Frist" or "Abgabetermin."',
      },
    ],
  },
];

// Hamburg Module - Travel & Transport (A2)
const hamburgLessons: Lesson[] = [
  {
    id: 'hamburg-1',
    title: 'At the Train Station',
    city: 'hamburg',
    difficulty: 'A2',
    xpReward: 75,
    challenges: [
      {
        id: 'h1-c1',
        type: 'vocab',
        german: 'der Bahnhof',
        english: 'the train station',
        options: ['the train station', 'the airport', 'the bus station', 'the harbor'],
        explanation: '"Bahnhof" combines "Bahn" (railway/train) and "Hof" (courtyard/station). The main station is "Hauptbahnhof" (Hbf).',
      },
      {
        id: 'h1-c2',
        type: 'translate',
        german: 'Wann fahrt der nachste Zug?',
        english: 'When does the next train leave?',
        options: ['When does the next train leave?', 'Where does the next train go?', 'Which platform is the train on?', 'How much is the train ticket?'],
        explanation: '"Fahren" means to drive/travel. For trains and buses, it means "to depart." "Nachste" means "next."',
      },
      {
        id: 'h1-c3',
        type: 'vocab',
        german: 'das Gleis',
        english: 'the platform/track',
        options: ['the platform/track', 'the ticket', 'the schedule', 'the exit'],
        explanation: '"Gleis" means track or platform. Train announcements say "Der Zug fahrt ab Gleis 5" (The train departs from platform 5).',
      },
      {
        id: 'h1-c4',
        type: 'scenario',
        german: 'Ist dieser Platz frei?',
        english: 'Is this seat free?',
        options: [
          'Ja, bitte setzen Sie sich.',
          'Guten Appetit!',
          'Ich verstehe nicht.',
        ],
        explanation: 'On trains, it\'s polite to ask before sitting. "Setzen Sie sich" means "please sit down" (formal).',
      },
      {
        id: 'h1-c5',
        type: 'audio-guess',
        german: 'Vorsicht an der Bahnsteigkante!',
        english: 'Caution at the platform edge!',
        options: ['Caution at the platform edge!', 'The train is arriving!', 'Please board quickly!', 'Next stop: Hamburg!'],
        explanation: 'You\'ll hear this announcement at train stations. "Vorsicht" means caution/be careful.',
        audioHint: 'Listen for a safety announcement at train stations.',
      },
    ],
  },
  {
    id: 'hamburg-2',
    title: 'Booking a Hotel',
    city: 'hamburg',
    difficulty: 'A2',
    xpReward: 80,
    challenges: [
      {
        id: 'h2-c1',
        type: 'vocab',
        german: 'das Zimmer',
        english: 'the room',
        options: ['the room', 'the bed', 'the hotel', 'the floor'],
        explanation: '"Zimmer" means room. "Einzelzimmer" is a single room, "Doppelzimmer" is a double room.',
      },
      {
        id: 'h2-c2',
        type: 'translate',
        german: 'Haben Sie ein Zimmer frei?',
        english: 'Do you have a room available?',
        options: ['Do you have a room available?', 'Do you have a key?', 'Do you have breakfast?', 'Do you have Wi-Fi?'],
        explanation: '"Frei" means free/available. This is the standard question when looking for a hotel room.',
      },
      {
        id: 'h2-c3',
        type: 'vocab',
        german: 'das Fruhstuck',
        english: 'the breakfast',
        options: ['the breakfast', 'the lunch', 'the dinner', 'the snack'],
        explanation: '"Fruhstuck" literally means "early piece" - an early meal. German hotel breakfasts are often elaborate buffets!',
      },
      {
        id: 'h2-c4',
        type: 'scenario',
        german: 'Fur wie viele Nachte?',
        english: 'For how many nights?',
        options: [
          'Fur drei Nachte, bitte.',
          'Ich heisse Muller.',
          'Danke schon!',
        ],
        explanation: '"Nacht" means night. Use "fur" + number + "Nachte" to indicate the length of stay.',
      },
      {
        id: 'h2-c5',
        type: 'translate',
        german: 'Wann muss ich auschecken?',
        english: 'When do I have to check out?',
        options: ['When do I have to check out?', 'When does breakfast start?', 'When can I check in?', 'When is the room ready?'],
        explanation: '"Auschecken" is a borrowed word from English. "Mussen" expresses necessity - "must/have to."',
      },
    ],
  },
];

// Cologne Module - Social & Leisure (A1-A2)
const cologneLessons: Lesson[] = [
  {
    id: 'cologne-1',
    title: 'Making Friends',
    city: 'cologne',
    difficulty: 'A1',
    xpReward: 65,
    challenges: [
      {
        id: 'c1-c1',
        type: 'vocab',
        german: 'der Freund / die Freundin',
        english: 'the friend (male/female)',
        options: ['the friend (male/female)', 'the colleague (male/female)', 'the neighbor (male/female)', 'the family member'],
        explanation: 'German distinguishes between male "Freund" and female "Freundin." Context determines if it means friend or boyfriend/girlfriend.',
      },
      {
        id: 'c1-c2',
        type: 'translate',
        german: 'Hast du Lust, ins Kino zu gehen?',
        english: 'Do you feel like going to the cinema?',
        options: ['Do you feel like going to the cinema?', 'Do you have tickets for the cinema?', 'Where is the cinema?', 'When does the movie start?'],
        explanation: '"Lust haben" means to feel like/fancy doing something. It\'s informal and friendly.',
      },
      {
        id: 'c1-c3',
        type: 'vocab',
        german: 'das Wochenende',
        english: 'the weekend',
        options: ['the weekend', 'the holiday', 'the vacation', 'the free time'],
        explanation: '"Wochenende" = "Woche" (week) + "Ende" (end). Germans love planning their "Wochenende" activities!',
      },
      {
        id: 'c1-c4',
        type: 'scenario',
        german: 'Was machst du am Samstag?',
        english: 'What are you doing on Saturday?',
        options: [
          'Ich treffe mich mit Freunden.',
          'Ich bin mude.',
          'Das Wetter ist schon.',
        ],
        explanation: '"Sich treffen" means to meet up. "Mit Freunden" means with friends. A natural response to plans!',
      },
      {
        id: 'c1-c5',
        type: 'audio-guess',
        german: 'Das klingt super!',
        english: 'That sounds great!',
        options: ['That sounds great!', 'That is expensive!', 'That is boring!', 'That is difficult!'],
        explanation: '"Klingen" means to sound. "Super" is commonly used for enthusiasm, borrowed from English.',
        audioHint: 'Listen for an enthusiastic response to a suggestion.',
      },
    ],
  },
  {
    id: 'cologne-2',
    title: 'Hobbies & Interests',
    city: 'cologne',
    difficulty: 'A2',
    xpReward: 70,
    challenges: [
      {
        id: 'c2-c1',
        type: 'vocab',
        german: 'das Hobby',
        english: 'the hobby',
        options: ['the hobby', 'the job', 'the sport', 'the game'],
        explanation: '"Hobby" is borrowed from English but pronounced differently. Ask "Was sind deine Hobbys?" to learn about interests.',
      },
      {
        id: 'c2-c2',
        type: 'translate',
        german: 'Ich spiele gern Fussball',
        english: 'I like to play football',
        options: ['I like to play football', 'I watch football', 'I hate football', 'I play football professionally'],
        explanation: '"Gern" or "gerne" means gladly/with pleasure. Adding it to a verb shows you enjoy that activity.',
      },
      {
        id: 'c2-c3',
        type: 'vocab',
        german: 'lesen, schwimmen, kochen',
        english: 'to read, to swim, to cook',
        options: ['to read, to swim, to cook', 'to run, to jump, to climb', 'to sing, to dance, to play', 'to work, to study, to learn'],
        explanation: 'Common hobby verbs! "Ich lese gern" (I like reading), "Ich schwimme gern" (I like swimming).',
      },
      {
        id: 'c2-c4',
        type: 'scenario',
        german: 'Was sind deine Hobbys?',
        english: 'What are your hobbies?',
        options: [
          'Ich lese gern und spiele Gitarre.',
          'Ich arbeite bei Siemens.',
          'Ich komme aus Berlin.',
        ],
        explanation: 'When discussing hobbies, use "gern" + verb to express what you enjoy. Connecting hobbies with "und" (and) is natural.',
      },
      {
        id: 'c2-c5',
        type: 'translate',
        german: 'Ich interessiere mich fur Musik',
        english: 'I am interested in music',
        options: ['I am interested in music', 'I play music', 'I listen to music', 'I study music'],
        explanation: '"Sich interessieren fur" is a reflexive verb meaning to be interested in. "Fur" + accusative shows what interests you.',
      },
    ],
  },
];

export const modules: Module[] = [
  {
    id: 'berlin',
    city: 'berlin',
    name: 'Berlin',
    description: 'Arrival & Basics',
    lessons: berlinLessons,
  },
  {
    id: 'munich',
    city: 'munich',
    name: 'Munich',
    description: 'Food & Culture',
    lessons: munichLessons,
  },
  {
    id: 'frankfurt',
    city: 'frankfurt',
    name: 'Frankfurt',
    description: 'Work & Business',
    lessons: frankfurtLessons,
  },
  {
    id: 'hamburg',
    city: 'hamburg',
    name: 'Hamburg',
    description: 'Travel & Transport',
    lessons: hamburgLessons,
  },
  {
    id: 'cologne',
    city: 'cologne',
    name: 'Cologne',
    description: 'Social & Leisure',
    lessons: cologneLessons,
  },
];

export const getAllLessons = (): Lesson[] => {
  return modules.flatMap(m => m.lessons);
};

export const getLessonById = (id: string): Lesson | undefined => {
  return getAllLessons().find(l => l.id === id);
};

export const getModuleByCity = (city: City): Module | undefined => {
  return modules.find(m => m.city === city);
};
