import { hebrewPointedSentences } from '../data/hebrewPointedSentences.js';
import { hebrewPointedReadingWords } from '../data/hebrewPointedReading.js';
import { showVowelPoints } from './vocabLanguageAdapter.js';

const MARK = /[\u0591-\u05C7]/;

/** Pointed form of a whole sentence for display (unpointed if none or setting off). */
export function getDisplaySentence(text) {
  if (!text || !showVowelPoints()) return text;
  return hebrewPointedSentences[text] || text;
}

/**
 * Slice of the pointed text that corresponds to unpointed[start, end).
 * Marks that follow the last base character of the slice stay with it.
 */
export function pointedSlice(unpointed, pointed, start, end) {
  if (!pointed || pointed === unpointed) return unpointed.slice(start, end);
  // index in pointed where each unpointed character begins
  const begin = [];
  let u = 0;
  for (let p = 0; p < pointed.length; p++) {
    if (MARK.test(pointed[p])) continue;
    begin[u++] = p;
  }
  begin[u] = pointed.length;
  if (u !== unpointed.length) return unpointed.slice(start, end);
  return pointed.slice(begin[start], begin[Math.min(end, unpointed.length)]);
}

/** Display slice of a sentence (pointed when available and enabled). */
export function displaySlice(text, start, end) {
  return pointedSlice(text, getDisplaySentence(text), start, end);
}

/** Pointed form of a single reading-text word (unchanged if none or setting off). */
export function getDisplayWord(text) {
  if (!text || !showVowelPoints()) return text;
  return hebrewPointedReadingWords[text] || text;
}
