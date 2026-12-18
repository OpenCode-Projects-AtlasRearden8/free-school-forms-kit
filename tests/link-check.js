#!/usr/bin/env node
/**
 * Link Checker Test
 * Verifies that all internal markdown links in the project resolve to existing files
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

function findAllMarkdownFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      findAllMarkdownFiles(fullPath, fileList);
    } else if (file.endsWith('.md') || file.endsWith('.html')) {
      fileList.push(fullPath);
    }
  }
  return fileList;
}

function extractLinks(content, filePath) {
  const links = [];
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  let match;
  while ((match = linkRegex.exec(content)) !== null) {
    const href = match[2];
    if (!href.startsWith('http://') && !href.startsWith('https://') && !href.startsWith('mailto:')) {
      links.push({ file: filePath, href, text: match[1] });
    }
  }
  return links;
}

function resolveLink(baseFile, href) {
  const baseDir = path.dirname(baseFile);
  let targetPath;

  if (href.startsWith('/')) {
    targetPath = path.join(ROOT, href.slice(1));
  } else if (href.startsWith('./') || href.startsWith('../') || !href.includes('://')) {
    targetPath = path.resolve(baseDir, href);
  } else {
    return null;
  }

  return targetPath;
}

function main() {
  console.log('🔍 Checking internal links...\n');

  const mdFiles = findAllMarkdownFiles(ROOT);
  let totalLinks = 0;
  let brokenLinks = 0;

  for (const file of mdFiles) {
    const content = fs.readFileSync(file, 'utf-8');
    const links = extractLinks(content, file);

    for (const link of links) {
      totalLinks++;
      const resolved = resolveLink(file, link.href);
      if (!resolved || !fs.existsSync(resolved)) {
        console.error(`❌ BROKEN: ${path.relative(ROOT, file)} → ${link.href}`);
        console.error(`   Text: "${link.text}"`);
        console.error(`   Resolved to: ${resolved || '(invalid)'}`);
        brokenLinks++;
      }
    }
  }

  console.log(`\n📊 Results: ${totalLinks} internal links checked, ${brokenLinks} broken`);
  if (brokenLinks > 0) {
    process.exit(1);
  } else {
    console.log('✅ All internal links resolve correctly');
    process.exit(0);
  }
}

main();