const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const [serial, dir] = process.argv.slice(2);
assert.match(serial ?? '', /^emulator-\d+$/);
const adb = (...args) => execFileSync('adb', ['-s', serial, ...args], { maxBuffer: 8000000 });
const shell = (...args) => adb('shell', ...args).toString();
const pause = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
const file = '/data/local/tmp/neural-parity.xml';
let xml = '';
function refresh() {
  shell('uiautomator', 'dump', file);
  xml = shell('cat', file);
}
function node(label) {
  const matches = xml
    .split('<node ')
    .filter(
      (n) => n.includes('text="' + label + '"') || n.includes('content-desc="' + label + '"'),
    );
  return matches.find((n) => n.includes('clickable="true"')) ?? matches[0];
}
function expect(label) {
  for (let attempt = 0; attempt < 3; attempt++) {
    if (node(label)) return;
    refresh();
  }
  assert.ok(
    node(label),
    'Missing ' +
      label +
      ' in ' +
      [...xml.matchAll(/(?:text|content-desc)="([^"]+)"/g)].map((m) => m[1]).join(', '),
  );
}
function tap(label, status) {
  expect(label);
  const [, x, y, r, b] = node(label)
    .match(/bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/)
    .map(Number);
  shell('input', 'tap', String((x + r) >> 1), String((y + b) >> 1));
  pause(240);
  refresh();
  expect(status);
  console.log(label, '=>', status);
}
function capture(name) {
  if (!dir) return;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(dir + '/' + name + '.png', adb('exec-out', 'screencap', '-p'));
  fs.writeFileSync(dir + '/' + name + '.xml', xml);
}
const actions = [
  [],
  [['Crear', 'create']],
  [],
  [
    ['Guardar', 'save'],
    ['Bloqueado', 'save'],
    ['Añadir', 'add'],
    ['Angular', 'chiptrue'],
    ['Remove Angular', 'removed'],
  ],
  [
    ['Acepto', 'boxtrue'],
    ['Avisos', 'switchtrue'],
    ['Alpha', 'radioa'],
    ['3 / 5', 'rate3'],
    ['Clear rating', 'rate0'],
  ],
  [
    ['Copiar', 'buttona'],
    ['Cortar', 'buttona'],
    ['Alpha', 'toggle1'],
    ['Gamma', 'toggle2'],
    ['Editar', 'toolb'],
    ['Perfil', 'navb'],
  ],
  [
    ['Show full path', 'Collapse path'],
    ['Casa', 'crumba'],
    ['Edit Nombre', 'detaila'],
    ['Next page', 'page2'],
  ],
];
function motion() {
  tap('Motion', '7-ready');
  expect('Una opción disponible');
  capture('7light');
  tap('Bloqueada', '7-ready');
  tap('Segunda opción', '7-b');
  expect('Otra opción disponible');
  assert.ok(!node('Una opción disponible'));
  capture('7single');
  tap('Change', 'Reset');
  tap('Primera opción', '7-ba');
  expect('Otra opción disponible');
  expect('Una opción disponible');
  capture('7dark');
  tap('Segunda opción', '7-a');
  assert.ok(!node('Otra opción disponible'));
  tap('Next', '8-ready');
  expect('Contenido del panel');
  expect('Pie del panel');
  capture('8light');
  for (const mode of ['light', 'dark']) {
    if (mode === 'dark') {
      tap('Change', 'Reset');
      capture('8dark');
    }
    tap('Editor', 'Editing');
    tap('Detalles del panel', '8-shut');
    expect('Idle');
    assert.ok(!node('Editor') && !node('Pie del panel'));
    expect('Siempre visible');
    capture('8closed' + mode);
    tap('Detalles del panel', '8-open');
    expect('Pie del panel');
  }
  tap('Next', '9-ready');
  expect('Operación completada');
  expect('Contenido extra');
  capture('9light');
  tap('Change', 'Reset');
  capture('9dark');
  tap('Reset', 'Change');
  tap('Cerrar aviso', '9-closed');
  assert.ok(!node('Operación completada'));
  expect('Información');
  capture('9closed');
}
try {
  shell('am', 'start', '-S', '-n', 'dev.neural.parity/.MainActivity');
  pause(1200);
  if (process.argv.includes('--motion')) motion();
  else
    for (let i = 0; i < actions.length; i++) {
      expect(i + '-ready');
      if (i === 0) {
        expect('Nuevo');
        expect('Descarga · 65%');
        expect('Cargando');
      }
      if (i === 2) {
        expect('Ada Lovelace');
        expect('1 more people');
        expect('Inicio, Completed');
        expect('Agua · 1');
      }
      capture(i + 'light');
      tap('Change', 'Reset');
      if (i === 0) expect('Descarga · 100%');
      if (i === 1) expect('Obligatorio');
      if (i === 2) expect('2 more people');
      capture(i + 'dark');
      tap('Reset', 'Change');
      for (const [label, result] of actions[i])
        tap(label, result === 'Collapse path' ? result : i + '-' + result);
      if (actions[i].length) capture(i + 'active');
      if (i < 6) tap('Next', i + 1 + '-ready');
    }
} finally {
  shell('rm', '-f', file);
}
