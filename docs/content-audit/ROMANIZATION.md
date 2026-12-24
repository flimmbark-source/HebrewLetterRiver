# Romanization style guide

Each language uses one romanization scheme in every game (Letter River, Bridge Builder, Deep Script, Cafe Talk, reading modules, conversations). Enforced by `src/data/romanization.test.js`.

**Typing is forgiving.** The grader ignores diacritics and apostrophes. It treats ch = kh, tz = ts, a silent final h (toda = todah) and a final -ay = -ai as the same. Old spellings are kept in `variants`. A learner who types a common alternative is still marked right; these rules only decide what the app *shows*.

The schemes follow what each language's learner materials most often use, and what most of this app's content already used, adjusted where that pattern would mislead an English reader.

## Hebrew
| Sound | Write | Examples |
|---|---|---|
| ח, soft כ/ך | ch | mishpacha, lechem, tzarich |
| צ/ץ | tz | atzuv, rotzeh, tzahov |
| Silent final ה after a | nothing | toda, ata, teshuva (exceptions: Torah, menorah) |
| Silent final ה after e | eh | rotzeh, moreh, yafeh, zeh |
| ע/א break between vowels | ' | la'asot, me'od, she'ela, ta'im |
| Vocal shva | e | teshuva, pegisha |
| Syllable-final glide | ai | ulai, matai, dai, laila |
| י before a vowel | y | bayit, chayim |
| Prefix taught as a separate piece (tiles, grammar notes) | hyphen | ve-, le-, ha-yalda, ba-sha'a |
| Prefix that is part of a set word or infinitive | no hyphen | be'etzem, la'asot, lada'at |

Final -eh stops "more", "male" or "kise" being read as English words. Without the apostrophe, Hebrew "laasot" would look like the long vowel "aa" that the Arabic lists use.

## Arabic
Long vowels are doubled (kitaab, jamiil, salaam). ع and ء are written ' (na'am, 'amal). The article is al- with no assimilation, and shadda doubles the consonant (fakkar). Word lists don't mark emphatics; the letter course keeps ḥ so ح and ه get different labels.

## Mandarin
Hanyu Pinyin with tone marks, always. Neutral tones are unmarked (xièxie, péngyou, dōngxi). 一 and 不 show their spoken tone change (yíqiè, bú shì). Words are separated as in standard pinyin orthography (shénme dōu méiyǒu, hěn kuài); dictionary tones are kept where speech varies (shìshíshàng), and an apostrophe marks a syllable boundary before a, e or o (rán'ér). 谁 is shéi (everyday speech).

## Japanese
Hepburn (shi, chi, tsu, fu, ji). Long vowels follow the kana: おう → ou (arigatou), おお → oo (toori), ー doubles the vowel (koohii). The particle は is wa. Verbs are spaced from suru/iru.

## Russian
kh (х), ts (ц), ch, sh, shch, zh. ь is ' (den', sem'ya). е at the start of a word or after a vowel is ye (yeda, issledovaniye). ё is yo, and is always written ё in learner text (ребёнок, всё). -ый is -yy.

## Hindi
ā = aa, but a at the end of a word (khaana, neela) and before another vowel (bhai). ī = ee, but i at the end of a word (teen, paani, nadi). ū = oo (doodh, sooraj). A silent final schwa isn't written (samay, vidyaalay). Aspirates are written with h (kh, gh, chh, th, dh, ph, bh), so अच्छा is achchha.

## Bengali
আ = a, অ = o (ami, mon, bhalo). Bengali has no long/short vowel contrast, so there is no aa/ee: ই and ঈ are both i, and উ and ঊ are both u. Words are spelled as pronounced: শ/স usually sh (shurjo, shomoy), and a ya-phala doubles the consonant (biddaloy).

## Amharic
Vowel orders: e (1st), u, i, a, e, i/none (6th), o. ቀ = q (qen, fiqir, iwqet) so it never looks like ከ = k. ጠ = t' (t'iru). ጸ/ፀ = ts (no plain ts exists). ሀ/ሐ/ኀ = h and ሰ/ሠ = s, because modern Amharic pronounces each group the same.

## Latin-script languages
Spanish, French, Portuguese and English show the word itself, with its accents.
