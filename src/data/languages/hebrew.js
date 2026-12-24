export const hebrewConsonants = [
  { id: 'aleph', symbol: 'א', sound: '(A)', name: 'Aleph' },
  { id: 'bet-dagesh', symbol: 'בּ', sound: 'B', name: 'Bet' },
  { id: 'vet', symbol: 'ב', sound: 'V', name: 'Vet' },
  { id: 'gimel', symbol: 'ג', sound: 'G', name: 'Gimel' },
  { id: 'dalet', symbol: 'ד', sound: 'D', name: 'Dalet' },
  { id: 'heh', symbol: 'ה', sound: 'H', name: 'Heh' },
  { id: 'vav', symbol: 'ו', sound: 'V/o/u', name: 'Vav' },
  { id: 'zayin', symbol: 'ז', sound: 'Z', name: 'Zayin' },
  { id: 'chet', symbol: 'ח', sound: 'Ch', name: 'Chet' },
  { id: 'tet', symbol: 'ט', sound: 'T', name: 'Tet' },
  { id: 'yud', symbol: 'י', sound: 'Y', name: 'Yud' },
  { id: 'kaf-dagesh', symbol: 'כּ', sound: 'K', name: 'Kaf' },
  { id: 'chaf', symbol: 'כ', sound: 'Ch', name: 'Chaf' },
  { id: 'final-chaf', symbol: 'ך', sound: 'Ch', name: 'Final Chaf' },
  { id: 'lamed', symbol: 'ל', sound: 'L', name: 'Lamed' },
  { id: 'mem', symbol: 'מ', sound: 'M', name: 'Mem' },
  { id: 'final-mem', symbol: 'ם', sound: 'M', name: 'Final Mem' },
  { id: 'nun', symbol: 'נ', sound: 'N', name: 'Nun' },
  { id: 'final-nun', symbol: 'ן', sound: 'N', name: 'Final Nun' },
  { id: 'samekh', symbol: 'ס', sound: 'S', name: 'Samekh' },
  { id: 'ayin', symbol: 'ע', sound: '(Ah)', name: 'Ayin' },
  { id: 'pei-dagesh', symbol: 'פּ', sound: 'P', name: 'Pei' },
  { id: 'fei', symbol: 'פ', sound: 'F', name: 'Fei' },
  { id: 'final-fei', symbol: 'ף', sound: 'F', name: 'Final Fei' },
  { id: 'tzadi', symbol: 'צ', sound: 'Tz', name: 'Tzadi' },
  { id: 'final-tzadi', symbol: 'ץ', sound: 'Tz', name: 'Final Tzadi' },
  { id: 'kuf', symbol: 'ק', sound: 'K', name: 'Kuf' },
  { id: 'resh', symbol: 'ר', sound: 'R', name: 'Resh' },
  { id: 'shin', symbol: 'שׁ', sound: 'Sh', name: 'Shin' },
  { id: 'sin', symbol: 'שׂ', sound: 'S', name: 'Sin' },
  { id: 'tav', symbol: 'ת', sound: 'T', name: 'Tav' }
];

export const hebrewVowelMarkers = [
  { id: 'patach', name: 'Patach', mark: '\u05B7', soundSuffix: 'a' },
  { id: 'holam', name: 'Holam', mark: '\u05B9', soundSuffix: 'o' },
  { id: 'segol', name: 'Segol', mark: '\u05B6', soundSuffix: 'e' },
  { id: 'hirik', name: 'Hirik', mark: '\u05B4', soundSuffix: 'i' },
  // Kamatz and tsere sound the same as patach and segol in modern Hebrew,
  // so they share those sound boxes; learners still need to recognise them.
  { id: 'kamatz', name: 'Kamatz', mark: '\u05B8', soundSuffix: 'a' },
  { id: 'tsere', name: 'Tsere', mark: '\u05B5', soundSuffix: 'e' },
  { id: 'kubutz', name: 'Kubutz', mark: '\u05BB', soundSuffix: 'u' },
  // Shva is a short "e" or silent depending on position.
  { id: 'shva', name: 'Shva', mark: '\u05B0', soundSuffix: '(e)' },
  // Vowels written with a letter (vav or yud) after the consonant
  { id: 'shuruk', name: 'Shuruk', mark: '\u05D5\u05BC', soundSuffix: 'u', fullLetter: true },
  { id: 'holam-male', name: 'Holam Male', mark: '\u05D5\u05B9', soundSuffix: 'o', fullLetter: true },
  { id: 'hirik-male', name: 'Hirik Male', mark: '\u05B4\u05D9', soundSuffix: 'i', fullLetter: true }
];

export const hebrewVowelGroups = [
  { id: 'vowels1', markerIds: ['patach', 'holam'] },
  { id: 'vowels2', markerIds: ['segol', 'hirik'] },
  { id: 'vowels3', markerIds: ['kamatz', 'tsere', 'kubutz'] },
  { id: 'vowels4', markerIds: ['shva', 'shuruk', 'holam-male', 'hirik-male'] }
];

