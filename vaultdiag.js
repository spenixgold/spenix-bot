// vaultdiag.js — read-only diagnostic, touches nothing
const fs = require('fs');
const path = require('path');
const { downloadMediaMessage, getContentType, normalizeMessageContent } = require('@whiskeysockets/baileys');
const CWD = process.cwd();
console.log('=== VAULT DIAGNOSTIC ===');
console.log('cwd:', CWD);
console.log('__dirname:', __dirname);
const candidates = ['vault.json','mediavault.json','media_vault.json','toolvault.json','tool_vault.json','tools.json', path.join(CWD,'data','vault.json'), path.join(CWD,'data','mediavault.json'), path.join(CWD,'data','toolvault.json')];
const seen = new Set();
for (const c of candidates) {
  const p = path.resolve(CWD, c);
  if (seen.has(p)) continue; seen.add(p);
  const exists = fs.existsSync(p);
  console.log(`\n[${exists ? 'OK ' : 'MISS'}] ${p}`);
  if (exists) {
    try {
      const raw = fs.readFileSync(p,'utf8');
      const j = JSON.parse(raw);
      const keys = Object.keys(j);
      console.log(' bytes:', raw.length, 'keys:', keys.length, keys.slice(0,5));
      console.log(' sample:', JSON.stringify(j[keys[0]]).slice(0,200));
    } catch(e){ console.log(' ❌ INVALID JSON:', e.message); }
  }
}
for (const d of ['media','vault','data/media','mediavault']) {
  const p = path.resolve(CWD, d);
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) {
    const files = fs.readdirSync(p);
    console.log(`\n[DIR] ${p} (${files.length} files) sample:`, files.slice(0,3).join(', '));
  }
}
console.log('\n=== downloadMediaMessage self-test ===');
console.log('getContentType:', getContentType({imageMessage:{}}));
console.log('downloadMediaMessage type:', typeof downloadMediaMessage);
try { console.log('baileys version:', require('@whiskeysockets/baileys/package.json').version); } catch {}
