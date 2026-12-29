const assert = require('node:assert/strict');
const fs = require('node:fs');
const { execFileSync } = require('node:child_process');
const pkg = require('../package.json');
const [pack] = JSON.parse(execFileSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], {encoding: 'utf8'}));
assert.equal(pkg.license, 'MIT');
assert.equal(pkg.name, '@neural-ui/react-native');
const files = new Set(pack.files.map(file => file.path));
const expected = new Set(['package.json', 'LICENSE', 'NOTICE', 'README.md']);
for (const name of fs.readdirSync('src')) {
  assert.match(name, /^[a-z0-9-]+[.]tsx?$/);
  for (const ext of ['.js', '.d.ts']) expected.add('dist/' + name.split('.')[0] + ext);
}
assert.deepEqual(files, expected);
assert.equal(pkg.main, pkg.exports['.'].default);
assert.equal(pkg.types, pkg.exports['.'].types);
for (const entry of Object.values(pkg.exports)) {
  for (const type of ['types', 'default']) assert.ok(files.has(entry[type].slice(2)), entry[type]);
}
console.log(files.size, 'files and', Object.keys(pkg.exports).length, 'exports verified');
