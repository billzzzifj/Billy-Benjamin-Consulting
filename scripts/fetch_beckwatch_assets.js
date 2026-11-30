const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const targetDir = path.resolve('public/assets/beckwatch');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const assets = [
  {
    name: 'hero-ordine-watch.jpg',
    url: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1600&q=85'
  },
  {
    name: 'dial-instrument-black.jpg',
    url: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1200&q=85'
  },
  {
    name: 'dial-porcelain-matte.jpg',
    url: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1200&q=85'
  },
  {
    name: 'dial-raw-steel.jpg',
    url: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=1200&q=85'
  },
  {
    name: 'movement-sw200-macro.jpg',
    url: 'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=1400&q=85'
  },
  {
    name: 'watchmaker-bench-tools.jpg',
    url: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?auto=format&fit=crop&w=1400&q=85'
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
      const fallback = path.join(targetDir, 'hero-ordine-watch.jpg');
      if (fs.existsSync(fallback) && fs.statSync(fallback).size > 10000) {
        fs.copyFileSync(fallback, dest);
      }
    }
  } catch (e) {
    console.warn(`[ERROR] ${asset.name}: ${e.message}`);
  }
}
console.log('[BECK WATCH ASSETS] Complete.');
