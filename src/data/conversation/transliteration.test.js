import { describe, expect, it, vi } from 'vitest';
import { allSentences } from '../sentences/index.ts';
import { sentenceToLine } from './scenarioFactory.ts';

describe('conversation line transliteration', () => {
  it('every sentence-bank word has a transliteration (no [placeholder] words)', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const bad = allSentences.map(sentenceToLine).filter((l) => l.tl.includes('[')).map((l) => `${l.id}: ${l.tl}`);
    warn.mockRestore();
    expect(bad).toEqual([]);
  });
});
