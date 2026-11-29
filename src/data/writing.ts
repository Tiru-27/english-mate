export type WritingLevel = 1 | 2 | 3 | 4 | 5;
export type WritingExerciseType = "open" | "missing-letters" | "arrange-words";

export interface MissingLetterItem {
  prompt: string; // e.g., "A _ P L E"
  teluguHint: string;
  answer: string; // e.g., "APPLE"
}

export interface ArrangeSentenceItem {
  words: string[];
  teluguHint: string;
  answer: string; // e.g., "I like red apples."
}

export interface WritingExercise {
  id: string;
  level: WritingLevel;
  levelName: string;
  title: string;
  type: WritingExerciseType;
  instructions: string;
  teluguExplanation: string;
  exampleAnswer: string;
  minWords?: number;
  missingItems?: MissingLetterItem[];
  arrangeItems?: ArrangeSentenceItem[];
}

export const WRITING_LEVEL_LABELS: Record<WritingLevel, { en: string; te: string }> = {
  1: { en: "Level 1: Alphabet Writing", te: "స్థాయి 1: అక్షరాలు రాయడం" },
  2: { en: "Level 2: Word Writing", te: "స్థాయి 2: పదాలు రాయడం" },
  3: { en: "Level 3: Simple Sentence Formation", te: "స్థాయి 3: చిన్న వాక్యాలు రాయడం" },
  4: { en: "Level 4: Paragraph Writing", te: "స్థాయి 4: పేరా రాయడం" },
  5: { en: "Level 5: Everyday Writing", te: "స్థాయి 5: రోజువారీ రచన" },
};

export function checkMissingLetterAnswer(userInput: string, expected: string): boolean {
  return userInput.trim().toLowerCase() === expected.trim().toLowerCase();
}

