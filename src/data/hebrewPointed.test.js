import { describe, expect, it } from 'vitest';
import { hebrewPointedById } from './hebrewPointed.js';
import { bridgeBuilderWords } from './bridgeBuilderWords.js';
import { deepScriptWords } from './deepScript/words.js';
import { getDisplayScript } from '../lib/vocabLanguageAdapter.js';

const strip = (s) => s.replace(/[\u0591-\u05C7]/g, '');
const words = [...bridgeBuilderWords, ...deepScriptWords];

describe('Hebrew vowel-pointed display forms', () => {
  it('every Hebrew vocabulary word has a pointed form', () => {
    expect(words.filter((w) => !hebrewPointedById[w.id]).map((w) => w.id)).toEqual([]);
  });

  it('pointing never changes the letters', () => {
    const bad = words.filter((w) => strip(hebrewPointedById[w.id] ?? '') !== w.hebrew);
    expect(bad.map((w) => `${w.id}: ${w.hebrew} vs ${hebrewPointedById[w.id]}`)).toEqual([]);
  });

  it('every ש carries a shin or sin dot', () => {
    const bad = Object.entries(hebrewPointedById).filter(([, p]) => /ש(?![\u05B0-\u05BC]*[\u05C1\u05C2])/.test(p));
    expect(bad).toEqual([]);
  });

  it('display uses the pointed form; other languages are unchanged', () => {
    expect(getDisplayScript({ id: 'bb-shalom', hebrew: 'שלום' })).toBe(hebrewPointedById['bb-shalom']);
    expect(getDisplayScript({ id: 'bb-es-x', nativeScript: 'hola' })).toBe('hola');
  });
});

describe('Hebrew vowel points setting', () => {
  it('shows unpointed words when the learner turns points off', async () => {
    const { showVowelPoints } = await import('../lib/vocabLanguageAdapter.js');
    localStorage.setItem('gameSettings', JSON.stringify({ showVowelPoints: false }));
    window.dispatchEvent(new Event('gameSettingsChanged'));
    expect(showVowelPoints()).toBe(false);
    expect(getDisplayScript({ id: 'bb-shalom', hebrew: 'שלום' })).toBe('שלום');
    localStorage.removeItem('gameSettings');
    window.dispatchEvent(new Event('gameSettingsChanged'));
    expect(getDisplayScript({ id: 'bb-shalom', hebrew: 'שלום' })).toBe(hebrewPointedById['bb-shalom']);
  });
});
