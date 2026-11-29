export interface AlphabetLetter {
  letter: string;
  lower: string;
  isVowel: boolean;
  word: string;
  teluguWord: string;
  pronunciation: string;
  sentence: string;
  sentenceTelugu: string;
}

export const ALPHABET_DATA: AlphabetLetter[] = [
  { letter: "A", lower: "a", isVowel: true, word: "Apple", teluguWord: "ఆపిల్", pronunciation: "ఆ-పిల్ (A-pul)", sentence: "I eat an apple every day.", sentenceTelugu: "నేను ప్రతిరోజూ ఒక ఆపిల్ తింటాను." },
  { letter: "B", lower: "b", isVowel: false, word: "Ball", teluguWord: "బంతి", pronunciation: "బాల్ (Bawl)", sentence: "The boy plays with a ball.", sentenceTelugu: "అబ్బాయి బంతితో ఆడుతున్నాడు." },
  { letter: "C", lower: "c", isVowel: false, word: "Cat", teluguWord: "పిల్లి", pronunciation: "క్యాట్ (Kat)", sentence: "The cat drinks milk.", sentenceTelugu: "పిల్లి పాలు తాగుతుంది." },
  { letter: "D", lower: "d", isVowel: false, word: "Dog", teluguWord: "కుక్క", pronunciation: "డాగ్ (Dog)", sentence: "Our dog is very friendly.", sentenceTelugu: "మా కుక్క చాలా స్నేహపూర్వకంగా ఉంటుంది." },
  { letter: "E", lower: "e", isVowel: true, word: "Egg", teluguWord: "గుడ్డు", pronunciation: "ఎగ్ (Eg)", sentence: "She eats a boiled egg.", sentenceTelugu: "ఆమె ఉడికించిన గుడ్డు తింటుంది." },
  { letter: "F", lower: "f", isVowel: false, word: "Fish", teluguWord: "చేప", pronunciation: "ఫిష్ (Fish)", sentence: "A fish swims in water.", sentenceTelugu: "చేప నీటిలో ఈదుతుంది." },
  { letter: "G", lower: "g", isVowel: false, word: "Girl", teluguWord: "అమ్మాయి", pronunciation: "గర్ల్ (Gurl)", sentence: "The girl reads a book.", sentenceTelugu: "అమ్మాయి పుస్తకం చదువుతోంది." },
  { letter: "H", lower: "h", isVowel: false, word: "House", teluguWord: "ఇల్లు", pronunciation: "హౌస్ (Hous)", sentence: "We live in a clean house.", sentenceTelugu: "మేము శుభ్రమైన ఇంట్లో నివసిస్తున్నాము." },
  { letter: "I", lower: "i", isVowel: true, word: "Ink", teluguWord: "సిరా", pronunciation: "ఇంక్ (Ink)", sentence: "This pen has blue ink.", sentenceTelugu: "ఈ పెన్నులో నీలం సిరా ఉంది." },
  { letter: "J", lower: "j", isVowel: false, word: "Jug", teluguWord: "జగ్గు / కూజా", pronunciation: "జగ్ (Jug)", sentence: "The jug is full of water.", sentenceTelugu: "జగ్గు నిండా నీళ్ళు ఉన్నాయి." },
  { letter: "K", lower: "k", isVowel: false, word: "Kite", teluguWord: "గాలిపటం", pronunciation: "కైట్ (Kyt)", sentence: "The kite flies in the sky.", sentenceTelugu: "గాలిపటం ఆకాశంలో ఎగురుతుంది." },
  { letter: "L", lower: "l", isVowel: false, word: "Lamp", teluguWord: "దీపం", pronunciation: "ల్యాంప్ (Lamp)", sentence: "Please turn on the lamp.", sentenceTelugu: "దయచేసి దీపం వెలిగించండి." },
  { letter: "M", lower: "m", isVowel: false, word: "Mango", teluguWord: "మామిడి పండు", pronunciation: "మ్యాంగో (Mang-go)", sentence: "Mango is a sweet fruit.", sentenceTelugu: "మామిడి తీపి పండు." },
  { letter: "N", lower: "n", isVowel: false, word: "Nest", teluguWord: "పక్షి గూడు", pronunciation: "నెస్ట్ (Nest)", sentence: "The bird sits in its nest.", sentenceTelugu: "పక్షి తన గూటిలో కూర్చుంది." },
  { letter: "O", lower: "o", isVowel: true, word: "Orange", teluguWord: "నారింజ", pronunciation: "ఆరెంజ్ (Or-inj)", sentence: "I like fresh orange juice.", sentenceTelugu: "నాకు తాజా నారింజ రసం ఇష్టం." },
  { letter: "P", lower: "p", isVowel: false, word: "Pen", teluguWord: "పెన్ను", pronunciation: "పెన్ (Pen)", sentence: "I write with a black pen.", sentenceTelugu: "నేను నల్ల పెన్నుతో రాస్తాను." },
  { letter: "Q", lower: "q", isVowel: false, word: "Queen", teluguWord: "రాణి", pronunciation: "క్వీన్ (Kween)", sentence: "The queen wears a crown.", sentenceTelugu: "రాణి కిరీటం ధరించింది." },
  { letter: "R", lower: "r", isVowel: false, word: "Rain", teluguWord: "వర్షం", pronunciation: "రెయిన్ (Rayn)", sentence: "The rain cools the earth.", sentenceTelugu: "వర్షం భూమిని చల్లబరుస్తుంది." },
  { letter: "S", lower: "s", isVowel: false, word: "Sun", teluguWord: "సూర్యుడు", pronunciation: "సన్ (Sun)", sentence: "The sun rises in the east.", sentenceTelugu: "సూర్యుడు తూర్పున ఉదయిస్తాడు." },
  { letter: "T", lower: "t", isVowel: false, word: "Tree", teluguWord: "చెట్టు", pronunciation: "ట్రీ (Tree)", sentence: "The tree gives us shade.", sentenceTelugu: "చెట్టు మనకు నీడనిస్తుంది." },
  { letter: "U", lower: "u", isVowel: true, word: "Umbrella", teluguWord: "గొడుగు", pronunciation: "అంబ్రెల్లా (Um-brel-la)", sentence: "Take an umbrella in the rain.", sentenceTelugu: "వర్షంలో గొడుగు తీసుకెళ్ళండి." },
  { letter: "V", lower: "v", isVowel: false, word: "Van", teluguWord: "వ్యాన్", pronunciation: "వ్యాన్ (Van)", sentence: "The school van comes at eight.", sentenceTelugu: "స్కూల్ వ్యాన్ ఎనిమిది గంటలకు వస్తుంది." },
  { letter: "W", lower: "w", isVowel: false, word: "Water", teluguWord: "నీరు", pronunciation: "వాటర్ (Waw-ter)", sentence: "Drink clean water every day.", sentenceTelugu: "ప్రతిరోజూ శుభ్రమైన నీరు తాగండి." },
  { letter: "X", lower: "x", isVowel: false, word: "Xylophone", teluguWord: "జైలోఫోన్", pronunciation: "జై-లో-ఫోన్ (Zy-lo-fone)", sentence: "The child plays the xylophone.", sentenceTelugu: "పిల్లవాడు జైలోఫోన్ వాయిస్తున్నాడు." },
  { letter: "Y", lower: "y", isVowel: false, word: "Yellow", teluguWord: "పసుపు రంగు", pronunciation: "యెల్లో (Yel-oh)", sentence: "The banana is yellow.", sentenceTelugu: "అరటిపండు పసుపు రంగులో ఉంది." },
  { letter: "Z", lower: "z", isVowel: false, word: "Zebra", teluguWord: "జీబ్రా", pronunciation: "జీ-బ్రా (Zee-bra)", sentence: "A zebra has black and white stripes.", sentenceTelugu: "జీబ్రాకు నలుపు మరియు తెలుపు చారలు ఉంటాయి." },
];