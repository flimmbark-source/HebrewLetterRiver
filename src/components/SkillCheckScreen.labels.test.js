import { describe, expect, it } from 'vitest';
import { getItemLabel } from './SkillCheckScreen.jsx';
import { languagePacks } from '../data/languages/index.js';

describe('Skill check letter labels', () => {
  it.each(Object.keys(languagePacks))('never makes the answer identical to the prompt glyph (%s)', (id) => {
    for (const item of languagePacks[id].consonants ?? []) {
      expect(getItemLabel(item).toLowerCase()).not.toBe(String(item.symbol).toLowerCase());
    }
  });

  it('uses the romanization for kana', () => {
    expect(getItemLabel({ id: 'ka', symbol: 'か', name: 'か', transliteration: 'ka' })).toBe('ka');
  });
});
