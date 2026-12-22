const mandarinCharacters = [
  { id: 'ni3', symbol: '你', name: 'you', transliteration: 'nǐ', pronunciation: 'nee', sound: 'nǐ' },
  { id: 'hao3', symbol: '好', name: 'good', transliteration: 'hǎo', pronunciation: 'how', sound: 'hǎo' },
  { id: 'xue2', symbol: '学', name: 'study', transliteration: 'xué', pronunciation: 'shweh', sound: 'xué' },
  { id: 'sheng1', symbol: '生', name: 'life / be born', transliteration: 'shēng', pronunciation: 'shung', sound: 'shēng' },
  { id: 'shui3', symbol: '水', name: 'water', transliteration: 'shuǐ', pronunciation: 'shway', sound: 'shuǐ' },
  { id: 'huo3', symbol: '火', name: 'fire', transliteration: 'huǒ', pronunciation: 'hwo', sound: 'huǒ' },
  { id: 'shan1', symbol: '山', name: 'mountain', transliteration: 'shān', pronunciation: 'shahn', sound: 'shān' },
  { id: 'tian2', symbol: '田', name: 'field', transliteration: 'tián', pronunciation: 'tyen', sound: 'tián' },
  { id: 'ri4', symbol: '日', name: 'sun / day', transliteration: 'rì', pronunciation: 'rr', sound: 'rì' },
  { id: 'yue4', symbol: '月', name: 'moon / month', transliteration: 'yuè', pronunciation: 'yweh', sound: 'yuè' }
];

const mandarinPracticeModes = [
  // Other practice modes return once they have their own content;
  // until then they would only repeat these letters under another name.
  {
    id: 'characters',
    label: 'Basic Characters',
    description: 'Learn essential Chinese characters.',
    type: 'consonants',
    noun: 'character'
  }
];

const mandarinIntroductions = {
  subtitleTemplate: '把移动的{{noun}}拖到正确的方框！',
  nounFallback: '字',
  initiallyKnownIds: ['ni3', 'hao3', 'xue2']
};

const mandarinPack = {
  id: 'mandarin',
  name: '普通话 中文',
  metadata: {
    dictionaryId: 'mandarin',
    fontClass: 'language-font-han',
    textDirection: 'ltr',
    accessibility: {
      letterDescriptionTemplate: '汉字 {{symbol}} 读作 {{pronunciation}}'
    }
  },
  consonants: mandarinCharacters,
  vowels: {
    markers: [],
    groups: [],
    syllableBases: []
  },
  practiceModes: mandarinPracticeModes,
  introductions: mandarinIntroductions
};

export default mandarinPack;
