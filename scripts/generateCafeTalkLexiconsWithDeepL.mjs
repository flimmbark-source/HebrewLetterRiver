#!/usr/bin/env node

/**
 * Cafe Talk Lexicon Generator using DeepL API
 * 
 * This script generates language-specific lexicons for all Cafe Talk words using DeepL.
 * It creates src/data/readingTexts/cafeTalk/lexicon/<lang>.js for each supported language.
 * 
 * SECURITY REQUIREMENTS:
 * - Reads DEEPL_AUTH_KEY from process.env.DEEPL_AUTH_KEY ONLY
 * - Never logs, writes, or exposes the key
 * - Designed to run in GitHub Codespaces with secrets configured
 * 
 * USAGE:
 *   node scripts/generateCafeTalkLexiconsWithDeepL.mjs              (fill placeholders only)
 *   node scripts/generateCafeTalkLexiconsWithDeepL.mjs --overwrite  (retranslate everything;
 *     this discards hand corrections, so review the diff before committing)
 *
 * Every machine translation still needs human review: single words are
 * ambiguous even with part-of-speech context.
 * 
 * Then run tests/build to ensure validation passes.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import https from 'https';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Validate DeepL API key is available
const DEEPL_AUTH_KEY = process.env.DEEPL_AUTH_KEY;
const OVERWRITE = process.argv.includes('--overwrite');
if (!DEEPL_AUTH_KEY) {
  console.error('ERROR: DEEPL_AUTH_KEY environment variable is not set.');
  console.error('In GitHub Codespaces, add it as a secret and restart.');
  process.exit(1);
}

// Supported languages (from readingTextsByLanguage keys)
const SUPPORTED_LANGUAGES = [
  'hebrew', 'arabic', 'mandarin', 'hindi', 'english',
  'spanish', 'french', 'portuguese', 'russian',
  'japanese', 'bengali', 'amharic'
];

// Languages to skip (already have proper lexicons with transliterations)
const SKIP_LANGUAGES = [
  'english', // Already correct (English words)
  'hebrew'   // Already has Hebrew words + transliterations
];

// Map internal language IDs to DeepL target language codes
const DEEPL_LANGUAGE_MAP = {
  english: 'EN',
  spanish: 'ES',
  french: 'FR',
  portuguese: 'PT-PT', // Using European Portuguese; change to PT-BR for Brazilian
  russian: 'RU',
  mandarin: 'ZH',
  japanese: 'JA',
  hindi: 'HI',
  bengali: 'BN',
  amharic: null, // DeepL doesn't support Amharic - will skip with warning
  arabic: 'AR',
  hebrew: null // DeepL may not support Hebrew - will try or skip
};

// Import the canonical word list
const canonicalPath = path.join(__dirname, '../src/data/readingTexts/cafeTalk/cafeTalkCanonical.js');
let CAFE_TALK_WORDS;

// Dynamically import the canonical list
try {
  const module = await import(`file://${canonicalPath}`);
  CAFE_TALK_WORDS = module.CAFE_TALK_WORDS;
  console.log(`✓ Loaded ${CAFE_TALK_WORDS.length} canonical words from cafeTalkCanonical.js`);
} catch (error) {
  console.error('ERROR: Failed to load cafeTalkCanonical.js:', error.message);
  process.exit(1);
}

/**
 * Call DeepL API to translate text
 * @param {string[]} texts - Array of texts to translate
 * @param {string} targetLang - DeepL target language code
 * @returns {Promise<string[]>} Translated texts
 */
async function translateWithDeepL(texts, targetLang, context) {
  return new Promise((resolve, reject) => {
    const postData = new URLSearchParams();
    texts.forEach(text => postData.append('text', text));
    postData.append('target_lang', targetLang);
    postData.append('source_lang', 'EN');
    if (context) postData.append('context', context);
    postData.append('auth_key', DEEPL_AUTH_KEY);

    const options = {
      hostname: 'api-free.deepl.com',
      path: '/v2/translate',
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData.toString())
      }
    };

    const req = https.request(options, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        if (res.statusCode === 200) {
          try {
            const json = JSON.parse(data);
            const translations = json.translations.map(t => t.text);
            resolve(translations);
          } catch (error) {
            reject(new Error(`Failed to parse DeepL response: ${error.message}`));
          }
        } else {
          reject(new Error(`DeepL API returned status ${res.statusCode}: ${data}`));
        }
      });
    });

    req.on('error', (error) => {
      reject(new Error(`DeepL API request failed: ${error.message}`));
    });

    req.write(postData.toString());
    req.end();
  });
}

