export interface GrammarQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanationEn: string;
  explanationTe: string;
}

export interface GrammarTopic {
  id: string;
  number: number;
  title: string;
  teluguTitle: string;
  explanationEn: string;
  explanationTe: string;
  examples: { en: string; te: string }[];
  comparisons: { wrong: string; right: string; noteTe: string }[];
  questions: GrammarQuestion[];
}

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: "g-nouns",
    number: 1,
    title: "Nouns",
    teluguTitle: "నామవాచకాలు (పేర్లు)",
    explanationEn: "A noun is the name of a person, place, animal, or thing.",
    explanationTe: "వ్యక్తి, ప్రదేశం, జంతువు లేదా వస్తువు యొక్క పేరును Noun (నామవాచకం) అంటారు.",
    examples: [
      { en: "Ravi is a good boy.", te: "రవి ఒక మంచి అబ్బాయి. (Ravi, boy = nouns)" },
      { en: "The book is on the table.", te: "పుస్తకం టేబుల్ మీద ఉంది. (book, table = nouns)" },
    ],
    comparisons: [
      { wrong: "i live in hyderabad.", right: "I live in Hyderabad.", noteTe: "ప్రదేశాల పేర్లు పెద్ద అక్షరంతో (Capital) ప్రారంభం కావాలి." },
      { wrong: "She has a red.", right: "She has a red pen.", noteTe: "వాక్యంలో వస్తువు పేరు (noun) ఉండాలి." },
    ],
    questions: [
      { question: "Which word is a noun in: 'The cat drinks milk'?", options: ["drinks", "cat", "the", "quickly"], correctIndex: 1, explanationEn: "'Cat' is the name of an animal, so it is a noun.", explanationTe: "'Cat' అనేది జంతువు పేరు కాబట్టి అది నామవాచకం." },
      { question: "Which of these is a place noun?", options: ["Run", "Happy", "School", "Blue"], correctIndex: 2, explanationEn: "'School' is a place.", explanationTe: "'School' అనేది ఒక ప్రదేశం పేరు." },
      { question: "Find the person noun:", options: ["Teacher", "Chair", "Apple", "Walk"], correctIndex: 0, explanationEn: "'Teacher' names a person.", explanationTe: "'Teacher' అనేది వ్యక్తి పేరు." },
      { question: "Which word is a thing noun?", options: ["Eat", "Pencil", "Tall", "She"], correctIndex: 1, explanationEn: "'Pencil' is a thing.", explanationTe: "'Pencil' అనేది ఒక వస్తువు." },
      { question: "Which sentence capitalizes the proper noun correctly?", options: ["ravi goes to delhi.", "Ravi goes to Delhi.", "ravi goes to Delhi.", "Ravi goes to delhi."], correctIndex: 1, explanationEn: "Proper nouns like Ravi and Delhi start with capital letters.", explanationTe: "Ravi మరియు Delhi ప్రత్యేక పేర్లు కాబట్టి పెద్ద అక్షరంతో రాయాలి." },
    ],
  },
  {
    id: "g-pronouns",
    number: 2,
    title: "Pronouns",
    teluguTitle: "సర్వనామాలు",
    explanationEn: "A pronoun is a word used instead of a noun, such as I, you, he, she, it, we, they.",
    explanationTe: "నామవాచకానికి బదులుగా వాడే పదాన్ని Pronoun (సర్వనామం) అంటారు. ఉదా: I, you, he, she, it, we, they.",
    examples: [
      { en: "Sita is kind. She helps everyone.", te: "సీత దయగలది. ఆమె అందరికీ సహాయం చేస్తుంది." },
      { en: "Raju and I are friends. We play together.", te: "రాజు మరియు నేను స్నేహితులం. మేము కలిసి ఆడుతాము." },
    ],
    comparisons: [
      { wrong: "Raju is a boy. She is tall.", right: "Raju is a boy. He is tall.", noteTe: "అబ్బాయిలకు 'He' వాడాలి, 'She' కాదు." },
      { wrong: "Me am happy.", right: "I am happy.", noteTe: "వాక్యం మొదట్లో 'I' వాడాలి." },
    ],
    questions: [
      { question: "___ am a student.", options: ["Me", "I", "My", "Us"], correctIndex: 1, explanationEn: "Use 'I' as the subject.", explanationTe: "కర్తగా 'I' వాడాలి." },
      { question: "Lakshmi is my sister. ___ is a doctor.", options: ["He", "It", "She", "They"], correctIndex: 2, explanationEn: "Use 'She' for a female person.", explanationTe: "స్త్రీలకు 'She' వాడాలి." },
      { question: "The dog is cute. ___ barks loudly.", options: ["He", "She", "It", "We"], correctIndex: 2, explanationEn: "Use 'It' for an animal or thing.", explanationTe: "జంతువులు లేదా వస్తువులకు 'It' వాడాలి." },
      { question: "Ravi and Kiran are here. ___ are my friends.", options: ["They", "He", "She", "It"], correctIndex: 0, explanationEn: "Use 'They' for more than one person.", explanationTe: "ఒకరి కంటే ఎక్కువ మందికి 'They' వాడాలి." },
      { question: "My brother and I live here. ___ love this town.", options: ["They", "We", "He", "You"], correctIndex: 1, explanationEn: "Use 'We' when including yourself.", explanationTe: "మనల్ని కలుపుకుని చెప్పేటప్పుడు 'We' వాడాలి." },
    ],
  },
  {
    id: "g-verbs",
    number: 3,
    title: "Verbs",
    teluguTitle: "క్రియలు (పనులు)",
    explanationEn: "A verb is an action word. It tells us what someone or something does.",
    explanationTe: "పనిని తెలిపే పదాన్ని Verb (క్రియ) అంటారు. ఉదా: eat, read, write, walk, sleep.",
    examples: [
      { en: "I read a book.", te: "నేను పుస్తకం చదువుతాను. (read = verb)" },
      { en: "Birds fly in the sky.", te: "పక్షులు ఆకాశంలో ఎగురుతాయి. (fly = verb)" },
    ],
    comparisons: [
      { wrong: "I water every day.", right: "I drink water every day.", noteTe: "వాక్యంలో పనిని తెలిపే క్రియ (drink) అవసరం." },
      { wrong: "He fast runs.", right: "He runs fast.", noteTe: "క్రియ (runs) కర్త తర్వాత వస్తుంది." },
    ],
    questions: [
      { question: "Find the verb in: 'She writes a letter.'", options: ["She", "writes", "a", "letter"], correctIndex: 1, explanationEn: "'Writes' is the action word.", explanationTe: "'Writes' అనేది పనిని తెలిపే పదం." },
      { question: "We ___ rice for lunch.", options: ["table", "eat", "green", "school"], correctIndex: 1, explanationEn: "'Eat' is the correct verb.", explanationTe: "'Eat' (తిను) సరైన క్రియ." },
      { question: "Which word is NOT a verb?", options: ["Walk", "Jump", "Chair", "Sing"], correctIndex: 2, explanationEn: "'Chair' is a noun (thing), not an action.", explanationTe: "'Chair' అనేది వస్తువు పేరు, క్రియ కాదు." },
      { question: "The baby ___ peacefully.", options: ["sleeps", "blue", "milk", "bed"], correctIndex: 0, explanationEn: "'Sleeps' is the action.", explanationTe: "'Sleeps' (నిద్రపోతుంది) సరైన క్రియ." },
      { question: "They ___ cricket on Sunday.", options: ["ball", "play", "happy", "park"], correctIndex: 1, explanationEn: "'Play' is the action word.", explanationTe: "'Play' (ఆడు) సరైన క్రియ." },
    ],
  },
  {
    id: "g-adjectives",
    number: 4,
    title: "Adjectives",
    teluguTitle: "విశేషణాలు (గుణాలు)",
    explanationEn: "An adjective describes a noun. It tells us about size, color, or quality.",
    explanationTe: "నామవాచకం యొక్క రంగు, ఆకారం లేదా గుణాన్ని వివరించే పదాన్ని Adjective (విశేషణం) అంటారు.",
    examples: [
      { en: "This is a sweet mango.", te: "ఇది తియ్యని మామిడి పండు. (sweet = adjective)" },
      { en: "He lives in a big house.", te: "అతను పెద్ద ఇంట్లో నివసిస్తున్నాడు. (big = adjective)" },
    ],
    comparisons: [
      { wrong: "I have a car red.", right: "I have a red car.", noteTe: "ఇంగ్లీష్‌లో విశేషణం (red) నామవాచకం (car) కంటే ముందు వస్తుంది." },
      { wrong: "She is a girl clever.", right: "She is a clever girl.", noteTe: "'clever' పదం 'girl' కంటే ముందు ఉండాలి." },
    ],
    questions: [
      { question: "Find the adjective: 'The tall tree gives shade.'", options: ["tree", "tall", "gives", "shade"], correctIndex: 1, explanationEn: "'Tall' describes the tree.", explanationTe: "'Tall' చెట్టు యొక్క ఎత్తును వివరిస్తోంది." },
      { question: "The tea is very ___.", options: ["hot", "cup", "drink", "spoon"], correctIndex: 0, explanationEn: "'Hot' describes the tea.", explanationTe: "'Hot' (వేడి) టీ గుణాన్ని చెబుతుంది." },
      { question: "Choose the correct order:", options: ["a apple red", "a red apple", "red a apple", "apple a red"], correctIndex: 1, explanationEn: "Adjective comes before the noun: 'a red apple'.", explanationTe: "విశేషణం నామవాచకం ముందు వస్తుంది." },
      { question: "Which word is an adjective?", options: ["Kind", "Run", "Book", "Under"], correctIndex: 0, explanationEn: "'Kind' describes a person.", explanationTe: "'Kind' (దయగల) అనేది విశేషణం." },
      { question: "She wears a ___ dress.", options: ["clean", "walk", "table", "eat"], correctIndex: 0, explanationEn: "'Clean' describes the dress.", explanationTe: "'Clean' (శుభ్రమైన) సరైన విశేషణం." },
    ],
  },
  {
    id: "g-articles",
    number: 5,
    title: "Articles (A, An, The)",
    teluguTitle: "ఆర్టికల్స్ (A, An, The)",
    explanationEn: "Use 'a' before consonant sounds, 'an' before vowel sounds (a, e, i, o, u), and 'the' for specific or unique things.",
    explanationTe: "హల్లు శబ్దాల ముందు 'a', అచ్చు శబ్దాల (a, e, i, o, u) ముందు 'an', మరియు ప్రత్యేకమైన వస్తువుల ముందు 'the' వాడాలి.",
    examples: [
      { en: "I eat an apple and a banana.", te: "నేను ఒక ఆపిల్ మరియు ఒక అరటిపండు తింటాను." },
      { en: "The sun rises in the east.", te: "సూర్యుడు తూర్పున ఉదయిస్తాడు." },
    ],
    comparisons: [
      { wrong: "She has a umbrella.", right: "She has an umbrella.", noteTe: "'Umbrella' అచ్చు శబ్దంతో మొదలవుతుంది కాబట్టి 'an' వాడాలి." },
      { wrong: "He is an boy.", right: "He is a boy.", noteTe: "'Boy' హల్లు శబ్దంతో మొదలవుతుంది కాబట్టి 'a' వాడాలి." },
    ],
    questions: [
      { question: "I saw ___ elephant.", options: ["a", "an", "the", "are"], correctIndex: 1, explanationEn: "'Elephant' starts with a vowel sound, so use 'an'.", explanationTe: "'Elephant' అచ్చు శబ్దంతో మొదలవుతుంది కాబట్టి 'an' వాడాలి." },
      { question: "This is ___ book.", options: ["an", "a", "are", "am"], correctIndex: 1, explanationEn: "'Book' starts with a consonant sound, so use 'a'.", explanationTe: "'Book' హల్లు శబ్దంతో మొదలవుతుంది కాబట్టి 'a' వాడాలి." },
      { question: "___ moon shines at night.", options: ["A", "An", "The", "Is"], correctIndex: 2, explanationEn: "There is only one moon, so use 'The'.", explanationTe: "చంద్రుడు ఒక్కడే కాబట్టి 'The' వాడాలి." },
      { question: "Please give me ___ orange.", options: ["a", "an", "is", "are"], correctIndex: 1, explanationEn: "'Orange' begins with a vowel sound.", explanationTe: "'Orange' ముందు 'an' వాడాలి." },
      { question: "He has ___ pen in his bag.", options: ["a", "an", "the", "am"], correctIndex: 0, explanationEn: "'Pen' begins with a consonant sound.", explanationTe: "'Pen' ముందు 'a' వాడాలి." },
    ],
  },
  {
    id: "g-singular-plural",
    number: 6,
    title: "Singular and Plural",
    teluguTitle: "ఏకవచనం మరియు బహువచనం",
    explanationEn: "Singular means one. Plural means more than one. Most nouns add -s or -es to become plural.",
    explanationTe: "ఒక దానిని Singular (ఏకవచనం), ఒకటి కంటే ఎక్కువ వాటిని Plural (బహువచనం) అంటారు. సాధారణంగా -s లేదా -es కలుపుతాము.",
    examples: [
      { en: "One book → Two books", te: "ఒక పుస్తకం → రెండు పుస్తకాలు" },
      { en: "One bus → Three buses", te: "ఒక బస్సు → మూడు బస్సులు" },
    ],
    comparisons: [
      { wrong: "I have two apple.", right: "I have two apples.", noteTe: "రెండు ఉన్నప్పుడు 'apples' అని బహువచనం రాయాలి." },
      { wrong: "Three child are playing.", right: "Three children are playing.", noteTe: "'Child' యొక్క బహువచనం 'children'." },
    ],
    questions: [
      { question: "What is the plural of 'cat'?", options: ["cat", "cats", "cates", "catz"], correctIndex: 1, explanationEn: "Add -s to make 'cats'.", explanationTe: "'cat' కు -s కలిపితే 'cats' అవుతుంది." },
      { question: "What is the plural of 'box'?", options: ["boxs", "boxes", "boxies", "box"], correctIndex: 1, explanationEn: "Words ending in x take -es: 'boxes'.", explanationTe: "x తో ముగిసే పదాలకు -es కలపాలి." },
      { question: "What is the plural of 'child'?", options: ["childs", "childes", "children", "childrens"], correctIndex: 2, explanationEn: "'Children' is the irregular plural of 'child'.", explanationTe: "'child' బహువచనం 'children'." },
      { question: "I bought five ___.", options: ["mango", "mangos", "mangoes", "mangoed"], correctIndex: 2, explanationEn: "The plural of mango is 'mangoes'.", explanationTe: "'mango' బహువచనం 'mangoes'." },
      { question: "There is one ___ on the desk.", options: ["pens", "pen", "penes", "penning"], correctIndex: 1, explanationEn: "For 'one', use singular 'pen'.", explanationTe: "ఒకటే ఉన్నప్పుడు ఏకవచనం 'pen' వాడాలి." },
    ],
  },
  {
    id: "g-is-am-are",
    number: 7,
    title: "Is / Am / Are",
    teluguTitle: "Is / Am / Are వాడకం",
    explanationEn: "Use 'am' with I; 'is' with he, she, it, or one person/thing; 'are' with you, we, they, or plural nouns.",
    explanationTe: "I తో 'am', He/She/It/ఒకరితో 'is', You/We/They/ఎక్కువ మందితో 'are' వాడాలి.",
    examples: [
      { en: "I am a learner.", te: "నేను ఒక విద్యార్థిని." },
      { en: "She is my friend. They are happy.", te: "ఆమె నా స్నేహితురాలు. వారు సంతోషంగా ఉన్నారు." },
    ],
    comparisons: [
      { wrong: "I is happy.", right: "I am happy.", noteTe: "'I' తో ఎప్పుడూ 'am' వాడాలి." },
      { wrong: "They is coming.", right: "They are coming.", noteTe: "'They' తో 'are' వాడాలి." },
    ],
    questions: [
      { question: "I ___ ready to learn.", options: ["is", "am", "are", "be"], correctIndex: 1, explanationEn: "Always use 'am' with 'I'.", explanationTe: "'I' తో 'am' వాడాలి." },
      { question: "He ___ a good teacher.", options: ["am", "are", "is", "were"], correctIndex: 2, explanationEn: "Use 'is' with 'He'.", explanationTe: "'He' తో 'is' వాడాలి." },
      { question: "We ___ in the classroom.", options: ["is", "am", "are", "was"], correctIndex: 2, explanationEn: "Use 'are' with 'We'.", explanationTe: "'We' తో 'are' వాడాలి." },
      { question: "The flowers ___ fresh.", options: ["is", "am", "are", "be"], correctIndex: 2, explanationEn: "'Flowers' is plural, so use 'are'.", explanationTe: "'Flowers' బహువచనం కాబట్టి 'are' వాడాలి." },
      { question: "My mother ___ at home.", options: ["are", "am", "is", "were"], correctIndex: 2, explanationEn: "'My mother' is singular, so use 'is'.", explanationTe: "'My mother' ఏకవచనం కాబట్టి 'is' వాడాలి." },
    ],
  },
  {
    id: "g-was-were",
    number: 8,
    title: "Was / Were",
    teluguTitle: "Was / Were (భూతకాలం)",
    explanationEn: "Use 'was' and 'were' to talk about the past. Use 'was' with I, he, she, it; use 'were' with you, we, they.",
    explanationTe: "గతంలో జరిగిన దాని గురించి చెప్పడానికి was/were వాడతాము. I/He/She/It తో 'was', You/We/They తో 'were' వాడాలి.",
    examples: [
      { en: "I was at home yesterday.", te: "నేను నిన్న ఇంట్లో ఉన్నాను." },
      { en: "They were very happy.", te: "వారు చాలా సంతోషంగా ఉన్నారు." },
    ],
    comparisons: [
      { wrong: "We was late.", right: "We were late.", noteTe: "'We' తో 'were' వాడాలి." },
      { wrong: "She were sick yesterday.", right: "She was sick yesterday.", noteTe: "'She' తో 'was' వాడాలి." },
    ],
    questions: [
      { question: "I ___ tired last night.", options: ["were", "was", "are", "am"], correctIndex: 1, explanationEn: "Use 'was' with 'I' for the past.", explanationTe: "భూతకాలంలో 'I' తో 'was' వాడాలి." },
      { question: "You ___ very helpful yesterday.", options: ["was", "is", "were", "am"], correctIndex: 2, explanationEn: "Use 'were' with 'You'.", explanationTe: "'You' తో 'were' వాడాలి." },
      { question: "The movie ___ interesting.", options: ["were", "was", "are", "am"], correctIndex: 1, explanationEn: "'The movie' is singular, so use 'was'.", explanationTe: "'The movie' ఏకవచనం కాబట్టి 'was' వాడాలి." },
      { question: "The children ___ in the park.", options: ["was", "is", "were", "am"], correctIndex: 2, explanationEn: "'Children' is plural, so use 'were'.", explanationTe: "'Children' బహువచనం కాబట్టి 'were' వాడాలి." },
      { question: "It ___ sunny yesterday.", options: ["were", "are", "was", "am"], correctIndex: 2, explanationEn: "Use 'was' with 'It'.", explanationTe: "'It' తో 'was' వాడాలి." },
    ],
  },
  {
    id: "g-has-have",
    number: 9,
    title: "Has / Have",
    teluguTitle: "Has / Have (కలిగి ఉండు)",
    explanationEn: "Use 'has' with he, she, it, or singular nouns. Use 'have' with I, you, we, they, or plural nouns.",
    explanationTe: "He/She/It/ఏకవచనంతో 'has', I/You/We/They/బహువచనంతో 'have' వాడాలి.",
    examples: [
      { en: "I have a blue pen.", te: "నా దగ్గర నీలం పెన్ను ఉంది." },
      { en: "She has a new bicycle.", te: "ఆమె దగ్గర కొత్త సైకిల్ ఉంది." },
    ],
    comparisons: [
      { wrong: "He have a car.", right: "He has a car.", noteTe: "'He' తో 'has' వాడాలి." },
      { wrong: "I has two brothers.", right: "I have two brothers.", noteTe: "'I' తో 'have' వాడాలి." },
    ],
    questions: [
      { question: "I ___ a small family.", options: ["has", "have", "is", "am"], correctIndex: 1, explanationEn: "Use 'have' with 'I'.", explanationTe: "'I' తో 'have' వాడాలి." },
      { question: "Raju ___ a pet dog.", options: ["have", "has", "are", "were"], correctIndex: 1, explanationEn: "'Raju' is singular, so use 'has'.", explanationTe: "'Raju' ఏకవచనం కాబట్టి 'has' వాడాలి." },
      { question: "We ___ English class today.", options: ["has", "have", "is", "was"], correctIndex: 1, explanationEn: "Use 'have' with 'We'.", explanationTe: "'We' తో 'have' వాడాలి." },
      { question: "The house ___ four rooms.", options: ["have", "are", "has", "were"], correctIndex: 2, explanationEn: "'The house' is singular, so use 'has'.", explanationTe: "'The house' ఏకవచనం కాబట్టి 'has' వాడాలి." },
      { question: "They ___ many books.", options: ["has", "is", "have", "was"], correctIndex: 2, explanationEn: "Use 'have' with 'They'.", explanationTe: "'They' తో 'have' వాడాలి." },
    ],
  },
  {
    id: "g-simple-present",
    number: 10,
    title: "Simple Present Tense",
    teluguTitle: "సాధారణ వర్తమాన కాలం",
    explanationEn: "Used for daily habits and facts. Add -s or -es to the verb for he, she, it.",
    explanationTe: "రోజువారీ అలవాట్లు మరియు నిత్య సత్యాలకు వాడతాము. He/She/It వచ్చినప్పుడు క్రియకు -s లేదా -es కలుపుతాము.",
    examples: [
      { en: "I wake up at six.", te: "నేను ఆరు గంటలకు నిద్ర లేస్తాను." },
      { en: "She walks to school.", te: "ఆమె స్కూల్‌కు నడిచి వెళ్తుంది." },
    ],
    comparisons: [
      { wrong: "He go to work daily.", right: "He goes to work daily.", noteTe: "'He' వచ్చినప్పుడు 'go' కాస్తా 'goes' అవుతుంది." },
      { wrong: "They plays cricket.", right: "They play cricket.", noteTe: "'They' వచ్చినప్పుడు క్రియకు -s కలపకూడదు." },
    ],
    questions: [
      { question: "She ___ tea every morning.", options: ["drink", "drinks", "drinking", "drank"], correctIndex: 1, explanationEn: "With 'She', add -s to 'drink' → 'drinks'.", explanationTe: "'She' తో క్రియకు -s కలపాలి." },
      { question: "I ___ English every day.", options: ["studies", "study", "studying", "studied"], correctIndex: 1, explanationEn: "With 'I', use base verb 'study'.", explanationTe: "'I' తో మూల క్రియ 'study' వాడాలి." },
      { question: "The sun ___ in the east.", options: ["rise", "rises", "rising", "rose"], correctIndex: 1, explanationEn: "'The sun' is singular, so use 'rises'.", explanationTe: "'The sun' ఏకవచనం కాబట్టి 'rises' వాడాలి." },
      { question: "We ___ our parents.", options: ["loves", "loving", "love", "loved"], correctIndex: 2, explanationEn: "With 'We', use base verb 'love'.", explanationTe: "'We' తో 'love' వాడాలి." },
      { question: "He ___ his homework at night.", options: ["do", "does", "doing", "did"], correctIndex: 1, explanationEn: "With 'He', use 'does'.", explanationTe: "'He' తో 'does' వాడాలి." },
    ],
  },
  {
    id: "g-simple-past",
    number: 11,
    title: "Simple Past Tense",
    teluguTitle: "సాధారణ భూతకాలం",
    explanationEn: "Used for actions that already happened in the past. Regular verbs add -ed (walk → walked); irregular verbs change form (go → went).",
    explanationTe: "గతంలో పూర్తయిన పనులకు వాడతాము. సాధారణంగా క్రియకు -ed కలుపుతాము (walk → walked), కొన్ని పదాలు మారుతాయి (go → went).",
    examples: [
      { en: "I visited my uncle yesterday.", te: "నేను నిన్న మా మామయ్య ఇంటికి వెళ్ళాను." },
      { en: "She ate an apple.", te: "ఆమె ఒక ఆపిల్ తిన్నది." },
    ],
    comparisons: [
      { wrong: "I go to the market yesterday.", right: "I went to the market yesterday.", noteTe: "'yesterday' (నిన్న) ఉన్నప్పుడు 'went' వాడాలి." },
      { wrong: "He eated rice.", right: "He ate rice.", noteTe: "'eat' యొక్క భూతకాలం 'ate'." },
    ],
    questions: [
      { question: "Yesterday, I ___ to school.", options: ["go", "goes", "went", "going"], correctIndex: 2, explanationEn: "Past tense of 'go' is 'went'.", explanationTe: "'go' భూతకాలం 'went'." },
      { question: "She ___ her room last Sunday.", options: ["clean", "cleaned", "cleans", "cleaning"], correctIndex: 1, explanationEn: "Add -ed to 'clean' → 'cleaned'.", explanationTe: "'clean' కు -ed కలిపితే 'cleaned' అవుతుంది." },
      { question: "We ___ a good movie last night.", options: ["watch", "watches", "watched", "watching"], correctIndex: 2, explanationEn: "Past tense of 'watch' is 'watched'.", explanationTe: "'watch' భూతకాలం 'watched'." },
      { question: "He ___ a letter to his friend.", options: ["write", "wrote", "writes", "writing"], correctIndex: 1, explanationEn: "Past tense of 'write' is 'wrote'.", explanationTe: "'write' భూతకాలం 'wrote'." },
      { question: "They ___ dinner at eight.", options: ["eat", "eats", "ate", "eating"], correctIndex: 2, explanationEn: "Past tense of 'eat' is 'ate'.", explanationTe: "'eat' భూతకాలం 'ate'." },
    ],
  },
  {
    id: "g-simple-future",
    number: 12,
    title: "Simple Future Tense",
    teluguTitle: "సాధారణ భవిష్యత్ కాలం",
    explanationEn: "Used for actions that will happen in the future. Use 'will + base verb'.",
    explanationTe: "భవిష్యత్తులో జరగబోయే పనులకు 'will + క్రియ' వాడతాము.",
    examples: [
      { en: "I will read a story tomorrow.", te: "నేను రేపు ఒక కథ చదువుతాను." },
      { en: "They will visit Tirupati next week.", te: "వారు వచ్చే వారం తిరుపతి వెళ్తారు." },
    ],
    comparisons: [
      { wrong: "I will goes tomorrow.", right: "I will go tomorrow.", noteTe: "'will' తర్వాత ఎప్పుడూ మూల క్రియ (go) మాత్రమే వాడాలి." },
      { wrong: "She will coming soon.", right: "She will come soon.", noteTe: "'will' తర్వాత 'come' వాడాలి." },
    ],
    questions: [
      { question: "I ___ help you tomorrow.", options: ["am", "will", "was", "did"], correctIndex: 1, explanationEn: "Use 'will' for future actions.", explanationTe: "భవిష్యత్ పనికి 'will' వాడాలి." },
      { question: "She will ___ a new book.", options: ["buys", "bought", "buy", "buying"], correctIndex: 2, explanationEn: "Use base verb 'buy' after 'will'.", explanationTe: "'will' తర్వాత మూల క్రియ 'buy' వాడాలి." },
      { question: "We ___ travel by train next week.", options: ["will", "were", "are", "did"], correctIndex: 0, explanationEn: "'Next week' is future, so use 'will'.", explanationTe: "'next week' భవిష్యత్ సమయం కాబట్టి 'will' వాడాలి." },
      { question: "He will ___ early tomorrow.", options: ["wakes", "woke", "wake", "waking"], correctIndex: 2, explanationEn: "Use base verb 'wake' after 'will'.", explanationTe: "'will' తర్వాత 'wake' వాడాలి." },
      { question: "It ___ rain this evening.", options: ["will", "was", "did", "has"], correctIndex: 0, explanationEn: "Use 'will' for a future prediction.", explanationTe: "జరగబోయే దాని కోసం 'will' వాడాలి." },
    ],
  },
  {
    id: "g-prepositions",
    number: 13,
    title: "Prepositions (In, On, At, Under)",
    teluguTitle: "విభక్తులు (స్థానం & సమయం)",
    explanationEn: "Prepositions show position or time: 'in' (inside/months), 'on' (surface/days), 'at' (exact time/place), 'under' (below).",
    explanationTe: "వస్తువు ఎక్కడ ఉందో లేదా సమయాన్ని తెలిపే పదాలు: in (లోపల), on (మీద), at (వద్ద/సమయానికి), under (క్రింద).",
    examples: [
      { en: "The book is on the table.", te: "పుస్తకం టేబుల్ మీద ఉంది." },
      { en: "The pen is in the bag. School starts at 9 AM.", te: "పెన్ను బ్యాగ్ లోపల ఉంది. స్కూల్ 9 గంటలకు మొదలవుతుంది." },
    ],
    comparisons: [
      { wrong: "I wake up on six o'clock.", right: "I wake up at six o'clock.", noteTe: "సమయానికి ముందు 'at' వాడాలి." },
      { wrong: "The water is on the bottle.", right: "The water is in the bottle.", noteTe: "లోపల ఉన్నప్పుడు 'in' వాడాలి." },
    ],
    questions: [
      { question: "The cat is sleeping ___ the chair.", options: ["under", "at", "am", "is"], correctIndex: 0, explanationEn: "'Under' means below the chair.", explanationTe: "'Under' అంటే కుర్చీ క్రింద." },
      { question: "Put the cup ___ the table.", options: ["in", "on", "at", "to"], correctIndex: 1, explanationEn: "Use 'on' for a flat surface.", explanationTe: "ఉపరితలం మీద ఉన్నప్పుడు 'on' వాడాలి." },
      { question: "We meet ___ 8 o'clock.", options: ["on", "in", "at", "under"], correctIndex: 2, explanationEn: "Use 'at' for exact clock time.", explanationTe: "సరిగ్గా సమయం చెప్పేటప్పుడు 'at' వాడాలి." },
      { question: "The apples are ___ the basket.", options: ["in", "at", "to", "from"], correctIndex: 0, explanationEn: "Use 'in' for inside a container.", explanationTe: "బుట్ట లోపల ఉన్నప్పుడు 'in' వాడాలి." },
      { question: "My birthday is ___ Monday.", options: ["in", "at", "on", "under"], correctIndex: 2, explanationEn: "Use 'on' before days of the week.", explanationTe: "వారపు రోజుల ముందు 'on' వాడాలి." },
    ],
  },
  {
    id: "g-sentence-formation",
    number: 14,
    title: "Basic Sentence Formation",
    teluguTitle: "ప్రాథమిక వాక్య నిర్మాణం",
    explanationEn: "A simple English sentence follows Subject + Verb + Object order, starts with a capital letter, and ends with a full stop (.).",
    explanationTe: "ఇంగ్లీష్ వాక్యం సాధారణంగా కర్త (Subject) + క్రియ (Verb) + కర్మ (Object) క్రమంలో ఉంటుంది. పెద్ద అక్షరంతో మొదలై ఫుల్ స్టాప్ (.) తో ముగుస్తుంది.",
    examples: [
      { en: "I (Subject) + eat (Verb) + rice (Object).", te: "నేను + తింటాను + అన్నం → నేను అన్నం తింటాను." },
      { en: "She (Subject) + reads (Verb) + a book (Object).", te: "ఆమె పుస్తకం చదువుతుంది." },
    ],
    comparisons: [
      { wrong: "I rice eat.", right: "I eat rice.", noteTe: "ఇంగ్లీష్‌లో క్రియ (eat) మధ్యలో వస్తుంది." },
      { wrong: "she reads a book", right: "She reads a book.", noteTe: "వాక్యం పెద్ద అక్షరంతో మొదలై ఫుల్ స్టాప్‌తో ముగియాలి." },
    ],
    questions: [
      { question: "Which sentence has the correct order?", options: ["I milk drink.", "Drink I milk.", "I drink milk.", "Milk I drink."], correctIndex: 2, explanationEn: "Subject (I) + Verb (drink) + Object (milk).", explanationTe: "సరైన క్రమం: Subject + Verb + Object." },
      { question: "Choose the properly written sentence:", options: ["he plays cricket", "He plays cricket.", "he Plays cricket.", "He plays cricket"], correctIndex: 1, explanationEn: "Start with a capital letter and end with a full stop.", explanationTe: "పెద్ద అక్షరంతో మొదలై ఫుల్ స్టాప్‌తో ముగియాలి." },
      { question: "Which is the subject in 'Ravi writes a story.'?", options: ["writes", "story", "Ravi", "a"], correctIndex: 2, explanationEn: "'Ravi' is the person doing the action.", explanationTe: "పని చేసే వ్యక్తి 'Ravi' కర్త (Subject)." },
      { question: "Choose the correct sentence:", options: ["She a song sings.", "Sings she a song.", "She sings a song.", "A song she sings."], correctIndex: 2, explanationEn: "Subject (She) + Verb (sings) + Object (a song).", explanationTe: "'She sings a song.' సరైన వాక్యం." },
      { question: "What goes at the end of a normal statement?", options: ["A comma (,)", "A full stop (.)", "A plus (+)", "Nothing"], correctIndex: 1, explanationEn: "Normal statements end with a full stop (.).", explanationTe: "సాధారణ వాక్యాలు ఫుల్ స్టాప్ (.) తో ముగుస్తాయి." },
    ],
  },
];