export interface SoundExample {
  word: string;
  telugu: string;
  sound: string;
}

export interface EnglishSoundLetter {
  letter: string;
  lower: string;
  type: "vowel" | "consonant";
  teluguSounds: string[];
  soundNotes: string;
  mouthGuide: string;
  examples: [SoundExample, SoundExample, SoundExample];
}

export const ENGLISH_SOUND_LETTERS: EnglishSoundLetter[] = [
  {
    letter: "A",
    lower: "a",
    type: "vowel",
    teluguSounds: ["అ / యా", "ఏ", "ఆ"],
    soundNotes:
      "A changes with the word: cat /æ/ is close to అ్యా; cake /eɪ/ is close to ఏ; father /ɑː/ is close to ఆ. These are guides, not exact equivalents.",
    mouthGuide:
      "For cat, open your mouth wide and keep the sound short. For cake, glide from ఎ toward ఈ.",
    examples: [
      { word: "Apple", telugu: "యాపిల్", sound: "short A /æ/ (అ్యా)" },
      { word: "Cake", telugu: "కేక్", sound: "long A /eɪ/ (ఏ)" },
      { word: "Father", telugu: "ఫాదర్", sound: "A /ɑː/ (ఆ)" },
    ],
  },
  {
    letter: "B",
    lower: "b",
    type: "consonant",
    teluguSounds: ["బ్ (బ)"],
    soundNotes:
      "A voiced sound close to Telugu బ్; English B and Telugu బ are not identical in every accent.",
    mouthGuide: "Close both lips, then release them while using your voice.",
    examples: [
      { word: "Ball", telugu: "బాల్", sound: "initial B" },
      { word: "Bat", telugu: "బ్యాట్", sound: "initial B" },
      { word: "Boy", telugu: "బాయ్", sound: "initial B" },
    ],
  },
  {
    letter: "C",
    lower: "c",
    type: "consonant",
    teluguSounds: ["క్ (క)", "స్ (స)"],
    soundNotes: "C is usually /k/ before a, o, u (cat), and /s/ before e, i, y (city).",
    mouthGuide:
      "For /k/, lift the back of your tongue. For /s/, keep your tongue near your teeth and let air pass.",
    examples: [
      { word: "Cat", telugu: "క్యాట్", sound: "hard C /k/" },
      { word: "Cup", telugu: "కప్", sound: "hard C /k/" },
      { word: "City", telugu: "సిటీ", sound: "soft C /s/" },
    ],
  },
  {
    letter: "D",
    lower: "d",
    type: "consonant",
    teluguSounds: ["డ్ (డ)", "ద్ (ద)"],
    soundNotes:
      "English D is voiced; its tongue position can sound between Telugu డ్ and ద్ depending on the word and accent.",
    mouthGuide: "Touch the tongue just behind the upper teeth, then release with your voice.",
    examples: [
      { word: "Dog", telugu: "డాగ్", sound: "initial D" },
      { word: "Day", telugu: "డే", sound: "initial D" },
      { word: "Bed", telugu: "బెడ్", sound: "final D" },
    ],
  },
  {
    letter: "E",
    lower: "e",
    type: "vowel",
    teluguSounds: ["ఎ", "ఈ"],
    soundNotes:
      "E can be short /e/ like ఎ or long /iː/ like ఈ. Some words have a quiet final e that changes the earlier vowel.",
    mouthGuide: "For bed, keep the short ఎ relaxed. For me, smile slightly and hold ఈ.",
    examples: [
      { word: "Bed", telugu: "బెడ్", sound: "short E /e/ (ఎ)" },
      { word: "Me", telugu: "మీ", sound: "long E /iː/ (ఈ)" },
      { word: "These", telugu: "దీజ్", sound: "long E /iː/ (ఈ)" },
    ],
  },
  {
    letter: "F",
    lower: "f",
    type: "consonant",
    teluguSounds: ["ఫ్ (ఫ)"],
    soundNotes:
      "A voiceless /f/ sound; the lower lip touches the upper teeth. It is not the same as a fully released ప్.",
    mouthGuide:
      "Rest your top teeth lightly on your lower lip and blow air without using your voice.",
    examples: [
      { word: "Fan", telugu: "ఫ్యాన్", sound: "initial F" },
      { word: "Fish", telugu: "ఫిష్", sound: "initial F" },
      { word: "Leaf", telugu: "లీఫ్", sound: "final F" },
    ],
  },
  {
    letter: "G",
    lower: "g",
    type: "consonant",
    teluguSounds: ["గ్ (గ)", "జ్ (జ)"],
    soundNotes:
      "G is usually /g/ in go and /dʒ/ in gem. There are exceptions, such as get and give.",
    mouthGuide:
      "For /g/, release the back of the tongue with your voice. For /dʒ/, begin like D and release into J.",
    examples: [
      { word: "Go", telugu: "గో", sound: "hard G /g/" },
      { word: "Game", telugu: "గేమ్", sound: "hard G /g/" },
      { word: "Gem", telugu: "జెమ్", sound: "soft G /dʒ/" },
    ],
  },
  {
    letter: "H",
    lower: "h",
    type: "consonant",
    teluguSounds: ["హ్ (హ)"],
    soundNotes: "A light breath sound; it is usually softer than a strong Telugu హ.",
    mouthGuide: "Keep your mouth open and breathe out gently before the vowel.",
    examples: [
      { word: "Hat", telugu: "హ్యాట్", sound: "initial H" },
      { word: "Hen", telugu: "హెన్", sound: "initial H" },
      { word: "Home", telugu: "హోమ్", sound: "initial H" },
    ],
  },
  {
    letter: "I",
    lower: "i",
    type: "vowel",
    teluguSounds: ["ఇ", "ఐ"],
    soundNotes:
      "I is short /ɪ/ (close to ఇ) in sit, and /aɪ/ (ఐ) in time. It can make other sounds in some words.",
    mouthGuide: "For sit, make a short relaxed ఇ. For time, open and glide toward ఇ.",
    examples: [
      { word: "Sit", telugu: "సిట్", sound: "short I /ɪ/ (ఇ)" },
      { word: "Fish", telugu: "ఫిష్", sound: "short I /ɪ/ (ఇ)" },
      { word: "Time", telugu: "టైమ్", sound: "long I /aɪ/ (ఐ)" },
    ],
  },
  {
    letter: "J",
    lower: "j",
    type: "consonant",
    teluguSounds: ["జ్ (జ)"],
    soundNotes: "English J is /dʒ/, a voiced sound with a small stop and a soft release.",
    mouthGuide:
      "Place your tongue near the ridge behind the upper teeth; start with a gentle D and release into జ్.",
    examples: [
      { word: "Jam", telugu: "జామ్", sound: "initial J" },
      { word: "Jet", telugu: "జెట్", sound: "initial J" },
      { word: "Job", telugu: "జాబ్", sound: "initial J" },
    ],
  },
  {
    letter: "K",
    lower: "k",
    type: "consonant",
    teluguSounds: ["క్ (క)"],
    soundNotes: "A voiceless sound close to క్. K is silent in some words, such as know and knee.",
    mouthGuide:
      "Lift the back of your tongue, stop the air briefly, then release it without voicing.",
    examples: [
      { word: "Key", telugu: "కీ", sound: "initial K" },
      { word: "Kit", telugu: "కిట్", sound: "initial K" },
      { word: "Book", telugu: "బుక్", sound: "final K" },
    ],
  },
  {
    letter: "L",
    lower: "l",
    type: "consonant",
    teluguSounds: ["ల్ (ల)"],
    soundNotes:
      "A voiced /l/ close to ల్. English has a lighter L at the start and often a darker L at the end.",
    mouthGuide:
      "Touch the tip of your tongue just behind the upper teeth and let your voice continue.",
    examples: [
      { word: "Leg", telugu: "లెగ్", sound: "initial L" },
      { word: "Light", telugu: "లైట్", sound: "initial L" },
      { word: "Bell", telugu: "బెల్", sound: "final L" },
    ],
  },
  {
    letter: "M",
    lower: "m",
    type: "consonant",
    teluguSounds: ["మ్ (మ)"],
    soundNotes: "A voiced /m/ close to మ్.",
    mouthGuide: "Close your lips and let the sound hum through your nose.",
    examples: [
      { word: "Man", telugu: "మ్యాన్", sound: "initial M" },
      { word: "Milk", telugu: "మిల్క్", sound: "initial M" },
      { word: "Sum", telugu: "సమ్", sound: "final M" },
    ],
  },
  {
    letter: "N",
    lower: "n",
    type: "consonant",
    teluguSounds: ["న్ (న)"],
    soundNotes:
      "A voiced /n/ close to న్. In some combinations, the tongue position changes (for example, ng in sing).",
    mouthGuide:
      "Touch the tip of your tongue behind your upper teeth and let air pass through your nose.",
    examples: [
      { word: "Net", telugu: "నెట్", sound: "initial N" },
      { word: "Name", telugu: "నేమ్", sound: "initial N" },
      { word: "Sun", telugu: "సన్", sound: "final N" },
    ],
  },
  {
    letter: "O",
    lower: "o",
    type: "vowel",
    teluguSounds: ["ఆ", "ఓ"],
    soundNotes:
      "O may be /ɑː/ (near ఆ) in hot for many accents, or /oʊ/ (near ఓ) in go. Accents vary.",
    mouthGuide:
      "For hot, keep the vowel open and short. For go, round your lips and glide toward ఉ.",
    examples: [
      { word: "Hot", telugu: "హాట్", sound: "short O /ɑː/ (ఆ; accent varies)" },
      { word: "Box", telugu: "బాక్స్", sound: "short O /ɑː/ (ఆ; accent varies)" },
      { word: "Go", telugu: "గో", sound: "long O /oʊ/ (ఓ)" },
    ],
  },
  {
    letter: "P",
    lower: "p",
    type: "consonant",
    teluguSounds: ["ప్ (ప)"],
    soundNotes:
      "A voiceless /p/. English often releases a small puff of air at the beginning of a stressed word.",
    mouthGuide: "Close both lips, then release a small puff of air without using your voice.",
    examples: [
      { word: "Pen", telugu: "పెన్", sound: "initial P" },
      { word: "Pig", telugu: "పిగ్", sound: "initial P" },
      { word: "Cup", telugu: "కప్", sound: "final P" },
    ],
  },
  {
    letter: "Q",
    lower: "q",
    type: "consonant",
    teluguSounds: ["క్వ్ (క్ + వ్)"],
    soundNotes: "Q is usually followed by U and makes /kw/, not a single Telugu consonant sound.",
    mouthGuide: "Say క్ and move straight into వ్: kw.",
    examples: [
      { word: "Queen", telugu: "క్వీన్", sound: "initial Q /kw/" },
      { word: "Quick", telugu: "క్విక్", sound: "initial Q /kw/" },
      { word: "Quiz", telugu: "క్విజ్", sound: "initial Q /kw/" },
    ],
  },
  {
    letter: "R",
    lower: "r",
    type: "consonant",
    teluguSounds: ["ర్ (సుమారు)"],
    soundNotes:
      "English R differs from Telugu ర/ఱ and is usually not tapped. Many accents do not pronounce R after a vowel.",
    mouthGuide:
      "Curl or bunch the tongue slightly without touching the roof of the mouth; keep it relaxed.",
    examples: [
      { word: "Red", telugu: "రెడ్", sound: "initial R" },
      { word: "Rain", telugu: "రేన్", sound: "initial R" },
      { word: "Run", telugu: "రన్", sound: "initial R" },
    ],
  },
  {
    letter: "S",
    lower: "s",
    type: "consonant",
    teluguSounds: ["స్ (స)"],
    soundNotes:
      "A voiceless /s/ close to స్. S can also sound /z/ in some words, such as is and rose.",
    mouthGuide: "Keep your tongue close to the upper teeth and send a thin stream of air.",
    examples: [
      { word: "Sun", telugu: "సన్", sound: "initial S /s/" },
      { word: "Sit", telugu: "సిట్", sound: "initial S /s/" },
      { word: "Rose", telugu: "రోజ్", sound: "S sounds /z/" },
    ],
  },
  {
    letter: "T",
    lower: "t",
    type: "consonant",
    teluguSounds: ["ట్ (ట)", "త్ (దంత్య త్)"],
    soundNotes:
      "English T is voiceless; it can sound close to ట్ or a lighter dental త్ depending on accent. In some American speech, T changes between vowels.",
    mouthGuide: "Touch the tongue just behind the upper teeth and release a small puff of air.",
    examples: [
      { word: "Top", telugu: "టాప్", sound: "initial T" },
      { word: "Tea", telugu: "టీ", sound: "initial T" },
      { word: "Ten", telugu: "టెన్", sound: "initial T" },
    ],
  },
  {
    letter: "U",
    lower: "u",
    type: "vowel",
    teluguSounds: ["అ", "ఉ", "యూ"],
    soundNotes:
      "U can be /ʌ/ (near అ) in cup, /ʊ/ (short ఉ) in put, or /juː/ (యూ) in use. The sound depends on the word.",
    mouthGuide:
      "Keep cup short and relaxed; round your lips for put; for use begin with a small య్ glide.",
    examples: [
      { word: "Cup", telugu: "కప్", sound: "short U /ʌ/ (అ)" },
      { word: "Put", telugu: "పుట్", sound: "short U /ʊ/ (ఉ)" },
      { word: "Use", telugu: "యూజ్", sound: "long U /juː/ (యూ)" },
    ],
  },
  {
    letter: "V",
    lower: "v",
    type: "consonant",
    teluguSounds: ["వ్ (సుమారు)"],
    soundNotes:
      "English V is voiced and made with the upper teeth on the lower lip. Telugu వ may be a useful guide but is not always identical.",
    mouthGuide:
      "Touch your top teeth lightly to your lower lip and use your voice; feel a gentle buzz.",
    examples: [
      { word: "Van", telugu: "వ్యాన్", sound: "initial V" },
      { word: "Vest", telugu: "వెస్ట్", sound: "initial V" },
      { word: "Save", telugu: "సేవ్", sound: "final V" },
    ],
  },
  {
    letter: "W",
    lower: "w",
    type: "consonant",
    teluguSounds: ["వ్ / ఉయ్ (సుమారు)"],
    soundNotes:
      "English W is a lip-rounded glide /w/, not exactly Telugu వ. It is different from V.",
    mouthGuide:
      "Round your lips as for ఉ, then glide quickly into the next vowel; do not touch your teeth to your lip.",
    examples: [
      { word: "We", telugu: "వీ (సుమారు)", sound: "initial W /w/" },
      { word: "Wet", telugu: "వెట్ (సుమారు)", sound: "initial W /w/" },
      { word: "Win", telugu: "విన్ (సుమారు)", sound: "initial W /w/" },
    ],
  },
  {
    letter: "X",
    lower: "x",
    type: "consonant",
    teluguSounds: ["క్స్ (క్ + స్)"],
    soundNotes:
      "X often represents two sounds /ks/, as in box. At the start of xylophone it is /z/.",
    mouthGuide: "Join క్ and స్ smoothly for box. For xylophone, begin with a voiced జ్-like sound.",
    examples: [
      { word: "Box", telugu: "బాక్స్", sound: "final X /ks/" },
      { word: "Six", telugu: "సిక్స్", sound: "final X /ks/" },
      { word: "Xylophone", telugu: "జైలోఫోన్", sound: "initial X /z/" },
    ],
  },
  {
    letter: "Y",
    lower: "y",
    type: "consonant",
    teluguSounds: ["య్ (య)"],
    soundNotes:
      "At the start of yes, Y is a consonant /j/ close to య్. In words like happy, it can be part of a vowel sound.",
    mouthGuide:
      "Raise the middle of your tongue toward the roof of your mouth and glide into the vowel.",
    examples: [
      { word: "Yes", telugu: "యెస్", sound: "initial Y /j/" },
      { word: "Yellow", telugu: "యెల్లో", sound: "initial Y /j/" },
      { word: "Yam", telugu: "యామ్", sound: "initial Y /j/" },
    ],
  },
  {
    letter: "Z",
    lower: "z",
    type: "consonant",
    teluguSounds: ["జ్ / జ়్ (సుమారు)"],
    soundNotes:
      "English Z is voiced /z/, close to a buzzing స్; it is not exactly the Telugu జ్ sound.",
    mouthGuide: "Use the same tongue position as స్, but turn your voice on so it buzzes.",
    examples: [
      { word: "Zoo", telugu: "జూ (సుమారు)", sound: "initial Z /z/" },
      { word: "Zip", telugu: "జిప్ (సుమారు)", sound: "initial Z /z/" },
      { word: "Zero", telugu: "జీరో (సుమారు)", sound: "initial Z /z/" },
    ],
  },
];

export const TELUGU_VOWELS = [
  "అ",
  "ఆ",
  "ఇ",
  "ఈ",
  "ఉ",
  "ఊ",
  "ఋ",
  "ఎ",
  "ఏ",
  "ఐ",
  "ఒ",
  "ఓ",
  "ఔ",
  "అం",
  "అః",
];

export const TELUGU_CONSONANTS = [
  "క",
  "ఖ",
  "గ",
  "ఘ",
  "ఙ",
  "చ",
  "ఛ",
  "జ",
  "ఝ",
  "ఞ",
  "ట",
  "ఠ",
  "డ",
  "ఢ",
  "ణ",
  "త",
  "థ",
  "ద",
  "ధ",
  "న",
  "ప",
  "ఫ",
  "బ",
  "భ",
  "మ",
  "య",
  "ర",
  "ల",
  "వ",
  "శ",
  "ష",
  "స",
  "హ",
  "ళ",
  "క్ష",
  "ఱ",
];