// Part of speech for every canonical word. Lone English words are ambiguous
// ("finish", "drink", "like"); without this DeepL picked nouns, imperatives
// and even UI-label translations ("go" -> "go to website").
const VERBS = 'go come see hear say tell ask think know want need like love hate make do get give take find lose try eat drink sleep work study buy pay help wait leave arrive start finish stop'.split(' ');
const ADJECTIVES = 'happy sad angry scared surprised tired excited bored worried confused okay fine great bad terrible wonderful nice beautiful ugly strange early late'.split(' ');
const PRONOUNS = 'I you he she we they who someone everyone nobody something nothing everything'.split(' ');
const NOUNS = 'friend family person people child parent neighbor stranger home house place time day money food water coffee weather book phone car street city country language word thing problem question answer idea'.split(' ');

function partOfSpeech(wordId) {
  if (VERBS.includes(wordId)) return 'verb';
  if (ADJECTIVES.includes(wordId)) return 'adjective';
  if (PRONOUNS.includes(wordId)) return 'pronoun';
  if (NOUNS.includes(wordId)) return 'noun';
  return 'adverb or conjunction';
}

/**
 * DeepL "context" text (not translated, only guides the translation)
 * @param {string} wordId
 * @returns {string}
 */
function contextFor(wordId) {
  const pos = partOfSpeech(wordId);
  const form = pos === 'verb'
    ? 'the dictionary (infinitive) form, not an imperative'
    : pos === 'adjective' ? 'the base masculine singular form' : 'the most common everyday word';
  return `Vocabulary list for beginner language learners. Translate this single English ${pos} as one entry, using ${form}. Not a website or app label.`;
}

/**
 * Post-process translated text
 * @param {string} translated - Translated text
 * @returns {string} Cleaned translation
 */
function postProcessTranslation(translated) {
  return translated.trim().replace(/[.,:;!?¿¡、。，？！]+$/u, '').replace(/^[¿¡]/u, '').trim();
}

/**
 * True when an entry still needs translating. An entry equal to the English
 * word only counts when the whole file is still English placeholders, so
 * genuine cognates (French "question", Spanish "idea") are left alone.
 */
function isPlaceholder(word, value, fileIsPlaceholder) {
  if (value === undefined || value === '') return true;
  return fileIsPlaceholder && value === word.en;
}

/**
 * Translate all words to a target language
 * @param {string} languageId - Internal language ID
 * @param {string} deeplLang - DeepL language code
 * @returns {Promise<Object>} Lexicon object {wordId: translation}
 */
