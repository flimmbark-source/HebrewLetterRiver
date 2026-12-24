// Builds per-language review slices (word-level items) from the inventory.
import fs from 'node:fs';
const inv = JSON.parse(fs.readFileSync(new URL('./out/inventory.json', import.meta.url)));
const slices = {}; const sig = new Set();
const push = (L, item) => { const s = L+JSON.stringify([item.game,item.target,item.translit,item.gloss,item.sound]); if (sig.has(s)) return; sig.add(s); (slices[L] ??= []).push(item); };
for (const r of inv) {
  if (!r.lang) continue; const f = r.file.replace('src/data/','');
  if (r.kind==='record') {
    const x = r.rec; const game = f.startsWith('languages/') ? 'letter-river' : f.split('/')[0].replace('.js','').replace('Words','');
    if (f.startsWith('languages/index')) continue;
    if (f==='bridgeBuilderWords.js'||f==='deepScript/words.js') continue; // re-exported in words/*
    push(r.lang, { game, src: f, target: x.nativeScript ?? x.symbol ?? x.hebrew, translit: x.transliteration ?? x.pronunciation, gloss: x.translation ?? x.meaning ?? x.english ?? x.name, sound: x.sound, difficulty: x.difficulty });
  } else if (/cafeTalk\/lexicon\//.test(f) && /^cafeTalkLexicon\./.test(r.path)) {
    const tr = inv.find(q=>q.file===r.file && q.path===`cafeTalkTransliterations.${r.key}`);
    push(r.lang, { game:'cafe-talk', src:f, target:r.value, translit: tr?.value, gloss:r.key });
  }
}
fs.mkdirSync(new URL('./out/slices/', import.meta.url), { recursive:true });
for (const [L, items] of Object.entries(slices)) fs.writeFileSync(new URL(`./out/slices/${L}.json`, import.meta.url), JSON.stringify(items,null,0).replace(/\},\{/g,'},\n{'));
console.log(Object.fromEntries(Object.entries(slices).map(([k,v])=>[k,v.length])));
