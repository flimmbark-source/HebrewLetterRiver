import { describe, expect, it } from 'vitest';
import { meaningForms, pronunciationOnly, isMeaningInsteadOfPronunciation } from './wordAnswerClassifier.js';
import { gradeWord } from './readingGrader.js';

const toda = { canonical: 'toda', variants: ['toda', 'todah', 'thanks', 'thank you'] };
const meanings = meaningForms(['thank you', 'thanks']);

describe('word practice: meaning vs pronunciation', () => {
  it('recognises the meaning typed instead of the pronunciation', () => {
    expect(isMeaningInsteadOfPronunciation('thanks', toda, meanings)).toBe(true);
    expect(isMeaningInsteadOfPronunciation('Thank you', toda, meanings)).toBe(true);
  });

  it('does not flag the pronunciation', () => {
    expect(isMeaningInsteadOfPronunciation('todah', toda, meanings)).toBe(false);
  });

  it('no longer grades the meaning as correct', () => {
    const def = pronunciationOnly(toda, meanings);
    expect(gradeWord('thanks', def, 'hebrew', 'en').isCorrect).toBe(false);
    expect(gradeWord('toda', def, 'hebrew', 'en').isCorrect).toBe(true);
  });

  it('keeps a romanization that equals its meaning (Spanish "no")', () => {
    const no = { canonical: 'no', variants: ['no'] };
    const m = meaningForms(['no']);
    expect(isMeaningInsteadOfPronunciation('no', no, m)).toBe(false);
    expect(gradeWord('no', pronunciationOnly(no, m), 'spanish', 'en').isCorrect).toBe(true);
  });

  it('handles "to ..." verb glosses', () => {
    const def = { canonical: "le'echol", variants: ["le'echol", 'eat'] };
    expect(isMeaningInsteadOfPronunciation('eat', def, meaningForms(['to eat']))).toBe(true);
  });
});
