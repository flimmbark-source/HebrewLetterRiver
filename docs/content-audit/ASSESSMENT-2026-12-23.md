# Educational content assessment: 23 December 2026

This assessment follows the vowel-pointing work. It re-runs the automated checks, then looks at two areas no earlier pass had reviewed: the romanized conversation lines and the interface translations. Each review was blind, and each sample contained 6 planted errors to show whether the reviewer was actually catching mistakes.

## Summary

| Area | Rating | Evidence |
|---|---|---|
| Words, glosses, letters | **Good** | Automated checks clean; last month's blind sample found no clear errors |
| Hebrew vowel points | **Good** | Every taught word and sentence is pointed; two blind reviews caught 13 of 14 planted errors and found no real pointing errors |
| Conversation romanizations | **Was weak, now fixed** | Real errors in 15 of 80 lines; all corrected |
| Interface translation accuracy | **Fair** | 8 wrong and 22 weak among 126 real strings; the 8 wrong ones are fixed |
| Interface translation coverage | **Poor** | About a third of the on-screen text is translated (a fifth in Hindi and Bengali); the rest shows in English |
| Fit between games, preview languages | **Weak** (unchanged) | Word games use letters the letter game hasn't taught |

## Automated checks

No new problems. The remaining flags are the known ones: the hidden untranslated lists, duplicate IDs caused by re-export files, adverbs that map to phrases, incomplete preview alphabets, and the Cafe Talk "do" versus "to eat" glosses.

One regression from the previous round was found and fixed. The four sentences rewritten last time (גר קרוב, הולך הביתה, אחרי העבודה, ואז) had no romanization entries, so conversation showed them as "[קרוב]". A test now fails if any sentence word lacks a romanization.

## Conversation romanizations (first review)

Conversation lines are romanized word by word from a lookup table. A reviewer compared all 80 lines with the reviewed vowel-pointed Hebrew.

- **Control:** it caught 6 of 6 planted errors.
- **Real errors in 15 lines.** All are fixed:
  - Prefix vowels: וַאֲנִי va-ani (was ve-ani); וַחֲבֵרִים va-chaverim; וּלְדַבֵּר u-ledaber; בְּמִשְׁפָּחָה be-mishpacha (was ba-, "in the family"); בְּשָׁעָה be-sha'a; לַאֲרוּחַת la-aruchat; לִפְגִישָׁה li-fgisha (was la-pgisha).
  - Word forms: מַזְמִינִים mazminim (was mazminem); שׁוֹתָה shota (feminine; was the masculine shoteh); בַּמִּסְעָדָה ba-mis'ada.
  - Style: lehatchil and matchila (were kh); ve-kafeh and ve-shoteh (final -eh); she-bata (hyphen, matching she-ata).
- **Name mismatch:** the English said "Ori", but the pointing and romanization gave "Uri". Both names are spelled אורי, so the Hebrew side now gives Ori.

Cause: a context-free table can't follow the vowels of each sentence. Today no word in the sentence bank has two different pointings, so table fixes are enough. Adding a sentence where the same spelling is read differently (for example שותה said by a man and by a woman) will need a per-sentence override.

## Interface translations (first review)

**Accuracy.** I drew 12 random strings from each of the 11 non-English interface languages (132 items, 6 of them planted).
- **Control:** the reviewer caught all 6 planted strings and recognized each as copied from another key.
- **Wrong (8 of 126 real strings, about 6%).** Fixed:
  - **English** "Letters Only" said "Master the Hebrew alphabet." English speakers learning Arabic, Russian or any other language saw it. It now reads "Practice the core set of letters." The other 11 languages were already generic.
  - **Hindi:** "Daily Quests" was rendered as "Daily Questions". Now दैनिक क्वेस्ट.
  - **Portuguese:** katakana "character" was rendered as a story character (personagem). Now caractere.
  - **Japanese:** "Characters" was rendered as mascot characters (キャラクター). Now 文字.
  - **Arabic:** the Segol/Hirik description said "pronouncing vowel letters" and kept the Latin names. Now a correct description.
  - **Spanish:** the achievements description had an extra invented sentence ("río Letra Hebrea"). Removed.
  - **Not changed:** French "Apprendre" and Mandarin "学习" for the reading screen title "Read". They match the screen's intro text ("lessons to master each letter"), so the English title may be the odd one out.
- **Weak (22).** These are understandable but unnatural:
  - Russian badge names in English-style Title Case
  - Hindi "रात्रि उल्लू" for "Night Owl" (उल्लू also means "fool")
  - Arabic "خلّاط" (a kitchen blender) for "Mode Mixer"
  - French "script" for "writing system"
  - Two different Hindi renderings of "Quick Study"

  They're listed in `ui-weak-strings.md` and haven't been changed. They're cosmetic, and a native speaker should decide.
