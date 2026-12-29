// Regenerate from a local Angular checkout without changing its working tree.
const fs = require('node:fs'),
  path = require('node:path'),
  { execFileSync } = require('node:child_process'),
  ts = require('typescript');
const root = path.resolve(__dirname, '..'),
  repo = path.resolve(process.argv[2] || path.join(root, '../neural-native'));
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');
const git = (...args) =>
  execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8', maxBuffer: 12e6 });
const ref = '3884033c6e10ed978b135cec1a4c1ab6f629983c',
  prefix = 'packages/native/src/';
const source = new Map(),
  load = (name, rev = ref) => {
    const key = rev + ':' + prefix + name;
    if (!source.has(key)) source.set(key, git('show', key));
    return source.get(key);
  };
const cases = require('./native/cases.json'),
  entries = cases.flatMap(({ scene, components }) => components.map((v) => ({ ...v, scene })));
const parse = (name, text) => ts.createSourceFile(name, text, ts.ScriptTarget.Latest, true);
const dense = (s) => s.replace(/\s+/g, ' ').trim(),
  unique = (arr) => [...new Set(arr)].sort();
const all = (s, re, i = 1) => [...s.matchAll(re)].map((m) => m[i]);
const classMap = new Map(),
  interfaces = new Map();
const rnProgram = ts.createProgram(
  fs
    .readdirSync(path.join(root, 'src'))
    .filter((x) => /\.tsx?$/.test(x))
    .map((n) => path.join(root, 'src', n)),
  {
    jsx: ts.JsxEmit.ReactJSX,
    strict: true,
    skipLibCheck: true,
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.Node16,
  },
);
const checker = rnProgram.getTypeChecker();
for (const file of rnProgram.getSourceFiles())
  if (file.fileName.startsWith(root + '/src/'))
    for (const v of file.statements)
      if (ts.isInterfaceDeclaration(v) || ts.isTypeAliasDeclaration(v))
        interfaces.set(v.name.text, v);
