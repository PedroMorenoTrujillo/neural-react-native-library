const fs = require('node:fs');
const path = require('node:path');
const dir = path.resolve(__dirname, '../../.candidate');
const file = path.join(dir, 'package.json');
const manifest = JSON.parse(fs.readFileSync(file));
if (manifest.name !== 'neural-parity') throw Error('Expected the isolated parity app');
for (const name of ['main.ts', 'tsconfig.json', 'metro.config.js']) {
  fs.copyFileSync(path.join(__dirname, 'angular', name), path.join(dir, name));
}
manifest.main = 'main.ts';
fs.writeFileSync(file, JSON.stringify(manifest, null, 2));
