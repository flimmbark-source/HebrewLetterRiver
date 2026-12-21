// Walks every export of every content module and flattens to an inventory.
import fs from 'node:fs';
import path from 'node:path';
const ROOT = '/home/user/HebrewLetterRiver';
const files = process.argv.slice(2);
const LANGS = ['hebrew','english','mandarin','hindi','spanish','french','arabic','bengali','portuguese','russian','japanese','amharic'];
const out = [];
const errors = [];
function inferLang(file, p, rec) {
  if (rec && typeof rec.languageId === 'string') return rec.languageId;
  const s = (file + '/' + p).toLowerCase();
  for (const l of LANGS) if (s.includes(l)) return l;
  return null;
}
const KEYS = ['symbol','nativeScript','hebrew','transliteration','translation','meaning','english','sound','pronunciation','text','word','name'];
function walk(v, p, file, seen) {
  if (v === null || typeof v !== 'object') return;
  if (seen.has(v)) return; seen.add(v);
  if (Array.isArray(v)) { v.forEach((x,i)=>walk(x, `${p}[${i}]`, file, seen)); return; }
  const keys = Object.keys(v);
  const hit = keys.filter(k=>KEYS.includes(k) && typeof v[k]==='string');
  if (hit.length >= 2) {
    const rec = {};
    for (const k of keys) { const x=v[k]; if (typeof x!=='object' || x===null || (Array.isArray(x) && x.every(e=>typeof e!=='object'))) rec[k]=x; }
    out.push({ file, path: p, lang: inferLang(file,p,v), kind:'record', rec });
  }
  // flat string maps (lexicons): object whose values are mostly strings
  const strVals = keys.filter(k=>typeof v[k]==='string');
  if (keys.length >= 10 && strVals.length/keys.length > 0.9 && hit.length < 2) {
    for (const k of strVals) out.push({ file, path: `${p}.${k}`, lang: inferLang(file,p,null), kind:'map', key:k, value:v[k] });
    return;
  }
  for (const k of keys) walk(v[k], `${p}.${k}`, file, seen);
}
for (const f of files) {
  try {
    const mod = await import(path.join(ROOT, f));
    for (const [name, val] of Object.entries(mod)) {
      if (typeof val === 'function') continue;
      walk(val, name, f, new WeakSet());
    }
  } catch (e) { errors.push({ file: f, error: String(e).slice(0,300) }); }
}
fs.mkdirSync(new URL('./out/', import.meta.url), {recursive:true});
fs.writeFileSync(process.env.OUT ?? new URL('./out/inventory.json', import.meta.url), JSON.stringify(out));
console.log('records', out.length, 'errors', errors.length); for (const e of errors) console.log(e.file, e.error);
