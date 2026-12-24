import { normalizeForLanguage } from './readingUtils';

/**
 * Word practice asks for the pronunciation (transliteration). Older reading
 * data and the Cafe Talk builder also list the word's meaning among the
 * accepted variants, which let a learner pass without decoding the word.
 * These helpers separate the two.
 */

/** Split glosses like "hello / peace" or "thanks, thank you" into forms. */
export function meaningForms(glosses = [], languageId = 'en') {
  const forms = new Set();
  for (const gloss of glosses) {
    if (typeof gloss !== 'string') continue;
    for (const part of gloss.split(/[,/;]|\(|\)/)) {
      const norm = normalizeForLanguage(part.replace(/^to\s+/i, '').trim(), languageId);
      if (norm) forms.add(norm);
      const full = normalizeForLanguage(part.trim(), languageId);
      if (full) forms.add(full);
    }
  }
  return forms;
}

/**
 * Remove meaning-only variants. A variant that is also the canonical
 * romanization (Spanish "no", English words) is kept.
 */
export function pronunciationOnly(wordDef, meanings, languageId = 'en') {
  if (!wordDef?.canonical) return wordDef;
  const canonicalNorm = normalizeForLanguage(wordDef.canonical, languageId);
  const variants = (wordDef.variants ?? [wordDef.canonical]).filter((v) => {
    const norm = normalizeForLanguage(v, languageId);
    return norm === canonicalNorm || !meanings.has(norm);
  });
  return { ...wordDef, variants: variants.length ? variants : [wordDef.canonical] };
}

/** 'meaning' when the typed text is the word's meaning but not a pronunciation. */
export function isMeaningInsteadOfPronunciation(typed, wordDef, meanings, languageId = 'en') {
  const norm = normalizeForLanguage(typed, languageId);
  if (!norm || !meanings.has(norm)) return false;
  const pron = pronunciationOnly(wordDef, meanings, languageId);
  return !pron.variants.some((v) => normalizeForLanguage(v, languageId) === norm);
}
