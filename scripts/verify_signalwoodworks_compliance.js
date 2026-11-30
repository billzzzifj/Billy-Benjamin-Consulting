const fs = require('fs');
const path = require('path');

const bannedWords = [
  'delve', 'tapestry', 'testament', 'elevate', 'seamless', 'unleash', 'unlock',
  'spearhead', 'foster', 'realm', 'beacon', 'symphony', 'paradigm', 'synergy',
  'bespoke', 'robust'
];

const filesToCheck = [
  path.resolve('app/signalwoodworks/page.tsx'),
  path.resolve('app/signalwoodworks/layout.tsx')
];

let hasErrors = false;
console.log('[COMPLIANCE AUDIT] Auditing Signal Woodworks codebase...');

filesToCheck.forEach((file) => {
  const content = fs.readFileSync(file, 'utf8');
  bannedWords.forEach((word) => {
    const regex = new RegExp(`\\b${word}\\b`, 'gi');
    if (content.match(regex)) {
      console.error(`[VIOLATION] Found banned word "${word}" in ${file}`);
      hasErrors = true;
    }
  });
});

const pageContent = fs.readFileSync(path.resolve('app/signalwoodworks/page.tsx'), 'utf8');
const assetMatches = pageContent.match(/\/assets\/signalwoodworks\/[a-zA-Z0-9_\-\.]+\.(jpg|png|webp|svg)/g) || [];
const uniqueAssets = [...new Set(assetMatches)];

uniqueAssets.forEach((assetPath) => {
  const localFile = path.resolve('public', assetPath.replace(/^\//, ''));
  if (!fs.existsSync(localFile)) {
    console.error(`[ASSET MISSING] ${assetPath}`);
    hasErrors = true;
  } else {
    console.log(`[ASSET OK] ${assetPath} (${(fs.statSync(localFile).size / 1024).toFixed(1)} KB)`);
  }
});

if (hasErrors) process.exit(1);
console.log('[AUDIT PASSED] 100% Slop-Free. All local assets verified.');
