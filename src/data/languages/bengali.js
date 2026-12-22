const bengaliLetters = [
  { id: 'a', symbol: 'অ', name: 'অ', transliteration: 'o', pronunciation: 'aw', sound: 'ô' },
  { id: 'aa', symbol: 'আ', name: 'আ', transliteration: 'a', pronunciation: 'ah', sound: 'a' },
  { id: 'i', symbol: 'ই', name: 'ই', transliteration: 'i', pronunciation: 'ee', sound: 'i' },
  { id: 'ii', symbol: 'ঈ', name: 'ঈ', transliteration: 'i', pronunciation: 'ee', sound: 'ī' },
  { id: 'u', symbol: 'উ', name: 'উ', transliteration: 'u', pronunciation: 'oo', sound: 'u' },
  { id: 'ka', symbol: 'ক', name: 'ক', transliteration: 'ko', pronunciation: 'ko', sound: 'ko' },
  { id: 'kha', symbol: 'খ', name: 'খ', transliteration: 'kho', pronunciation: 'kho', sound: 'kho' },
  { id: 'ga', symbol: 'গ', name: 'গ', transliteration: 'go', pronunciation: 'go', sound: 'go' },
  { id: 'gha', symbol: 'ঘ', name: 'ঘ', transliteration: 'gho', pronunciation: 'gho', sound: 'gho' },
  { id: 'cha', symbol: 'চ', name: 'চ', transliteration: 'cho', pronunciation: 'cho', sound: 'co' }
];

const bengaliPracticeModes = [
  // Other practice modes return once they have their own content;
  // until then they would only repeat these letters under another name.
  {
    id: 'letters',
    label: 'Bengali Letters',
    description: 'Practice basic Bengali alphabet.',
    type: 'consonants',
    noun: 'letter'
  }
];

const bengaliIntroductions = {
  subtitleTemplate: 'চলমান {{noun}} সঠিক ঘরে রাখুন!',
  nounFallback: 'অক্ষর',
  initiallyKnownIds: ['a', 'aa', 'ka']
};

const bengaliPack = {
  id: 'bengali',
  name: 'বাংলা',
  metadata: {
    dictionaryId: 'bengali',
    fontClass: 'language-font-bengali',
    textDirection: 'ltr',
    accessibility: {
      letterDescriptionTemplate: '{{symbol}} অক্ষর উচ্চারণ {{pronunciation}}'
    }
  },
  consonants: bengaliLetters,
  vowels: {
    markers: [],
    groups: [],
    syllableBases: []
  },
  practiceModes: bengaliPracticeModes,
  introductions: bengaliIntroductions
};

export default bengaliPack;
