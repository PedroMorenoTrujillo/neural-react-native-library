const fs = require('node:fs');
const path = require('node:path');
const dir = path.resolve(__dirname, '../../.candidate');
const [start, kind] = process.argv.slice(2);
if (!/^[1-3]\d$/.test(start) || !['angular', 'react'].includes(kind))
  throw Error('Expected start scene and renderer');
const main = kind === 'angular' ? 'main.ts' : 'index.jsx';
const pkg = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
if (pkg.name !== 'neural-parity' || pkg.main !== main || fs.lstatSync(dir).isSymbolicLink())
  throw Error('Prepare the isolated app for the selected renderer');
const file = kind === 'angular' ? 'angular/extended.ts' : 'extended.jsx';
fs.writeFileSync(
  path.join(dir, main),
  fs.readFileSync(path.join(__dirname, file), 'utf8').replace('START_SCENE', start),
);
