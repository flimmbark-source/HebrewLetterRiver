import { describe, expect, it } from 'vitest';
import { gradeWord } from './readingGrader.js';

const grade = (typed, canonical) => gradeWord(typed, { canonical }, 'hebrew', 'en').isCorrect;

describe('typed romanization accepts common spelling variants', () => {
  it.each([
    ['ata', 'atah'],
    ['toda', 'todah'],
    ['rotze', 'rotzeh'],
    ['ulai', 'ulay'],
    ['atsuv', 'atzuv'],
    ['laazor', "la'azor"],
    ['mishpakha', 'mishpacha']
  ])('%s matches %s', (typed, canonical) => {
    expect(grade(typed, canonical)).toBe(true);
  });

  it('still rejects a different word', () => {
    expect(grade('ani', 'atah')).toBe(false);
  });
});
