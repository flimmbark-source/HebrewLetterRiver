/**
 * Romanization conventions (see docs/content-audit/ROMANIZATION.md).
 * These guard against mixed systems creeping back in when content is added.
 */
import { describe, expect, it } from 'vitest';
import * as zhLex from './readingTexts/cafeTalk/lexicon/mandarin.js';
import * as ruLex from './readingTexts/cafeTalk/lexicon/russian.js';
import * as jaLex from './readingTexts/cafeTalk/lexicon/japanese.js';
import * as heLex from './readingTexts/cafeTalk/lexicon/hebrew.js';
import { bridgeBuilderWords as heBridge } from './bridgeBuilderWords.js';
import { deepScriptWords as heDeep } from './deepScript/words.js';
import { bridgeBuilderWordsJapanese } from './bridgeBuilder/words/japanese.js';
import { deepScriptWordsJapanese } from './deepScript/words/japanese.js';
import { bridgeBuilderWordsRussian } from './bridgeBuilder/words/russian.js';
import { deepScriptWordsRussian } from './deepScript/words/russian.js';
import { languagePacks } from './languages/index.js';

const TONE = /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/;

// One rule set for Russian: kh, ts, ' for ь, ye at word start / after a vowel.
const RU = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: "'", э: 'e', ю: 'yu', я: 'ya', ё: 'yo' };
const RU_VOWELS = 'аеёиоуыэюяьъй';
function romanizeRussian(text) {
  let out = '';
  let prev = '';
  for (const ch of text) {
    const lo = ch.toLowerCase();
    let t;
    if (lo === 'е') t = !prev || RU_VOWELS.includes(prev) || !/\p{L}/u.test(prev) ? 'ye' : 'e';
    else t = RU[lo] ?? ch;
    out += ch !== lo && t ? t[0].toUpperCase() + t.slice(1) : t;
    prev = lo;
  }
  return out;
}

describe('Romanization conventions', () => {
  it('Mandarin pinyin always carries tone marks', () => {
    const toneless = Object.entries(zhLex.cafeTalkTransliterations).filter(([, v]) => !TONE.test(v));
    expect(toneless).toEqual([]);
  });

  it('Russian romanization follows one rule set', () => {
    const pairs = [
      ...Object.keys(ruLex.cafeTalkTransliterations).map((k) => [ruLex.cafeTalkLexicon[k], ruLex.cafeTalkTransliterations[k]]),
      ...[...bridgeBuilderWordsRussian, ...deepScriptWordsRussian].map((w) => [w.nativeScript, w.transliteration])
    ];
    const wrong = pairs.filter(([native, roman]) => romanizeRussian(native) !== roman);
    expect(wrong).toEqual([]);
  });

  it('Japanese uses Hepburn, not Kunrei (shi/chi/tsu/fu/ji)', () => {
    const romans = [
      ...Object.values(jaLex.cafeTalkTransliterations),
      ...[...bridgeBuilderWordsJapanese, ...deepScriptWordsJapanese].map((w) => w.transliteration)
    ];
    const kunrei = romans.filter((r) => /(^|[^cs])(si|ti|tu|hu|zi)|[stz]y[aou]/.test(r.replace(/shi|chi|tsu|fu|ji/g, '')));
    expect(kunrei).toEqual([]);
  });

  it('Hebrew: tz for צ; silent final ה is -a after a, -eh after e', () => {
    const pairs = [
      ...Object.keys(heLex.cafeTalkTransliterations).map((k) => [heLex.cafeTalkLexicon[k], heLex.cafeTalkTransliterations[k]]),
      ...[...heBridge, ...heDeep].map((w) => [w.hebrew, w.transliteration])
    ];
    const ts = pairs.filter(([n, r]) => /[צץ]/.test(n) && /ts/.test(r));
    const EXCEPTIONS = new Set(['torah', 'menorah']);
    const lastWord = (s) => s.trim().split(/\s+/).pop();
    const finalHeh = pairs.filter(([n]) => /ה$/.test(lastWord(n)) && lastWord(n).length > 1);
    const ah = finalHeh.filter(([, r]) => /ah$/.test(lastWord(r)) && !EXCEPTIONS.has(r));
    const bareE = finalHeh.filter(([, r]) => /[^aeiou]e$/.test(lastWord(r)));
    expect(ts).toEqual([]);
    expect(ah).toEqual([]);
    expect(bareE).toEqual([]);
  });

  it('letter packs use the same plain scheme as the word lists (no scholarly symbols)', () => {
    for (const id of ['arabic', 'hindi', 'bengali', 'amharic']) {
      const scholarly = languagePacks[id].consonants.filter((l) => /[āīūäôšžčǧñśʾʼ]/.test(l.transliteration ?? ''));
      expect(scholarly.map((l) => l.symbol), id).toEqual([]);
    }
  });
});
