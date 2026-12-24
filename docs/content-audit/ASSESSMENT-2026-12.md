# Educational content assessment: December 2026

This is a fresh look at the app as it stands after the audit fixes. It measures the content again and adds a check the first audit didn't make: whether the games fit together for a learner.

## Summary

| Area | Rating | Evidence |
|---|---|---|
| Accuracy of words and glosses | **Good** | A blind sample of 120 current items found no clear errors (details below) |
| Romanization consistency | **Good** | One scheme per language, guarded by a test (`ROMANIZATION.md`) |
| Hebrew course completeness | **Fair** | All 22 letters, final forms and dagesh variants (31 forms); only 4 vowel points |
| Other 11 languages | **Preview** | 10 letters each (Amharic 28 of 33), labeled as previews |
| Fit between games | **Weak outside Hebrew** | Word games use letters the letter game hasn't taught |
| Reading-skill design | **Mixed** | See design findings 1 and 2 |

## How accurate is the content now?

**Automated checks:** no machine-translation artifacts, stray punctuation, script or Unicode errors, or letter/word mismatches remain. The remaining flags are known items:
- incomplete alphabets (labeled as previews)
- three placeholder lexicons (hidden)
- duplicate IDs caused by re-export files
- 28 Cafe Talk entries where one English word maps to a phrase (e.g. "anyway" → "de qualquer forma"), which is normal for adverbs

**Blind sample:** I drew 120 random items, 10 per language, from Bridge Builder, Deep Script and Cafe Talk, and planted 6 errors among them. An independent reviewer:
- caught all 6 planted errors, so the review was working
- found no clear error in the other 114 items (by the rule of three, under about 3% even at the worst plausible rate)
- found 1 weaker choice, now fixed: Japanese "need" was 必要性 ("necessity"), changed to 必要 (hitsuyou)

The reviewer also noted that some Hebrew Cafe Talk verbs are glossed "do" while Bridge Builder says "to eat". That's consistent within each game, so I left it.

Also fixed in this pass: Russian "yet" is now и всё же, with its ё restored.

## Fit between games (new check)

These are words a learner can read using only the letters Letter River teaches:

| Language | Readable words in Bridge Builder |
|---|---|
| Hebrew | 274 of 274 (counting unpointed ש as the taught Shin/Sin) |
| French | 4 of 42 |
| English, Mandarin | 3 of ~40 |
| Russian | 2 of 41 |
| Spanish, Arabic, Portuguese | 1 of ~45 |
| Hindi, Bengali, Japanese, Amharic | 0 of ~40 |

Hebrew is fully aligned. In the preview languages, the word games are almost entirely made of letters the course never teaches. Learners there are memorizing word shapes, not reading. Hindi and Bengali words also depend on vowel signs that aren't taught, and Amharic words on vowel orders beyond the first.

## Design findings

1. **(Fixed)** **Hebrew words are shown without vowel points.** Letter River teaches vowel points, but Bridge Builder, Deep Script and the sentence bank show no word with them (0 of 274 in Bridge Builder). Only the reading modules use them. A beginner can't sound out unpointed Hebrew, so they read these words through the romanization rather than the script. Beginner Hebrew materials almost always point their text. This pairs with the open item of teaching only 4 of the vowel points.
2. **(Fixed)** **"Type the transliteration" also accepts the English meaning.** In word practice, typing "thanks" for תודה is marked correct, which is deliberate in `ReadingArea.jsx`. That lets a learner skip the decoding the exercise exists to practice. A better response would be to accept the meaning but then ask "now, how is it said?"
3. **Cafe Talk headwords have no stated meaning.** "too", "yet", "do/make" and "home/house" are bare English words, so translators chose different senses. Portuguese and Hebrew rendered "too" as "also", so those lists teach the same word twice. Hebrew rendered "yet" as עדיין ("still"). None of these are wrong, but they're redundant and uneven across languages. Adding a short sense note to each headword in `cafeTalkCanonical.js` would settle it, and the generator could send that note as context.
4. **Speech and translation disagree on Portuguese:** speech uses pt-BR, while the generator requests PT-PT.

## Still not reviewed

- Interface translations
- Conversation scenarios built at runtime
- Reading-text titles
- 6 items left for a native speaker ([NATIVE-REVIEW.md](NATIVE-REVIEW.md))
- The Hindi, Bengali and Amharic Cafe Talk lists, which are untranslated and hidden

## Recommended order

1. **Hebrew:** point the beginner words (or add a toggle) and teach the remaining vowel points. These go together, and Hebrew is the only full course.
2. **Word practice:** stop accepting the meaning as a pronunciation, or follow it with a prompt.
3. **Preview languages:** either complete the alphabets, or keep the Words and Sentences steps locked and say why, until the letters are taught.
4. **Cafe Talk:** add sense notes to the headwords.
5. **Native-speaker pass** on the 6 open items, then translate the three hidden lists.

## Follow-up (same month)

- **Vowel points.** All 317 distinct Hebrew vocabulary words (377 entries) now have a pointed display form in `src/data/hebrewPointed.js`. It appears in Bridge Builder, Deep Script and the matching game. The unpointed word is still used for lookups and letter games. A first agent pointed the words, and a script confirmed the letters are unchanged. An adversarial reviewer then caught 7 of 8 planted errors; the one miss was a loanword dagesh, which its brief had told it to treat as optional. It found no real pointing errors, and one form was changed to the standard pointing (בֵּינְתַיִים). Eight romanizations were corrected to match the vowels (kim'at, lir'ot, mud'ag, beintayim…).
- **Letter River** now teaches kamatz, tsere, kubutz, shva, shuruk, holam male and hirik male alongside patach, segol, hirik and holam: 11 vowels instead of 4. The shin carrier is dotted.
- **Word practice.** Typing the meaning, which is shown on screen, no longer counts as the pronunciation. The learner is asked to type how the word is said, and it is neither marked right nor wrong.
- **Sentences.** All 79 sentence-bank texts, which also supply the conversation lines, now have pointed display forms (`src/data/hebrewPointedSentences.js`), shown in sentence practice, conversation and skill checks. The adversarial reviewer caught 6 of 6 planted errors and found no real ones. Four unnatural sentences were rewritten: גר קרוב, הולך הביתה, אחרי העבודה (was "after the book"), ואז אתה בא.
- **Setting.** Settings → "Hebrew Vowel Points" (on by default) lets learners switch to unpointed Hebrew.
- **Reading texts.** The 91 Hebrew words in the Learn tab's reading texts are pointed too (`src/data/hebrewPointedReading.js`). The forms come from the reviewed vocabulary and sentences, and 11 were pointed by hand. Every Hebrew word the app teaches now has vowel points.
