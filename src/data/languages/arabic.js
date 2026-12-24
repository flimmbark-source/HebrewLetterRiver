const arabicLetters = [
  { id: 'alif', symbol: 'ا', name: 'Alif', transliteration: 'alif', pronunciation: 'a', sound: 'a' },
  { id: 'ba', symbol: 'ب', name: 'Ba', transliteration: "baa'", pronunciation: 'ba', sound: 'ba' },
  { id: 'ta', symbol: 'ت', name: 'Ta', transliteration: "taa'", pronunciation: 'ta', sound: 'ta' },
  { id: 'tha', symbol: 'ث', name: 'Tha', transliteration: "thaa'", pronunciation: 'tha', sound: 'tha' },
  { id: 'jeem', symbol: 'ج', name: 'Jeem', transliteration: 'jiim', pronunciation: 'jeem', sound: 'jeem' },
  { id: 'ha', symbol: 'ح', name: 'Ha', transliteration: "ḥaa'", pronunciation: 'ḥa', sound: 'ḥa' },
  { id: 'kha', symbol: 'خ', name: 'Kha', transliteration: "khaa'", pronunciation: 'kha', sound: 'kha' },
  { id: 'dal', symbol: 'د', name: 'Dal', transliteration: 'daal', pronunciation: 'dal', sound: 'dal' },
  { id: 'dhal', symbol: 'ذ', name: 'Dhal', transliteration: 'dhaal', pronunciation: 'dhal', sound: 'dhal' },
  { id: 'ra', symbol: 'ر', name: 'Ra', transliteration: "raa'", pronunciation: 'ra', sound: 'ra' }
];

const arabicPracticeModes = [
  // Other practice modes return once they have their own content;
  // until then they would only repeat these letters under another name.
  {
    id: 'letters',
    label: 'Arabic Letters',
    description: 'Practice basic Arabic alphabet.',
    type: 'consonants',
    noun: 'letter'
  }
];

const arabicIntroductions = {
  subtitleTemplate: 'اسحب {{noun}} المتحرك إلى المربع الصحيح!',
  nounFallback: 'حرف',
  initiallyKnownIds: ['alif', 'ba', 'ta']
};

const arabicPack = {
  id: 'arabic',
  name: 'اللغة العربية الفصحى',
  metadata: {
    dictionaryId: 'arabic',
    fontClass: 'language-font-arabic',
    textDirection: 'rtl',
    accessibility: {
      letterDescriptionTemplate: 'الحرف {{symbol}} يلفظ {{pronunciation}}'
    }
  },
  consonants: arabicLetters,
  vowels: {
    markers: [],
    groups: [],
    syllableBases: []
  },
  practiceModes: arabicPracticeModes,
  introductions: arabicIntroductions
};

export default arabicPack;
