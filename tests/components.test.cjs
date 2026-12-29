const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createRoot } = require('test-renderer');
const { act, createElement: h } = require('react');

global.IS_REACT_ACT_ENVIRONMENT = true;
let scheme = 'light';
// Only replace the platform primitives. Render the packed API in the device suite.
require.cache[require.resolve('react-native')] = { loaded: true, exports: {
  View: 'View', Text: 'Text', ActivityIndicator: 'ActivityIndicator',
  useColorScheme: () => scheme, StyleSheet: { create: styles => styles },
} };
const ui = require('@neural-ui/react-native');
const {
  NeuBadge, NeuDivider, NeuProgressBar, NeuSpinner, NeuTheme,
  NEU_LIGHT_TOKENS: light, NEU_DARK_TOKENS: dark, neuTonePalette,
} = ui;

function setup(t) {
  const root = createRoot();
  t.after(() => act(async () => root.unmount()));
  return async element => {
    await act(async () => root.render(element));
    return root.container.toJSON().children[0];
  };
}
const style = node => Object.assign({}, ...[node.props.style].flat());

test('subpaths share the root components', () => {
  for (const name of ['badge', 'divider', 'progress-bar', 'spinner', 'theme', 'foundation']) {
    for (const [key, value] of Object.entries(require('@neural-ui/react-native/' + name))) {
      assert.equal(ui[key], value);
    }
  }
});

test('badge has one label and follows live scheme, tone and custom ink', async t => {
  const render = setup(t);
  const badge = await render(h(NeuBadge, { label: 'Nuevo' }));
  assert.deepEqual(style(badge), { alignSelf: 'flex-start', paddingVertical: 4, paddingHorizontal: 9,
    borderRadius: 6, backgroundColor: light.canvas });
  assert.equal(badge.children.length, 1);
  assert.deepEqual(style(badge.children[0]), { fontSize: 12, fontWeight: '600', color: light.text });
  assert.deepEqual(badge.children[0].children, ['Nuevo']);
  for (const tokens of [light, dark, { ...dark, accentText: '#abc', tonal: '#123' }]) {
    scheme = tokens === light ? 'light' : 'dark';
    for (const tone of ['neutral', 'brand', 'accent', 'info', 'success', 'warning', 'danger']) {
      const tree = await render(h(NeuTheme, { tokens: tokens === dark || tokens === light ? {} : tokens },
        h(NeuBadge, { label: 'Ready', tone })));
      const palette = neuTonePalette(tokens, tone);
      assert.equal(style(tree).backgroundColor, tokens.canvas);
      assert.equal(style(tree.children[0]).backgroundColor, palette.tonal);
      assert.equal(style(tree.children[0].children[0]).color, palette.ink);
    }
  }
});

test('divider stays decorative in both directions', async t => {
  const render = setup(t);
  const line = await render(h(NeuDivider));
  assert.equal(line.props.accessible, false);
  assert.deepEqual(style(line), { height: 1, width: '100%', backgroundColor: '#a5afbf' });
  const tree = await render(h(NeuTheme, { scheme: 'dark' }, h(NeuDivider, { orientation: 'vertical' })));
  assert.deepEqual(style(tree.children[0]), { width: 1, height: '100%', minHeight: 24, backgroundColor: dark.border });
});

test('spinner announces a single busy state and switches the visible label', async t => {
  const render = setup(t);
  const initial = await render(h(NeuSpinner));
  assert.equal(initial.props.accessibilityLabel, 'Loading');
  assert.equal(initial.props.accessibilityState.busy, true);
  assert.equal(initial.children.length, 1);
  assert.equal(initial.children[0].props.size, 'small');
  assert.equal(initial.children[0].props.color, light.accent);
  const tree = await render(h(NeuSpinner, {
    label: 'Saving', active: false, size: 'large', tone: 'success', showLabel: true,
  }));
  assert.equal(tree.props.accessibilityRole, 'progressbar');
  assert.equal(tree.props.accessibilityState.busy, false);
  assert.deepEqual(tree.children[0].props, {
    accessible: false, accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants',
    size: 'large', animating: false, color: light.success,
  });
  assert.deepEqual(tree.children[1].children, ['Saving']);
});

test('download text, progress semantics and width agree for every boundary', async t => {
  const render = setup(t);
  for (const [value, max, expected] of [[undefined, undefined, 0], [200, 100, 100], [-1, 100, 0],
    [1, 3, 33], [2, 3, 67], [1, 0, 100], [NaN, 1, 0], [Infinity, 2, 0], [65, NaN, 65]]) {
    const tree = await render(h(NeuProgressBar, { label: 'Descarga', value, max }));
    const [label, track] = tree.children;
    assert.equal(label.children.join(''), 'Descarga · ' + expected + '%');
    assert.equal(style(track).backgroundColor, '#e9edfc');
    assert.equal(track.props.accessibilityLabel, 'Descarga');
    assert.equal(track.props.accessibilityRole, 'progressbar');
    assert.deepEqual(track.props.accessibilityValue, { min: 0, max: 100, now: expected });
    assert.equal(style(track.children[0]).width, expected + '%');
  }
  const tree = await render(h(NeuTheme, { scheme: 'light', tokens: { fontSize: 20, info: '#abc' } },
    h(NeuProgressBar, { label: 'Descarga', tone: 'info' })));
  const [label, track] = tree.children[0].children;
  assert.equal(style(label).fontSize, 16.25);
  assert.equal(style(track).backgroundColor, light.tonal);
  assert.equal(style(track.children[0]).backgroundColor, '#abc');
});
