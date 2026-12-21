import fs from 'node:fs';
const inv = JSON.parse(fs.readFileSync(new URL('./out/inventory.json', import.meta.url)));
const SCRIPT = {
  hebrew:/\p{Script=Hebrew}/u, arabic:/\p{Script=Arabic}/u, amharic:/\p{Script=Ethiopic}/u,
  bengali:/\p{Script=Bengali}/u, hindi:/\p{Script=Devanagari}/u, mandarin:/\p{Script=Han}/u,
  japanese:/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u, russian:/\p{Script=Cyrillic}/u,
  spanish:/\p{Script=Latin}/u, french:/\p{Script=Latin}/u, portuguese:/\p{Script=Latin}/u, english:/\p{Script=Latin}/u,
};
const NONLATIN = new Set(['hebrew','arabic','amharic','bengali','hindi','mandarin','japanese','russian']);
const EXPECTED_LETTERS = { hebrew:22, arabic:28, russian:33, english:26, spanish:27, french:26, portuguese:26, hindi:'~46 (11 vowels+33-36 consonants)', bengali:'~50', amharic:'33 base x 7 orders', japanese:'46 hiragana (+46 katakana)', mandarin:'n/a (pinyin initials 21 / finals ~35)' };
const findings = [];
const seen = new Set();
const add = (sev, check, lang, file, path, detail) => {
  const k = check+'|'+lang+'|'+detail; if (seen.has(k)) return; seen.add(k);
  findings.push({ sev, check, lang, file, path, detail });
};
// Dedupe re-exports
const uniq = []; const sig = new Set();
for (const r of inv) { const s = JSON.stringify([r.lang, r.kind, r.rec ?? [r.key, r.value], r.path.split('.').slice(-1)[0]]); if (sig.has(s)) continue; sig.add(s); uniq.push(r); }

const targetOf = r => r.rec ? (r.rec.nativeScript ?? (r.rec.languageId ? r.rec.hebrew : undefined) ?? (r.file.includes('/languages/') ? r.rec.symbol : undefined) ?? (r.lang==='hebrew'? r.rec.hebrew: undefined)) : undefined;

