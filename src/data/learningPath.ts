export interface LearningDay {
  day: number;
  week: number;
  weekTitle: string;
  title: string;
  teluguTitle: string;
  reading: string;
  writing: string;
  vocabulary: string;
  practice: string;
}

const WEEK_TITLES: Record<number, string> = {
  1: "Week 1: Alphabets, Vowels, Basic Words & Simple Reading",
  2: "Week 2: Daily Vocabulary, Simple Sentences & Short Paragraphs",
  3: "Week 3: Grammar Basics, Everyday Sentences & Short Stories",
  4: "Week 4: Reading Comprehension, Everyday Writing & Revision",
};

export const LEARNING_PATH_30_DAYS: LearningDay[] = [
  // Week 1
  { day: 1, week: 1, weekTitle: WEEK_TITLES[1]!, title: "Letters A to G", teluguTitle: "A నుండి G అక్షరాలు", reading: "Read A–G example sentences", writing: "Write your name", vocabulary: "Learn 5 Daily Life words", practice: "Alphabet recognition quiz" },
  { day: 2, week: 1, weekTitle: WEEK_TITLES[1]!, title: "Letters H to N", teluguTitle: "H నుండి N అక్షరాలు", reading: "Read H–N example sentences", writing: "Trace & write A–M uppercase", vocabulary: "Learn 5 Family words", practice: "Letter identification quiz" },
  { day: 3, week: 1, weekTitle: WEEK_TITLES[1]!, title: "Letters O to U", teluguTitle: "O నుండి U అక్షరాలు", reading: "Read Passage 1: My Family", writing: "Write 5 words about your family", vocabulary: "Learn 5 Food words", practice: "Vocabulary matching" },
  { day: 4, week: 1, weekTitle: WEEK_TITLES[1]!, title: "Letters V to Z", teluguTitle: "V నుండి Z అక్షరాలు", reading: "Read Passage 2: My Morning", writing: "Complete missing letters (Set 1)", vocabulary: "Learn 5 Animal words", practice: "Spelling exercise" },
  { day: 5, week: 1, weekTitle: WEEK_TITLES[1]!, title: "Vowels (A, E, I, O, U)", teluguTitle: "అచ్చులు (Vowels)", reading: "Read Passage 3: My Pet Dog", writing: "Write 5 vowel words", vocabulary: "Learn 5 Common Objects", practice: "Vowel vs Consonant quiz" },
  { day: 6, week: 1, weekTitle: WEEK_TITLES[1]!, title: "Consonants Practice", teluguTitle: "హల్లులు (Consonants)", reading: "Read Passage 4: The Red Apple", writing: "Complete missing letters (Set 2)", vocabulary: "Review 10 Week 1 words", practice: "Fill in the blanks" },
  { day: 7, week: 1, weekTitle: WEEK_TITLES[1]!, title: "Week 1 Review", teluguTitle: "మొదటి వారం పునశ్చరణ", reading: "Read Passage 5: My School Bag", writing: "Write 5 simple English words", vocabulary: "Flashcard review (20 words)", practice: "Week 1 mixed quiz" },

  // Week 2
  { day: 8, week: 2, weekTitle: WEEK_TITLES[2]!, title: "Nouns & Naming Words", teluguTitle: "నామవాచకాలు (Nouns)", reading: "Read Passage 6: My House", writing: "Arrange words into sentences (1)", vocabulary: "Learn 5 Places words", practice: "Grammar: Nouns quiz" },
  { day: 9, week: 2, weekTitle: WEEK_TITLES[2]!, title: "Pronouns (I, You, He, She)", teluguTitle: "సర్వనామాలు (Pronouns)", reading: "Read Passage 7: My Best Friend", writing: "Write 5 sentences about yourself", vocabulary: "Learn 5 Feelings words", practice: "Grammar: Pronouns quiz" },
  { day: 10, week: 2, weekTitle: WEEK_TITLES[2]!, title: "Action Words (Verbs)", teluguTitle: "క్రియలు (Verbs)", reading: "Read Passage 8: Rainy Day", writing: "Write 5 action sentences", vocabulary: "Learn 5 Action words", practice: "Grammar: Verbs quiz" },
  { day: 11, week: 2, weekTitle: WEEK_TITLES[2]!, title: "Is / Am / Are", teluguTitle: "Is / Am / Are వాడకం", reading: "Read Passage 9: The Market", writing: "Arrange words into sentences (2)", vocabulary: "Learn 5 Food words", practice: "Fill in the blanks (Is/Am/Are)" },
  { day: 12, week: 2, weekTitle: WEEK_TITLES[2]!, title: "Singular & Plural", teluguTitle: "ఏకవచనం మరియు బహువచనం", reading: "Read Passage 10: My Garden", writing: "Write singular & plural pairs", vocabulary: "Learn 5 Education words", practice: "Singular/Plural quiz" },
  { day: 13, week: 2, weekTitle: WEEK_TITLES[2]!, title: "Short Paragraphs Start", teluguTitle: "చిన్న పేరాలు చదవడం", reading: "Read Passage 11: A Visit to the Park", writing: "Describe your daily routine", vocabulary: "Learn 5 Travel words", practice: "Reading comprehension quiz" },
  { day: 14, week: 2, weekTitle: WEEK_TITLES[2]!, title: "Week 2 Review", teluguTitle: "రెండవ వారం పునశ్చరణ", reading: "Read Passage 12: My Grandmother", writing: "Review your saved writings", vocabulary: "Flashcard review (30 words)", practice: "Week 2 mixed quiz" },

  // Week 3
  { day: 15, week: 3, weekTitle: WEEK_TITLES[3]!, title: "Adjectives (Describing)", teluguTitle: "విశేషణాలు (Adjectives)", reading: "Read Passage 13: Healthy Food", writing: "Write about your favourite food", vocabulary: "Learn 5 Daily Life words", practice: "Grammar: Adjectives quiz" },
  { day: 16, week: 3, weekTitle: WEEK_TITLES[3]!, title: "Articles (A, An, The)", teluguTitle: "Articles వాడకం", reading: "Read Passage 14: The Bus Ride", writing: "Fill articles in 5 sentences", vocabulary: "Learn 5 Travel words", practice: "Grammar: Articles quiz" },
  { day: 17, week: 3, weekTitle: WEEK_TITLES[3]!, title: "Was / Were & Has / Have", teluguTitle: "Was/Were మరియు Has/Have", reading: "Read Passage 15: Sunday Morning", writing: "Write 5 sentences with has/have", vocabulary: "Learn 5 Family words", practice: "Choose the correct answer" },
  { day: 18, week: 3, weekTitle: WEEK_TITLES[3]!, title: "Simple Present Tense", teluguTitle: "సాధారణ వర్తమాన కాలం", reading: "Read Passage 16: My Teacher", writing: "Write a short paragraph about your school", vocabulary: "Learn 5 Education words", practice: "Simple Present quiz" },
  { day: 19, week: 3, weekTitle: WEEK_TITLES[3]!, title: "Simple Past Tense", teluguTitle: "సాధారణ భూతకాలం", reading: "Read Passage 17: A Happy Picnic", writing: "Write what you did yesterday", vocabulary: "Learn 5 Action words", practice: "Simple Past quiz" },
  { day: 20, week: 3, weekTitle: WEEK_TITLES[3]!, title: "Simple Future Tense", teluguTitle: "సాధారణ భవిష్యత్ కాలం", reading: "Read Passage 18: Clean Village", writing: "Write your plans for tomorrow", vocabulary: "Learn 5 Places words", practice: "Simple Future quiz" },
  { day: 21, week: 3, weekTitle: WEEK_TITLES[3]!, title: "Week 3 Review", teluguTitle: "మూడవ వారం పునశ్చరణ", reading: "Read Passage 19: The Kind Doctor", writing: "Review Week 3 paragraphs", vocabulary: "Flashcard review (50 words)", practice: "Week 3 mixed quiz" },

  // Week 4
  { day: 22, week: 4, weekTitle: WEEK_TITLES[4]!, title: "Prepositions (In, On, At)", teluguTitle: "విభక్తులు (Prepositions)", reading: "Read Passage 21: The Clever Crow", writing: "Write 5 sentences using in/on/at", vocabulary: "Learn 5 Common Objects", practice: "Prepositions quiz" },
  { day: 23, week: 4, weekTitle: WEEK_TITLES[4]!, title: "Basic Sentence Formation", teluguTitle: "వాక్య నిర్మాణం", reading: "Read Passage 22: The Honest Boy", writing: "Sentence arrangement practice", vocabulary: "Learn 5 Feelings words", practice: "Sentence arrangement quiz" },
  { day: 24, week: 4, weekTitle: WEEK_TITLES[4]!, title: "Short Story Reading 1", teluguTitle: "చిన్న కథలు చదవడం 1", reading: "Read Passage 23: Two Good Friends", writing: "Write a thank-you note", vocabulary: "Learn 5 Animal words", practice: "Reading comprehension quiz" },
  { day: 25, week: 4, weekTitle: WEEK_TITLES[4]!, title: "Short Story Reading 2", teluguTitle: "చిన్న కథలు చదవడం 2", reading: "Read Passage 24: The Lost Puppy", writing: "Write a short leave message", vocabulary: "Review bookmarked words", practice: "Word matching quiz" },
  { day: 26, week: 4, weekTitle: WEEK_TITLES[4]!, title: "Everyday Writing Practice", teluguTitle: "రోజువారీ రచన సాధన", reading: "Read Passage 25: Helping Mother", writing: "Write about your best friend", vocabulary: "Review Daily Life & Food", practice: "Spelling exercise" },
  { day: 27, week: 4, weekTitle: WEEK_TITLES[4]!, title: "Story Comprehension", teluguTitle: "కథ అవగాహన", reading: "Read Passage 26: The Mango Tree", writing: "Write about your hometown", vocabulary: "Review Travel & Places", practice: "Vocabulary test" },
  { day: 28, week: 4, weekTitle: WEEK_TITLES[4]!, title: "Grammar Full Revision", teluguTitle: "వ్యాకరణ పునశ్చరణ", reading: "Read Passage 28: A New Bicycle", writing: "Write 5 sentences about your goal", vocabulary: "Review Actions & Feelings", practice: "Grammar full test" },
  { day: 29, week: 4, weekTitle: WEEK_TITLES[4]!, title: "Reading & Writing Mock", teluguTitle: "చదవడం & రాయడం అభ్యాసం", reading: "Read Passage 29: The Wise Old Man", writing: "Write a paragraph on your dream", vocabulary: "Final flashcard check", practice: "Mixed practice quiz" },
  { day: 30, week: 4, weekTitle: WEEK_TITLES[4]!, title: "Final Assessment", teluguTitle: "తుది పరీక్ష", reading: "Read Passage 30: A Bright Future", writing: "Write a reflection on your progress", vocabulary: "Celebrate 100 words!", practice: "Complete final assessment quiz" },
];