export function checkArrangedSentence(userInput: string, expected: string): boolean {
  const normalize = (s: string) =>
    s
      .trim()
      .toLowerCase()
      .replace(/[.!?]+$/g, "")
      .replace(/\s+/g, " ");
  return normalize(userInput) === normalize(expected);
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export const WRITING_EXERCISES: WritingExercise[] = [
  // Level 1: Alphabet writing
  {
    id: "w-1",
    level: 1,
    levelName: "Alphabet Writing",
    title: "Write Your Name",
    type: "open",
    instructions: "Write your full name in English. Start with a capital letter.",
    teluguExplanation: "మీ పూర్తి పేరును ఇంగ్లీష్‌లో రాయండి. మొదటి అక్షరం పెద్ద అక్షరంతో (Capital letter) ప్రారంభించండి.",
    exampleAnswer: "My name is Ravi Kumar.",
    minWords: 1,
  },
  {
    id: "w-2",
    level: 1,
    levelName: "Alphabet Writing",
    title: "Write the Five Vowels & Example Words",
    type: "open",
    instructions: "Write the five vowels (A, E, I, O, U) and one simple word for each vowel.",
    teluguExplanation: "ఐదు అచ్చులను (A, E, I, O, U) మరియు ఒక్కో అచ్చుకు ఒక సులభమైన పదాన్ని రాయండి.",
    exampleAnswer: "A - Apple\nE - Egg\nI - Ink\nO - Orange\nU - Umbrella",
    minWords: 5,
  },
  {
    id: "w-3",
    level: 1,
    levelName: "Alphabet Writing",
    title: "Complete Missing Letters (Set 1)",
    type: "missing-letters",
    instructions: "Type the complete English word by filling in the missing letter.",
    teluguExplanation: "తప్పిపోయిన అక్షరాన్ని పూరించి పూర్తి ఇంగ్లీష్ పదాన్ని టైప్ చేయండి.",
    exampleAnswer: "Apple, Ball, Cat, Dog, Book",
    missingItems: [
      { prompt: "A _ P L E", teluguHint: "ఆపిల్", answer: "Apple" },
      { prompt: "B A _ L", teluguHint: "బంతి", answer: "Ball" },
      { prompt: "C _ T", teluguHint: "పిల్లి", answer: "Cat" },
      { prompt: "D _ G", teluguHint: "కుక్క", answer: "Dog" },
      { prompt: "B O _ K", teluguHint: "పుస్తకం", answer: "Book" },
    ],
  },

  // Level 2: Word writing
  {
    id: "w-4",
    level: 2,
    levelName: "Word Writing",
    title: "Write Five Words About Your Family",
    type: "open",
    instructions: "Write at least five English words related to your family (for example: Mother, Father, Sister).",
    teluguExplanation: "మీ కుటుంబానికి సంబంధించిన కనీసం ఐదు ఇంగ్లీష్ పదాలు రాయండి.",
    exampleAnswer: "Mother, Father, Brother, Sister, Grandmother",
    minWords: 5,
  },
  {
    id: "w-5",
    level: 2,
    levelName: "Word Writing",
    title: "Complete Missing Letters (Set 2)",
    type: "missing-letters",
    instructions: "Fill in the missing letters to form common daily English words.",
    teluguExplanation: "రోజువారీ వాడే ఇంగ్లీష్ పదాలను పూర్తి చేయడానికి తప్పిపోయిన అక్షరాలు రాయండి.",
    exampleAnswer: "Water, School, House, Happy, Friend",
    missingItems: [
      { prompt: "W A _ E R", teluguHint: "నీరు", answer: "Water" },
      { prompt: "S C H _ O L", teluguHint: "పాఠశాల", answer: "School" },
      { prompt: "H O _ S E", teluguHint: "ఇల్లు", answer: "House" },
      { prompt: "H A _ P Y", teluguHint: "సంతోషం", answer: "Happy" },
      { prompt: "F R I _ N D", teluguHint: "స్నేహితుడు", answer: "Friend" },
    ],
  },
  {
    id: "w-6",
    level: 2,
    levelName: "Word Writing",
    title: "Write Five Things You See in Your Room",
    type: "open",
    instructions: "Look around you and write five English words for objects in your room.",
    teluguExplanation: "మీ చుట్టూ చూసి, మీ గదిలో కనిపించే ఐదు వస్తువుల పేర్లను ఇంగ్లీష్‌లో రాయండి.",
    exampleAnswer: "Table, Chair, Window, Door, Lamp",
    minWords: 5,
  },

  // Level 3: Simple sentence formation
  {
    id: "w-7",
    level: 3,
    levelName: "Simple Sentence Formation",
    title: "Arrange Words into Correct Sentences (Set 1)",
    type: "arrange-words",
    instructions: "Put the jumbled words in the right order to make a correct English sentence.",
    teluguExplanation: "తారుమారైన పదాలను సరైన క్రమంలో అమర్చి సరియైన ఇంగ్లీష్ వాక్యం రాయండి.",
    exampleAnswer: "I am a student. / She drinks milk.",
    arrangeItems: [
      { words: ["student", "am", "a", "I"], teluguHint: "నేను ఒక విద్యార్థిని.", answer: "I am a student." },
      { words: ["milk", "drinks", "She"], teluguHint: "ఆమె పాలు తాగుతుంది.", answer: "She drinks milk." },
      { words: ["is", "This", "book", "my"], teluguHint: "ఇది నా పుస్తకం.", answer: "This is my book." },
      { words: ["happy", "We", "are"], teluguHint: "మేము సంతోషంగా ఉన్నాము.", answer: "We are happy." },
    ],
  },
  {
    id: "w-8",
    level: 3,
    levelName: "Simple Sentence Formation",
    title: "Write Five Sentences About Yourself",
    type: "open",
    instructions: "Write five simple sentences about yourself: your name, age or city, family, and what you like.",
    teluguExplanation: "మీ గురించి ఐదు చిన్న వాక్యాలు రాయండి: మీ పేరు, ఊరు, కుటుంబం మరియు మీకు ఇష్టమైనవి.",
    exampleAnswer: "My name is Lakshmi.\nI live in Vijayawada.\nI have a small family.\nI like reading books.\nI want to speak English well.",
    minWords: 15,
  },
  {
    id: "w-9",
    level: 3,
    levelName: "Simple Sentence Formation",
    title: "Arrange Words into Correct Sentences (Set 2)",
    type: "arrange-words",
    instructions: "Arrange the words into meaningful daily-life sentences.",
    teluguExplanation: "రోజువారీ వాక్యాలు తయారు చేయడానికి పదాలను సరైన క్రమంలో రాయండి.",
    exampleAnswer: "The sun is bright. / I go to school.",
    arrangeItems: [
      { words: ["bright", "sun", "is", "The"], teluguHint: "సూర్యుడు ప్రకాశవంతంగా ఉన్నాడు.", answer: "The sun is bright." },
      { words: ["school", "to", "go", "I"], teluguHint: "నేను స్కూల్‌కు వెళ్తాను.", answer: "I go to school." },
      { words: ["cooks", "food", "Mother", "tasty"], teluguHint: "అమ్మ రుచికరమైన వంట చేస్తుంది.", answer: "Mother cooks tasty food." },
      { words: ["water", "Drink", "clean"], teluguHint: "శుభ్రమైన నీరు తాగండి.", answer: "Drink clean water." },
    ],
  },

  // Level 4: Paragraph writing
  {
    id: "w-10",
    level: 4,
    levelName: "Paragraph Writing",
    title: "Describe Your Daily Routine",
    type: "open",
    instructions: "Write a short paragraph (5–6 sentences) about what you do from morning to night.",
    teluguExplanation: "ఉదయం నుండి రాత్రి వరకు మీరు చేసే పనుల గురించి 5–6 వాక్యాలలో ఒక చిన్న పేరా రాయండి.",
    exampleAnswer: "I wake up at six o'clock every morning. I brush my teeth and wash my face. Then I eat breakfast with my family. I study English for thirty minutes. In the evening, I go for a walk. I eat dinner and sleep at ten o'clock.",
    minWords: 20,
  },
  {
    id: "w-11",
    level: 4,
    levelName: "Paragraph Writing",
    title: "Write a Short Paragraph About Your School",
    type: "open",
    instructions: "Write 4–6 sentences describing your school, teachers, and friends.",
    teluguExplanation: "మీ పాఠశాల, ఉపాధ్యాయులు మరియు స్నేహితుల గురించి 4–6 వాక్యాలు రాయండి.",
    exampleAnswer: "My school is very big and clean. It has many classrooms and a small garden. Our teachers are kind and helpful. I have many good friends at school. I love going to school every day.",
    minWords: 20,
  },
  {
    id: "w-12",
    level: 4,
    levelName: "Paragraph Writing",
    title: "Write About Your Favourite Food",
    type: "open",
    instructions: "Write a short paragraph about your favourite food, why you like it, and who cooks it.",
    teluguExplanation: "మీకు ఇష్టమైన ఆహారం గురించి, అది మీకు ఎందుకు ఇష్టమో మరియు దానిని ఎవరు వండుతారో రాయండి.",
    exampleAnswer: "My favourite food is dosa. It is crispy and very tasty. My mother makes hot dosa on Sunday mornings. I eat it with coconut chutney. Eating dosa makes me very happy.",
    minWords: 18,
  },

  // Level 5: Everyday writing
  {
    id: "w-13",
    level: 5,
    levelName: "Everyday Writing",
    title: "Write a Short Thank-You Message",
    type: "open",
    instructions: "Write a polite thank-you message to a friend who helped you.",
    teluguExplanation: "మీకు సహాయం చేసిన స్నేహితుడికి కృతజ్ఞతలు తెలుపుతూ ఒక చిన్న సందేశం రాయండి.",
    exampleAnswer: "Dear Kiran,\nThank you so much for helping me with my English homework yesterday. You are a very kind friend.\nWarm regards,\nSita",
    minWords: 12,
  },
  {
    id: "w-14",
    level: 5,
    levelName: "Everyday Writing",
    title: "Write a Simple Leave Note",
    type: "open",
    instructions: "Write a short leave message to your teacher or manager explaining you cannot attend today.",
    teluguExplanation: "ఈరోజు రాలేకపోతున్నానని తెలియజేస్తూ మీ టీచర్ లేదా మేనేజర్‌కు చిన్న సెలవు చీటీ రాయండి.",
    exampleAnswer: "Respected Sir,\nI am not feeling well today. Please grant me leave for one day. I will return tomorrow.\nThank you,\nRamesh",
    minWords: 12,
  },
  {
    id: "w-15",
    level: 5,
    levelName: "Everyday Writing",
    title: "Write a Shopping List & Note",
    type: "open",
    instructions: "Write a short note with 5 items you need to buy from the market.",
    teluguExplanation: "మార్కెట్ నుండి కొనాల్సిన 5 వస్తువులతో ఒక చిన్న నోట్ రాయండి.",
    exampleAnswer: "Market List:\n1. One kilo of rice\n2. Fresh tomatoes\n3. One packet of milk\n4. Six bananas\n5. A loaf of bread",
    minWords: 10,
  },
];