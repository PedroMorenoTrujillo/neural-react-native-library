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
function typeAt(index, value, status) {
  refresh();
  const fields = xml.split('<node ').filter((n) => n.includes('class="android.widget.EditText"'));
  assert.ok(fields[index], 'Missing input ' + index);
  const [, x, y, r, b] = fields[index].match(/bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/).map(Number);
  shell('input', 'tap', String(r - 34), String((y + b) >> 1));
  pause(480);
  shell('input', 'keyevent', 'KEYCODE_MOVE_END');
  shell('input', 'text', value);
  pause(320);
  refresh();
  expect(status);
  console.log('typed', index, status);
  if (/mInputShown=true/.test(shell('dumpsys', 'input_method')))
    shell('input', 'keyevent', 'KEYCODE_BACK');
  pause(250);
}
function themes(n) {
  expect(n + '-ready');
  capture(n + 'light');
  tap('Change', 'Reset');
  capture(n + 'dark');
  tap('Reset', 'Change');
}
function fields() {
  themes(10);
  tap('Mostrar', '10-shown');
  capture('10shown');
  tap('Ocultar', '10-hidden');
  typeAt(0, '1234', '10-aAda123');
  typeAt(1, '12', '10-n9');
  tap('Next', '11-ready');
  themes(11);
  tap('Increase Total', '11-v4');
  tap('Increase Total', '11-v5');
  tap('Decrease Total', '11-v4');
  tap('Nombre, Eva', '11-edit');
  capture('11edit');
  tap('Anular', '11-cancel');
  tap('Nombre, Eva', '11-edit');
  typeAt(2, '2', '11-edit');
  tap('Aplicar', '11-sEva2');
  typeAt(0, '1234', '11-m1234');
  expect('12-34');
}
function search() {
  themes(12);
  assert.ok(!node('Duplicado'));
  tap('Verde', '12-listac');
  capture('12selected');
  typeAt(0, 'pa', 'Paris');
  assert.ok(!node('Roma'));
  tap('Paris', '12-cityp');
  tap('Next', '13-ready');
  themes(13);
  tap('Azul', '13-fa');
  capture('13selected');
  tap('Limpiar', '13-f');
  typeAt(0, 'fac', '13-qfac');
  assert.ok(!node('Salir'));
  tap('Fácil', '13-f');
}
function controls() {
  themes(17);
  shell('input', 'tap', '112', '460');
  pause(550);
  shell('input', 'text', '1234');
  pause(400);
  refresh();
  expect('17-otp1234');
  if (/mInputShown=true/.test(shell('dumpsys', 'input_method')))
    shell('input', 'keyevent', 'KEYCODE_BACK');
  pause(300);
  typeAt(1, 'Nuevo', '17-otp1234');
  tap('Add', '17-tags2');
  tap('Remove React', '17-tags1');
  capture('17active');
  tap('Next', '18-ready');
  themes(18);
  tap('Increase Nivel', '18-v30');
  capture('18active');
  const field = xml
    .split('<node ')
    .find(
      (n) =>
        n.includes('class="android.widget.EditText"') && n.includes('content-desc="Solo lectura"'),
    );
  assert.ok(field?.includes('enabled="false"'));
  shell('input', 'tap', '350', '948');
  pause(400);
  assert.ok(!/mInputShown=true/.test(shell('dumpsys', 'input_method')));
  refresh();
  expect('18-v30');
  shell('input', 'swipe', '382', '475', '866', '475', '450');
  pause(380);
  refresh();
  expect('18-v100');
  tap('Decrease Nivel', '18-v90');
}
function lists() {
  themes(19);
  tap('Billete', 'Move to Fin');
  capture('19open');
  tap('Move to Fin', '19-moveb');
  tap('Add Roma', '19-pr');
  tap('Move up Roma', '19-rp');
  capture('19active');
  tap('Remove Paris', '19-r');
  tap('Next', '20-ready');
  themes(20);
  tap('Dato 00', '20-v0');
  tap('Refresh', '20-refresh');
  tap('Roma', '20-pr');
  capture('20active');
  shell('input', 'swipe', '499', '837', '499', '379', '510');
  pause(800);
  refresh();
  // Accessibility can retain a clipped, recycled element with an inverted rectangle.
  const visible = xml.split('<node ').flatMap((n) => {
    const label = n.match(/content-desc="Dato (\d+)"/),
      box = n.match(/bounds="\[\d+,(\d+)\]\[\d+,(\d+)\]"/);
    if (!label || !box || Number(box[2]) > 914 || Number(box[2]) - Number(box[1]) < 120) return [];
    return [Number(label[1])];
  });
  const shifted = visible.find((id) => id >= 2);
  assert.notEqual(shifted, undefined, 'An initially clipped row must move into the viewport');
  tap('Dato ' + String(shifted).padStart(2, '0'), '20-v' + shifted);
  tap('Next', '21-ready');
  rows();
}
function rows() {
  themes(21);
  tap('Reverse order', '21-desc');
  pause(500);
  refresh();
  capture('21active');
  tap('Refresh', '21-refresh');
  tap('Roma', '21-r');
  typeAt(0, 'Par', '21-qPar');
  expect('Paris');
  assert.ok(!node('Roma'));
}
function checkOtp() {
  expect('17-ready');
  capture('17light');
  shell('input', 'tap', '112', '460');
  pause(500);
  shell('input', 'text', '1234');
  pause(450);
  refresh();
  expect('17-otp1234');
  if (/mInputShown=true/.test(shell('dumpsys', 'input_method')))
    shell('input', 'keyevent', 'KEYCODE_BACK');
  pause(330);
  refresh();
  capture('17filled');
}
function review() {
  themes(10);
  const field = xml
    .split('<node ')
    .find(
      (n) =>
        n.includes('class="android.widget.EditText"') && n.includes('content-desc="Solo lectura"'),
    );
  assert.ok(field?.includes('enabled="false"'));
  const [l, t, r, b] = field
    .match(/bounds="[^"]+"/)[0]
    .match(/\d+/g)
    .map(Number);
  shell('input', 'tap', String((l + r) >> 1), String((t + b) >> 1));
  pause(500);
  assert.ok(!/mInputShown=true/.test(shell('dumpsys', 'input_method')));
  refresh();
  expect('Fijo');
  capture('10readonly');
  tap('Next', '15-ready');
  capture('15before');
  tap('Move later Ventas', '15-ba');
  capture('15moved');
  tap('Edad', '15-asc');
  tap('Cliente Luis, Edad 8', '15-rowb');
  capture('15active');
  tap('Next', '17-ready');
  checkOtp();
  tap('Next', '22-ready');
  overlays();
  tap('Next', '24-ready');
  tap('Confirmar', 'Confirm');
  capture('24confirm');
  tap('Cancel', '24-no');
  tap('Change', 'Reset');
  tap('Confirmar', 'Confirm');
  capture('24dark');
  tap('Confirm', '24-yes');
  tap('Next', '25-ready');
  tap('Lateral', 'Destinos');
  capture('25side');
  tap('Roma', '25-r');
  tap('Change', 'Reset');
  tap('Lateral', 'Destinos');
  capture('25full');
  tap('Close navigation', 'Next');
  tap('Next', '26-ready');
  tap('Quick actions', 'Paris');
  capture('26dial');
  tap('Roma', '26-r');
  tap('Next', '28-ready');
  tap('Fecha, Choose date', '2024-02-29');
  capture('28sheet');
  tap('2024-02-29', '28-d29');
}
function overlays() {
  themes(22);
  tap('Opciones', 'Paris');
  capture('22menu');
  tap('Paris', '22-xp');
  tap('Viaje', '22-press');
  const [l, t, r, b] = node('Viaje')
      .match(/bounds="[^"]+"/)[0]
      .match(/\d+/g)
      .map(Number),
    x = String((l + r) >> 1),
    y = String((t + b) >> 1);
  shell('input', 'swipe', x, y, x, y, '710');
  pause(420);
  refresh();
  expect('Roma');
  capture('22long');
  tap('Roma', '22-yr');
  tap('Info', 'Contenido');
  capture('22info');
  tap('Close information', 'Next');
  tap('Next', '23-ready');
  themes(23);
  tap('Ciudad, Choose', 'Paris');
  capture('23open');
  typeAt(0, 'Par', 'Paris');
  refresh();
  assert.ok(!node('Roma'));
  tap('Paris', '23-xp');
  tap('Archivo, Choose item', 'Carpeta Expand');
  tap('Carpeta Expand', 'Carta');
  capture('23tree');
  tap('Carta', '23-ya');
  tap('Ruta, Choose item', 'Carpeta');
  tap('Carpeta', 'Carta');
  tap('Back', 'Factura');
  tap('Carpeta', 'Carta');
  capture('23path');
  tap('Carta', '23-za');
  capture('23active');
}
function surfaces() {
  expect('24-ready');
  tap('Dialogo', 'Ficha');
  capture('24modal');
  tap('Close', '24-action');
  tap('Confirmar', 'Confirm');
  capture('24confirm');
  tap('Cancel', '24-no');
  tap('Change', 'Reset');
  tap('Confirmar', 'Confirm');
  capture('24dark');
  tap('Confirm', '24-yes');
  tap('Next', '25-ready');
  tap('Hoja', 'Detalles');
  capture('25sheet');
  const [l, t, r, b] = node('Detalles')
      .match(/bounds="[^"]+"/)[0]
      .match(/\d+/g)
      .map(Number),
    x = String((l + r) >> 1),
    y = (t + b) >> 1;
  shell('input', 'swipe', x, String(y), x, String(y + 345), '310');
  pause(500);
  refresh();
  expect('25-bye');
  tap('Lateral', 'Destinos');
  capture('25side');
  tap('Roma', '25-r');
  tap('Change', 'Reset');
  tap('Hoja', 'Detalles');
  capture('25dark');
  tap('Close', '25-bye');
  tap('Lateral', 'Destinos');
  capture('25full');
  tap('Close navigation', 'Next');
  tap('Next', '26-ready');
  themes(26);
  tap('Quick actions', 'Paris');
  capture('26dial');
  tap('Roma', '26-r');
  tap('Aviso', 'Undo');
  capture('26toast');
  tap('Undo', '26-undo');
  tap('Change', 'Reset');
  tap('Aviso', 'Dismiss');
  capture('26notice');
  tap('Dismiss', 'Reset');
}
function dates() {
  themes(27);
  tap('Edit Cita', '27-edita');
  tap('Delete Cita', '27-deletea');
  tap('Add event', '27-add29');
  tap('2024-02-28', '27-d28');
  capture('27day');
  tap('February', 'Next year');
  capture('27month');
  tap('2024', 'Next 12 years');
  capture('27years');
  tap('2025', 'Next year');
  tap('March', '2025-03-01');
  tap('Previous month', '2025-02-01');
  tap('Next', '28-ready');
  themes(28);
  tap('Fecha, Choose date', '2024-02-29');
  capture('28sheet');
  tap('2024-02-29', '28-d29');
  tap('Salida', '28-s2');
  capture('28active');
  tap('Next week', '28-w13');
  capture('28empty');
  tap('Previous week', '28-w06');
  tap('Visita', '28-s1');
}
function media() {
  themes(29);
  tap('Pause slideshow', 'Play slideshow');
  shell('input', 'swipe', '856', '625', '230', '625', '330');
  pause(690);
  refresh();
  expect('29-i1');
  capture('29slide');
  tap('Bosque', 'Zoom in');
  capture('29viewer');
  tap('Zoom in', '200%');
  capture('29zoom');
  tap('Zoom out', '100%');
  tap('Next image', '3 / 3');
  capture('29next');
  tap('Close viewer', '29-i2');
  tap('Error local', 'Image could not be loaded');
  capture('29failure');
  tap('Close viewer', '29-closed');
  tap('Next', '30-ready');
  themes(30);
  tap('Rio', 'Zoom in');
  capture('30view');
  tap('Close viewer', '30-i2');
  tap('Next', '31-ready');
  themes(31);
  tap('Upload local.png', '31-ok');
  capture('31complete');
  tap('Remove local.png', '31-f0');
  capture('31empty');
  const [l, t, r, b] = node('Choose files')
    .match(/bounds="[^"]+"/)[0]
    .match(/\d+/g)
    .map(Number);
  shell('input', 'tap', String((l + r) >> 1), String((t + b) >> 1));
  pause(1250);
  const foreground = shell('dumpsys', 'window')
    .split('\n')
    .find((l) => l.includes('mCurrentFocus'));
  assert.ok(/documentsui/i.test(foreground ?? ''), 'Expected Android document picker');
  shell('input', 'keyevent', 'KEYCODE_BACK');
  pause(750);
  refresh();
  expect('31-f0');
  assert.ok(node('Choose files').includes('enabled="true"'));
  console.log('Native document picker cancelled');
}
function data() {
  themes(14);
  expect('Primero');
  tap('Martes', '14-ttwo');
  expect('Segundo');
  assert.ok(!node('Primero'));
  shell('input', 'swipe', '884', '395', '110', '395', '380');
  pause(500);
  refresh();
  tap('Domingo', '14-tlast');
  expect('Final');
  tap('Avanzar', '14-step1');
  capture('14active');
  tap('Terminar', '14-done');
  tap('Volver', '14-step0');
  tap('Next', '15-ready');
  themes(15);
  tap('Move later Ventas', '15-ba');
  tap('Edad', '15-asc');
  tap('Cliente Luis, Edad 8', '15-rowb');
  capture('15active');
  tap('Next', '16-ready');
  themes(16);
  tap('Carpeta Expand', '16-open1');
  expect('Carta');
  tap('Carta', '16-sela');
  capture('16active');
  tap('Carpeta Expand', '16-open0');
  assert.ok(!node('Carta'));
  tap('Alerta · Pendiente', '16-n');
  expect('Alerta');
  tap('Leer todo', '16-read2');
  capture('16read');
}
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
  if (process.argv.includes('--search')) search();
  else if (process.argv.includes('--controls')) controls();
  else if (process.argv.includes('--rows')) rows();
  else if (process.argv.includes('--lists')) lists();
  else if (process.argv.includes('--otp')) checkOtp();
  else if (process.argv.includes('--review')) review();
  else if (process.argv.includes('--overlays')) overlays();
  else if (process.argv.includes('--surfaces')) surfaces();
  else if (process.argv.includes('--dates')) dates();
  else if (process.argv.includes('--media')) media();
  else if (process.argv.includes('--data')) data();
  else if (process.argv.includes('--fields')) fields();
  else if (process.argv.includes('--motion')) motion();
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