const cssVars = (s) => unique(all(s, /var\(\s*(--[\w-]+)/g));
const theme = Object.fromEntries(
  [...load('theme/theme.ts').matchAll(/\[style\.(--neu-[\w-]+)\]="([^"]+)"/g)].map(
    ([, name, v]) => [
      name,
      v
        .replaceAll('resolvedTokens().', '')
        .replace(/ \+ '(px|ms)'/g, '')
        .replace(/textInks\(\)\.(\w+)/, 'neuTonePalette(t, "$1").ink'),
    ],
  ),
);
const register = (file) => {
  for (const v of file.statements)
    if (ts.isClassDeclaration(v) && v.name) classMap.set(v.name.text, v);
};
register(parse('mobile.ts', load('foundation/mobile.ts')));
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
function angularProps(cls, seen = new Set()) {
  if (!cls || seen.has(cls)) return [];
  seen.add(cls);
  const inherited = cls.heritageClauses
    ?.find((c) => c.token === ts.SyntaxKind.ExtendsKeyword)
    ?.types[0]?.expression?.getText();
  const props = angularProps(classMap.get(inherited), seen);
  for (const m of cls.members) {
    const call = m.initializer;
    if (!call || !ts.isCallExpression(call)) continue;
    const fun = call.expression.getText();
    if (!/^(input|model|output)(\.required)?$/.test(fun)) continue;
    const name = m.name.getText(),
      kind = fun.split('.')[0],
      type = call.typeArguments?.[0]?.getText();
    const value =
      kind === 'output'
        ? ''
        : fun.endsWith('.required')
          ? '!'
          : (call.arguments[0]?.getText() ?? 'undefined');
    props.push({ name, kind, type, value });
  }
  return props;
}
function reactProps(name, src) {
  const iface = interfaces.get(name + 'Props');
  if (!iface) return [];
  const file = rnProgram.getSourceFile(path.join(root, src)),
    fn = file.statements.find((v) => ts.isFunctionDeclaration(v) && v.name?.text === name);
  const binding = fn?.parameters?.[0]?.name;
  const defaults = new Map();
  const patterns = [];
  if (binding && ts.isObjectBindingPattern(binding)) patterns.push(binding);
  if (binding && ts.isIdentifier(binding))
    for (const stmt of fn.body?.statements ?? []) {
      if (!ts.isVariableStatement(stmt)) continue;
      for (const d of stmt.declarationList.declarations)
        if (d.initializer?.getText() === binding.text && ts.isObjectBindingPattern(d.name))
          patterns.push(d.name);
    }
  for (const pattern of patterns)
    for (const e of pattern.elements)
      if (e.initializer)
        defaults.set((e.propertyName ?? e.name).getText(), dense(e.initializer.getText()));
  if (name === 'NeuAvatar') {
    const source = file.statements.find(
      (v) => ts.isFunctionDeclaration(v) && v.name?.text === 'AvatarSource',
    );
    for (const element of source.parameters[0].name.elements)
      if (element.initializer) defaults.set(element.name.getText(), element.initializer.getText());
  }
  // Prefer the component's own expression to a shared editor fallback.
  function inspect(node) {
    if (
      ts.isBinaryExpression(node) &&
      node.operatorToken.kind === ts.SyntaxKind.QuestionQuestionToken &&
      ts.isPropertyAccessExpression(node.left) &&
      node.left.expression.getText() === 'props' &&
      (ts.isStringLiteral(node.right) ||
        ts.isNumericLiteral(node.right) ||
        [ts.SyntaxKind.FalseKeyword, ts.SyntaxKind.TrueKeyword].includes(node.right.kind))
    ) {
      defaults.set(node.left.name.text, node.right.getText());
    }
    ts.forEachChild(node, inspect);
  }
  if (fn) inspect(fn);
  if (/use(?:Choice|Field)\(props\)|<TextField\s/.test(file.text)) {
    const field = read('src/text-field.tsx');
    for (const [_, key, literal] of field.matchAll(/props\.(\w+)\s*\?\?\s*('[^']*')/g)) {
      if (key === 'placeholder' && !file.text.includes('<TextField ')) continue;
      if (!defaults.has(key)) defaults.set(key, literal);
    }
    if (field.includes("props.defaultValue ?? ''") && !defaults.has('defaultValue'))
      defaults.set('defaultValue', "''");
    if (file.text.includes('useChoice(props)')) {
      const value = read('src/choice-field.tsx').match(/props\.closeLabel\s*\?\?\s*('[^']*')/);
      if (value) defaults.set('closeLabel', value[1]);
    }
  }
  if (/use(?:Presentation|Open|Media)\(props/.test(file.text)) {
    const value = read('src/presentation.tsx').match(/defaultOpen\s*=\s*(false|true)/);
    if (value) defaults.set('defaultOpen', value[1]);
  }
  if (file.text.includes('useMedia(props)')) {
    const index = read('src/media.ts').match(/defaultIndex\s*=\s*(\d+)/);
    if (index) defaults.set('defaultIndex', index[1]);
    if (read('src/media.ts').includes('items = emptyImages')) defaults.set('items', '[]');
  }
  return checker.getPropertiesOfType(checker.getTypeAtLocation(iface)).map((p) => {
    const type = checker.typeToString(
      checker.getTypeOfSymbolAtLocation(p, iface),
      iface,
      ts.TypeFormatFlags.NoTruncation,
    );
    return {
      name: p.name,
      type: type.replace(/ \| undefined$/, ''),
      value: defaults.get(p.name) ?? (p.flags & ts.SymbolFlags.Optional ? '' : '!'),
    };
  });
}
const out = [],
  write = (s) => out.push(s),
  code = (s) =>
    '\x60' + dense(String(s)).replaceAll('\x60', "'").replaceAll('|', '&#124;') + '\x60',
  seq = (arr) => (arr.length ? arr.map(code).join(' · ') : '—');
write('# Matriz de paridad de Neural Native\n');
write(
  'Generada con ' +
    code('npm run build && node tests/audit.cjs ../neural-native') +
    ' desde ' +
    code(ref) +
    ' y los tipos de este checkout. La [PR de Angular Native](https://github.com/PedroMorenoTrujillo/neural-native/pull/23) agrupa las correcciones. Las escenas históricas conservan sus referencias en PARITY.md. Una coincidencia de nombres o de una escena no certifica el resto de variantes. Ver [medidas y diferencias](PARITY.md).\n',
);
write(
  'El símbolo ! indica un argumento obligatorio. Los valores tras = proceden de señales o parámetros desestructurados. Los valores resueltos dentro de hooks se consultan en el enlace de implementación. La lista CSS incluye reglas locales y clases usadas de mobile.css. Las fórmulas de tema describen la equivalencia que se debe comprobar en React. El listado de lecturas directas de tokens puede excluir estilos heredados o calculados.\n',
);
// Compare literal defaults in both sources without executing code from the reference repository.
function defaults(source) {
  const result = {};
  for (const statement of parse('tokens.ts', source).statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const { name, initializer } of statement.declarationList.declarations) {
      const id = name.getText();
      if (!['NEU_LIGHT_TOKENS', 'NEU_DARK_TOKENS'].includes(id)) continue;
      const values = {};
      for (const p of initializer.arguments[0].properties) {
        if (ts.isSpreadAssignment(p) && result[p.expression.getText()])
          Object.assign(values, result[p.expression.getText()]);
        else if (ts.isPropertyAssignment(p) && ts.isStringLiteral(p.initializer))
          values[p.name.getText()] = p.initializer.text;
        else if (ts.isPropertyAssignment(p) && ts.isNumericLiteral(p.initializer))
          values[p.name.getText()] = Number(p.initializer.text);
        else throw Error('Review token initializer ' + p.getText());
      }
      result[id] = values;
    }
  }
  return result;
}
const assert = require('node:assert/strict');
const reference = defaults(load('foundation/index.ts'));
const foundation = require('../dist/foundation.js');
assert.deepEqual(defaults(read('src/foundation.ts')), reference);
const palettes = ['NEU_LIGHT_TOKENS', 'NEU_DARK_TOKENS'].map((name) => {
  assert.deepEqual(
    foundation[name],
    reference[name],
    'Rebuild with npm run build before checking tokens',
  );
  return reference[name];
});
function resolveBinding(expression, tokens) {
  const ink = expression.match(/^neuTonePalette\(t, "(\w+)"\)\.ink$/);
  if (ink) return foundation.neuTonePalette(tokens, ink[1]).ink;
  const match = expression.match(/^(\w+)(?: \* ([.\d]+)(?: \/ ([.\d]+))?)?$/);
  if (!match || !(match[1] in tokens)) throw Error('Missing binding ' + expression);
  const value = tokens[match[1]];
  return match[2] ? (value * Number(match[2])) / Number(match[3] || 1) : value;
}
write('## Contrato de tema\n');
write(
  'Las dos paletas literales de Angular y React coinciden. Las columnas muestran el resultado esperado al resolver cada fórmula con los valores por defecto. Las tintas se calculan con neuTonePalette de React. La tabla no mide el estilo final de cada nodo.\n',
);
write(
  '| Variable Angular | Fórmula en unidades lógicas | Claro | Oscuro |\n| --- | --- | --- | --- |',
);
for (const [k, v] of Object.entries(theme))
  write('| ' + [k, v, ...palettes.map((t) => resolveBinding(v, t))].map(code).join(' | ') + ' |');
write('\nOtros tokens base sin variable CSS directa\n');
write('| Propiedad | Claro | Oscuro |\n| --- | --- | --- |');
for (const k of Object.keys(palettes[0]).filter((k) => !Object.values(theme).includes(k)))
  write('| ' + [k, ...palettes.map((t) => t[k])].map(code).join(' | ') + ' |');
write('\n## Catálogo\n');
for (const { entry, scene, react, selector } of entries)
  write('- [' + react + '](#' + entry + ') · ' + scene);
const mobile = load('foundation/mobile.css').replace(/\/\*[\s\S]*?\*\//g, '');
const evidence = require('./native/evidence.json');
const names = entries.map((e) => e.entry).sort();
assert.deepEqual(names, Object.keys(evidence).sort(), 'Every catalog entry needs evidence');
assert.deepEqual(
  names,
  Object.keys(require('../package.json').exports)
    .filter((p) => !['.', './theme', './foundation', './haptics'].includes(p))
    .map((p) => p.slice(2))
    .sort(),
  'Missing public export or test fixture',
);
for (const { entry, scene, react, selector } of entries) {
  const rev = ref;
  const name = entry + '/' + entry + '.ts',
    own = load(name, rev),
    anchored = own.includes('NeuAnchoredOverlay'),
    text = anchored ? own + '\n' + load('foundation/anchored-overlay.ts') : own,
    src = 'src/' + entry + '.tsx',
    jsx = [
      read(src),
      ...(anchored ? [read('src/anchored-overlay.tsx')] : []),
      ...(read(src).includes("'./media'") ? [read('src/media.ts')] : []),
      ...['choice-field', 'menu-options', 'presentation']
        .filter((n) => read(src).includes("'./" + n + "'"))
        .map((n) => read('src/' + n + '.tsx')),
    ].join('\n'),
    file = parse(name, own);
  register(file);
  const cls =
    classMap.get(react + 'Component') ||
    file.statements.find(
      (v) => ts.isClassDeclaration(v) && v.getText().includes("selector: '" + selector + "'"),
    );
  const inputs = angularProps(cls),
    props = reactProps(react, src),
    bindings = props.map((p) => p.name);
  const styles = all(text, /styles?:\s*\x60([\s\S]*?)\x60/g);
  styles.push(...all(text, /styles?:\s*'([^']*)'/g));
  for (const css of unique(all(text, /['"]([./\w-]+\.css)['"]/g))) {
    const relative = path.posix.normalize(
      (anchored && css === './anchored-overlay.css' ? 'foundation' : entry) + '/' + css,
    );
    if (relative !== 'foundation/mobile.css') {
      styles.push(load(relative, rev));
      continue;
    }
    const rules = [...mobile.matchAll(/([^{}]+)\{([^}]+)\}/g)];
    for (const [rule, sels] of rules)
      if (
        all(sels, /\.([\w-]+)/g).some((cls) =>
          new RegExp('(^|[^\\w-])' + cls + '(?![\\w-])').test(text),
        )
      )
        styles.push(rule);
  }
  const css = styles.join('\n'),
    tokens = cssVars(css),
    local = unique(all(jsx, /\b(?:tokens|theme|t|s\.t|s\.theme)\??\.(\w+)/g));
  const missing = inputs.filter((p) => p.kind !== 'output' && !bindings.includes(p.name));
  if (missing.length)
    throw Error('Missing React bindings ' + entry + ': ' + missing.map((p) => p.name).join(', '));
  const model = inputs
    .filter((p) => p.kind === 'model')
    .map(
      (p) =>
        p.name +
        ' → ' +
        ['default' + cap(p.name), 'on' + cap(p.name) + 'Change']
          .filter((k) => bindings.includes(k))
          .join(', '),
    );
  const events = inputs
    .filter((p) => p.kind === 'output')
    .map(
      (p) =>
        p.name + ' → ' + (bindings.includes('on' + cap(p.name)) ? 'on' + cap(p.name) : 'revisar'),
    );
  const inputsList = inputs.map(
    (p) =>
      p.kind + ' ' + p.name + (p.type ? '<' + p.type + '>' : '') + (p.value ? ' = ' + p.value : ''),
  );
  const rnList = props.map((p) => p.name + ': ' + p.type + (p.value ? ' = ' + p.value : ''));
  const shared = unique(all(jsx, /from ['"]\.\/([\w-]+)['"]/g));
  const deps = unique(all(text, /from ['"]\.\.\/([\w/-]+)\.js['"]/g));
  const modes = unique(
    all(
      text,
      /\b(accessibility\w+|accessible|focusable|keyboard\w+|autoComplete|aria-[\w-]+|importantForAccessibility|testID)\b/g,
    ),
  );
  const actions = unique(all(text, /\(([\w]+)\)="/g)),
    rnModes = unique(
      all(
        jsx,
        /\b(accessibility\w+|accessible|focusable|keyboard\w+|autoComplete|aria-[\w-]+|importantForAccessibility|testID|on[A-Z]\w+)\b/g,
      ),
    );
  const transitions = unique([
    ...all(css, /transition\s*:\s*([^;}]+)/g),
    ...all(
      text,
      /\b(neuPresence|neuCrossfade|Animated\.\w+|Easing\.\w+|reduceMotion|neuCollapse|touch\w+|setResponder|onResponder\w+)\b/g,
    ),
  ]);
  const refs = unique(
    all(
      jsx,
      /\b(usePresence|useCrossfade|useButtonOpacity|useReducedMotion|Animated\.\w+|Easing\.\w+|onResponder\w+|onTouch\w+|onPress\w*|Collapse|Action)\b/g,
    ),
  );
  const children = entries.filter(
    (item) => item.entry !== entry && new RegExp('<' + item.selector + '(?=[\\s/>])').test(own),
  );
  const pathNg =
    'https://github.com/PedroMorenoTrujillo/neural-native/blob/' + ref + '/' + prefix + name;
  const scan = Object.entries(evidence).find(([key]) => key === entry)?.[1];
  write('\n## ' + entry + '\n');
  write(
    'Escena ' +
      scene +
      ' · [' +
      selector +
      '](' +
      pathNg +
      ') · [' +
      react +
      '](' +
      src +
      ') · referencia ' +
      code(rev === ref ? ref.slice(0, 7) : rev) +
      '\n',
  );
  if (anchored)
    write(
      '- El contenedor fijo de la superficie anclada recibe la opacidad. Las medidas pertenecen a la ventana emergente.',
    );
  if (children.length)
    write(
      '- Componentes internos y sus estilos ' +
        children.map((child) => '[' + child.react + '](#' + child.entry + ')').join(' · '),
    );
  write('- Angular ' + seq(inputsList));
  write('- React ' + seq(rnList));
  if (entry === 'kanban')
    write(
      '- Kanban exige una de las dos propiedades `cards` o `defaultCards`. La unión de tipos impide enviar ambas.',
    );
  const implicit = inputs.filter(
    (p) =>
      p.kind === 'input' &&
      !props.find((v) => v.name === p.name)?.value &&
      (p.value === 'false' || p.value === "''"),
  );
  if (implicit.length)
    write(
      '- Valores omitidos en React que Angular inicializa explícitamente ' +
        seq(implicit.map((p) => p.name + ' = ' + p.value)),
    );
  write('- Modelos y salidas ' + seq([...model, ...events]));
  write(
    '- CSS ' +
      seq(
        tokens.map((x) => {
          const fallback = unique(
            [...css.matchAll(/var\(\s*(--[\w-]+)\s*,\s*([^)]+)\)/g)]
              .filter((m) => m[1] === x)
              .map((m) => m[2].trim()),
          );
          return (
            x +
            ' → ' +
            (theme[x] ?? 'local') +
            (fallback.length ? ' (' + fallback.join(', ') + ')' : '')
          );
        }),
      ),
  );

  const dynamicStyles = unique(
    [...text.matchAll(/\[style(?:\.([\w-]+))?\]="([^"]+)"/g)].map(
      (m) => (m[1] ?? 'style') + ' = ' + m[2],
    ),
  );
  if (dynamicStyles.length) write('- Estilos enlazados en Angular ' + seq(dynamicStyles));
  for (const token of tokens)
    if (!theme[token]) throw Error('Missing theme formula ' + entry + ' ' + token);
  write('- Lecturas React ' + seq(local) + ' · módulos ' + seq(shared));
  write('- Dependencias Angular ' + seq(deps));
  write('- Eventos y accesibilidad Angular ' + seq([...actions, ...modes]));
  write('- Eventos y accesibilidad React ' + seq(rnModes));
  write('- Movimiento y gestos Angular ' + seq(transitions) + ' · React ' + seq(refs));
  write(
    '- Estados y comprobaciones ' +
      (scan?.states ?? 'Consultar las escenas enlazadas y las pruebas de componentes.'),
  );
  write(
    '- Rendimiento ' +
      (scan?.perf ??
        'Sin medición individual. La comparación visual no es un perfil de rendimiento.'),
  );
  write(
    '- Límites ' +
      (scan?.limits ?? 'Quedan variantes sin medir y dispositivos físicos sin probar.'),
  );
  if (!scan?.perf || !scan.states || events.some((e) => e.endsWith('→ revisar')))
    throw Error('Incomplete review ' + entry);
  if (!cls || !inputs.length || !props.length) throw Error('Missing API ' + entry);
}
const doc = out.join('\n') + '\n';
if (process.argv.includes('--check')) {
  if (doc !== read('MATRIX.md')) throw Error('MATRIX.md differs from source');
} else fs.writeFileSync(path.join(root, 'MATRIX.md'), doc);
console.log(entries.length, 'components', Object.keys(theme).length, 'theme bindings');
