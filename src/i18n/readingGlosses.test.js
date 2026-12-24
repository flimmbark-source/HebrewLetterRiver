import { describe, expect, it } from 'vitest';
import { getDictionary, translate } from './index.js';

// Word glosses (reading.meaning.*) are shown to learners in their interface language.
// These six were once left as English placeholders in most dictionaries.
const IDS = ['so', 'I', 'he', 'we', 'go', 'do'];
const LANGUAGES = ['hebrew', 'arabic', 'russian', 'spanish', 'french', 'portuguese', 'japanese', 'mandarin', 'hindi', 'bengali', 'amharic'];

describe('reading glosses', () => {
  it.each(LANGUAGES)('%s glosses basic words in its own language', (language) => {
    const dictionary = getDictionary(language);
    for (const id of IDS) {
      const gloss = translate(dictionary, `reading.meaning.${id}`);
      expect(gloss, id).not.toBe(id);
      expect(gloss, id).not.toBe(`reading.meaning.${id}`);
    }
  });
});
