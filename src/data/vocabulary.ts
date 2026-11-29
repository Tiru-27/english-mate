export type VocabCategory =
  | "Daily life"
  | "Family"
  | "Food"
  | "Education"
  | "Travel"
  | "Animals"
  | "Places"
  | "Actions"
  | "Feelings"
  | "Common objects";

export const VOCAB_CATEGORIES: VocabCategory[] = [
  "Daily life",
  "Family",
  "Food",
  "Education",
  "Travel",
  "Animals",
  "Places",
  "Actions",
  "Feelings",
  "Common objects",
];

export interface VocabWord {
  id: string;
  word: string;
  telugu: string;
  pronunciation: string;
  category: VocabCategory;
  example: string;
  exampleTelugu: string;
}

export const VOCABULARY_DATA: VocabWord[] = [
  // Daily life (10)
  { id: "dl-1", word: "Morning", telugu: "ఉదయం", pronunciation: "మార్నింగ్", category: "Daily life", example: "Good morning, everyone!", exampleTelugu: "అందరికీ శుభోదయం!" },
  { id: "dl-2", word: "Night", telugu: "రాత్రి", pronunciation: "నైట్", category: "Daily life", example: "I sleep early at night.", exampleTelugu: "నేను రాత్రి త్వరగా నిద్రపోతాను." },
  { id: "dl-3", word: "Time", telugu: "సమయం", pronunciation: "టైమ్", category: "Daily life", example: "What is the time now?", exampleTelugu: "ఇప్పుడు సమయం ఎంత అయింది?" },
  { id: "dl-4", word: "Work", telugu: "పని", pronunciation: "వర్క్", category: "Daily life", example: "He goes to work at nine.", exampleTelugu: "అతను తొమ్మిది గంటలకు పనికి వెళ్తాడు." },
  { id: "dl-5", word: "Sleep", telugu: "నిద్ర", pronunciation: "స్లీప్", category: "Daily life", example: "Good sleep keeps us healthy.", exampleTelugu: "మంచి నిద్ర మనల్ని ఆరోగ్యంగా ఉంచుతుంది." },
  { id: "dl-6", word: "Clean", telugu: "శుభ్రమైన", pronunciation: "క్లీన్", category: "Daily life", example: "Keep your room clean.", exampleTelugu: "మీ గదిని శుభ్రంగా ఉంచండి." },
  { id: "dl-7", word: "Today", telugu: "ఈరోజు", pronunciation: "టుడే", category: "Daily life", example: "Today is a sunny day.", exampleTelugu: "ఈరోజు ఎండగా ఉంది." },
  { id: "dl-8", word: "Tomorrow", telugu: "రేపు", pronunciation: "టుమారో", category: "Daily life", example: "I will visit you tomorrow.", exampleTelugu: "నేను రేపు మిమ్మల్ని కలుస్తాను." },
  { id: "dl-9", word: "Yesterday", telugu: "నిన్న", pronunciation: "యెస్టర్డే", category: "Daily life", example: "It rained yesterday.", exampleTelugu: "నిన్న వర్షం పడింది." },
  { id: "dl-10", word: "Friend", telugu: "స్నేహితుడు", pronunciation: "ఫ్రెండ్", category: "Daily life", example: "Ravi is my best friend.", exampleTelugu: "రవి నా మంచి స్నేహితుడు." },

  // Family (10)
  { id: "fam-1", word: "Mother", telugu: "అమ్మ", pronunciation: "మదర్", category: "Family", example: "My mother cooks tasty food.", exampleTelugu: "మా అమ్మ రుచికరమైన వంట చేస్తుంది." },
  { id: "fam-2", word: "Father", telugu: "నాన్న", pronunciation: "ఫాదర్", category: "Family", example: "My father is a kind man.", exampleTelugu: "మా నాన్న చాలా దయగల వ్యక్తి." },
  { id: "fam-3", word: "Brother", telugu: "సోదరుడు", pronunciation: "బ్రదర్", category: "Family", example: "I have one younger brother.", exampleTelugu: "నాకు ఒక తమ్ముడు ఉన్నాడు." },
  { id: "fam-4", word: "Sister", telugu: "సోదరి", pronunciation: "సిస్టర్", category: "Family", example: "My sister studies in college.", exampleTelugu: "మా అక్క కాలేజీలో చదువుతోంది." },
  { id: "fam-5", word: "Grandmother", telugu: "నానమ్మ / అమ్మమ్మ", pronunciation: "గ్రాండ్‌మదర్", category: "Family", example: "Grandmother tells nice stories.", exampleTelugu: "అమ్మమ్మ మంచి కథలు చెబుతుంది." },
  { id: "fam-6", word: "Grandfather", telugu: "తాతయ్య", pronunciation: "గ్రాండ్‌ఫాదర్", category: "Family", example: "My grandfather walks every morning.", exampleTelugu: "మా తాతయ్య ప్రతిరోజూ ఉదయం నడుస్తారు." },
  { id: "fam-7", word: "Uncle", telugu: "మామయ్య / బాబాయి", pronunciation: "అంకుల్", category: "Family", example: "My uncle lives in Hyderabad.", exampleTelugu: "మా మామయ్య హైదరాబాద్‌లో ఉంటారు." },
  { id: "fam-8", word: "Aunt", telugu: "అత్తయ్య / పిన్ని", pronunciation: "ఆంట్", category: "Family", example: "My aunt gave me a gift.", exampleTelugu: "మా అత్తయ్య నాకు బహుమతి ఇచ్చింది." },
  { id: "fam-9", word: "Child", telugu: "పిల్లవాడు / బిడ్డ", pronunciation: "చైల్డ్", category: "Family", example: "The child is smiling.", exampleTelugu: "బిడ్డ నవ్వుతోంది." },
  { id: "fam-10", word: "Family", telugu: "కుటుంబం", pronunciation: "ఫ్యామిలీ", category: "Family", example: "I love my family very much.", exampleTelugu: "నాకు నా కుటుంబం అంటే చాలా ఇష్టం." },

  // Food (10)
  { id: "fd-1", word: "Water", telugu: "నీరు", pronunciation: "వాటర్", category: "Food", example: "Please give me a glass of water.", exampleTelugu: "దయచేసి నాకు ఒక గ్లాసు నీళ్ళు ఇవ్వండి." },
  { id: "fd-2", word: "Rice", telugu: "అన్నం / బియ్యం", pronunciation: "రైస్", category: "Food", example: "We eat rice for lunch.", exampleTelugu: "మేము మధ్యాహ్నం అన్నం తింటాము." },
  { id: "fd-3", word: "Milk", telugu: "పాలు", pronunciation: "మిల్క్", category: "Food", example: "Children should drink milk daily.", exampleTelugu: "పిల్లలు రోజూ పాలు తాగాలి." },
  { id: "fd-4", word: "Bread", telugu: "రొట్టె / బ్రెడ్", pronunciation: "బ్రెడ్", category: "Food", example: "I ate bread and jam.", exampleTelugu: "నేను బ్రెడ్ మరియు జామ్ తిన్నాను." },
  { id: "fd-5", word: "Fruit", telugu: "పండు", pronunciation: "ఫ్రూట్", category: "Food", example: "Eat fresh fruit every day.", exampleTelugu: "ప్రతిరోజూ తాజా పండ్లు తినండి." },
  { id: "fd-6", word: "Vegetable", telugu: "కూరగాయ", pronunciation: "వెజిటబుల్", category: "Food", example: "Green vegetables are healthy.", exampleTelugu: "ఆకుపచ్చ కూరగాయలు ఆరోగ్యకరం." },
  { id: "fd-7", word: "Tea", telugu: "టీ / తేనీరు", pronunciation: "టీ", category: "Food", example: "Would you like a cup of tea?", exampleTelugu: "మీకు ఒక కప్పు టీ కావాలా?" },
  { id: "fd-8", word: "Sugar", telugu: "చక్కెర", pronunciation: "షుగర్", category: "Food", example: "Add less sugar to the milk.", exampleTelugu: "పాలలో తక్కువ చక్కెర వేయండి." },
  { id: "fd-9", word: "Salt", telugu: "ఉప్పు", pronunciation: "సాల్ట్", category: "Food", example: "The curry needs a little salt.", exampleTelugu: "కూరలో కొంచెం ఉప్పు కావాలి." },
  { id: "fd-10", word: "Banana", telugu: "అరటిపండు", pronunciation: "బనానా", category: "Food", example: "The banana is sweet and soft.", exampleTelugu: "అరటిపండు తియ్యగా మరియు మెత్తగా ఉంది." },

  // Education (10)
  { id: "ed-1", word: "Book", telugu: "పుస్తకం", pronunciation: "బుక్", category: "Education", example: "This book is easy to read.", exampleTelugu: "ఈ పుస్తకం చదవడానికి సులభంగా ఉంది." },
  { id: "ed-2", word: "Teacher", telugu: "ఉపాధ్యాయుడు", pronunciation: "టీచర్", category: "Education", example: "Our teacher explains clearly.", exampleTelugu: "మా ఉపాధ్యాయుడు స్పష్టంగా వివరిస్తారు." },
  { id: "ed-3", word: "Student", telugu: "విద్యార్థి", pronunciation: "స్టూడెంట్", category: "Education", example: "She is a good student.", exampleTelugu: "ఆమె మంచి విద్యార్థిని." },
  { id: "ed-4", word: "School", telugu: "పాఠశాల", pronunciation: "స్కూల్", category: "Education", example: "I walk to school every day.", exampleTelugu: "నేను ప్రతిరోజూ పాఠశాలకు నడిచి వెళ్తాను." },
  { id: "ed-5", word: "Pen", telugu: "పెన్ను", pronunciation: "పెన్", category: "Education", example: "Can I borrow your pen?", exampleTelugu: "నేను మీ పెన్ను తీసుకోవచ్చా?" },
  { id: "ed-6", word: "Pencil", telugu: "పెన్సిల్", pronunciation: "పెన్సిల్", category: "Education", example: "Draw a circle with a pencil.", exampleTelugu: "పెన్సిల్‌తో ఒక వృత్తం గీయండి." },
  { id: "ed-7", word: "Notebook", telugu: "నోట్‌బుక్", pronunciation: "నోట్‌బుక్", category: "Education", example: "Write the new words in your notebook.", exampleTelugu: "కొత్త పదాలను మీ నోట్‌బుక్‌లో రాయండి." },
  { id: "ed-8", word: "Lesson", telugu: "పాఠం", pronunciation: "లెసన్", category: "Education", example: "Today's lesson is very useful.", exampleTelugu: "ఈరోజు పాఠం చాలా ఉపయోగకరంగా ఉంది." },
  { id: "ed-9", word: "Exam", telugu: "పరీక్ష", pronunciation: "ఎగ్జామ్", category: "Education", example: "He studied hard for the exam.", exampleTelugu: "అతను పరీక్ష కోసం కష్టపడి చదివాడు." },
  { id: "ed-10", word: "Library", telugu: "గ్రంథాలయం", pronunciation: "లైబ్రరీ", category: "Education", example: "The library has many books.", exampleTelugu: "గ్రంథాలయంలో చాలా పుస్తకాలు ఉన్నాయి." },

  // Travel (10)
  { id: "tr-1", word: "Bus", telugu: "బస్సు", pronunciation: "బస్", category: "Travel", example: "The bus arrives at eight o'clock.", exampleTelugu: "బస్సు ఎనిమిది గంటలకు వస్తుంది." },
  { id: "tr-2", word: "Train", telugu: "రైలు", pronunciation: "ట్రైన్", category: "Travel", example: "We travel to Tirupati by train.", exampleTelugu: "మేము రైలులో తిరుపతి వెళ్తాము." },
  { id: "tr-3", word: "Road", telugu: "రోడ్డు / రహదారి", pronunciation: "రోడ్", category: "Travel", example: "Look both ways before crossing the road.", exampleTelugu: "రోడ్డు దాటే ముందు రెండు వైపులా చూడండి." },
  { id: "tr-4", word: "Ticket", telugu: "టికెట్", pronunciation: "టికెట్", category: "Travel", example: "Please buy a bus ticket.", exampleTelugu: "దయచేసి బస్సు టికెట్ కొనండి." },
  { id: "tr-5", word: "Station", telugu: "స్టేషన్", pronunciation: "స్టేషన్", category: "Travel", example: "The railway station is near.", exampleTelugu: "రైల్వే స్టేషన్ దగ్గరలోనే ఉంది." },
  { id: "tr-6", word: "Car", telugu: "కారు", pronunciation: "కార్", category: "Travel", example: "The red car is very fast.", exampleTelugu: "ఎర్ర కారు చాలా వేగంగా వెళ్తుంది." },
  { id: "tr-7", word: "Bicycle", telugu: "సైకిల్", pronunciation: "బైసికిల్", category: "Travel", example: "She rides her bicycle to school.", exampleTelugu: "ఆమె సైకిల్‌పై స్కూల్‌కు వెళ్తుంది." },
  { id: "tr-8", word: "Map", telugu: "పటం / మ్యాప్", pronunciation: "మ్యాప్", category: "Travel", example: "We checked the map for directions.", exampleTelugu: "దారి కోసం మేము మ్యాప్ చూశాము." },
  { id: "tr-9", word: "Bag", telugu: "సంచి / బ్యాగ్", pronunciation: "బ్యాగ్", category: "Travel", example: "Pack your clothes in the bag.", exampleTelugu: "మీ బట్టలను బ్యాగ్‌లో సర్దండి." },
  { id: "tr-10", word: "Journey", telugu: "ప్రయాణం", pronunciation: "జర్నీ", category: "Travel", example: "Have a safe journey!", exampleTelugu: "మీ ప్రయాణం సురక్షితంగా సాగాలి!" },

  // Animals (10)
  { id: "an-1", word: "Dog", telugu: "కుక్క", pronunciation: "డాగ్", category: "Animals", example: "The dog guards our house.", exampleTelugu: "కుక్క మా ఇంటికి కాపలా కాస్తుంది." },
  { id: "an-2", word: "Cat", telugu: "పిల్లి", pronunciation: "క్యాట్", category: "Animals", example: "The white cat sleeps on the mat.", exampleTelugu: "తెల్ల పిల్లి చాప మీద నిద్రపోతోంది." },
  { id: "an-3", word: "Cow", telugu: "ఆవు", pronunciation: "కౌ", category: "Animals", example: "The cow gives us milk.", exampleTelugu: "ఆవు మనకు పాలు ఇస్తుంది." },
  { id: "an-4", word: "Bird", telugu: "పక్షి", pronunciation: "బర్డ్", category: "Animals", example: "A little bird sings on the tree.", exampleTelugu: "ఒక చిన్న పక్షి చెట్టు మీద పాడుతోంది." },
  { id: "an-5", word: "Fish", telugu: "చేప", pronunciation: "ఫిష్", category: "Animals", example: "Fish live in rivers and seas.", exampleTelugu: "చేపలు నదులు మరియు సముద్రాలలో జీవిస్తాయి." },
  { id: "an-6", word: "Elephant", telugu: "ఏనుగు", pronunciation: "ఎలిఫెంట్", category: "Animals", example: "The elephant is a big animal.", exampleTelugu: "ఏనుగు పెద్ద జంతువు." },
  { id: "an-7", word: "Lion", telugu: "సింహం", pronunciation: "లయన్", category: "Animals", example: "The lion is the king of the forest.", exampleTelugu: "సింహం అడవికి రాజు." },
  { id: "an-8", word: "Monkey", telugu: "కోతి", pronunciation: "మంకీ", category: "Animals", example: "The monkey jumps from tree to tree.", exampleTelugu: "కోతి ఒక చెట్టు నుండి మరొక చెట్టుకు దూకుతుంది." },
  { id: "an-9", word: "Horse", telugu: "గుర్రం", pronunciation: "హార్స్", category: "Animals", example: "The horse runs very fast.", exampleTelugu: "గుర్రం చాలా వేగంగా పరిగెత్తుతుంది." },
  { id: "an-10", word: "Rabbit", telugu: "కుందేలు", pronunciation: "రాబిట్", category: "Animals", example: "The rabbit eats carrots.", exampleTelugu: "కుందేలు క్యారెట్లు తింటుంది." },

  // Places (10)
  { id: "pl-1", word: "Home", telugu: "ఇల్లు", pronunciation: "హోమ్", category: "Places", example: "I feel safe at home.", exampleTelugu: "నాకు ఇంట్లో సురక్షితంగా అనిపిస్తుంది." },
  { id: "pl-2", word: "Market", telugu: "మార్కెట్ / సంత", pronunciation: "మార్కెట్", category: "Places", example: "Mother buys vegetables at the market.", exampleTelugu: "అమ్మ మార్కెట్‌లో కూరగాయలు కొంటుంది." },
  { id: "pl-3", word: "Hospital", telugu: "ఆసుపత్రి", pronunciation: "హాస్పిటల్", category: "Places", example: "Doctors work in a hospital.", exampleTelugu: "డాక్టర్లు ఆసుపత్రిలో పని చేస్తారు." },
  { id: "pl-4", word: "Park", telugu: "పార్క్ / ఉద్యానవనం", pronunciation: "పార్క్", category: "Places", example: "Children play in the park.", exampleTelugu: "పిల్లలు పార్క్‌లో ఆడుకుంటారు." },
  { id: "pl-5", word: "Village", telugu: "గ్రామం", pronunciation: "విలేజ్", category: "Places", example: "Our village is green and peaceful.", exampleTelugu: "మా గ్రామం పచ్చగా మరియు ప్రశాంతంగా ఉంటుంది." },
  { id: "pl-6", word: "City", telugu: "నగరం", pronunciation: "సిటీ", category: "Places", example: "The city has tall buildings.", exampleTelugu: "నగరంలో ఎత్తైన భవనాలు ఉన్నాయి." },
  { id: "pl-7", word: "Shop", telugu: "దుకాణం", pronunciation: "షాప్", category: "Places", example: "The fruit shop opens at seven.", exampleTelugu: "పండ్ల దుకాణం ఏడు గంటలకు తెరుస్తారు." },
  { id: "pl-8", word: "Temple", telugu: "దేవాలయం", pronunciation: "టెంపుల్", category: "Places", example: "We visit the temple on festivals.", exampleTelugu: "పండుగలకు మేము దేవాలయానికి వెళ్తాము." },
  { id: "pl-9", word: "Bank", telugu: "బ్యాంకు", pronunciation: "బ్యాంక్", category: "Places", example: "People save money in a bank.", exampleTelugu: "ప్రజలు బ్యాంకులో డబ్బు దాచుకుంటారు." },
  { id: "pl-10", word: "Garden", telugu: "తోట", pronunciation: "గార్డెన్", category: "Places", example: "Flowers bloom in our garden.", exampleTelugu: "మా తోటలో పూలు పూస్తాయి." },

  // Actions (10)
  { id: "ac-1", word: "Read", telugu: "చదువు", pronunciation: "రీడ్", category: "Actions", example: "I read English for ten minutes.", exampleTelugu: "నేను పది నిమిషాలు ఇంగ్లీష్ చదువుతాను." },
  { id: "ac-2", word: "Write", telugu: "రాయి", pronunciation: "రైట్", category: "Actions", example: "Please write your name here.", exampleTelugu: "దయచేసి మీ పేరు ఇక్కడ రాయండి." },
  { id: "ac-3", word: "Eat", telugu: "తిను", pronunciation: "ఈట్", category: "Actions", example: "We eat breakfast at eight.", exampleTelugu: "మేము ఎనిమిది గంటలకు అల్పాహారం తింటాము." },
  { id: "ac-4", word: "Drink", telugu: "తాగు", pronunciation: "డ్రింక్", category: "Actions", example: "Drink plenty of water.", exampleTelugu: "పుష్కలంగా నీరు తాగండి." },
  { id: "ac-5", word: "Walk", telugu: "నడువు", pronunciation: "వాక్", category: "Actions", example: "I walk in the park.", exampleTelugu: "నేను పార్క్‌లో నడుస్తాను." },
  { id: "ac-6", word: "Run", telugu: "పరిగెత్తు", pronunciation: "రన్", category: "Actions", example: "The boys run on the field.", exampleTelugu: "అబ్బాయిలు మైదానంలో పరిగెత్తుతారు." },
  { id: "ac-7", word: "Speak", telugu: "మాట్లాడు", pronunciation: "స్పీక్", category: "Actions", example: "Speak slowly and clearly.", exampleTelugu: "నెమ్మదిగా మరియు స్పష్టంగా మాట్లాడండి." },
  { id: "ac-8", word: "Listen", telugu: "విను", pronunciation: "లిజెన్", category: "Actions", example: "Listen to your teacher carefully.", exampleTelugu: "మీ టీచర్ మాటలను జాగ్రత్తగా వినండి." },
  { id: "ac-9", word: "Help", telugu: "సహాయం చేయి", pronunciation: "హెల్ప్", category: "Actions", example: "Always help people in need.", exampleTelugu: "అవసరంలో ఉన్నవారికి ఎల్లప్పుడూ సహాయం చేయండి." },
  { id: "ac-10", word: "Learn", telugu: "నేర్చుకో", pronunciation: "లెర్న్", category: "Actions", example: "We learn new words daily.", exampleTelugu: "మేము ప్రతిరోజూ కొత్త పదాలు నేర్చుకుంటాము." },

  // Feelings (10)
  { id: "fl-1", word: "Happy", telugu: "సంతోషంగా", pronunciation: "హ్యాపీ", category: "Feelings", example: "I am very happy today.", exampleTelugu: "నేను ఈరోజు చాలా సంతోషంగా ఉన్నాను." },
  { id: "fl-2", word: "Sad", telugu: "బాధగా", pronunciation: "సాడ్", category: "Feelings", example: "Do not feel sad, try again.", exampleTelugu: "బాధపడకండి, మళ్ళీ ప్రయత్నించండి." },
  { id: "fl-3", word: "Angry", telugu: "కోపంగా", pronunciation: "యాంగ్రీ", category: "Feelings", example: "Stay calm when you feel angry.", exampleTelugu: "కోపం వచ్చినప్పుడు ప్రశాంతంగా ఉండండి." },
  { id: "fl-4", word: "Tired", telugu: "అలసిపోయిన", pronunciation: "టైర్డ్", category: "Feelings", example: "She is tired after work.", exampleTelugu: "పని తర్వాత ఆమె అలసిపోయింది." },
  { id: "fl-5", word: "Hungry", telugu: "ఆకలిగా", pronunciation: "హంగ్రీ", category: "Feelings", example: "I am hungry, let us eat.", exampleTelugu: "నాకు ఆకలిగా ఉంది, తిందాము." },
  { id: "fl-6", word: "Thirsty", telugu: "దాహంగా", pronunciation: "థర్స్టీ", category: "Feelings", example: "The boy is thirsty after playing.", exampleTelugu: "ఆట తర్వాత అబ్బాయికి దాహంగా ఉంది." },
  { id: "fl-7", word: "Afraid", telugu: "భయపడిన", pronunciation: "అఫ్రెయిడ్", category: "Feelings", example: "Do not be afraid to make mistakes.", exampleTelugu: "తప్పులు చేయడానికి భయపడకండి." },
  { id: "fl-8", word: "Excited", telugu: "ఉత్సాహంగా", pronunciation: "ఎక్సైటెడ్", category: "Feelings", example: "We are excited for the trip.", exampleTelugu: "మేము ప్రయాణం కోసం ఉత్సాహంగా ఉన్నాము." },
  { id: "fl-9", word: "Proud", telugu: "గర్వంగా", pronunciation: "ప్రౌడ్", category: "Feelings", example: "My parents are proud of me.", exampleTelugu: "మా తల్లిదండ్రులు నన్ను చూసి గర్వపడుతున్నారు." },
  { id: "fl-10", word: "Calm", telugu: "ప్రశాంతంగా", pronunciation: "కామ్", category: "Feelings", example: "The morning air feels calm.", exampleTelugu: "ఉదయం గాలి ప్రశాంతంగా ఉంది." },

  // Common objects (10)
  { id: "co-1", word: "Table", telugu: "బల్ల / టేబుల్", pronunciation: "టేబుల్", category: "Common objects", example: "Put the book on the table.", exampleTelugu: "పుస్తకాన్ని టేబుల్ మీద పెట్టండి." },
  { id: "co-2", word: "Chair", telugu: "కుర్చీ", pronunciation: "చెయిర్", category: "Common objects", example: "Please sit on the chair.", exampleTelugu: "దయచేసి కుర్చీలో కూర్చోండి." },
  { id: "co-3", word: "Door", telugu: "తలుపు", pronunciation: "డోర్", category: "Common objects", example: "Close the door gently.", exampleTelugu: "తలుపును నెమ్మదిగా మూయండి." },
  { id: "co-4", word: "Window", telugu: "కిటికీ", pronunciation: "విండో", category: "Common objects", example: "Open the window for fresh air.", exampleTelugu: "తాజా గాలి కోసం కిటికీ తెరవండి." },
  { id: "co-5", word: "Phone", telugu: "ఫోన్", pronunciation: "ఫోన్", category: "Common objects", example: "My phone is on the desk.", exampleTelugu: "నా ఫోన్ డెస్క్ మీద ఉంది." },
  { id: "co-6", word: "Clock", telugu: "గడియారం", pronunciation: "క్లాక్", category: "Common objects", example: "The wall clock shows ten.", exampleTelugu: "గోడ గడియారం పది గంటలు చూపిస్తోంది." },
  { id: "co-7", word: "Key", telugu: "తాళం చెవి", pronunciation: "కీ", category: "Common objects", example: "I found my house key.", exampleTelugu: "నా ఇంటి తాళం చెవి దొరికింది." },
  { id: "co-8", word: "Cup", telugu: "కప్పు", pronunciation: "కప్", category: "Common objects", example: "This cup is very hot.", exampleTelugu: "ఈ కప్పు చాలా వేడిగా ఉంది." },
  { id: "co-9", word: "Mirror", telugu: "అద్దం", pronunciation: "మిర్రర్", category: "Common objects", example: "She looked in the mirror.", exampleTelugu: "ఆమె అద్దంలో చూసుకుంది." },
  { id: "co-10", word: "Bottle", telugu: "సీసా / బాటిల్", pronunciation: "బాటిల్", category: "Common objects", example: "Carry a water bottle with you.", exampleTelugu: "మీతో ఒక నీళ్ళ బాటిల్ తీసుకెళ్ళండి." },
];