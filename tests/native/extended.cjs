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
let source = fs.readFileSync(path.join(__dirname, file), 'utf8').replace('START_SCENE', start);
if (process.argv.includes('--review')) {
  if (start !== '10') throw Error('Use scene 10 for the regression route');
  const page = kind === 'angular' ? 'this.page()' : 'page';
  const next = page + ' + 1';
  const route = [10, 15, 17, 22, 23, 24, 25, 26, 28];
  if (!source.includes(next)) throw Error('Missing fixture navigation');
  source = source.replace(
    next,
    JSON.stringify(route) + '[' + JSON.stringify(route) + '.indexOf(' + page + ') + 1] ?? 10',
  );
}
fs.writeFileSync(path.join(dir, main), source);
