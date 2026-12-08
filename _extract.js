const fs = require('fs');
const path = require('path');
const dir = __dirname;
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
const m = html.match(/<script>([\s\S]*)<\/script>/);
if (!m) { console.error('SCRIPT_NOT_FOUND'); process.exit(1); }
fs.writeFileSync(path.join(dir, '_check.js'), m[1], 'utf8');
console.log('EXTRACTED', m[1].length, 'chars');