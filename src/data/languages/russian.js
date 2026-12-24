const russianLetters = [
  { id: 'a', symbol: 'А', name: 'A', transliteration: 'a', pronunciation: 'ah', sound: 'ah' },
  { id: 'be', symbol: 'Б', name: 'Be', transliteration: 'b', pronunciation: 'beh', sound: 'beh' },
  { id: 've', symbol: 'В', name: 'Ve', transliteration: 'v', pronunciation: 'veh', sound: 'veh' },
  { id: 'ge', symbol: 'Г', name: 'Ge', transliteration: 'g', pronunciation: 'geh', sound: 'geh' },
  { id: 'de', symbol: 'Д', name: 'De', transliteration: 'd', pronunciation: 'deh', sound: 'deh' },
  { id: 'ye', symbol: 'Е', name: 'Ye', transliteration: 'ye', pronunciation: 'yeh', sound: 'yeh' },
  { id: 'zhe', symbol: 'Ж', name: 'Zhe', transliteration: 'zh', pronunciation: 'zh', sound: 'zh' },
  { id: 'ze', symbol: 'З', name: 'Ze', transliteration: 'z', pronunciation: 'zeh', sound: 'zeh' },
  { id: 'i', symbol: 'И', name: 'I', transliteration: 'i', pronunciation: 'ee', sound: 'ee' },
  { id: 'short-i', symbol: 'Й', name: 'I kratkoye', transliteration: 'y', pronunciation: 'y', sound: 'y' }
];

const russianPracticeModes = [
  // Other practice modes return once they have their own content;
  // until then they would only repeat these letters under another name.
  {
    id: 'letters',
    label: 'Cyrillic Letters',
    description: 'Practice basic Cyrillic alphabet.',
    type: 'consonants',
    noun: 'letter'
  }
];

const russianIntroductions = {
  subtitleTemplate: 'Перетащите движущуюся {{noun}} в нужную ячейку!',
  nounFallback: 'буква',
  initiallyKnownIds: ['a', 'be', 've']
};

const russianPack = {
  id: 'russian',
  name: 'Русский',
  metadata: {
    dictionaryId: 'russian',
    fontClass: 'language-font-cyrillic',
    textDirection: 'ltr',
    accessibility: {
      letterDescriptionTemplate: 'Буква {{symbol}} читается как {{pronunciation}}'
    }
  },
  consonants: russianLetters,
  vowels: {
    markers: [],
    groups: [],
    syllableBases: []
  },
  practiceModes: russianPracticeModes,
  introductions: russianIntroductions
};

export default russianPack;