export const hebrewSyllableBases = [
  { id: 'vet-base', symbol: 'ב', name: 'Vet', baseSound: 'V' },
  { id: 'gimel-base', symbol: 'ג', name: 'Gimel', baseSound: 'G' },
  { id: 'dalet-base', symbol: 'ד', name: 'Dalet', baseSound: 'D' },
  { id: 'heh-base', symbol: 'ה', name: 'Heh', baseSound: 'H' },
  { id: 'vav-base', symbol: 'ו', name: 'Vav', baseSound: 'V' },
  { id: 'zayin-base', symbol: 'ז', name: 'Zayin', baseSound: 'Z' },
  { id: 'chet-base', symbol: 'ח', name: 'Chet', baseSound: 'Ch' },
  { id: 'tet-base', symbol: 'ט', name: 'Tet', baseSound: 'T' },
  { id: 'yud-base', symbol: 'י', name: 'Yud', baseSound: 'Y' },
  { id: 'chaf-base', symbol: 'כ', name: 'Chaf', baseSound: 'Ch' },
  { id: 'lamed-base', symbol: 'ל', name: 'Lamed', baseSound: 'L' },
  { id: 'mem-base', symbol: 'מ', name: 'Mem', baseSound: 'M' },
  { id: 'nun-base', symbol: 'נ', name: 'Nun', baseSound: 'N' },
  { id: 'samekh-base', symbol: 'ס', name: 'Samekh', baseSound: 'S' },
  { id: 'fei-base', symbol: 'פ', name: 'Fei', baseSound: 'F' },
  { id: 'tzadi-base', symbol: 'צ', name: 'Tzadi', baseSound: 'Tz' },
  { id: 'kuf-base', symbol: 'ק', name: 'Kuf', baseSound: 'K' },
  { id: 'resh-base', symbol: 'ר', name: 'Resh', baseSound: 'R' },
  { id: 'shin-base', symbol: 'שׁ', name: 'Shin', baseSound: 'Sh' },
  { id: 'tav-base', symbol: 'ת', name: 'Tav', baseSound: 'T' }
];

// Basic consonants (excluding final forms) for the consonants-basic mode
export const hebrewBasicConsonants = hebrewConsonants.filter(
  (item) => !item.id.startsWith('final-')
);

// Final forms only for the final-forms mode
export const hebrewFinalForms = hebrewConsonants.filter(
  (item) => item.id.startsWith('final-')
);

function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Niqqud with a random carrier letter (using hebrewSyllableBases as the pool)
// Vav and yud are not used as carriers for the vowels that are themselves
// written with a vav or yud (וּ, וֹ, ִי), which would look doubled.
const fullLetterCarriers = hebrewSyllableBases.filter((b) => b.id !== 'vav-base' && b.id !== 'yud-base');

export const hebrewNiqqudWithCarrier = hebrewVowelMarkers.map((marker) => {
  const base = randomFrom(marker.fullLetter ? fullLetterCarriers : hebrewSyllableBases);

  return {
    id: `carrier-${base.id}-${marker.id}`,
    symbol: `${base.symbol}${marker.mark}`,         // e.g. ג + ַ
    sound: `${base.baseSound}${marker.soundSuffix}`,// e.g. G + a → "Ga"
    name: `${base.name} + ${marker.name}`,          // e.g. "Gimel + Patach"
    type: 'vowel',
    markerId: marker.id,
    baseId: base.id
  };
});

export const hebrewPracticeModes = [
  {
    id: 'consonants-basic',
    label: 'Consonants',
    description: 'Practice א–ת without niqqud or final forms.',
    type: 'consonants-basic',
    noun: 'letter'
  },
  {
    id: 'niqqud',
    label: 'Vowels (Niqqud)',
    description: 'Practice all the basic vowel marks on a carrier letter.',
    type: 'niqqud',
    noun: 'vowel'
  },
  {
    id: 'final-forms',
    label: 'Final Forms',
    description: 'Practice final letter forms: ך, ם, ן, ף, ץ',
    type: 'final-forms',
    noun: 'letter'
  }
];

export const hebrewIntroductions = {
  subtitleTemplate: 'Drag the moving {{noun}} to the correct box!',
  nounFallback: 'item',
  initiallyKnownIds: ['aleph', 'bet-dagesh', 'lamed']
};

const hebrewPack = {
  id: 'hebrew',
  name: 'עברית',
  metadata: {
    dictionaryId: 'hebrew',
    fontClass: 'language-font-hebrew',
    textDirection: 'rtl',
    accessibility: {
      letterDescriptionTemplate: 'האות {{symbol}} נהגית {{pronunciation}}'
    }
  },
  consonants: hebrewConsonants,
  basicConsonants: hebrewBasicConsonants,
  finalForms: hebrewFinalForms,
  niqqudWithCarrier: hebrewNiqqudWithCarrier,
  vowels: {
    markers: hebrewVowelMarkers,
    groups: hebrewVowelGroups,
    syllableBases: hebrewSyllableBases
  },
  practiceModes: hebrewPracticeModes,
  introductions: hebrewIntroductions
};

export default hebrewPack;
