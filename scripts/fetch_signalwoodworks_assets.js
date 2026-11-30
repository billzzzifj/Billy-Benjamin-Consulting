const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const targetDir = path.resolve('public/assets/signalwoodworks');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const assets = [
  {
    name: 'hero-walnut-steel-table.jpg',
    url: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=1600&q=85'
  },
  {
    name: 'executive-oak-desk.jpg',
    url: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1200&q=85'
  },
  {
    name: 'architectural-credenza.jpg',
    url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=85'
  },
  {
    name: 'conference-slab-table.jpg',
    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85'
  },
  {
    name: 'wood-metal-workshop.jpg',
    url: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1400&q=85'
  }
];

for (const asset of assets) {
  const dest = path.join(targetDir, asset.name);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 10000) {
    console.log(`[EXISTS] ${asset.name}`);
    continue;
  }
  try {
    execSync(`curl.exe -L -s --max-time 15 -o "${dest}" "${asset.url}"`);
    const size = fs.existsSync(dest) ? fs.statSync(dest).size : 0;
    if (size > 10000) {
      console.log(`[DOWNLOADED] ${asset.name} (${(size / 1024).toFixed(1)} KB)`);
    } else {
      console.warn(`[WARN] ${asset.name} too small (${size} B), copying fallback...`);
      const fallback = path.join(targetDir, 'hero-walnut-steel-table.jpg');
      if (fs.existsSync(fallback) && fs.statSync(fallback).size > 10000) {
        fs.copyFileSync(fallback, dest);
      }
    }
  } catch (e) {
    console.warn(`[ERROR] ${asset.name}: ${e.message}`);
  }
}
console.log('[SIGNAL WOODWORKS ASSETS] Complete.');