// 1. record-level checks
for (const r of uniq.filter(r=>r.kind==='record')) {
  const t = targetOf(r); const L = r.lang; const rec = r.rec;
  if (t && L && SCRIPT[L] && NONLATIN.has(L) && !SCRIPT[L].test(t)) add('high','wrong-script',L,r.file,r.path,`"${t}" not in ${L} script`);
  if (t && t !== t.normalize('NFC') && L !== 'hebrew') add('low','not-NFC',L,r.file,r.path,`"${t}"`);
  if (rec.nativeScript && rec.hebrew && rec.nativeScript !== rec.hebrew) add('med','native-vs-legacy-field',L,r.file,r.path,`nativeScript "${rec.nativeScript}" != hebrew "${rec.hebrew}"`);
  if (Array.isArray(rec.letters) && t) {
    const joined = rec.letters.join('');
    if (joined.normalize('NFC') !== t.normalize('NFC')) add('high','letters-dont-spell-word',L,r.file,r.path,`letters [${rec.letters.join(' ')}] -> "${joined}" vs "${t}"`);
  }
  if (rec.transliteration !== undefined) {
    const tr = rec.transliteration;
    if (!tr || !tr.trim()) add('high','empty-transliteration',L,r.file,r.path,`${t}`);
    else if (L && NONLATIN.has(L) && SCRIPT[L].test(tr)) add('high','transliteration-in-native-script',L,r.file,r.path,`${t} -> ${tr}`);
    if (L==='mandarin' && tr && !/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ1-4]/.test(tr) && !/^(ma|ne|ba|le|de|ge|zi|men|me|zhe|ya|a)$/.test(tr)) add('med','pinyin-missing-tones',L,r.file,r.path,`${t} -> ${tr}`);
  }
  const gloss = rec.translation ?? rec.meaning ?? rec.english;
  if (rec.translation && rec.meaning && rec.translation !== rec.meaning) add('low','translation-vs-meaning-differ',L,r.file,r.path,`"${rec.translation}" vs "${rec.meaning}"`);
  if (L==='hebrew' && t) {
    const bare = t.replace(/[\u0591-\u05C7]/g,'');
    for (const w of bare.split(/[\s\-־.,!?]+/).filter(Boolean)) {
      if (/[ךםןףץ]./.test(w)) add('high','hebrew-final-form-midword',L,r.file,r.path,`"${w}" in "${t}"`);
      if (/[כמנפצ]$/.test(w) && w.length>1) add('med','hebrew-nonfinal-at-end',L,r.file,r.path,`"${w}" in "${t}"`);
    }
  }
}
// 2. map checks (lexicons)
for (const r of uniq.filter(r=>r.kind==='map')) {
  const L = r.lang; if (!L) continue;
  const isTr = /translit/i.test(r.path);
  const v = r.value;
  if (!isTr && NONLATIN.has(L) && /cafeTalk|lexicon/i.test(r.file) && /Lexicon/.test(r.path) && !SCRIPT[L].test(v)) add('high','lexicon-untranslated',L,r.file,r.path,`"${r.key}" -> "${v}"`);
  if (!isTr && /Lexicon$|Lexicon\./.test(r.path) && r.key !== 'I' && v === r.key && L!=='english') add('med','lexicon-identical-to-english',L,r.file,r.path,`"${r.key}" -> "${v}"`);
  if (/web|site|click|сайт|網站|网站|ウェブ|サイト|웹|página web|site web/i.test(v)) add('high','machine-translation-artifact',L,r.file,r.path,`"${r.key}" -> "${v}"`);
  if (!isTr && /Lexicon/.test(r.path) && r.key.split(' ').length===1 && v.split(/\s+/).length>=3 && !['japanese','mandarin'].includes(L)) add('low','lexicon-single-word-to-phrase',L,r.file,r.path,`"${r.key}" -> "${v}"`);
  if (isTr && NONLATIN.has(L) && SCRIPT[L].test(v)) add('high','transliteration-in-native-script',L,r.file,r.path,`"${r.key}" -> "${v}"`);
  if (/:\s*$/.test(v)) add('med','stray-punctuation',L,r.file,r.path,`"${r.key}" -> "${v}"`);
}
// 3. cross-game consistency: same target word, different glosses across games
const byWord = {};
for (const r of uniq.filter(r=>r.kind==='record')) {
  const t = targetOf(r); const g = (r.rec.translation ?? r.rec.meaning ?? r.rec.english); if (!t||!g||!r.lang) continue;
  if (r.file.includes('/languages/')) continue;
  const key = r.lang+'|'+t.replace(/[\u0591-\u05C7]/g,'');
  (byWord[key] ??= new Map()).set(r.file.split('/').slice(2,3)[0]+':'+g.toLowerCase().trim(), r.file);
}
for (const [k, m] of Object.entries(byWord)) {
  const gl = [...new Set([...m.keys()].map(x=>x.split(':').slice(1).join(':')))];
  if (gl.length>1) { const toks = gl.map(g=>new Set(g.split(/[\s\/,;()]+/))); const overlap = toks.slice(1).every(s=>[...s].some(w=>toks[0].has(w))); if(!overlap) add('med','cross-game-gloss-mismatch',k.split('|')[0],'(multiple)',k,`${k.split('|')[1]}: ${[...m.keys()].join(' | ')}`); }
}
// 4. duplicate ids in a language
const ids = {};
for (const r of uniq.filter(r=>r.kind==='record' && r.rec.id)) { const k=r.file+'|'+r.rec.id; ids[k]=(ids[k]||0)+1; }
for (const [k,n] of Object.entries(ids)) if (n>1) add('med','duplicate-id',null,k.split('|')[0],'',`${k.split('|')[1]} x${n}`);
// 5. letter-pack completeness
const letterCounts = {};
for (const r of uniq.filter(r=>r.kind==='record' && /\/languages\/[a-z]+\.js$/.test(r.file) && !r.file.endsWith('index.js') && r.rec.symbol && !/vowel|nikud|marker/i.test(r.path))) letterCounts[r.lang]=(letterCounts[r.lang]||0)+1;
for (const [L,n] of Object.entries(letterCounts)) add(n<=12?'critical':'info','letter-pack-size',L,`src/data/languages/${L}.js`,'',`${n} symbol records; full inventory ≈ ${EXPECTED_LETTERS[L]}`);

const order = {critical:0,high:1,med:2,low:3,info:4};
findings.sort((a,b)=>order[a.sev]-order[b.sev]||(a.lang||'').localeCompare(b.lang||'')||a.check.localeCompare(b.check));
fs.writeFileSync(new URL('./out/findings.json', import.meta.url), JSON.stringify(findings,null,1));
const counts = {}; for (const f of findings) { const k=f.sev+' '+f.check; counts[k]=(counts[k]||0)+1; }
console.log('unique records', uniq.length); console.log(counts);
const per = {}; for (const f of findings) { const k=(f.lang||'-'); per[k]=(per[k]||0)+1; } console.log(per);
