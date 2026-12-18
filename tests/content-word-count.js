#!/usr/bin/env node
/**
 * Word Count Test
 * Verifies that guide documents meet minimum word count requirements
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

const GUIDE_FILES = [
  'guides/getting-started.md',
  'guides/deadline-tracker.md',
  'guides/school-jargon.md'
];

const MIN_WORDS_PER_GUIDE = 800;
const MIN_TOTAL_WORDS = 3000;

function countWords(text) {
  return text.trim().split(/\s+/).filter(w => w.length > 0).length;
}

function main() {
  console.log('📝 Checking guide word counts...\n');

  let totalWords = 0;
  let passed = 0;
  let failed = 0;

  for (const guideFile of GUIDE_FILES) {
    const fullPath = path.join(ROOT, guideFile);
    if (!fs.existsSync(fullPath)) {
      console.error(`❌ MISSING: ${guideFile}`);
      failed++;
      continue;
    }

    const content = fs.readFileSync(fullPath, 'utf-8');
    const wordCount = countWords(content);
    totalWords += wordCount;

    const status = wordCount >= MIN_WORDS_PER_GUIDE ? '✅' : '❌';
    if (wordCount >= MIN_WORDS_PER_GUIDE) {
      passed++;
    } else {
      failed++;
    }
    console.log(`${status} ${guideFile}: ${wordCount} words (min: ${MIN_WORDS_PER_GUIDE})`);
  }

  const totalStatus = totalWords >= MIN_TOTAL_WORDS ? '✅' : '❌';
  console.log(`\n${totalStatus} Total words across all guides: ${totalWords} (min: ${MIN_TOTAL_WORDS})`);

  console.log(`\n📊 Results: ${passed} guides passed, ${failed} guides failed`);
  
  if (failed > 0 || totalWords < MIN_TOTAL_WORDS) {
    process.exit(1);
  } else {
    console.log('✅ All guides meet word count requirements');
    process.exit(0);
  }
}

main();