async function generateLexicon(languageId, deeplLang) {
  console.log(`\nTranslating to ${languageId} (DeepL: ${deeplLang})...`);
  
  if (!deeplLang) {
    console.warn(`⚠ DeepL doesn't support ${languageId}. Skipping.`);
    return null;
  }
  
  // If English, just use the canonical words
  if (languageId === 'english') {
    const lexicon = {};
    CAFE_TALK_WORDS.forEach(word => {
      lexicon[word.id] = word.en;
    });
    console.log(`✓ English lexicon created (${Object.keys(lexicon).length} words)`);
    return { lexicon, transliterations: null, changed: [] };
  }
  
  const existing = await loadExisting(languageId);
  const lexicon = { ...existing.lexicon };
  const englishCount = CAFE_TALK_WORDS.filter(word => existing.lexicon[word.id] === word.en).length;
  const fileIsPlaceholder = englishCount > CAFE_TALK_WORDS.length / 2;
  const todo = CAFE_TALK_WORDS.filter(word => OVERWRITE || isPlaceholder(word, existing.lexicon[word.id], fileIsPlaceholder));
  console.log(`  ${todo.length} of ${CAFE_TALK_WORDS.length} entries need translation${OVERWRITE ? ' (--overwrite)' : ''}`);

  // One request per part of speech so each batch gets matching context
  const groups = {};
  for (const word of todo) (groups[partOfSpeech(word.id)] ??= []).push(word);
  for (const words of Object.values(groups)) {
    const translations = await translateWithDeepL(words.map(w => w.en), deeplLang, contextFor(words[0].id));
    words.forEach((word, i) => { lexicon[word.id] = postProcessTranslation(translations[i]); });
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  return { lexicon, transliterations: existing.transliterations, changed: todo.map(w => w.id) };
}

async function loadExisting(languageId) {
  const file = path.join(__dirname, `../src/data/readingTexts/cafeTalk/lexicon/${languageId}.js`);
  if (!fs.existsSync(file)) return { lexicon: {}, transliterations: {} };
  const mod = await import(`file://${file}?t=${Date.now()}`);
  return { lexicon: mod.cafeTalkLexicon ?? {}, transliterations: mod.cafeTalkTransliterations ?? null };
}

/**
 * Write lexicon (and the existing transliterations, untouched) to file
 * @param {string} languageId - Language ID
 * @param {{lexicon: Object, transliterations: Object|null, changed: string[]}} result
 */
function writeLexicon(languageId, { lexicon, transliterations, changed }) {
  const outputPath = path.join(__dirname, `../src/data/readingTexts/cafeTalk/lexicon/${languageId}.js`);
  const ordered = CAFE_TALK_WORDS.map(w => w.id).filter(id => id in lexicon);
  const entry = (obj, id) => `  ${JSON.stringify(id)}: ${JSON.stringify(obj[id])},`;
  const lines = [
    '/**',
    ` * Cafe Talk Lexicon - ${languageId.charAt(0).toUpperCase() + languageId.slice(1)}`,
    ' * Entries were machine-translated with scripts/generateCafeTalkLexiconsWithDeepL.mjs',
    ' * and then reviewed by hand. Edits are welcome; the script only fills',
    ' * placeholders unless run with --overwrite.',
    ' */',
    '',
    'export const cafeTalkLexicon = {',
    ...ordered.map(id => entry(lexicon, id)),
    '};',
    ''
  ];
  if (transliterations) {
    lines.push('export const cafeTalkTransliterations = {', ...ordered.filter(id => id in transliterations).map(id => entry(transliterations, id)), '};', '');
  }
  fs.writeFileSync(outputPath, lines.join('\n'), 'utf8');
  console.log(`  Written to ${outputPath}`);
  const missing = transliterations ? changed.filter(id => id !== 'I') : [];
  if (missing.length) {
    console.warn(`  ⚠ Update cafeTalkTransliterations by hand for: ${missing.join(', ')}`);
  }
}

/**
 * Main execution
 */
async function main() {
  console.log('Cafe Talk Lexicon Generator');
  console.log('============================\n');
  console.log(`DeepL API key: ${DEEPL_AUTH_KEY ? '✓ configured' : '✗ missing'}`);
  console.log(`Supported languages: ${SUPPORTED_LANGUAGES.length}`);
  console.log(`Words to translate: ${CAFE_TALK_WORDS.length}\n`);
  
  const results = {
    success: [],
    skipped: [],
    failed: []
  };
  
  for (const languageId of SUPPORTED_LANGUAGES) {
    const deeplLang = DEEPL_LANGUAGE_MAP[languageId];
    
    try {
      const result = await generateLexicon(languageId, deeplLang);
      
      if (result && (result.changed.length || OVERWRITE)) {
        writeLexicon(languageId, result);
        results.success.push(languageId);
      } else {
        results.skipped.push(languageId);
      }
    } catch (error) {
      console.error(`✗ Failed to generate ${languageId} lexicon:`, error.message);
      results.failed.push(languageId);
    }
  }
  
  console.log('\n============================');
  console.log('Summary:');
  console.log(`✓ Success: ${results.success.length} languages`);
  if (results.success.length > 0) {
    console.log(`  ${results.success.join(', ')}`);
  }
  
  if (results.skipped.length > 0) {
    console.log(`⚠ Skipped: ${results.skipped.length} languages (not supported by DeepL)`);
    console.log(`  ${results.skipped.join(', ')}`);
  }
  
  if (results.failed.length > 0) {
    console.log(`✗ Failed: ${results.failed.length} languages`);
    console.log(`  ${results.failed.join(', ')}`);
    process.exit(1);
  }
  
  console.log('\nNext steps:');
  console.log('1. Update Cafe Talk modules to use lexicons');
  console.log('2. Run tests: npm test');
  console.log('3. Build: npm run build');
}

main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
