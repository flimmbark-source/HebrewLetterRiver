import { describe, expect, it } from 'vitest';
import { interfaceTranslations } from './supplemental.interface.js';
import { getDictionary, translate } from './index.js';

const flat = (o, p = '', out = {}) => {
  for (const [k, v] of Object.entries(o)) {
    if (v && typeof v === 'object') flat(v, `${p}${k}.`, out);
    else out[`${p}${k}`] = v;
  }
  return out;
};
const tokens = (s) => (s.match(/\{\{\s*\w+\s*\}\}|\{\w+\}/g) || []).map((t) => t.replace(/\s/g, '')).sort();

describe('interface translations', () => {
  const byLang = Object.fromEntries(Object.entries(interfaceTranslations).map(([l, d]) => [l, flat(d)]));

  it('keeps the same placeholders in every language', () => {
    const bad = [];
    const keys = new Set(Object.values(byLang).flatMap(Object.keys));
    for (const key of keys) {
      const sets = Object.entries(byLang).filter(([, d]) => key in d).map(([l, d]) => [l, tokens(d[key]).join(',')]);
      if (new Set(sets.map(([, s]) => s)).size > 1) bad.push(`${key}: ${JSON.stringify(sets)}`);
    }
    expect(bad).toEqual([]);
  });

  it('is what the app shows for those keys', () => {
    expect(translate(getDictionary('spanish'), 'app.playMode.title')).not.toBe('Choose Your Mode');
    for (const [lang, d] of Object.entries(byLang)) {
      const [key, value] = Object.entries(d)[0];
      expect(translate(getDictionary(lang), key)).toBe(value);
    }
  });
});
