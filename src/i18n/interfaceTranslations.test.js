import { describe, expect, it } from 'vitest';
import { getDictionary, translate } from './index.js';

const dictionaryModules = import.meta.glob('./*.json', { eager: true });

const flat = (o, p = '', out = {}) => {
  for (const [k, v] of Object.entries(o)) {
    if (v && typeof v === 'object') flat(v, `${p}${k}.`, out);
    else out[`${p}${k}`] = v;
  }
  return out;
};
const tokens = (s) => (String(s).match(/\{\{\s*\w+\s*\}\}/g) || []).map((t) => t.replace(/\s/g, '')).sort().join(',');

const byFile = Object.fromEntries(
  Object.entries(dictionaryModules).map(([path, mod]) => [path.replace('./', ''), flat(mod.default ?? mod)])
);

describe('interface dictionaries', () => {
  it('keeps the same {{placeholders}} in every language', () => {
    const bad = [];
    const keys = new Set(Object.values(byFile).flatMap(Object.keys));
    for (const key of keys) {
      const sets = Object.entries(byFile).filter(([, d]) => typeof d[key] === 'string').map(([f, d]) => [f, tokens(d[key])]);
      if (new Set(sets.map(([, s]) => s)).size > 1) bad.push(`${key}: ${JSON.stringify(sets)}`);
    }
    expect(bad).toEqual([]);
  });

  it('serves translated text for strings the code defines only inline', () => {
    expect(translate(getDictionary('spanish'), 'app.playMode.title')).not.toBe('Choose Your Mode');
    expect(translate(getDictionary('hebrew'), 'ui.onboardingGoal.title')).not.toBe('ui.onboardingGoal.title');
  });
});
