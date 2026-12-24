import { describe, expect, it } from 'vitest';
import { getLetterPreview, languagePacks } from './index.js';
import { getPracticeLanguageLabel } from '../../lib/languageUtils.js';

const t = (key, fallback) => (typeof fallback === 'string' ? fallback : key);

describe('Letter River preview labels', () => {
  it('does not mark Hebrew as a preview', () => {
    expect(getLetterPreview('hebrew')).toBeNull();
    expect(getPracticeLanguageLabel({ id: 'hebrew', name: 'עברית' }, t)).not.toContain('Preview');
  });

  it.each(['arabic', 'russian', 'english', 'japanese', 'mandarin', 'amharic'])('marks %s as a preview', (id) => {
    const preview = getLetterPreview(id);
    expect(preview).not.toBeNull();
    expect(preview.taught).toBe(languagePacks[id].consonants.length);
    expect(getPracticeLanguageLabel({ id, name: languagePacks[id].name }, t)).toContain('Preview');
  });

  it('stops calling a language a preview once its alphabet is complete', () => {
    // Fails as a reminder to drop the language from LETTER_PREVIEW_TOTALS.
    for (const id of Object.keys(languagePacks)) {
      const preview = getLetterPreview(id);
      if (preview?.total) expect(preview.taught).toBeLessThan(preview.total);
    }
  });
});
