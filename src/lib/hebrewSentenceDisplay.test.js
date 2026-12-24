import { describe, expect, it } from 'vitest';
import { pointedSlice } from './hebrewSentenceDisplay.js';

describe('pointedSlice', () => {
  const plain = 'שלום, אני דני.';
  const pointed = 'שָׁלוֹם, אֲנִי דָּנִי.';
  it('maps unpointed offsets onto the pointed text', () => {
    expect(pointedSlice(plain, pointed, 0, 4)).toBe('שָׁלוֹם');
    expect(pointedSlice(plain, pointed, 4, 6)).toBe(', ');
    expect(pointedSlice(plain, pointed, 6, 9)).toBe('אֲנִי');
    expect(pointedSlice(plain, pointed, 13, 14)).toBe('.');
  });
  it('falls back to the plain text when the pointed form does not match', () => {
    expect(pointedSlice(plain, 'xyz', 0, 4)).toBe('שלום');
  });
});

describe('pointed sentence bank', () => {
  it('covers every Hebrew sentence and never changes its letters', async () => {
    const { allSentences } = await import('../data/sentences/index.ts');
    const { hebrewPointedSentences } = await import('../data/hebrewPointedSentences.js');
    const strip = (s) => s.replace(/[\u0591-\u05C7]/g, '');
    const missing = allSentences.filter((s) => !hebrewPointedSentences[s.hebrew]).map((s) => s.id);
    expect(missing).toEqual([]);
    const bad = Object.entries(hebrewPointedSentences).filter(([k, v]) => strip(v) !== k);
    expect(bad).toEqual([]);
  });
});

describe('pointed reading words', () => {
  it('covers every Hebrew reading-text word without changing letters', async () => {
    const { hebrewReadingTexts } = await import('../data/readingTexts.js');
    const { hebrewPointedReadingWords } = await import('../data/hebrewPointedReading.js');
    const strip = (s) => s.replace(/[\u0591-\u05C7]/g, '');
    const words = hebrewReadingTexts.flatMap((t) => (t.tokens || []).filter((x) => x.type === 'word').map((x) => x.text));
    expect(words.filter((w) => !hebrewPointedReadingWords[w])).toEqual([]);
    expect(Object.entries(hebrewPointedReadingWords).filter(([k, v]) => strip(v) !== k)).toEqual([]);
  });
});
