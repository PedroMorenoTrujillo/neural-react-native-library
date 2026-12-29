const { execFileSync } = require('node:child_process');
const assert = require('node:assert/strict');
const { setTimeout: delay } = require('node:timers/promises');
const serial = process.argv[2];
assert.match(serial ?? '', /^emulator-\d+$/);
const adb = (...args) => execFileSync('adb', ['-s', serial, 'shell', ...args], { encoding: 'utf8' });

async function state(percent, action) {
  for (let attempt = 0; attempt < 8; attempt++) {
    await delay(500);
    adb('uiautomator', 'dump', '/data/local/tmp/neural-parity.xml');
    const xml = adb('cat', '/data/local/tmp/neural-parity.xml');
    if (!xml.includes('Descarga · ' + percent + '%')) continue;
    assert.ok(xml.includes('Nuevo') && xml.includes('Cargando'));
    const node = xml.split('<node ').find(n => n.includes('"' + action + '"'));
    const bounds = node?.match(/bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/);
    assert.ok(bounds, 'Missing ' + action);
    const [, x, y, right, bottom] = bounds.map(Number);
    console.log(percent, action, x, y, right, bottom);
    return [String((x + right) >> 1), String((y + bottom) >> 1)];
  }
  throw Error('Expected progress ' + percent);
}

async function verify() {
  adb('am', 'start', '-S', '-n', 'dev.neural.parity/.MainActivity');
  adb('input', 'tap', ...await state(65, 'Change'));
  adb('input', 'tap', ...await state(100, 'Reset'));
  await state(65, 'Change');
  adb('rm', '-f', '/data/local/tmp/neural-parity.xml');
}
verify().catch(error => { console.error(error); process.exitCode = 1; });
