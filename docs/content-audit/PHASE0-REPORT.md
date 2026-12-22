# Content Audit — Phase 0 (deterministic pass)

Reproduce: `bash scripts/content-audit/run.sh` → `scripts/content-audit/out/` (gitignored):
`inventory.json` (every content record), `findings.json` (scripted checks), `slices/<lang>.json` (per-language review items).

## Scope found

13,293 unique content records across 12 target languages:

| Area | Source | Per language |
|---|---|---|
| Letter River letters | `src/data/languages/*.js` | 10 symbols (Hebrew: 30 incl. finals and dagesh pairs, + 4 niqqud; Amharic: 28) |
| Bridge Builder words | `src/data/bridgeBuilder/words/*.js` | ~40 (Hebrew 274) |
| Deep Script words | `src/data/deepScript/words/*.js` | ~35 (Hebrew 103) |
| Cafe Talk lexicon | `src/data/readingTexts/cafeTalk/lexicon/*.js` | ~145 words, feeds all Cafe Talk texts |
| Reading texts, modules, sentences, pack scenes, conversation | various | mostly Hebrew-only |

## Findings, ranked by learner impact

### Critical: Cafe Talk is not taught in Hindi, Bengali, or Amharic
`cafeTalk/lexicon/{hindi,bengali,amharic}.js` are **English placeholders** (header: "PLACEHOLDER … Currently using English placeholders"). All 145 entries in each file are English, and the texts are still wired into `readingTexts/index.js`. A learner who picks Hindi gets English text presented as Hindi.

### Critical: Cafe Talk lexicons elsewhere are out-of-context machine translation
These lexicons were generated word by word with DeepL (`scripts/generateCafeTalkLexiconsWithDeepL.mjs`), with no part of speech or context. The scripted checks catch only the most obvious cases:
- Russian `go → перейти на сайт` ("go to the website"), `know → знайте:` (imperative plus a stray colon), `finish → отделка` ("trim/finishing"), `drink → напиток` (noun), verbs given as formal imperatives (`ешьте`, `дайте`, `спросите`), `I → I`, `fine → fine`
- Spanish `do / get / make → visite` ("visit"), `tell → envía un mensaje a` ("send a message to")
- Japanese transliteration `never → "Jue site"`

The pattern of web-UI phrasing and imperatives means **every generated lexicon (11 languages) needs a full review**. Phase 1 should treat them as untrusted rather than spot-check them.

### Critical: the letter game teaches only 10 symbols in 10 of 12 languages (Amharic: 28 of 33)
| Language | Taught | Full inventory |
|---|---|---|
| Arabic | ا–ر (10) | 28 letters (+ letter forms; "Letter Forms" and "Harakat" modes exist but have no data) |
| Russian | А–Й (10) | 33 |
| English | A–J (10) | 26 |
| Hindi / Bengali | 5 vowels + 5 consonants | ~46 / ~50 |
| Japanese | あ–こ (10) | 46 hiragana |
| Spanish / French / Portuguese | 10 selected sounds | 26–27 |
| Mandarin | 10 hanzi (你 好 学 生 水 火 山 田 日 月) | design question: hanzi are not an alphabet; pinyin initials/finals may be the right unit |
| Amharic | 28 first-order forms | 33 base × 7 orders; missing ኀ ኸ ዐ ጨ ጰ ፀ (ጨ is a distinct, common sound) |

Nothing gates these as previews. This is a product decision, not a typo, but from a teaching standpoint the course is incomplete.

### High: Hebrew gaps
- No **Sin (שׂ)**. Only Shin is taught.
- Niqqud teaches only 4 marks (patach, holam, segol, hirik). Missing: kamatz, tzere, shva, kubutz, shuruk, holam-male, hirik-male.
- Aleph's sound is given as "(A)". Aleph is silent and carries a vowel; Ayin is "(Ah)". Teaching these as vowels is a known source of confusion.
- `deepScript/words.js` defines `ds-regel` and `ds-kochav` twice, at difficulty 2 and 3.

### Medium: cross-game consistency (Hebrew)
The same word is glossed differently in different games: `טוב` good/fine, `ילד` boy/child, `אז` so/then, `עדיין` still/yet. All are valid. `פה` is "here" in Bridge Builder but "mouth" in Deep Script. That's a real homograph, but it should be taught deliberately, not by accident.

### Low
- Bengali `বড়` is not NFC-normalized. It renders the same but breaks string comparison.
- 33 single English words translated as long phrases (e.g. `early → في وقت مبكر`). Often acceptable; Phase 1 judges each one.

### What passed
- Native script vs. transliteration: no cross-contamination.
- `letters[]` spells the word in every Deep Script entry.
- No Hebrew final-form misplacement.
- `nativeScript` always equals the legacy `hebrew` field.

## Planted-error set (for Phase 1)
29 known errors and 11 correct-but-unusual decoys (e.g. Brazilian Portuguese, Latin American Spanish, Chinese erhua, Russian ё) are mixed into the Phase 1 review slices. The answer key is kept outside the repository and away from reviewer agents. Phase 1 will be scored on catch rate (canaries found) and false-alarm rate (decoys "corrected").

## Decisions needed before Phase 1
1. **Cafe Talk for Hindi, Bengali, Amharic:** translate them, or hide Cafe Talk for those languages until translated?
2. **Ten-letter packs:** expand to full alphabets (a large content job), or label them as previews?
3. **Cafe Talk lexicon model:** single words without part of speech can't be translated correctly. Should the lexicon carry part of speech and register (e.g. `go: {pos:'verb', form:'infinitive'}`)?
