const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');

const dir = path.resolve(__dirname, '../../.candidate');
if (process.argv.includes('--refresh')) {
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'package.json')));
  if (manifest.name !== 'neural-parity' || fs.lstatSync(dir).isSymbolicLink()) {
    throw Error('Expected the isolated parity app');
  }
} else {
  fs.mkdirSync(dir);
}
fs.writeFileSync(path.join(dir, 'media-samples.ts'), require('./media-fixture.cjs'));
const npm = (...args) => execFileSync('npm', args, { encoding: 'utf8' });
const [pack] = JSON.parse(npm('pack', '--json', '--pack-destination', dir));
const file = path.join(dir, pack.filename);
const digest = createHash('sha512').update(fs.readFileSync(file)).digest('base64');
if ('sha512-' + digest !== pack.integrity) throw Error('Package checksum mismatch');
fs.writeFileSync(
  path.join(dir, 'package.json'),
  JSON.stringify({
    name: 'neural-parity',
    version: '1.0.0',
    private: true,
    main: 'index.jsx',
  }),
);
npm('install', '--prefix', dir, '--omit=peer', '--offline', '--no-audit', '--no-fund', file);
const installed = path.join(dir, 'node_modules', pack.name);
if (fs.lstatSync(installed).isSymbolicLink()) throw Error('Expected physical package');
for (const { path: entry } of pack.files) {
  if (!fs.readFileSync(path.join(installed, entry)).equals(fs.readFileSync(entry))) {
    throw Error('Package file mismatch: ' + entry);
  }
}
for (const entry of ['app.json', 'index.jsx', 'metro.config.js', 'consumer.tsx']) {
  fs.copyFileSync(path.join(__dirname, entry), path.join(dir, entry));
}
execFileSync(
  process.execPath,
  [
    require.resolve('typescript/bin/tsc'),
    '--noEmit',
    '--strict',
    '--skipLibCheck',
    '--ignoreConfig',
    '--target',
    'ES2022',
    '--module',
    'Node16',
    '--jsx',
    'react-jsx',
    path.join(dir, 'consumer.tsx'),
  ],
  { stdio: 'inherit' },
);
// Expo prebuild needs to see these peers. Resolve them from the shared parent install.
const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'package.json')));
manifest.dependencies['react-native-svg'] =
  require('../../package.json').peerDependencies['react-native-svg'];
for (const name of [
  'expo',
  'react',
  'react-native',
  'react-native-safe-area-context',
  'expo-document-picker',
]) {
  manifest.dependencies[name] = require('../../package.json').devDependencies[name];
}
fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify(manifest, null, 2));
console.log(pack.integrity, pack.files.length, 'files verified');
