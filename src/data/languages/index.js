import hebrewPack from './hebrew.js';
import englishPack from './english.js';
import mandarinPack from './mandarin.js';
import hindiPack from './hindi.js';
import spanishPack from './spanish.js';
import frenchPack from './french.js';
import arabicPack from './arabic.js';
import bengaliPack from './bengali.js';
import portuguesePack from './portuguese.js';
import russianPack from './russian.js';
import japanesePack from './japanese.js';
import amharicPack from './amharic.js';

export const languagePacks = {
  [hebrewPack.id]: hebrewPack,
  [englishPack.id]: englishPack,
  [mandarinPack.id]: mandarinPack,
  [hindiPack.id]: hindiPack,
  [spanishPack.id]: spanishPack,
  [frenchPack.id]: frenchPack,
  [arabicPack.id]: arabicPack,
  [bengaliPack.id]: bengaliPack,
  [portuguesePack.id]: portuguesePack,
  [russianPack.id]: russianPack,
  [japanesePack.id]: japanesePack,
  [amharicPack.id]: amharicPack
};

export const defaultLanguageId = hebrewPack.id;
export const defaultAppLanguageId = englishPack.id;

export function getLanguageDefinition(languageId) {
  return languagePacks[languageId] ?? null;
}

/**
 * Letter River alphabets that are not complete yet. `total` is the size of the
 * full beginner inventory (null where the script has no fixed alphabet).
 * Remove a language from this map once its pack teaches the full set.
 */
const LETTER_PREVIEW_TOTALS = {
  arabic: 28,
  bengali: 50,
  english: 26,
  french: 26,
  hindi: 46,
  japanese: 46,
  mandarin: null,
  portuguese: 26,
  russian: 33,
  spanish: 27,
  amharic: 33
};

/**
 * @param {string} languageId
 * @returns {{ taught: number, total: number|null } | null} Preview info, or null if the alphabet is complete
 */
export function getLetterPreview(languageId) {
  if (!(languageId in LETTER_PREVIEW_TOTALS)) return null;
  const pack = languagePacks[languageId];
  if (!pack) return null;
  return { taught: pack.consonants?.length ?? 0, total: LETTER_PREVIEW_TOTALS[languageId] };
}
