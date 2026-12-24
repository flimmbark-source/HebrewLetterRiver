# Content Audit: Final Report (Phases 1–3)

Phase 0 (scripted checks, scope, planted-error set) is in [PHASE0-REPORT.md](PHASE0-REPORT.md).
Items still waiting on a native speaker are listed in [NATIVE-REVIEW.md](NATIVE-REVIEW.md); the per-item change log was summarized here and in the commit history.

## How it ran

| Tier | Who | Job |
|---|---|---|
| 0 | Scripts (`scripts/content-audit/`) | Extract all 13.3k records; scripted checks |
| 1 | 12 first-pass reviewers on a smaller model, one per language; then 2 more for Hebrew sentences | Propose fixes with a confidence score |
| 2 | 7 attackers on a larger model, shown only the item and the proposed change (not the reviewer's reasoning) | Try to refute each change: accept / amend / reject / native |
| 3 | Arbiter (the session lead) | Apply only accepted/amended changes, fix side effects, overrule where justified, run tests |

### Did the process work? Planted-error scores
29 known errors were mixed into the word and letter review sets, plus 4 more into the Hebrew sentence round. 11 correct-but-unusual decoys went into the word and letter sets, and 1 into the sentence set.

| | Word/letter round | Hebrew sentence round |
|---|---|---|
| Planted errors caught by reviewers | **29 / 29** | **4 / 4** |
| Planted errors upheld by attackers | 29 / 29 | (arbiter-reviewed) |
| Decoys wrongly flagged by reviewers | 1 / 11 | 0 / 1 |
| Wrong flags overturned by attackers | 1 / 1 | n/a |

Attackers rejected 56 proposed changes to real content (about 13%), for example:
- Valid synonyms: French *raconter* for "tell"; Spanish *sin embargo* for "yet".
- Valid noun senses: Portuguese *início* for "start".
- Valid romanization schemes: IAST "ca" for च; Kunrei-shiki romaji.
- Correct grammar: Hebrew *mufta* is the correct masculine form.

That's the "bad changes are thrown out" half of the design working.

**What the scores don't prove:** the planted errors were clear-cut. Subtle errors in Amharic, Bengali or Hindi could get past both reviewer and attacker, because they share the same model's blind spots. Everything in those three languages should still get a native-speaker pass.

## What changed (all tests pass: 580/580)

| | Count |
|---|---|
| Content changes applied (accepted or amended by attackers) | 379 |
| Hand fixes and arbiter decisions | ~12 |
| Transliterations regenerated for corrected words | 218 (incl. all 145 Arabic Cafe Talk entries) |
| Hebrew sentence fixes | 3 |
| Rejected by attackers (left as-is) | 56 |
| Sent to native speaker | 6 |

By language (applied): Japanese 158, Arabic 57, Mandarin 44, Spanish 44, Russian 29, French 26, Portuguese 9, Hebrew 6 (+3 sentences), Amharic 5, Hindi 1. Bengali fixes were applied by hand (the source entries span several lines). English had no real errors beyond the planted one.

### Biggest problems found and fixed
1. **Cafe Talk word lists (all 9 translated languages).** Root cause: `scripts/generateCafeTalkLexiconsWithDeepL.mjs` capitalized each lone word before sending it to DeepL ("Want", "Go", "Finish"). DeepL then translated them as interface labels or sentence fragments. Results included:
   - "want" became *because* in 7 languages
   - "go" became *перейти на сайт* ("go to the website")
   - "do / get / make" all became *visite* ("visit")
   - "finish" became "decorative trim"
   - imperatives everywhere, and "I" left untranslated

   These are now dictionary forms. **Don't rerun that script as is**: it will reintroduce the errors.
2. **Japanese Cafe Talk romanization was Chinese pinyin** (場所 → "Chang Suo", 決して → "Jue site"). It's now Hepburn.
3. **Arabic Cafe Talk romanization was bare consonants** ("tqryban"). It's now readable ("taqriiban").
4. **Word and letter errors** in Bridge Builder, Deep Script and Letter River. Examples:
   - Russian всё ("everything") had been written все ("all"). The attacker kept it under the е/ё convention; I overruled because here ё separates two words.
   - Mandarin 了解 tone error
   - French U was taught as "oo", which is the sound of *ou*
   - Amharic ጠ shared a sound box with ተ (they are different sounds); its name was the developer label "Te2"
   - Amharic library/school spellings
   - Bengali আশা glossed "to come" (that's আসা); দয়া করে missing its space
   - Hebrew "need" given as לצרוך ("to consume"); start/probably transliterations
5. **Hebrew sentences:**
   - Module 1's subtitle said "words for shows" (להצגות) instead of "for introductions"
   - A Deep Script sentence paired a feminine subject with a masculine adjective
6. **Cafe Talk is hidden for Hindi, Bengali and Amharic** until translated (the lists are English placeholders).

### Things I deliberately did *not* change
- **Hebrew Aleph "(A)" and Ayin "(Ah)".** Both are silent in modern Israeli Hebrew, and the attacker accepted relabeling Ayin. But these labels are also keys for the sound-picture feature (`soundAssociations*.js`), so changing them would break the picture cues. It's a design decision; see below.
- **Long sound descriptions** proposed for French letters. `sound` is the label on the box the learner drags letters into, so I used short labels (ü, r) instead.

## Needs a native speaker (6)
- French "bored": *l'ennui* is a noun. *Ennuyé* leans toward "annoyed" in France.
- Mandarin "instead" (而不是 vs 反而 vs 却) and "while" (虽然 is concessive only)
- Russian "need" (нужно vs нуждаться) and "like" (currently *например*, "for example", which is wrong; it should be нравиться or как, depending on the intended sense)
- Hebrew letter פ: Pe vs Fei naming

Also recommended: a full native pass over **Amharic, Bengali and Hindi** (see the caveat above).

## Course-level issues (not fixable by correcting single items)
1. **The Letter River alphabet is incomplete in 11 of 12 languages** (10 symbols each; Amharic 28 of 33). **Done:** these are now labeled as previews. Each shows "· Preview" in the practice-language pickers and "Preview: this course teaches N of M letters so far" on the Letter River setup screen. Practice modes that had no content of their own were removed; they had been repeating the same letters under other names (e.g. Japanese "Katakana" showed hiragana). Completing the alphabets is still open: each new letter also needs sound-association entries, and the language must then be removed from `LETTER_PREVIEW_TOTALS` in `src/data/languages/index.js` (a test fails as a reminder).
2. **Hebrew Letter River:** **Sin (שׂ) is now added** (it shares the S box with Samekh). Still open: only 4 niqqud are taught (no kamatz, tzere, shva, kubutz or shuruk). Aleph/Ayin labels: see above.
3. **Cafe Talk generator:** **fixed.** It now sends lowercase words with part-of-speech context, fills only missing or placeholder entries (`--overwrite` retranslates everything), and keeps the transliterations. The old version would also have deleted the transliteration list the app imports. Output still needs human review. Separately, the generator requests European Portuguese (`PT-PT`) while the app's speech uses Brazilian (`pt-BR`); pick one.
4. **Mixed romanization within a language: fixed.** Each language now follows one scheme, documented in `ROMANIZATION.md` and enforced by `src/data/romanization.test.js`. About 400 values changed across every game and reading module. Mandarin Cafe Talk got tone marks (138 entries had none, and several had wrong readings). Hebrew got consistent tz, final-ה, apostrophe and glide rules, and Russian, Japanese, Hindi, Bengali, Amharic and the Arabic/Hindi/Bengali/Amharic letter packs were aligned with their word lists. An adversarial pass found 7 errors in the first draft; all were fixed, and the Hebrew final -eh rule was adopted at its suggestion. Typed answers accept the common alternatives, so no learner is marked wrong by the change. Open: Amharic writes 1st- and 5th-order vowels the same way ("e"); this matters if vowel-order drills are added.
5. **Mandarin Letter River:** **the characters now carry meanings** (学 → "study"). Still open: whether to teach whole characters, radicals or pinyin.
6. **Spanish letters:** LL is presented as a letter (the Real Academia Española dropped it in 2010). The labels give letter names, not sounds.

7. **Skill-check quiz bug (fixed).** "What is this letter?" offered the letter itself as the answer in Japanese, Hindi, Bengali, Russian, Mandarin and the Latin-script languages. Answers now use the romanization or sound. Russian letters also got their real names, and Й's sound label is now "y" instead of "yot".

## Coverage
Reviewed:
- All letters, all Bridge Builder and Deep Script words, and all Cafe Talk entries in 12 languages
- 565 Hebrew sentence-level items: sentence bank, Deep Script templates and connectors, module texts, pack-scene lines

Not reviewed:
- Interface translations (a separate job)
- Conversation scenario scripts, which are generated at runtime and couldn't be extracted without a browser
- Reading-text titles
