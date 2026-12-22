import { describe, expect, it } from 'vitest';
import { getReadingTextsForLanguage, isCafeTalkAvailable, CAFE_TALK_PENDING_TRANSLATION } from './index.js';
import { cafeTalkLexicon as hindiLexicon } from './cafeTalk/lexicon/hindi.js';

describe('Cafe Talk availability', () => {
  it.each([...CAFE_TALK_PENDING_TRANSLATION])('withholds untranslated Cafe Talk for %s', (language) => {
    expect(isCafeTalkAvailable(language)).toBe(false);
    const cafeTexts = getReadingTextsForLanguage(language).filter((t) => t.sectionId !== 'starter' && t.sectionId !== 'modules');
    expect(cafeTexts).toHaveLength(0);
  });

  it.each(['hebrew', 'arabic', 'spanish', 'russian'])('still offers Cafe Talk for %s', (language) => {
    expect(isCafeTalkAvailable(language)).toBe(true);
    expect(getReadingTextsForLanguage(language).length).toBeGreaterThan(10);
  });

  it('keeps a language pending only while its lexicon is still English', () => {
    // When the Hindi lexicon is translated, this fails as a reminder to un-hide it.
    expect(hindiLexicon.actually).toBe('actually');
  });
});