- **Reviewer confidence:** high for Spanish, French, Portuguese, Russian, Mandarin, Japanese, Hebrew and Arabic; moderate for Hindi and Bengali; rough for Amharic.

**Coverage.** I counted only the strings the code actually displays (432 with English text), using the app's own lookup, which includes the supplemental dictionaries:

| Interface language | Strings shown translated |
|---|---|
| Hebrew | 151 of 432 (35%) |
| Spanish | 141 (33%) |
| Arabic, Russian, Japanese, Mandarin, Amharic | 137 (32%) |
| French, Portuguese | 132 (31%) |
| Bengali, Hindi | 88 and 87 (20%) |

Most of the untranslated strings are newer screens that pass an English default in the code (`t('key', 'English text')`): the play-mode picker, the vocabulary journey, conversation, and not-found pages. Someone who picks Spanish as their interface language sees mostly English outside Letter River. This is now the largest gap for non-English speakers.

## Recommended order

1. **Interface coverage:** extract the inline English defaults into `en.json`, then translate the missing ~290 keys per language, starting with the screens a beginner sees first (play-mode picker, vocabulary journey). The existing generator pattern (DeepL plus review) fits.
2. **Native-speaker pass** on the 22 weak interface strings and the 6 open word items ([NATIVE-REVIEW.md](NATIVE-REVIEW.md)).
3. **Preview languages:** complete the alphabets, or keep Words and Sentences locked until the letters are taught.
4. **Cafe Talk:** add sense notes to the headwords.
5. **Conversation:** allow a per-sentence romanization override before adding sentences with gender or context homographs.

## Addendum: interface translation and form of address (2026-12-23)

- Interface coverage: every en.json key is translated in Hebrew, Arabic, Russian,
  Japanese, Mandarin and Amharic; 97-99% elsewhere (remaining: names and cognates).
  696 hardcoded English strings in 58 components now go through `t()`.
- Adversarial review used planted errors to measure the reviewers: 8/8, 10/10 and 7/7 caught.
  The sample of the last batch (386 of ~3,000 strings) had 2 real errors (0.5%).
  Errors clustered in single-word glosses (`reading.meaning.*`) whose English is ambiguous
  ("still", "yet", "just", "late").
- Form of address is now one register per language: French tu, Spanish tú,
  Portuguese você, Russian вы, Hebrew gender-neutral plural, Arabic masculine singular,
  Hindi आप, Bengali আপনি, Mandarin 你, Japanese polite, Amharic polite (~740 strings).
- Stale translations found: 16 badge goals omitted the `{{goal}}` count in all languages;
  the Read-tab tour text still described the old "language info" tab; the setup modal
  showed a literal `{{noun}}` in 9 languages. All fixed.
- Native-speaker review still recommended, Amharic, Bengali and Hindi first (reviewer
  confidence was medium there).

## Addendum: word glosses checked against Hebrew (2026-12-23)

The 160 word glosses (`reading.meaning.*`) and the Cafe Talk practice lexicons were
checked concept by concept against the Hebrew source word, in all 12 languages.
Four reviewers checked every line and caught all 11 planted errors.

- Glosses: 164 changed. Six (so, I, he, we, go, do) were raw English in 9 languages,
  and "no" was English too (in Portuguese it reads as "in the"). Ambiguous English
  words had been translated in the wrong sense: "too" as "excessively", "yet" as
  "however", "either" as "neither", Spanish "mañana" for בוקר, Portuguese
  "estranho" for זר. Regression test: `src/i18n/readingGlosses.test.js`.
- Practice words (what learners study in Arabic, Russian, Spanish, French, Portuguese,
  Japanese and Mandarin Cafe Talk): 129 changed, with transliterations updated.
  Same wrong senses as above, plus verbs taught as nouns (love → "amor"), false friends
  (Portuguese "entretanto" = "however"), formal "you" for אתה, and Spanish "book" taught
  as "reservar".
- Data notes, not changed:
  - Hebrew uses one word for several concept pairs: still/yet עדיין, also/too גם,
    like/love לאהוב, make/do לעשות, home/house בית, so/then אז, fine/good טוב.
    Learners cannot tell these pairs apart from the Hebrew.
  - "either" is או ("or"), and "neither" is a phrase.
  - The Hindi, Bengali and Amharic lexicons are still English, so their Cafe Talk stays hidden.
