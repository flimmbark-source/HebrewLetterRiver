const amharicLetters = [
  { id: 'ha', symbol: 'ሀ', name: 'Ha', transliteration: 'he', pronunciation: 'ha', sound: 'ha' },
  { id: 'le', symbol: 'ለ', name: 'Le', transliteration: 'le', pronunciation: 'le', sound: 'le' },
  { id: 'he', symbol: 'ሐ', name: 'He', transliteration: 'he', pronunciation: 'he', sound: 'he' },
  { id: 'me', symbol: 'መ', name: 'Me', transliteration: 'me', pronunciation: 'me', sound: 'me' },
  { id: 'se', symbol: 'ሰ', name: 'Se', transliteration: 'se', pronunciation: 'se', sound: 'se' },
  { id: 're', symbol: 'ረ', name: 'Re', transliteration: 're', pronunciation: 're', sound: 're' },
  { id: 'sa', symbol: 'ሠ', name: 'Sa', transliteration: 'se', pronunciation: 'sa', sound: 'sa' },
  { id: 'sha', symbol: 'ሸ', name: 'Sha', transliteration: 'she', pronunciation: 'sha', sound: 'sha' },
  { id: 'qe', symbol: 'ቀ', name: 'Qe', transliteration: 'qe', pronunciation: 'qe', sound: 'qe' },
  { id: 'be', symbol: 'በ', name: 'Be', transliteration: 'be', pronunciation: 'be', sound: 'be' },
  { id: 've', symbol: 'ቨ', name: 'Ve', transliteration: 've', pronunciation: 've', sound: 've' },
  { id: 'te', symbol: 'ተ', name: 'Te', transliteration: 'te', pronunciation: 'te', sound: 'te' },
  { id: 'che', symbol: 'ቸ', name: 'Che', transliteration: 'che', pronunciation: 'che', sound: 'che' },
  { id: 'ne', symbol: 'ነ', name: 'Ne', transliteration: 'ne', pronunciation: 'ne', sound: 'ne' },
  { id: 'nye', symbol: 'ኘ', name: 'Nye', transliteration: 'nye', pronunciation: 'nye', sound: 'nye' },
  { id: 'a', symbol: 'አ', name: 'A', transliteration: 'a', pronunciation: 'a', sound: 'a' },
  { id: 'ke', symbol: 'ከ', name: 'Ke', transliteration: 'ke', pronunciation: 'ke', sound: 'ke' },
  { id: 'we', symbol: 'ወ', name: 'We', transliteration: 'we', pronunciation: 'we', sound: 'we' },
  { id: 'ze', symbol: 'ዘ', name: 'Ze', transliteration: 'ze', pronunciation: 'ze', sound: 'ze' },
  { id: 'zhe', symbol: 'ዠ', name: 'Zhe', transliteration: 'zhe', pronunciation: 'zhe', sound: 'zhe' },
  { id: 'ye', symbol: 'የ', name: 'Ye', transliteration: 'ye', pronunciation: 'ye', sound: 'ye' },
  { id: 'de', symbol: 'ደ', name: 'De', transliteration: 'de', pronunciation: 'de', sound: 'de' },
  { id: 'je', symbol: 'ጀ', name: 'Je', transliteration: 'je', pronunciation: 'je', sound: 'je' },
  { id: 'ge', symbol: 'ገ', name: 'Ge', transliteration: 'ge', pronunciation: 'ge', sound: 'ge' },
  { id: 'te2', symbol: 'ጠ', name: 'Ṭe', transliteration: "t'e", pronunciation: 't\'e', sound: 't\'e' },
  { id: 'pe', symbol: 'ፐ', name: 'Pe', transliteration: 'pe', pronunciation: 'pe', sound: 'pe' },
  { id: 'tse', symbol: 'ጸ', name: 'Tse', transliteration: 'tse', pronunciation: 'tse', sound: 'tse' },
  { id: 'fe', symbol: 'ፈ', name: 'Fe', transliteration: 'fe', pronunciation: 'fe', sound: 'fe' }
];

const amharicPracticeModes = [
  // Other practice modes return once they have their own content;
  // until then they would only repeat these letters under another name.
  {
    id: 'letters',
    label: 'Amharic Letters',
    description: 'Practice basic Ge\'ez alphabet (Fidel).',
    type: 'consonants',
    noun: 'letter'
  }
];

const amharicIntroductions = {
  subtitleTemplate: 'የሚንቀሳቀሰውን {{noun}} ወደ ትክክለኛው ሳጥን ይጎትቱ!',
  nounFallback: 'ፊደል',
  initiallyKnownIds: ['a', 'be', 'me']
};

const amharicPack = {
  id: 'amharic',
  name: 'አማርኛ',
  metadata: {
    dictionaryId: 'amharic',
    fontClass: 'language-font-ethiopic',
    textDirection: 'ltr',
    accessibility: {
      letterDescriptionTemplate: 'ፊደል {{symbol}} {{pronunciation}} ይነበባል'
    }
  },
  consonants: amharicLetters,
  vowels: {
    markers: [],
    groups: [],
    syllableBases: []
  },
  practiceModes: amharicPracticeModes,
  introductions: amharicIntroductions
};

export default amharicPack;
