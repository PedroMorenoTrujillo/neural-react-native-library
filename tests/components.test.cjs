const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createRoot } = require('test-renderer');
const { act, createElement: h, useId } = require('react');

global.IS_REACT_ACT_ENVIRONMENT = true;
let scheme = 'light';
let webFocus;
const motionListeners = new Set();
let queue = null;
function nativeHost(name) {
  return ({ ref, ...props }) =>
    h(name, {
      ...props,
      ref: ref
        ? (host) => {
            if (host)
              host.focus = () => {
                webFocus = props.accessibilityLabel;
              };
            if (host)
              host.measureInWindow = (callback) =>
                name === 'View' || name === 'AnimatedView'
                  ? callback(0, 0, 360, 800)
                  : callback(10, 40, 260, 42);
            if (typeof ref === 'function') return ref(host);
            ref.current = host;
          }
        : undefined,
    });
}
// Only replace the platform primitives. Render the packed API in the device suite.
require.cache[require.resolve('react-native')] = {
  loaded: true,
  exports: {
    Modal: ({ visible, children, ...props }) => (visible ? h('Modal', props, children) : null),
    Platform: { OS: 'ios' },
    Keyboard: { metrics: () => undefined, addListener: () => ({ remove() {} }) },
    FlatList: 'FlatList',
    SectionList: 'SectionList',
    RefreshControl: 'RefreshControl',
    useWindowDimensions: () => ({ width: 360, height: 800, fontScale: 1 }),
    View: nativeHost('View'),
    Text: 'Text',
    ActivityIndicator: 'ActivityIndicator',
    Image: 'Image',
    StatusBar: 'StatusBar',
    Pressable: nativeHost('Pressable'),
    TextInput: Object.assign((props) => h('TextInput', props), {
      State: { currentlyFocusedInput: () => null },
    }),
    processColor: (s) => parseInt('ff' + s.slice(1), 16),
    Easing: {
      inOut: (f) => f,
      ease: (n) => n,
      bezier: (...points) => points,
      out: (fn) => fn,
      cubic: (v) => v ** 3,
    },
    Animated: {
      View: nativeHost('AnimatedView'),
      Image: function AnimatedImage(props) {
        return h('AnimatedImage', { ...props, instance: useId() });
      },
      createAnimatedComponent: (x) => x,
      Color: class {
        constructor(color) {
          this.value = color;
        }
        setValue(v) {
          this.value = v;
        }
      },
      sequence: (steps) => ({
        start() {
          if (queue) queue.push(...steps);
        },
        stop() {
          steps.forEach((x) => x.stop());
        },
      }),
      Value: class {
        constructor(value) {
          this.setValue(value);
        }
        setValue(v) {
          this.value = v;
        }
        stopAnimation(cb) {
          cb?.(this.value);
        }
        interpolate(config) {
          return { value: this, config };
        }
      },
      timing: (v, config) => {
        const transition = {
          config,
          stopped: false,
          start(done) {
            this.finish = () => {
              if (!this.stopped) v.setValue(config.toValue);
              done?.({ finished: true });
            };
            if (queue) queue.push(this);
            else this.finish();
          },
          stop() {
            this.stopped = true;
          },
        };
        return transition;
      },
    },
    AccessibilityInfo: {
      isReduceMotionEnabled: async () => false,
      addEventListener: (_, fn) => {
        motionListeners.add(fn);
        return {
          remove() {
            motionListeners.delete(fn);
          },
        };
      },
    },
    KeyboardAvoidingView: 'KeyboardAvoidingView',
    ScrollView: 'ScrollView',
    Switch: 'Switch',
    useColorScheme: () => scheme,
    StyleSheet: { create: (styles) => styles },
  },
};
require.cache[require.resolve('react-native-safe-area-context')] = {
  loaded: true,
  exports: {
    SafeAreaView: 'SafeAreaView',
    SafeAreaProvider: 'SafeAreaProvider',
    SafeAreaInsetsContext: require('react').createContext(null),
  },
};
require.cache[require.resolve('react-native-svg')] = {
  loaded: true,
  exports: { SvgXml: 'SvgXml' },
};
const ui = require('@neural-ui/react-native');
const {
  NeuBadge,
  NeuDivider,
  NeuProgressBar,
  NeuSpinner,
  NeuTheme,
  NEU_LIGHT_TOKENS: light,
  NEU_DARK_TOKENS: dark,
  neuTonePalette,
} = ui;

function setup(t) {
  const root = createRoot();
  t.after(() => act(async () => root.unmount()));
  return async (element) => {
    await act(async () => root.render(element));
    return root.container.toJSON().children[0];
  };
}
const style = (node) => Object.assign({}, ...[node.props.style].flat());

test('subpaths share the root components', () => {
  for (const name of Object.keys(require('../package.json').exports)
    .filter((n) => n !== '.')
    .map((n) => n.slice(2))) {
    for (const [key, value] of Object.entries(require('@neural-ui/react-native/' + name))) {
      assert.equal(ui[key], value);
    }
  }
});

test('badge has one label and follows live scheme, tone and custom ink', async (t) => {
  const render = setup(t);
  const badge = await render(h(NeuBadge, { label: 'Nuevo' }));
  assert.deepEqual(style(badge), {
    alignSelf: 'flex-start',
    paddingVertical: 4,
    paddingHorizontal: 9,
    borderRadius: 6,
    backgroundColor: light.canvas,
  });
  assert.equal(badge.children.length, 1);
  assert.deepEqual(style(badge.children[0]), {
    fontSize: 12,
    fontWeight: '600',
    color: light.text,
  });
  assert.deepEqual(badge.children[0].children, ['Nuevo']);
  for (const tokens of [light, dark, { ...dark, accentText: '#abc', tonal: '#123' }]) {
    scheme = tokens === light ? 'light' : 'dark';
    for (const tone of ['neutral', 'brand', 'accent', 'info', 'success', 'warning', 'danger']) {
      const tree = await render(
        h(
          NeuTheme,
          { tokens: tokens === dark || tokens === light ? {} : tokens },
          h(NeuBadge, { label: 'Ready', tone }),
        ),
      );
      const palette = neuTonePalette(tokens, tone);
      assert.equal(style(tree).backgroundColor, tokens.canvas);
      assert.equal(style(tree.children[0]).backgroundColor, palette.tonal);
      assert.equal(style(tree.children[0].children[0]).color, palette.ink);
    }
  }
});

test('divider stays decorative in both directions', async (t) => {
  const render = setup(t);
  const line = await render(h(NeuDivider));
  assert.equal(line.props.accessible, false);
  assert.deepEqual(style(line), { height: 1, width: '100%', backgroundColor: '#a5afbf' });
  const tree = await render(
    h(NeuTheme, { scheme: 'dark' }, h(NeuDivider, { orientation: 'vertical' })),
  );
  assert.deepEqual(style(tree.children[0]), {
    width: 1,
    height: '100%',
    minHeight: 24,
    backgroundColor: dark.border,
  });
});

test('spinner announces a single busy state and switches the visible label', async (t) => {
  const render = setup(t);
  const initial = await render(h(NeuSpinner));
  assert.equal(initial.props.accessibilityLabel, 'Loading');
  assert.equal(initial.props.accessibilityState.busy, true);
  assert.equal(initial.children.length, 1);
  assert.equal(initial.children[0].props.size, 'small');
  assert.equal(initial.children[0].props.color, light.accent);
  const tree = await render(
    h(NeuSpinner, {
      label: 'Saving',
      active: false,
      size: 'large',
      tone: 'success',
      showLabel: true,
    }),
  );
  assert.equal(tree.props.accessibilityRole, 'progressbar');
  assert.equal(tree.props.accessibilityState.busy, false);
  assert.deepEqual(tree.children[0].props, {
    accessible: false,
    accessibilityElementsHidden: true,
    importantForAccessibility: 'no-hide-descendants',
    size: 'large',
    animating: false,
    color: light.success,
  });
  assert.deepEqual(tree.children[1].children, ['Saving']);
});

test('download text, progress semantics and width agree for every boundary', async (t) => {
  const render = setup(t);
  for (const [value, max, expected] of [
    [undefined, undefined, 0],
    [200, 100, 100],
    [-1, 100, 0],
    [1, 3, 33],
    [2, 3, 67],
    [1, 0, 100],
    [NaN, 1, 0],
    [Infinity, 2, 0],
    [65, NaN, 65],
  ]) {
    const tree = await render(h(NeuProgressBar, { label: 'Descarga', value, max }));
    const [label, track] = tree.children;
    assert.equal(label.children.join(''), 'Descarga · ' + expected + '%');
    assert.equal(style(track).backgroundColor, '#e9edfc');
    assert.equal(track.props.accessibilityLabel, 'Descarga');
    assert.equal(track.props.accessibilityRole, 'progressbar');
    assert.deepEqual(track.props.accessibilityValue, { min: 0, max: 100, now: expected });
    assert.equal(style(track.children[0]).width.value.value, expected);
    assert.deepEqual(style(track.children[0]).width.config.outputRange, ['0%', '100%']);
  }
  const tree = await render(
    h(
      NeuTheme,
      { scheme: 'light', tokens: { fontSize: 20, info: '#abc' } },
      h(NeuProgressBar, { label: 'Descarga', tone: 'info' }),
    ),
  );
  const [label, track] = tree.children[0].children;
  assert.equal(style(label).fontSize, 16.25);
  assert.equal(style(track).backgroundColor, light.tonal);
  assert.equal(style(track.children[0]).backgroundColor, '#abc');
});

function scene(t) {
  const root = createRoot();
  t.after(() => act(async () => root.unmount()));
  const nodes = (n) =>
    typeof n !== 'object' || !n ? [] : [n, ...(n.children || []).flatMap(nodes)];
  const all = (type) => nodes(root.container.toJSON()).filter((x) => x.type === type);
  const by = (label) =>
    nodes(root.container.toJSON()).find((n) => n.props.accessibilityLabel === label);
  return {
    all,
    by,
    text: () => all('Text').map((n) => n.children.join('')),
    render: async (C, props) => act(async () => root.render(h(C, props))),
    fire: async (node, event = 'onPress', value) => {
      assert.ok(node?.props[event], event);
      await act(async () => node.props[event](value));
    },
  };
}
const items = [
  { id: 'a', label: 'Alpha' },
  { id: 'b', label: 'Beta', disabled: true },
  { id: 'c', label: 'Charlie' },
];

test('projected card and field labels preserve order, identity and live errors', async (t) => {
  const s = scene(t),
    children = h('Text', null, 'body');
  await s.render(ui.NeuCard, {
    title: 'A',
    description: 'D',
    children,
    header: h('Text', null, 'H'),
    footer: h('Text', null, 'F'),
  });
  assert.deepEqual(s.text(), ['H', 'body', 'F']);
  await s.render(ui.NeuCard, { title: 'A', description: 'D', children, variant: 'outlined' });
  assert.deepEqual(s.text(), ['A', 'D', 'body']);
  assert.equal(s.all('Text')[0].props.accessibilityRole, 'header');
  assert.equal(style(s.all('View')[0]).borderWidth, 1);
  const props = {
    label: 'Email',
    hint: 'Hint',
    error: 'Error',
    required: true,
    children: (id) => h('Text', { accessibilityLabelledBy: id }, 'Child'),
  };
  await s.render(ui.NeuFormField, props);
  assert.deepEqual(s.text(), ['Email *', 'Child', 'Hint']);
  const id = s.all('Text')[0].props.nativeID;
  await s.render(ui.NeuFormField, { ...props, invalid: true });
  assert.equal(s.all('Text')[1].props.accessibilityLabelledBy, id);
  assert.equal(s.all('Text')[2].props.accessibilityRole, 'alert');
  assert.deepEqual(s.text(), ['Email *', 'Child', 'Error']);
});
test('avatar retries after a source change, handles Unicode, overlap and overflow', async (t) => {
  const s = scene(t),
    label = '  🐈 Ana  Díaz';
  await s.render(ui.NeuAvatar, { label, uri: 'a' });
  await s.fire(s.all('Image')[0], 'onError');
  assert.deepEqual(s.text(), ['🐈A']);
  await s.render(ui.NeuAvatar, { label, uri: 'b' });
  assert.equal(s.all('Image')[0].props.source.uri, 'b');
  await s.render(ui.NeuAvatarGroup, { items, max: 0, moreLabel: 'más', size: 'sm' });
  assert.equal(style(s.by('Alpha')).width, 32);
  assert.equal(style(s.by('2 más')).marginLeft, -12);
  assert.deepEqual(s.text(), ['A', '+2']);
  await s.render(ui.NeuAvatarGroup, { items, max: NaN });
  assert.deepEqual(s.text(), ['A', 'B', 'C']);
});
test('meters clamp, stats hide decorative icons, timeline localizes explicit states', async (t) => {
  const s = scene(t);
  await s.render(ui.NeuMeterGroup, {
    items: items.map((x, i) => ({ ...x, value: [-1, 2, 6][i] })),
  });
  assert.deepEqual(
    items.map((x) => s.by(x.label).props.accessibilityValue.now),
    [0, 25, 75],
  );
  await s.render(ui.NeuStatsCard, {
    label: 'Sales',
    value: 0,
    change: '+1',
    svg: ui.NEU_PLUS_ICON,
  });
  assert.deepEqual(s.text(), ['Sales', '0', '+1']);
  assert.equal(s.all('SvgXml')[0].props.width, 20);
  assert.ok(s.all('View').some((n) => n.props.accessibilityElementsHidden));
  await s.render(ui.NeuTimeline, {
    items: items.map((x, i) => ({ ...x, done: [true, false, undefined][i] })),
    completedLabel: 'Hecho',
  });
  assert.deepEqual(
    s.all('Text').map((n) => n.props.accessibilityLabel),
    ['Alpha, Hecho', 'Beta, Pending', 'Charlie'],
  );
});

test('button states, press payloads, tone and projected empty state', async (t) => {
  const s = scene(t),
    hits = [],
    props = { label: 'Add', onPressed: (e) => hits.push(e), tone: 'danger' };
  await s.render(ui.NeuButton, { ...props, loading: true });
  await s.fire(s.by('Add'));
  assert.equal(s.by('Add').props.accessibilityState.busy, true);
  assert.equal(s.all('ActivityIndicator')[0].props.accessible, false);
  await s.render(ui.NeuButton, { ...props, size: 'lg', fullWidth: true, variant: 'outline' });
  assert.equal(style(s.by('Add')).minHeight, 64);
  assert.equal(style(s.by('Add')).width, '100%');
  assert.equal(style(s.by('Add')).borderColor, light.danger);
  await s.fire(s.by('Add'), 'onPress', 42);
  await s.render(ui.NeuIconButton, { ...props, svg: ui.NEU_PLUS_ICON, disabled: true });
  const host = s.all('View')[0];
  assert.equal(host.children[0].type, 'Pressable');
  assert.equal(style(host.children[0]).alignSelf, 'flex-start');
  assert.equal(s.all('SvgXml')[0].props.color, light.danger);
  await s.fire(s.by('Add'));
  await s.render(ui.NeuEmptyState, {
    title: 'Empty',
    actionLabel: 'Add',
    onAction: () => hits.push('add'),
  });
  await s.fire(s.by('Add'));
  assert.deepEqual(hits, [42, 'add']);
});
test('nonselectable chip still allows removal and controlled selection waits for props', async (t) => {
  const s = scene(t),
    events = [],
    props = {
      label: 'Tag',
      removable: true,
      onRemoved: () => events.push('remove'),
      onSelectedChange: (v) => events.push(v),
    };
  await s.render(ui.NeuChip, { ...props, selectable: false });
  await s.fire(s.by('Tag'));
  await s.fire(s.by('Remove Tag'));
  await s.render(ui.NeuChip, { ...props, selected: false });
  await s.fire(s.by('Tag'));
  assert.equal(s.by('Tag').props.accessibilityState.checked, false);
  await s.render(ui.NeuChip, { ...props, disabled: true });
  await s.fire(s.by('Remove Tag'));
  assert.deepEqual(events, ['remove', true]);
});
test('haptics are opt-in, throttled and isolated from driver failures', () => {
  const hit = [];
  assert.equal(new ui.NeuHaptics().play(), false);
  const haptics = new ui.NeuHaptics(
    {
      available: () => true,
      play: (x) => {
        hit.push(x);
      },
    },
    { pressStyle: 'heavy', minimumIntervalMs: 1000 },
  );
  assert.equal(haptics.play(), true);
  assert.equal(haptics.play(), false);
  assert.deepEqual(hit, ['heavy']);
  assert.equal(
    new ui.NeuHaptics({
      available: () => true,
      play: () => {
        throw Error();
      },
    }).play(),
    false,
  );
  assert.equal(new ui.NeuHaptics(ui.nativeHapticsDriver(null)).available, false);
});

test('checkbox and switch guard changes, preserve touch order and expose errors', async (t) => {
  for (const C of [ui.NeuCheckbox, ui.NeuSwitch]) {
    const s = scene(t),
      events = [],
      props = {
        label: 'Accept',
        error: 'Required',
        invalid: true,
        onTouch: () => events.push('touch'),
        onCheckedChange: (v) => events.push(v),
      };
    const tap = () =>
      s.fire(s.by('Accept'), C === ui.NeuSwitch ? 'onValueChange' : 'onPress', true);
    for (const guard of ['readonly', 'disabled']) {
      await s.render(C, { ...props, [guard]: true });
      await tap();
    }
    await s.render(C, props);
    await tap();
    assert.deepEqual(events, [true, 'touch']);
    assert.equal(s.by('Accept').props.accessibilityHint, 'Required');
    assert.equal(s.all('Text').at(-1).props.accessibilityRole, 'alert');
    if (C === ui.NeuSwitch)
      assert.deepEqual(s.by('Accept').props.trackColor, {
        true: light.danger,
        false: light.danger,
      });
  }
});
test('radio emits touch on repeated selection, changes once, skips disabled rows', async (t) => {
  const s = scene(t),
    events = [];
  await s.render(ui.NeuRadioGroup, {
    label: 'Radio',
    options: items,
    onValueChange: (v) => events.push(v),
    onTouch: () => events.push('touch'),
  });
  for (const label of ['Alpha', 'Alpha', 'Beta']) await s.fire(s.by(label));
  assert.equal(s.by('Alpha').props.accessibilityState.checked, true);
  assert.deepEqual(events, ['a', 'touch', 'touch']);
});
test('rating caps stars, selects one, clears and respects readonly', async (t) => {
  const s = scene(t),
    events = [],
    props = { label: 'Score', max: 30, onValueChange: (v) => events.push(v) };
  await s.render(ui.NeuRating, props);
  assert.equal(s.all('SvgXml').length, 10);
  await s.fire(s.by('3 / 10'));
  assert.equal(s.by('3 / 10').props.accessibilityState.checked, true);
  assert.match(s.all('SvgXml')[1].props.xml, /fill="currentColor"/);
  await s.fire(s.by('Clear rating'));
  await s.render(ui.NeuRating, { ...props, readonly: true, max: NaN });
  await s.fire(s.by('1 / 1'));
  assert.deepEqual(events, [3, 0]);
});

test('button group, toolbar and nav forward the enabled id and suppress disabled gestures', async (t) => {
  for (const C of [ui.NeuButtonGroup, ui.NeuToolbar, ui.NeuNav]) {
    const s = scene(t),
      hits = [],
      emit = (id) => hits.push(id),
      props = { items, actions: items, onActivated: emit, onNavigate: emit };
    await s.render(C, props);
    await s.fire(s.by('Beta'));
    await s.fire(s.by('Alpha'));
    if (C === ui.NeuNav) assert.ok(s.by('Alpha').props.accessibilityState.selected);
    else {
      await s.fire(s.by('Charlie'), 'onPressIn');
      assert.equal(style(s.by('Charlie')).backgroundColor, light.tonal);
    }
    await s.render(C, { ...props, disabled: true });
    await s.fire(s.by('Charlie'));
    assert.deepEqual(hits, ['a']);
  }
});
test('toggle group supports deselection and multiple selection without disabled options', async (t) => {
  const s = scene(t),
    events = [],
    props = { label: 'Filters', options: items, onValueChange: (v) => events.push(v) };
  await s.render(ui.NeuToggleButtonGroup, props);
  for (const label of ['Alpha', 'Charlie', 'Charlie']) await s.fire(s.by(label));
  await s.render(ui.NeuToggleButtonGroup, { ...props, multiple: true });
  for (const label of ['Alpha', 'Beta', 'Charlie']) await s.fire(s.by(label));
  assert.deepEqual(events, [['a'], ['c'], [], ['a'], ['a', 'c']]);
});
test('breadcrumb collapse and details respond to measured width, preserve original objects', async (t) => {
  const s = scene(t),
    events = [],
    more = [...items, { id: 'd', label: 'Here' }];
  const resize = (width) =>
    s.fire(s.all('View')[0], 'onLayout', { nativeEvent: { layout: { width } } });
  await s.render(ui.NeuBreadcrumb, { items: more, onSelected: (x) => events.push(x) });
  assert.equal(s.by('Alpha'), undefined);
  await s.fire(s.by('Show full path'));
  await s.fire(s.by('Alpha'));
  assert.equal(s.by('Alpha'), undefined);
  assert.equal(events[0], items[0]);
  await resize(560);
  assert.ok(s.by('Alpha'));
  assert.equal(s.by('Show full path'), undefined);
  const details = items.map((x) => ({ ...x, value: '', action: 'Edit' }));
  await s.render(ui.NeuDetailList, { items: details, onAction: (x) => events.push(x) });
  await resize(495);
  assert.equal(style(s.all('View')[1]).width, '33.333%');
  await resize(200);
  assert.equal(style(s.all('View')[1]).width, '100%');
  await s.fire(s.by('Edit Alpha'));
  assert.equal(events[1], details[0]);
});
test('pagination limits the window, handles an empty total and stops at boundaries', async (t) => {
  const s = scene(t),
    events = [],
    props = { total: 100, defaultPage: 9, onPageChange: (v) => events.push(v) };
  await s.render(ui.NeuPagination, props);
  await s.fire(s.all('View')[0], 'onLayout', { nativeEvent: { layout: { width: 264 } } });
  assert.equal(s.all('Pressable').length, 5);
  await s.fire(s.by('Next page'));
  await s.fire(s.by('Next page'));
  assert.deepEqual(events, [10]);
  await s.render(ui.NeuPagination, { ...props, total: 0 });
  assert.ok(s.text().includes('No pages'));
  assert.ok(s.by('Previous page').props.disabled && s.by('Next page').props.disabled);
});

test('every component subpath has a matching native fixture and reference selector', () => {
  const fs = require('node:fs');
  const cases = require('./native/cases.json');
  const jsx = ['index.jsx', 'extended.jsx']
    .map((n) => fs.readFileSync(__dirname + '/native/' + n, 'utf8'))
    .join('\n');
  const angular = ['main.ts', 'extended.ts']
    .map((n) => fs.readFileSync(__dirname + '/native/angular/' + n, 'utf8'))
    .join('\n');
  const names = cases.flatMap((group) =>
    group.components.map(({ entry, selector, react }) => {
      assert.equal(typeof ui[react], 'function', entry);
      assert.ok(jsx.includes('<' + react), react);
      assert.ok(angular.includes('<' + selector), selector);
      return entry;
    }),
  );
  const modules = Object.keys(require('../package.json').exports).filter(
    (s) => !['.', './theme', './foundation', './haptics'].includes(s),
  );
  assert.deepEqual(names.sort(), modules.map((n) => n.slice(2)).sort());
});

test('the switch keeps the native slot centered in each size', async (t) => {
  const s = scene(t);
  for (const [size, scale, width] of [
    ['sm', 0.85, 64],
    ['md', 1, 64],
    ['lg', 1.15, 72],
  ]) {
    await s.render(ui.NeuSwitch, { label: 'Slot', size });
    assert.equal(style(s.by('Slot')).alignSelf, 'center');
    assert.deepEqual(style(s.by('Slot')).transform, [{ scale }]);
    assert.equal(style(s.all('View').at(-1)).width, width);
  }
});

test('accordion preserves original ids, excludes disabled items, and supports multi expansion', async (t) => {
  const s = scene(t),
    updates = [],
    options = items.map((x) => ({ ...x, description: x.id + ' body' }));
  const props = { items: options, onExpandedChange: (ids) => updates.push(ids) };
  await s.render(ui.NeuAccordion, props);
  assert.equal(s.by('Alpha').props.accessibilityState.expanded, false);
  await s.fire(s.by('Alpha'));
  assert.ok(s.text().includes('a body'));
  await s.fire(s.by('Beta'));
  await s.fire(s.by('Charlie'));
  assert.ok(!s.text().includes('a body'));
  await s.render(ui.NeuAccordion, { ...props, multiple: true });
  await s.fire(s.by('Alpha'));
  assert.ok(s.text().includes('c body') && s.text().includes('a body'));
  await s.fire(s.by('Charlie'));
  await s.render(ui.NeuAccordion, { ...props, disabled: true });
  await s.fire(s.by('Alpha'));
  assert.deepEqual(updates, [['a'], ['c'], ['c', 'a'], ['a']]);
  const indicator = s.all('AnimatedView').find((n) => n.props.accessible === false);
  assert.deepEqual(style(indicator).transform[0].rotate.config.outputRange, ['0deg', '180deg']);
});
test('panel projects custom slots once, keeps the title accessible and guards a fixed header', async (t) => {
  const s = scene(t),
    hits = [];
  const props = {
    title: 'Panel',
    header: h('Text', null, 'Heading'),
    children: h('Text', null, 'Body'),
    footer: h('Text', null, 'Footer'),
    onCollapsedChange: (v) => hits.push(v),
  };
  await s.render(ui.NeuPanel, { ...props, collapsible: false });
  assert.equal(s.by('Panel').props.accessibilityRole, 'header');
  await s.fire(s.by('Panel'));
  assert.deepEqual(s.text(), ['Heading', 'Body', 'Footer']);
  await s.render(ui.NeuPanel, props);
  await s.fire(s.by('Panel'));
  assert.deepEqual(s.text(), ['Heading', '+']);
  await s.fire(s.by('Panel'));
  assert.deepEqual(s.text(), ['Heading', '−', 'Body', 'Footer']);
  assert.deepEqual(hits, [true, false]);
});
test('alert renders the merged info glyph by default and respects custom or hidden icons', async (t) => {
  const s = scene(t);
  const props = { message: 'Status' };
  await s.render(ui.NeuAlert, props);
  assert.ok(
    s.all('SvgXml')[0].props.xml.includes('M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0zM12 11v6M12 7v.1'),
  );
  await s.render(ui.NeuAlert, { ...props, svg: ui.NEU_CHECK_ICON });
  assert.equal(s.all('SvgXml')[0].props.xml, ui.NEU_CHECK_ICON);
  await s.render(ui.NeuAlert, { ...props, showIcon: false });
  assert.equal(s.all('SvgXml').length, 0);
});
test('alert uses semantic icons, emits before exit, blocks interaction and hides descendants', async (t) => {
  const s = scene(t),
    events = [];
  await s.render(ui.NeuAlert, {
    title: 'Saved',
    message: 'Done',
    tone: 'success',
    variant: 'outline',
    closable: true,
    onVisibleChange: (v) => events.push(v),
    onClosed: () => events.push('closed'),
  });
  assert.equal(s.all('SvgXml')[0].props.xml, ui.NEU_CHECK_ICON);
  assert.equal(
    style(s.all('View').find((n) => n.props.accessibilityRole === 'alert')).borderColor,
    light.success,
  );
  queue = [];
  try {
    await s.fire(s.by('Close'));
    assert.deepEqual(events, [false, 'closed']);
    const layer = s.all('AnimatedView')[0];
    assert.equal(layer.props.pointerEvents, 'none');
    assert.equal(layer.props.importantForAccessibility, 'no-hide-descendants');
    assert.ok(layer.props.accessibilityElementsHidden);
    await s.fire(s.by('Close'));
    assert.deepEqual(events, [false, 'closed']);
    await act(async () => queue.forEach((a) => a.finish()));
    assert.deepEqual(s.text(), []);
    assert.equal(s.all('View').length, 1); // Empty host still participates in parent gap.
  } finally {
    queue = null;
  }
});
test('collapse applies first height immediately, ignores nonfinite values, animates changes and cancels stale exits', async (t) => {
  const s = scene(t),
    measure = (height) =>
      s.fire(
        s.all('View').find((v) => v.props.onLayout),
        'onLayout',
        { nativeEvent: { layout: { height } } },
      );
  const props = { title: 'Panel', children: h('Text', null, 'Body') };
  await s.render(ui.NeuPanel, props);
  const height = () => style(s.all('AnimatedView')[0]).height.value;
  queue = [];
  try {
    await measure(42);
    await measure(NaN);
    assert.equal(height(), 42);
    assert.equal(queue.length, 0);
    await measure(80);
    assert.equal(queue.at(-1).config.duration, 216);
    await act(async () => queue.at(-1).finish());
    assert.equal(height(), 80);
    await s.fire(s.by('Panel'));
    const exiting = queue.slice(-2);
    assert.ok(exiting.every((a) => a.config.duration === 180));
    await s.fire(s.by('Panel'));
    assert.ok(exiting.every((a) => a.stopped));
    await act(async () => exiting.forEach((a) => a.finish()));
    assert.ok(s.text().includes('Body'));
    assert.equal(s.all('AnimatedView')[0].props.pointerEvents, 'auto');
    await act(async () => motionListeners.forEach((fn) => fn(true)));
    await measure(-10);
    assert.equal(height(), 0);
    await s.fire(s.by('Panel'));
    assert.equal(s.all('AnimatedView').length, 0);
  } finally {
    queue = null;
  }
});
test('motion clamps durations, zero duration skips transitions and controlled props remain authoritative', async (t) => {
  const { motionDuration } = require('../dist/collapse');
  assert.equal(motionDuration(Infinity, true), 216);
  assert.equal(motionDuration(-1, false), 0);
  assert.equal(motionDuration(900, true), 1000);
  const s = scene(t),
    events = [];
  const render = (collapsed) =>
    s.render(NeuTheme, {
      tokens: { duration: 0 },
      children: h(
        ui.NeuPanel,
        { title: 'Zero', collapsed, onCollapsedChange: (v) => events.push(v) },
        h('Text', null, 'Body'),
      ),
    });
  await render(false);
  await s.fire(s.by('Zero'));
  assert.ok(s.text().includes('Body'));
  assert.deepEqual(events, [true]);
  await render(true);
  assert.ok(!s.text().includes('Body'));
});

test('zero duration delivers blur to a closing descendant, preserves outside focus and cancels pending removal', async (t) => {
  const state = require('react-native').TextInput.State;
  let calls = 0;
  const field = {
    blur() {
      calls++;
    },
  };
  const frames = new Map();
  let frame = 0;
  const previous = state.currentlyFocusedInput;
  const request = global.requestAnimationFrame,
    cancel = global.cancelAnimationFrame;
  global.requestAnimationFrame = (fn) => {
    frames.set(++frame, fn);
    return frame;
  };
  global.cancelAnimationFrame = (id) => {
    frames.delete(id);
  };
  const flush = () =>
    act(async () => {
      for (const [id, fn] of [...frames]) {
        frames.delete(id);
        fn();
      }
    });
  const root = createRoot({ createRefValue: () => ({ contains: (input) => input === field }) });
  t.after(async () => {
    await act(async () => root.unmount());
    state.currentlyFocusedInput = previous;
    delete state.currentlyFocusedField;
    if (request) global.requestAnimationFrame = request;
    else delete global.requestAnimationFrame;
    if (cancel) global.cancelAnimationFrame = cancel;
    else delete global.cancelAnimationFrame;
  });
  const render = (closed) =>
    act(async () =>
      root.render(
        h(
          NeuTheme,
          { tokens: { duration: 0 } },
          h(ui.NeuPanel, { title: 'P', collapsed: closed }, h('TextInput')),
        ),
      ),
    );
  const mounted = () => root.container.queryAll((node) => node.type === 'TextInput').length;
  await render(false);
  state.currentlyFocusedInput = () => ({ blur: () => assert.fail('blurred unrelated input') });
  await render(true);
  assert.equal(mounted(), 0);
  await render(false);
  state.currentlyFocusedInput = () => field;
  await render(true);
  assert.equal(calls, 1);
  assert.equal(mounted(), 1);
  await flush();
  await render(false);
  assert.equal(frames.size, 0);
  await render(true);
  await flush();
  assert.equal(mounted(), 1);
  await flush();
  assert.equal(mounted(), 0);
  assert.equal(calls, 2);

  // The web renderer supplies the DOM node through currentlyFocusedField.
  delete state.currentlyFocusedInput;
  state.currentlyFocusedField = () => field;
  await render(false);
  await render(true);
  assert.equal(calls, 3);
  await flush();
  await flush();
  state.currentlyFocusedField = () => 42;
  await render(false);
  await render(true);
  assert.equal(calls, 3);
});

test('button follows the CSS ease curve, interrupts a press and snaps on reduced motion', async (t) => {
  const s = scene(t);
  const props = { label: 'Save' };
  const button = () => s.by('Save');
  await s.render(ui.NeuButton, props);
  queue = [];
  try {
    await s.fire(button(), 'onPressIn');
    const press = queue.at(-1);
    assert.deepEqual(press.config.easing, [0.25, 0.1, 0.25, 1]);
    assert.equal(press.config.duration, 120);
    assert.equal(press.config.toValue, 0.8);
    await s.fire(button(), 'onPressOut');
    assert.ok(press.stopped);
    assert.equal(queue.at(-1).config.toValue, 1);
    await s.render(ui.NeuButton, { ...props, loading: true });
    const loading = queue.at(-1);
    assert.equal(loading.config.toValue, 0.45);
    await act(async () => motionListeners.forEach((fn) => fn(true)));
    assert.ok(loading.stopped);
    assert.equal(style(button()).opacity.value, 0.45);
    await s.render(ui.NeuButton, props);
    assert.equal(style(button()).opacity.value, 1);
    assert.equal(queue.at(-1), loading);
  } finally {
    queue = null;
  }
});

test('a late initial motion preference cannot override a newer native change', async (t) => {
  const accessibility = require('react-native').AccessibilityInfo;
  const previous = accessibility.isReduceMotionEnabled;
  let resolveInitial;
  accessibility.isReduceMotionEnabled = () =>
    new Promise((resolve) => {
      resolveInitial = resolve;
    });
  const s = scene(t);
  try {
    await s.render(ui.NeuButton, { label: 'Save' });
    await act(async () => motionListeners.forEach((notify) => notify(true)));
    await act(async () => resolveInitial(false));
    queue = [];
    await s.fire(s.by('Save'), 'onPressIn');
    assert.equal(queue.length, 0);
    assert.equal(style(s.by('Save')).opacity.value, 0.8);
  } finally {
    accessibility.isReduceMotionEnabled = previous;
    queue = null;
  }
});

test('input connects its label, required hint, error and native length while blur owns touch', async (t) => {
  const s = scene(t),
    events = [];
  const p = {
    label: 'Email',
    defaultValue: 'one',
    hint: 'Hint',
    required: true,
    requiredLabel: 'Necessary',
    maxLength: 4.7,
    keyboardType: 'email-address',
    onTouch: () => events.push('touch'),
    onValueChange: (v) => events.push(v),
  };
  await s.render(ui.NeuInput, p);
  const n = () => s.by('Email');
  assert.equal(n().props.accessibilityLabelledBy, s.all('Text')[0].props.nativeID);
  assert.equal(n().props.accessibilityHint, 'Necessary. Hint');
  assert.equal(n().props.maxLength, 4);
  assert.equal(n().props.keyboardType, 'email-address');
  await s.fire(n(), 'onChangeText', 'two');
  assert.deepEqual(events, ['two']);
  await s.fire(n(), 'onBlur');
  assert.deepEqual(events, ['two', 'touch']);
  await s.render(ui.NeuInput, {
    ...p,
    readonly: true,
    value: 'new',
    invalid: true,
    error: 'Bad',
    maxLength: -1,
  });
  assert.equal(n().props.accessibilityHint, 'Necessary. Bad');
  assert.equal(n().props.accessibilityState.disabled, true);
  assert.equal(n().props.maxLength, 0);
  assert.equal(n().props.editable, false);
  assert.equal(n().props.value, 'new');
  assert.equal(s.all('Text').at(-1).props.accessibilityRole, 'alert');
  await s.fire(n(), 'onChangeText', 'ignored');
  assert.equal(events.length, 2);
});
test('textarea retains multiline metrics, controlled text and a finite limit only', async (t) => {
  const s = scene(t);
  await s.render(ui.NeuTextarea, {
    label: 'Body',
    value: 'a\nb',
    maxLength: Infinity,
    disabled: true,
  });
  const n = s.by('Body');
  assert.equal(n.props.multiline, true);
  assert.equal(n.props.accessibilityState.disabled, true);
  assert.equal(n.props.numberOfLines, 4);
  assert.equal(n.props.textAlignVertical, 'top');
  assert.equal(n.props.maxLength, undefined);
  assert.equal(style(n).minHeight, 112);
  assert.equal(style(n).opacity, 0.45);
});
test('password can reveal a readonly value while disabled blocks the action', async (t) => {
  const s = scene(t),
    events = [],
    p = {
      label: 'Key',
      readonly: true,
      defaultValue: 'abc',
      onRevealedChange: (v) => events.push(v),
    };
  await s.render(ui.NeuPassword, p);
  assert.ok(s.by('Key').props.secureTextEntry);
  await s.fire(s.by('Show password'));
  assert.equal(s.by('Key').props.secureTextEntry, false);
  assert.equal(s.by('Key').props.value, 'abc');
  await s.render(ui.NeuPassword, { ...p, disabled: true });
  await s.fire(s.by('Hide password'));
  assert.deepEqual(events, [true]);
});
test('input mask separates formatted text from the model and accepts filtered native edits', async (t) => {
  const s = scene(t),
    events = [];
  assert.deepEqual(ui.formatMask('a2b-34', 'AA-##'), { raw: 'ab34', display: 'ab-34' });
  assert.deepEqual(ui.formatMask('1', '* .*'), { raw: '1', display: '1' });
  await s.render(ui.NeuInputMask, {
    label: 'Code',
    mask: '##-##',
    onValueChange: (v) => events.push(v),
    onTouch: () => events.push('t'),
  });
  assert.equal(s.by('Code').props.placeholder, '__-__');
  for (const value of ['1', '12', '123', '12-34', '12-3'])
    await s.fire(s.by('Code'), 'onChangeText', value);
  assert.equal(s.by('Code').props.value, '12-3');
  assert.deepEqual(events.slice(-4), ['1234', 't', '123', 't']);
});
test('number edits reject letters and malformed paste before blur without changing the model', async (t) => {
  const s = scene(t), changes = [];
  await s.render(ui.NeuNumberInput, {
    label: 'Count', defaultValue: 2, min: -10, max: 10, step: 0.5,
    onValueChange: (v) => changes.push(v),
  });
  const field = () => s.by('Count');
  for (const text of ['2a', '1e2', '2 3', '3..2', '4,5.', '3-4', '€5', '12kg', '++']) {
    await s.fire(field(), 'onChangeText', text);
    assert.equal(field().props.value, '2');
  }
  assert.deepEqual(changes, []);
  for (const text of ['', '-', '-,', '-,5', '+', '+3.', '+3.5', '123']) {
    await s.fire(field(), 'onChangeText', text);
    assert.equal(field().props.value, text);
  }
  await s.fire(field(), 'onChangeText', '1z23');
  assert.equal(field().props.value, '123');
  assert.deepEqual(changes, [-0.5, 3, 3.5, 10]);
  await s.fire(field(), 'onBlur');
  assert.equal(field().props.value, '10');
});
test('number drafts retain signs, blank and comma; adjacent steps include a short last interval', async (t) => {
  const s = scene(t),
    changes = [],
    p = { label: 'Count', defaultValue: 5, max: 5, step: 2, onValueChange: (v) => changes.push(v) };
  await s.render(ui.NeuNumberInput, p);
  const field = () => s.by('Count');
  assert.equal(s.by('Increase Count').props.disabled, true);
  await s.fire(s.by('Decrease Count'));
  await s.fire(s.by('Increase Count'));
  assert.deepEqual(changes, [4, 5]);
  for (const x of ['', '-', '.', ',', '2,']) {
    await s.fire(field(), 'onChangeText', x);
    assert.equal(field().props.value, x);
  }
  await s.fire(field(), 'onBlur');
  assert.equal(field().props.value, '2');
  await s.fire(field(), 'onChangeText', '-');
  await s.render(ui.NeuNumberInput, { ...p, value: 4 });
  assert.equal(field().props.value, '4');
  await s.render(ui.NeuNumberInput, { ...p, value: 2 });
  assert.equal(field().props.value, '2');
  const { stepBounded } = require('../dist/numeric');
  assert.equal(stepBounded(0.3, 0, 0.3, 0.1, -1), 0.2);
});
test('inline editor preserves a required draft, cancels and emits successful edits in order', async (t) => {
  const s = scene(t),
    events = [];
  await s.render(ui.NeuInlineEditor, {
    label: 'Name',
    required: true,
    defaultValue: 'Eva',
    onValueChange: (v) => events.push(v),
    onEditingChange: (v) => events.push(v),
    onSaved: (v) => events.push('saved ' + v),
    onCancelled: () => events.push('cancel'),
    onTouch: () => events.push('touch'),
  });
  await s.fire(s.by('Name'));
  await s.fire(s.by('Name'), 'onChangeText', ' ');
  assert.equal(s.by('Save').props.disabled, true);
  await s.fire(s.by('Name'), 'onSubmitEditing');
  await s.fire(s.by('Cancel'));
  await s.fire(s.by('Name'));
  assert.equal(s.by('Name').props.value, 'Eva');
  await s.fire(s.by('Name'), 'onChangeText', 'Ada');
  await s.fire(s.by('Save'));
  assert.deepEqual(events, [true, false, 'cancel', true, 'Ada', 'touch', false, 'saved Ada']);
});

test('listbox de-duplicates and lets explicit content take precedence without losing the accessible press', async (t) => {
  const s = scene(t),
    events = [];
  const p = {
    label: 'Pick',
    options: [...items, items[0]],
    multiple: true,
    defaultValue: ['a'],
    onValueChange: (v) => events.push(v),
    onSelected: (v) => events.push(v),
    onTouch: () => events.push('touch'),
    children: ({ item }) => h('Text', null, 'child ' + item.id),
    itemTemplate: ({ item, index, selected, disabled }) =>
      h('Text', null, [item.label, index, selected, disabled].join(':')),
  };
  await s.render(ui.NeuListbox, p);
  assert.equal(s.all('Pressable').length, 3);
  assert.ok(s.text().includes('Alpha:0:true:false'));
  assert.ok(s.text().includes('Beta:1:false:true'));
  assert.equal(s.by('Alpha').props.accessibilityRole, 'checkbox');
  await s.fire(s.by('Beta'));
  await s.fire(s.by('Charlie'));
  await s.fire(s.by('Alpha'));
  assert.deepEqual(events, [['a', 'c'], 'c', 'touch', ['c'], 'a', 'touch']);
  await s.render(ui.NeuListbox, { ...p, readonly: true, itemTemplate: undefined });
  assert.ok(s.text().includes('child a'));
  await s.fire(s.by('Alpha'));
  assert.equal(events.length, 6);
});
test('autocomplete separates a pending query from the selected id and accepts a parent reset', async (t) => {
  const s = scene(t),
    events = [],
    p = {
      label: 'City',
      options: items,
      minLength: 2,
      onValueChange: (v) => events.push(v),
      onTouch: () => events.push('touch'),
    };
  const enter = (v) => s.fire(s.all('TextInput')[0], 'onChangeText', v);
  await s.render(ui.NeuAutocomplete, p);
  await enter('a');
  assert.ok(!s.by('Alpha'));
  await enter('Al');
  await s.fire(s.by('Alpha'));
  assert.deepEqual(events, ['a', 'touch']);
  assert.equal(s.all('TextInput')[0].props.value, 'Alpha');
  await enter('zz');
  assert.ok(s.text().includes('No matches'));
  assert.equal(events.at(-1), '');
  await s.render(ui.NeuAutocomplete, { ...p, value: 'c' });
  assert.equal(s.all('TextInput')[0].props.value, 'Charlie');
  assert.ok(!s.text().includes('No matches'));
});
test('command palette matches every normalized word and passes the original command', async (t) => {
  const s = scene(t),
    first = { id: 'a', label: 'Fácil', detail: 'Acción', keywords: ['Abrir'] },
    events = [];
  await s.render(ui.NeuCommandPalette, {
    commands: [first, { id: 'b', label: 'Blocked', disabled: true }],
    onCommandAction: (c) => events.push(c),
  });
  await s.fire(s.by('Blocked'));
  const enter = (q) => s.fire(s.by('Search commands'), 'onChangeText', q);
  await enter(' ABRIR fac accion ');
  assert.ok(!s.by('Blocked'));
  await s.fire(s.by('Fácil'));
  assert.equal(events.length, 1);
  assert.equal(events[0], first);
  await enter('not there');
  assert.equal(s.all('Text').at(-1).props.accessibilityLiveRegion, 'polite');
});
test('filter bar tracks text, focus, selected chips and ordered clear', async (t) => {
  const s = scene(t),
    events = [];
  await s.render(ui.NeuFilterBar, {
    options: [...items, items[0]],
    onQueryChange: (q) => events.push(q),
    onValueChange: (v) => events.push(v),
  });
  assert.ok(s.by('Clear filters').props.disabled);
  await s.fire(s.by('Search'), 'onFocus');
  assert.ok(s.all('View').some((n) => style(n).borderWidth === 2 && style(n).padding === 11));
  await s.fire(s.by('Search'), 'onChangeText', 'abc');
  await s.fire(s.by('Search'), 'onBlur');
  await s.fire(s.by('Beta'));
  await s.fire(s.by('Alpha'));
  await s.fire(s.by('Clear filters'));
  assert.deepEqual(events, ['abc', ['a'], [], '']);
  assert.ok(s.by('Clear filters').props.disabled);
});

test('tabs choose the first enabled option and render only the active panel, with no change loop', async (t) => {
  const s = scene(t),
    changes = [];
  const p = {
    tabs: items,
    defaultValue: 'b',
    onValueChange: (v) => changes.push(v),
    children: items.map((x) =>
      h(ui.NeuTabPanel, { key: x.id, id: x.id }, h('Text', null, 'panel ' + x.id)),
    ),
  };
  await s.render(ui.NeuTabs, p);
  assert.equal(s.all('ScrollView')[0].props.contentContainerStyle.flexGrow, 1);
  const strip = s.all('View').find((n) => n.props.accessibilityRole === 'tablist');
  assert.equal(style(strip).flexGrow, 1);
  assert.equal(style(strip).minWidth, undefined);
  assert.deepEqual(changes, ['a']);
  assert.ok(s.text().includes('panel a'));
  assert.ok(!s.text().includes('panel c'));
  await s.fire(s.by('Beta'));
  await s.fire(s.by('Charlie'));
  assert.deepEqual(changes, ['a', 'c']);
  assert.ok(s.text().includes('panel c'));
  assert.equal(s.by('Charlie').props.accessibilityState.selected, true);
  await s.render(ui.NeuTabs, { ...p, tabs: [items[1]] });
  assert.equal(changes.at(-1), '');
  assert.ok(!s.text().some((x) => x.startsWith('panel ')));
});
test('linear stepper respects prerequisite ids, bounds and finish callbacks', async (t) => {
  const s = scene(t),
    events = [],
    p = {
      steps: [items[0], items[2]],
      linear: true,
      defaultActiveStep: -1,
      onActiveStepChange: (i) => events.push(i),
      onFinished: () => events.push('done'),
    };
  await s.render(ui.NeuStepper, p);
  assert.ok(s.by('Previous').props.disabled);
  assert.ok(s.by('Next').props.disabled);
  await s.fire(s.by('Charlie'));
  assert.deepEqual(events, []);
  await s.render(ui.NeuStepper, { ...p, completed: ['a'] });
  await s.fire(s.by('Next'));
  assert.ok(s.by('Finish').props.disabled);
  await s.render(ui.NeuStepper, { ...p, completed: ['a', 'c'] });
  await s.fire(s.by('Finish'));
  await s.fire(s.by('Previous'));
  assert.deepEqual(events, [1, 'done', 0]);
});
test('notification activation updates read state once and mark all includes disabled ids in item order', async (t) => {
  const s = scene(t),
    events = [];
  await s.render(ui.NeuNotificationCenter, {
    items,
    onReadIdsChange: (v) => events.push(v),
    onActivated: (id) => events.push(id),
  });
  await s.fire(s.by('Beta · Unread'));
  await s.fire(s.by('Charlie · Unread'));
  await s.fire(s.by('Charlie'));
  await s.fire(s.by('Mark all read'));
  assert.deepEqual(events, [['c'], 'c', 'c', ['a', 'b', 'c']]);
  assert.ok(s.by('Mark all read').props.disabled);
});
test('dashboard ranks live children, computes spans from width and emits only legal moves', async (t) => {
  const s = scene(t),
    orders = [];
  const p = {
    defaultOrder: ['gone', 'c'],
    editing: true,
    onOrderChange: (v) => orders.push(v),
    children: items.map((x, i) =>
      h(
        ui.NeuDashboardTile,
        { key: x.id, id: x.id, label: x.label, span: i === 1 ? 2 : 0 },
        h('Text', null, 'tile ' + x.id),
      ),
    ),
  };
  await s.render(ui.NeuDashboardGrid, p);
  const root = () => s.all('View')[0];
  assert.equal(style(root().children[0].children[0]).width, '100%');
  await s.fire(root(), 'onLayout', { nativeEvent: { layout: { width: 500 } } });
  assert.equal(style(root().children[0].children[0]).width, 160);
  assert.equal(style(root().children[0].children[2]).width, 330);
  await s.fire(s.by('Move earlier Charlie'));
  await s.fire(s.by('Move later Charlie'));
  assert.deepEqual(orders, [['a', 'c', 'b']]);
  await s.render(ui.NeuDashboardGrid, { ...p, editing: false, framed: false });
  assert.deepEqual(s.text(), ['tile a', 'tile c', 'tile b']);
});
test('table sorts raw values without mutating rows, filters formatted cells and retains selection after a resize', async (t) => {
  const s = scene(t),
    chosen = [],
    rows = [
      { id: 'a', n: 10 },
      { id: 'b', n: 2 },
    ];
  const columns = [
    { key: 'id', label: 'ID', value: (r) => r.id, sortable: false },
    {
      key: 'amount',
      label: 'Amount',
      value: (r) => r.n,
      format: (r) => 'EUR ' + r.n,
      align: 'end',
    },
  ];
  const p = { rows, columns, onSelected: (r) => chosen.push(r) };
  await s.render(ui.NeuTable, p);
  await s.fire(s.by('Amount'));
  assert.equal(s.all('Pressable')[2].props.accessibilityLabel, 'ID b, Amount EUR 2');
  assert.equal(rows[0].id, 'a');
  assert.ok(s.by('ID').props.disabled);
  await s.fire(s.by('ID b, Amount EUR 2'));
  assert.equal(chosen[0], rows[1]);
  await s.fire(s.all('View')[0], 'onLayout', { nativeEvent: { layout: { width: 340 } } });
  assert.ok(s.by('ID b, Amount EUR 2').props.accessibilityState.selected);
  await s.render(ui.NeuTable, { ...p, query: 'eur 10' });
  assert.equal(s.all('Pressable').length, 3);
  await s.fire(s.by('Amount'));
  assert.equal(s.by('Amount').props.accessibilityValue.text, 'Descending');
});
test('tree terminates cycles, blocks disabled ancestors and restricts leaf selection independently of expansion', async (t) => {
  const s = scene(t),
    events = [],
    root = { id: 'a', label: 'Root', children: [] };
  root.children.push(root, { id: 'x', label: 'Leaf' });
  const p = {
    nodes: [root],
    leafOnly: true,
    onSelected: (v) => events.push(v),
    onTouch: () => events.push('touch'),
  };
  await s.render(ui.NeuTree, p);
  await s.fire(s.by('Root Expand'));
  assert.ok(s.by('Root').props.disabled);
  assert.ok(s.all('SvgXml').some((n) => n.props.xml.includes('V8ZM14 3v5')));
  await s.fire(s.by('Leaf'));
  assert.deepEqual(events, ['x', 'touch']);
  await s.render(ui.NeuTree, { ...p, nodes: [{ ...root, disabled: true }] });
  assert.ok(s.by('Leaf').props.disabled);
  await s.render(ui.NeuTree, { ...p, readonly: true });
  await s.fire(s.by('Root Expand'));
  assert.ok(!s.by('Leaf'));
});

test('otp splits rows, strips non-digits, emits completion only on change and guards readonly', async (t) => {
  const s = scene(t),
    events = [],
    p = {
      label: 'Code',
      length: 7,
      onValueChange: (v) => events.push(v),
      onCompleted: (v) => events.push('done' + v),
    };
  await s.render(ui.NeuInputOtp, p);
  assert.equal(s.all('Pressable').length, 7);
  assert.equal(
    s
      .all('View')
      .filter(
        (n) =>
          n.props.importantForAccessibility === 'no-hide-descendants' &&
          n.props.accessibilityElementsHidden,
      ).length,
    2,
  );
  assert.equal(s.all('TextInput').length, 1);
  assert.equal(s.all('TextInput')[0].props.textContentType, 'oneTimeCode');
  const digits = () => s.all('Text').filter((n) => n.props.pointerEvents === 'none');
  assert.equal(digits().length, 7);
  assert.ok(
    digits().every((n) => n.props.importantForAccessibility === 'no' && n.children.join('') === ''),
  );
  for (let i = 0; i < 2; i++) await s.fire(s.all('TextInput')[0], 'onChangeText', 'a12-345678');
  assert.deepEqual(events, ['1234567', 'done1234567']);
  assert.equal(
    digits()
      .map((n) => n.children.join(''))
      .join(''),
    '1234567',
  );
  await s.render(ui.NeuInputOtp, { ...p, readonly: true, length: 50 });
  assert.equal(s.all('Pressable').length, 12);
  await s.fire(s.all('TextInput')[0], 'onChangeText', '1');
  assert.equal(events.length, 2);
});
test('tags reject duplicates and enforce maximum on submit and removal', async (t) => {
  const s = scene(t),
    tags = [];
  const p = { label: 'Tags', defaultValue: ['A'], max: 2, onValueChange: (v) => tags.push(v) };
  await s.render(ui.NeuInputTags, p);
  const submit = async (v) => {
    await s.fire(s.all('TextInput')[0], 'onChangeText', v);
    await s.fire(s.all('TextInput')[0], 'onSubmitEditing');
  };
  await submit(' A ');
  assert.ok(s.text().includes('Duplicate: A'));
  await submit(' B ');
  await submit('C');
  await s.fire(s.by('Remove A'));
  assert.deepEqual(tags, [['A', 'B'], ['B']]);
  await s.render(ui.NeuInputTags, { ...p, readonly: true });
  assert.equal(s.all('TextInput').length, 0);
});
test('slider keeps a drag and supports accessibility boundaries, readonly and partial steps', async (t) => {
  const s = scene(t),
    events = [],
    p = { label: 'Level', max: 5, step: 2, onValueChange: (v) => events.push(v) };
  await s.render(ui.NeuSlider, p);
  const bar = () => s.by('Level');
  await s.fire(bar(), 'onLayout', { nativeEvent: { layout: { width: 124 } } });
  assert.ok(bar().props.onStartShouldSetResponder());
  assert.equal(bar().props.onResponderTerminationRequest(), false);
  await s.fire(bar(), 'onResponderMove', { nativeEvent: { locationX: 140 } });
  await s.fire(bar(), 'onAccessibilityAction', { nativeEvent: { actionName: 'decrement' } });
  await s.fire(bar(), 'onAccessibilityAction', { nativeEvent: { actionName: 'setMinimum' } });
  await s.render(ui.NeuSlider, { ...p, readonly: true });
  await s.fire(bar(), 'onResponderMove', { nativeEvent: { locationX: 100 } });
  assert.deepEqual(events, [5, 4, 0]);
});
test('skeleton clamps lines and width and stops its two phase native pulse', async (t) => {
  const s = scene(t);
  queue = [];
  try {
    await s.render(ui.NeuSkeleton, { lines: 22, lastLineWidth: '140%' });
    assert.equal(s.all('AnimatedView').length, 20);
    assert.equal(style(s.all('AnimatedView').at(-1)).width, '100%');
    assert.deepEqual(
      queue.map((x) => [x.config.duration, x.config.toValue]),
      [
        [720, 0.4],
        [720, 1],
      ],
    );
    await s.render(ui.NeuSkeleton, { variant: 'circle', height: 30, animation: 'none' });
    assert.ok(queue.every((x) => x.stopped));
    assert.equal(style(s.all('View')[0]).width, 30);
  } finally {
    queue = null;
  }
});

test('kanban blocks full targets and emits cards, current and move in order', async (t) => {
  const s = scene(t),
    events = [];
  const columns = [...items.slice(0, 2), { ...items[2], limit: 0 }];
  await s.render(ui.NeuKanban, {
    columns,
    defaultCards: [{ id: 't', column: 'a', title: 'Ticket' }],
    onCardsChange: (v) => events.push(v[0].column),
    onCurrentChange: (v) => events.push(v),
    onCardMove: (e) => events.push(e),
  });
  await s.fire(s.by('Ticket'));
  await s.fire(s.by('Move to Charlie'));
  assert.deepEqual(events, []);
  await s.fire(s.by('Move to Beta'));
  assert.deepEqual(events, ['b', 'b', { id: 't', from: 'a', to: 'b' }]);
  assert.ok(s.by('Ticket'));
  await s.fire(s.all('View')[0], 'onLayout', { nativeEvent: { layout: { width: 900 } } });
  assert.ok(!s.by('Beta'));
});
test('pick list deduplicates items, preserves unknown ids on add and enforces move boundaries', async (t) => {
  const s = scene(t),
    changes = [];
  await s.render(ui.NeuPickList, {
    label: 'List',
    options: [...items, items[0]],
    defaultValue: ['x', 'a', 'a'],
    onValueChange: (v) => changes.push(v),
  });
  await s.fire(s.by('Add Beta'));
  await s.fire(s.by('Add Charlie'));
  await s.fire(s.by('Move up Charlie'));
  await s.fire(s.by('Remove Alpha'));
  assert.deepEqual(changes, [['x', 'a', 'a', 'c'], ['c', 'a'], ['c']]);
});
test('virtual list exposes bounded programmatic scrolling, empty copy and end notification', async (t) => {
  const s = scene(t),
    ref = { current: null },
    events = [];
  await s.render(ui.NeuVirtualList, { ref, items, onEndReached: () => events.push('end') });
  const list = s.all('FlatList')[0];
  assert.equal(list.props.keyExtractor(items[0]), 'a');
  assert.equal(list.props.windowSize, 5);
  ref.current.scrollToIndex(-1);
  ref.current.scrollToIndex(3);
  await s.fire(list, 'onEndReached');
  assert.deepEqual(events, ['end']);
  await s.render(ui.NeuVirtualList, { items: [] });
  assert.ok(s.text().includes('No items'));
});
test('sections filter empties, fall back on invalid heights and block duplicate refresh', async (t) => {
  const s = scene(t),
    events = [],
    p = {
      sections: [
        { key: '1', title: 'One', data: [] },
        { key: '2', title: 'Two', data: items },
      ],
      itemHeight: NaN,
      refreshEnabled: true,
      onRefresh: () => events.push(1),
    };
  await s.render(ui.NeuSectionList, p);
  const list = () => s.all('SectionList')[0].props;
  assert.equal(list().sections.length, 1);
  const r = list().renderItem({ section: p.sections[1], item: items[0] });
  assert.equal(r.props.style.height, 68);
  list().refreshControl.props.onRefresh();
  await s.render(ui.NeuSectionList, { ...p, refreshing: true });
  list().refreshControl.props.onRefresh();
  assert.deepEqual(events, [1]);
});
test('data view filters descriptions, reverses stable rows, guards selection and virtualizes a positive height', async (t) => {
  const s = scene(t),
    events = [],
    p = {
      items: [...items, { ...items[1], id: 'd', description: 'needle' }],
      onSelected: (id) => events.push(id),
    };
  await s.render(ui.NeuDataView, p);
  await s.fire(s.by('Reverse order'));
  assert.ok(s.text().indexOf('Charlie') < s.text().indexOf('Alpha'));
  await s.fire(s.by('Alpha'));
  await s.fire(s.by('Search items'), 'onChangeText', 'needle');
  assert.ok(!s.by('Alpha'));
  await s.fire(s.by('Beta'));
  assert.deepEqual(events, ['a']);
  await s.render(ui.NeuDataView, { ...p, virtualHeight: 240 });
  assert.equal(s.all('FlatList')[0].props.data.length, 1);
});

test('data view rows enter once, animate reordering and ignore unchanged layout', async (t) => {
  const s = scene(t);
  queue = [];
  try {
    await s.render(ui.NeuDataView, { items: items.slice(0, 2) });
    const first = s.by('Alpha');
    const y = (n) => ({ nativeEvent: { layout: { y: n } } });
    const opacity = style(first).opacity;
    assert.equal(opacity.value, 0);
    await s.fire(first, 'onLayout', y(30));
    await s.fire(s.by('Reverse order'));
    await s.fire(s.by('Alpha'), 'onLayout', y(130));
    const offset = style(s.by('Alpha')).transform[0].translateY;
    assert.equal(offset.value, -100);
    assert.equal(queue.at(-1).config.duration, 216);
    assert.equal(queue.at(-1).config.isInteraction, false);
    const count = queue.length;
    await s.fire(s.by('Alpha'), 'onLayout', y(130));
    assert.equal(queue.length, count);
    offset.setValue(-60);
    await s.fire(s.by('Reverse order'));
    await s.fire(s.by('Alpha'), 'onLayout', y(30));
    assert.equal(offset.value, 40);
  } finally {
    queue = null;
  }
});
test('data view uses the explicit template with a filtered index and guards unmounted results', async (t) => {
  const s = scene(t),
    p = {
      items,
      defaultQuery: 'Char',
      children: () => h('Text', null, 'Projected'),
      itemTemplate: ({ item, index }) => h('Text', null, item.id + index),
    };
  await s.render(ui.NeuDataView, p);
  assert.ok(s.text().includes('c0'));
  assert.ok(!s.text().includes('Projected'));
  await s.render(ui.NeuDataView, { ...p, loading: true });
  assert.ok(s.by('Loading'));
  assert.ok(!s.by('Charlie'));
  await s.render(ui.NeuDataView, { ...p, error: 'Unavailable' });
  assert.ok(s.text().includes('Unavailable'));
  await s.render(ui.NeuDataView, { ...p, items: [] });
  assert.ok(s.text().includes('No items'));
});

test('anchored geometry clamps to keyboard, cutout and left and right safe edges', () => {
  const { anchoredLayout } = require('../dist/anchored-layout');
  const frame = { width: 400, height: 800 },
    anchor = { x: 355, y: 650, width: 40, height: 48 };
  assert.deepEqual(
    anchoredLayout(frame, anchor, 240, 8, 400, { top: 60, left: 40, right: 48, bottom: 20 }),
    { left: 112, width: 240, top: null, bottom: 424, height: 316 },
  );
  assert.deepEqual(anchoredLayout(frame, { ...anchor, y: 50, width: 500 }, 240, -8), {
    left: 16,
    width: 368,
    top: 98,
    bottom: null,
    height: 320,
  });
});
test('menu opens once, ignores disabled items, closes before activation and handles system dismissal', async (t) => {
  const s = scene(t),
    calls = [];
  await s.render(ui.NeuMenu, {
    label: 'Actions',
    items,
    onOpenChange: (o) => calls.push(o),
    onActivated: (i) => calls.push(i),
  });
  await s.fire(s.by('Actions'));
  assert.equal(s.by('Beta').props.disabled, true);
  await s.fire(s.by('Charlie'));
  assert.deepEqual(calls, [true, false, 'c']);
  assert.equal(s.all('Modal').length, 0);
  await s.render(ui.NeuMenu, {
    label: 'Actions',
    items,
    open: true,
    showTrigger: false,
    onOpenChange: (o) => calls.push(o),
  });
  assert.equal(s.all('Modal').length, 1);
  await s.fire(s.all('Modal')[0], 'onRequestClose');
  assert.equal(calls.at(-1), false);
});
test('context menu separates press, long press and accessible actions button', async (t) => {
  const s = scene(t),
    calls = [];
  await s.render(ui.NeuContextMenu, {
    label: 'Record',
    items,
    onPressed: () => calls.push('press'),
    onActivated: (i) => calls.push(i),
  });
  await s.fire(s.by('Record'));
  assert.equal(s.all('Modal').length, 0);
  await s.fire(s.by('Record'), 'onLongPress');
  await s.fire(s.by('Alpha'));
  await s.fire(s.by('Actions'));
  await s.fire(s.by('Dismiss actions'));
  assert.deepEqual(calls, ['press', 'a']);
});
test('popover projects content, falls back to label, dismisses by icon and backdrop', async (t) => {
  const s = scene(t);
  await s.render(ui.NeuPopover, { label: 'Help', children: h('Text', {}, 'Details') });
  for (const dismiss of ['Close information', 'Dismiss information']) {
    await s.fire(s.by('Help'));
    assert.ok(s.text().includes('Details'));
    assert.equal(s.text().filter((x) => x === 'Help').length, 2);
    await s.fire(s.by(dismiss));
    assert.ok(!s.text().includes('Details'));
  }
});
test('single choice folds accents, resets query on reopen, forwards touch and stays locked in readonly mode', async (t) => {
  const s = scene(t),
    calls = [],
    props = {
      label: 'Choice',
      options: [...items, { id: 'd', label: 'Café' }],
      searchable: true,
      onValueChange: (v) => calls.push(v),
      onTouch: () => calls.push('touch'),
    };
  await s.render(ui.NeuSelect, props);
  await s.fire(s.by('Choice'));
  const fixed = s.all('AnimatedView').find((n) => n.props.collapsable === false);
  assert.ok(fixed && style(fixed).opacity);
  const popup = s.all('View').find((n) => n.props.accessibilityViewIsModal);
  assert.ok(popup);
  assert.equal(style(popup).opacity, undefined);
  await s.fire(s.by('Search options'), 'onChangeText', 'CAFE');
  assert.ok(!s.by('Alpha'));
  await s.fire(s.by('Café'));
  assert.deepEqual(calls, ['d', 'touch']);
  assert.equal(s.by('Choice').props.accessibilityValue.text, 'Café');
  await s.fire(s.by('Choice'));
  assert.ok(s.by('Alpha'));
  await s.fire(s.by('Dismiss options'));
  await s.render(ui.NeuSelect, { ...props, readonly: true });
  assert.equal(s.by('Choice').props.disabled, true);
});
test('multiple choice keeps panel open, toggles without duplicates and updates selected template', async (t) => {
  const s = scene(t),
    calls = [];
  await s.render(ui.NeuSelect, {
    label: 'Choice',
    options: items,
    multiple: true,
    defaultValues: ['a'],
    onValuesChange: (v) => calls.push(v),
    selectedTemplate: ({ options }) => h('Text', {}, 'Count ' + options.length),
  });
  await s.fire(s.by('Choice'));
  await s.fire(s.by('Charlie'));
  assert.ok(s.text().includes('Count 2'));
  await s.fire(s.by('Alpha'));
  assert.deepEqual(calls, [['a', 'c'], ['c']]);
  assert.equal(s.all('Modal').length, 1);
});
for (const C of [ui.NeuTreeSelect, ui.NeuCascadeSelect])
  test(C.name + ' traverses branches and commits only an enabled leaf', async (t) => {
    const s = scene(t),
      calls = [];
    await s.render(C, {
      label: 'Pick',
      nodes: [{ id: 'p', label: 'Parent', children: items }],
      onValueChange: (v) => calls.push(v),
    });
    await s.fire(s.by('Pick'));
    if (C === ui.NeuCascadeSelect) {
      await s.fire(s.by('Parent'));
      await s.fire(s.by('Back'));
      assert.ok(!s.by('Alpha'));
      await s.fire(s.by('Parent'));
    } else await s.fire(s.by('Parent Expand'));
    assert.deepEqual(calls, []);
    assert.ok(s.by('Beta').props.disabled);
    await s.fire(s.by('Charlie'));
    assert.deepEqual(calls, ['c']);
    assert.equal(s.by('Pick').props.accessibilityValue.text, 'Charlie');
    assert.equal(s.all('Modal').length, 0);
  });

test('modal projects header and footer, handles native close, honors dismissible', async (t) => {
  const s = scene(t),
    calls = [];
  const props = {
    title: 'Dialog',
    defaultOpen: true,
    header: h('Text', {}, 'Heading'),
    footer: h('Text', {}, 'Footer'),
    onClosed: (r) => calls.push(r),
    onOpened: () => calls.push('show'),
    onOpenChange: (v) => calls.push(v),
  };
  await s.render(ui.NeuModal, { ...props, dismissible: false });
  assert.ok(!s.by('Close'));
  assert.deepEqual(s.text(), ['Heading', 'Footer']);
  await s.fire(s.all('Modal')[0], 'onRequestClose');
  assert.deepEqual(calls, []);
  await s.render(ui.NeuModal, props);
  await s.fire(s.all('Modal')[0], 'onShow');
  await s.fire(s.all('Modal')[0], 'onRequestClose');
  assert.deepEqual(calls, ['show', false, 'native']);
});
test('confirmation blocks cancellation while busy, emits confirm without forced dismissal', async (t) => {
  const s = scene(t),
    calls = [];
  const props = {
    title: 'Remove',
    message: 'Really?',
    defaultOpen: true,
    onConfirmed: () => calls.push('yes'),
    onCancelled: () => calls.push('no'),
    onOpenChange: (v) => calls.push(v),
    closeOnConfirm: false,
  };
  await s.render(ui.NeuConfirmDialog, { ...props, busy: true });
  assert.ok(!s.by('Close'));
  assert.ok(s.by('Cancel').props.disabled);
  await s.fire(s.all('Modal')[0], 'onRequestClose');
  assert.deepEqual(calls, []);
  await s.render(ui.NeuConfirmDialog, props);
  await s.fire(s.by('Confirm'));
  assert.deepEqual(calls, ['yes']);
  await s.fire(s.by('Close'));
  assert.deepEqual(calls, ['yes', false, 'no']);
});
test('sheet height, swipe threshold and cancellation apply only to the header', async (t) => {
  const s = scene(t),
    calls = [];
  for (const [height, size] of Object.entries({
    sm: '35%',
    md: '50%',
    lg: '75%',
    full: '100%',
    auto: undefined,
  })) {
    await s.render(ui.NeuBottomSheet, {
      title: 'Sheet',
      defaultOpen: true,
      height,
      onClosed: () => calls.push('done'),
    });
    assert.equal(style(s.all('SafeAreaView')[0]).height, size);
  }
  const touch = (ev, y) =>
    s.fire(
      s.all('View').find((n) => n.props.onTouchStart),
      'onTouch' + ev,
      { nativeEvent: { pageY: y } },
    );
  await touch('Start', 10);
  await touch('End', 90);
  await touch('Start', 0);
  await touch('Cancel', 20);
  await touch('End', 93);
  assert.deepEqual(calls, []);
  await touch('Start', 10);
  await touch('End', 91);
  assert.deepEqual(calls, ['done']);
});
test('drawer waits for a valid width and commits choice before dismissal and navigation', async (t) => {
  const s = scene(t),
    calls = [];
  await s.render(ui.NeuSidebar, {
    title: 'Nav',
    defaultOpen: true,
    items,
    fullWidth: true,
    defaultValue: 'a',
    onNavigate: (v) => calls.push('to' + v),
    onValueChange: (v) => calls.push(v),
    onOpenChange: (v) => calls.push(v),
  });
  const panel = () => s.all('AnimatedView').find((n) => n.props.onLayout);
  assert.equal(style(panel()).opacity, 0);
  assert.equal(style(panel()).width, '100%');
  for (const width of [-1, 0, 320, NaN])
    await s.fire(panel(), 'onLayout', { nativeEvent: { layout: { width } } });
  assert.equal(style(panel()).transform[0].translateX.config.outputRange[0], -320);
  assert.equal(s.by('Alpha').props.accessibilityState.checked, true);
  assert.ok(s.by('Beta').props.disabled);
  await s.fire(s.by('Charlie'));
  assert.deepEqual(calls, ['c', false, 'toc']);
});
test('speed dial action edges follow light, dark and custom ink on flat surfaces', async (t) => {
  const s = scene(t);
  for (const tokens of [light, dark, { ...light, muted: '#563a79' }]) {
    await s.render(NeuTheme, {
      tokens,
      children: h(ui.NeuSpeedDial, { open: true, actions: items }),
    });
    const [label, circle] = s.by('Alpha').children.map(style);
    assert.equal(label.backgroundColor, tokens.surface);
    assert.equal(circle.backgroundColor, tokens.tonal);
    assert.equal(circle.width, 48);
    for (const part of [label, circle]) {
      assert.equal(part.borderWidth, 1);
      assert.equal(part.borderColor, tokens.muted);
      assert.ok(ui.neuContrastRatio(part.backgroundColor, part.borderColor) >= 3);
    }
  }
});
test('speed dial hides closed actions from focus and rotates the symbol without remounting', async (t) => {
  const s = scene(t),
    calls = [];
  await s.render(ui.NeuSpeedDial, {
    actions: items,
    onOpenChange: (v) => calls.push(v),
    onActivated: (i) => calls.push(i),
  });
  assert.equal(s.by('Alpha').props.focusable, false);
  assert.equal(s.all('AnimatedView')[0].props.importantForAccessibility, 'no-hide-descendants');
  await s.fire(s.by('Quick actions'));
  assert.ok(s.by('Alpha').props.focusable);
  assert.ok(s.by('Beta').props.disabled);
  assert.deepEqual(style(s.all('AnimatedView')[1]).transform[0].rotate.config.outputRange, [
    '0deg',
    '45deg',
  ]);
  await s.fire(s.by('Alpha'));
  assert.deepEqual(calls, [true, false, 'a']);
});
test('toast action precedes dismissal and clears its timer, changing duration replaces timeout', async (t) => {
  const s = scene(t),
    calls = [];
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const props = {
    message: 'Sent',
    actionLabel: 'Undo',
    duration: 100,
    defaultOpen: true,
    onDismissed: () => calls.push('dismiss'),
    onAction: () => calls.push('undo'),
  };
  await s.render(ui.NeuToast, props);
  await s.fire(s.by('Undo'));
  await act(async () => t.mock.timers.tick(100));
  assert.deepEqual(calls, ['undo', 'dismiss']);
  await s.render(ui.NeuToast, { ...props, open: true });
  await s.render(ui.NeuToast, { ...props, open: true, duration: 200 });
  await act(async () => t.mock.timers.tick(120));
  assert.equal(calls.length, 2);
  await act(async () => t.mock.timers.tick(80));
  assert.equal(calls.length, 3);
});

test('calendar helpers validate leap years and keep 42 unique keys at signed year boundaries', () => {
  const { isoDate, monthCells, shiftMonth } = require('../dist/calendar-dates');
  assert.equal(isoDate('2025-02-29'), null);
  assert.ok(isoDate('2024-02-29'));
  assert.equal(shiftMonth('2025-01', -1), '2024-12');
  for (const year of ['9999-12', '0000-01']) {
    const cells = monthCells(year);
    assert.equal(new Set(cells.map((d) => d.date)).size, 42);
    assert.ok(cells.some((d) => !isoDate(d.date)));
  }
  assert.deepEqual(monthCells('bad'), []);
});
test('calendar selects dates, keeps the agenda app-owned and guards read-only events', async (t) => {
  const s = scene(t),
    calls = [],
    event = Object.freeze({ id: 'c', label: 'Lunch', date: '2024-02-29' }),
    props = {
      defaultValue: '2024-02-29',
      editable: true,
      min: '2024-02-15',
      max: '2024-03-05',
      events: [event, { ...event, id: 'bad', date: '2024-02-31' }],
      onEventEditRequested: (e) => calls.push(e),
      onEventDeleteRequested: (e) => calls.push(e),
      onEventCreateRequested: (d) => calls.push(d),
      onTouch: () => calls.push('touch'),
      onValueChange: (v) => calls.push(v),
    };
  await s.render(ui.NeuCalendar, props);
  assert.ok(s.by('Previous month').props.disabled);
  assert.ok(s.by('2024-02-14').props.disabled);
  assert.equal(s.by(event.date).props.accessibilityHint, 'Day with events');
  await s.fire(s.by('Edit Lunch'));
  await s.fire(s.by('Delete Lunch'));
  await s.fire(s.by('Add event'));
  assert.equal(calls[0], event);
  assert.deepEqual(calls, [event, event, event.date]);
  await s.render(ui.NeuCalendar, { ...props, readonly: true });
  assert.ok(s.by('Edit Lunch').props.disabled);
  assert.ok(s.by('2024-02-28').props.disabled);
  await s.fire(s.by('Next month'));
  assert.ok(s.by('Next month').props.disabled);
  await s.render(ui.NeuCalendar, props);
  await s.fire(s.by('2024-03-04'));
  assert.deepEqual(calls.slice(-2), ['2024-03-04', 'touch']);
  assert.ok(s.text().includes('No events on this day'));
});
test('calendar year selection enforces month bounds and gracefully falls back on invalid locales', async (t) => {
  const s = scene(t),
    calls = [];
  await s.render(ui.NeuCalendar, {
    locale: '!',
    defaultMonth: '2024-06',
    max: '2025-02-03',
    min: '2023-08-01',
    onMonthChange: (x) => calls.push(x),
  });
  const presses = () =>
    s.all('Pressable').filter((p) => p.props.accessibilityState?.expanded !== undefined);
  await s.fire(presses()[1]);
  assert.ok(s.by('2022').props.disabled);
  await s.fire(s.by('2025'));
  assert.ok(s.by('2025-03').props.disabled);
  await s.fire(s.by('2025-01'));
  assert.deepEqual(calls, ['2025-02', '2025-01']);
  assert.ok(s.by('2025-01-03'));
});
test('date input keeps browsing separate from the selected date across dismissal', async (t) => {
  const s = scene(t), calls = [];
  const props = {
    label: 'Date', value: '2026-10-13', min:'2026-10-01', max:'2027-01-31',
    onValueChange: (v) => calls.push(v),
  };
  await s.render(ui.NeuDateInput, props);
  await s.fire(s.by('Date'));
  assert.ok(s.by('Previous month').props.disabled);
  for (let n=0; n<3; n++) await s.fire(s.by('Next month'));
  assert.ok(s.by('Next month').props.disabled);
  await s.fire(s.by('Close'));
  await s.fire(s.by('Date'));
  assert.ok(s.by('2027-01-15'));
  assert.deepEqual(calls, []);
  await s.fire(s.by('2027-01-15'));
  assert.deepEqual(calls, ['2027-01-15']);
  await s.render(ui.NeuDateInput, {...props, value:'2026-11-18'});
  await s.fire(s.by('Date'));
  assert.ok(s.by('2026-11-18').props.accessibilityState.selected);
});
test('date input renders the bounded picker without agenda and returns selection and touch', async (t) => {
  const s = scene(t),
    calls = [],
    props = {
      label: 'Date',
      min: '2024-02-10',
      max: '2024-02-29',
      locale: '!',
      onValueChange: (v) => calls.push(v),
      onTouch: () => calls.push('touch'),
    };
  await s.render(ui.NeuDateInput, props);
  await s.fire(s.by('Date'));
  assert.ok(!s.text().includes('Agenda'));
  assert.ok(s.by('2024-02-09').props.disabled);
  await s.fire(s.by('2024-02-29'));
  assert.deepEqual(calls, ['2024-02-29', 'touch']);
  assert.equal(s.by('Date').props.accessibilityValue.text, '2024-02-29');
  assert.equal(s.all('Modal').length, 0);
  await s.render(ui.NeuDateInput, { ...props, readonly: true });
  assert.ok(s.by('Date').props.disabled);
});
test('scheduler sorts valid time ranges, resets selection on week change and adapts to measured width', async (t) => {
  const s = scene(t),
    calls = [],
    late = { id: 'a', title: 'Late', date: '2024-02-29', start: '13:00', end: '14:00' },
    early = { ...late, id: 'b', title: 'Early', start: '09:00' },
    events = Object.freeze([
      late,
      early,
      { ...late, title: 'Reverse', end: '12:00' },
      { ...late, title: 'Invalid', start: '24:00' },
    ]);
  await s.render(ui.NeuScheduler, {
    events,
    defaultDate: '2024-02-29',
    firstDay: 0,
    locale: '!',
    onSelected: (item) => calls.push(item),
    onSelectionChange: (v) => calls.push(v),
    onDateChange: (d) => calls.push(d),
  });
  assert.ok(s.text().includes('09:00 – 14:00'));
  assert.ok(!s.by('Reverse') && !s.by('Invalid'));
  assert.ok(s.text().indexOf('Early') < s.text().indexOf('Late'));
  await s.fire(s.by('Early'));
  assert.equal(calls[1], early);
  assert.ok(s.by('Early').props.accessibilityState.selected);
  const layout = (width) =>
    s.fire(s.all('View')[0], 'onLayout', { nativeEvent: { layout: { width } } });
  await layout(700);
  assert.equal(s.text().filter((x) => x === 'No events').length, 6);
  await layout(319);
  assert.equal(style(s.by('2024-02-29')).width, '22%');
  await s.fire(s.by('Next week'));
  assert.deepEqual(calls.slice(-2), ['2024-03-07', '']);
  assert.ok(!s.by('Early'));
});
test('scheduler truncates the first and last week at supported dates', async (t) => {
  const s = scene(t);
  for (const [date, unavailable] of [
    ['0001-01-01', 'Previous week'],
    ['9999-12-31', 'Next week'],
  ]) {
    await s.render(ui.NeuScheduler, { date, events: [] });
    assert.ok(s.by(unavailable).props.disabled);
    assert.ok(s.by(date).props.accessibilityState.selected);
  }
});

const photos = ['A', 'B', 'C'].map((label, i) => ({
  label,
  id: String(i),
  uri: 'file:///' + label + '.jpg',
}));
test('media layers avoid a second Android image fade even when motion is reduced', async (t) => {
  const s = scene(t);
  for (const [Component, type, count] of [
    [ui.NeuGallery, 'Image', photos.length],
    [ui.NeuCarousel, 'AnimatedImage', 1],
    [ui.NeuImageViewer, 'AnimatedImage', 1],
  ]) {
    await s.render(Component, { items: photos, defaultOpen: Component === ui.NeuImageViewer });
    assert.deepEqual(
      s.all(type).map((node) => node.props.fadeDuration),
      Array(count).fill(0),
    );
  }
});
test('viewer fits, pinches, bounds zoom, suppresses accidental swipe and resets after changing image', async (t) => {
  const s = scene(t),
    calls = [];
  await s.render(ui.NeuImageViewer, {
    items: photos,
    defaultOpen: true,
    onIndexChange: (i) => calls.push(i),
    onClosed: () => calls.push('close'),
  });
  const viewport = () => s.all('AnimatedView').find((n) => n.props.onTouchStart);
  const touch = (ev, x, d = 0) =>
    s.fire(viewport(), 'onTouch' + ev, {
      nativeEvent: {
        pageX: x,
        touches: d
          ? [
              { pageX: 0, pageY: 0 },
              { pageX: d, pageY: 0 },
            ]
          : [],
      },
    });
  await s.fire(s.all('AnimatedImage')[0], 'onLoad');
  await touch('Start', 120, 20);
  await touch('Move', 20, 120);
  assert.ok(s.text().includes('400%'));
  assert.ok(s.by('Zoom in').props.disabled);
  await touch('End', 0);
  await touch('Start', 120);
  await touch('End', 0);
  assert.deepEqual(calls, []);
  await s.fire(s.by('Next image'));
  assert.ok(s.text().includes('100%'));
  await touch('Start', 100);
  await touch('End', 60);
  assert.deepEqual(calls, [1]);
  await touch('Start', 100);
  await touch('End', 59);
  assert.deepEqual(calls, [1, 2]);
  await s.fire(s.all('Modal')[0], 'onRequestClose');
  assert.deepEqual(calls, [1, 2, 'close']);
});
test('viewer handles missing images, ignores a stale error and resets on reopen', async (t) => {
  const s = scene(t),
    props = { items: photos, defaultOpen: true };
  await s.render(ui.NeuImageViewer, props);
  const stale = s.all('AnimatedImage')[0];
  await s.fire(s.by('Next image'));
  await s.fire(stale, 'onError');
  assert.ok(!s.text().includes('Image could not be loaded'));
  await s.fire(s.all('AnimatedImage').at(-1), 'onError');
  assert.ok(s.text().includes('Image could not be loaded'));
  assert.ok(s.by('Zoom in').props.disabled);
  await s.render(ui.NeuImageViewer, { ...props, open: false });
  await s.render(ui.NeuImageViewer, { ...props, open: true });
  assert.equal(s.all('AnimatedImage').length, 1);
});
test('reduced motion waits for the replacement photo and swaps layers without a timing animation', async (t) => {
  const s = scene(t);
  await s.render(ui.NeuCarousel, { items: photos });
  await act(async () => {
    for (const fn of motionListeners) fn(true);
  });
  const layers = () => s.all('AnimatedImage');
  const original = layers()[0].props.instance;
  await s.fire(s.by('Next image'));
  assert.equal(layers()[0].props.instance, original, 'preserve the decoded outgoing image');
  const incoming = layers()[1].props.instance;
  assert.deepEqual(
    layers().map((n) => n.props.source.uri),
    [photos[0].uri, photos[1].uri],
  );
  await s.fire(layers()[1], 'onLoad');
  assert.equal(layers()[0].props.instance, incoming, 'retain the newly loaded image');
  assert.deepEqual(
    layers().map((n) => n.props.source.uri),
    [photos[1].uri],
  );
});
test('carousel keeps the last settled image opaque while a newer load interrupts an earlier request', async (t) => {
  const s = scene(t);
  queue = [];
  try {
    await s.render(ui.NeuCarousel, { items: photos });
    await s.fire(s.all('AnimatedImage')[0], 'onLoad');
    await s.fire(s.by('Next image'));
    const second = s.all('AnimatedImage').at(-1);
    await s.fire(s.by('Next image'));
    await s.fire(second, 'onLoad');
    assert.deepEqual(
      s.all('AnimatedImage').map((n) => n.props.source.uri),
      [photos[0].uri, photos[2].uri],
    );
    assert.equal(style(s.all('AnimatedImage')[0]).opacity, 1);
    assert.deepEqual(
      s.all('AnimatedImage').map((n) => n.props.fadeDuration),
      [0, 0],
    );
    await s.fire(s.all('AnimatedImage').at(-1), 'onLoad');
    const transition = queue.findLast((x) => x.config?.duration === 288);
    assert.ok(transition);
    assert.ok(transition.config.useNativeDriver);
    await act(async () => transition.finish());
    assert.equal(s.all('AnimatedImage').length, 1);
  } finally {
    queue = null;
  }
});
test('carousel respects horizontal thresholds, loop, cancel and preview guards', async (t) => {
  const s = scene(t),
    calls = [];
  await s.render(ui.NeuCarousel, {
    items: photos,
    loop: true,
    onIndexChange: (i) => calls.push(i),
    onOpenChange: (o) => calls.push(o),
  });
  const fire = (ev, x, y) =>
    s.fire(
      s.all('View').find((v) => v.props.onTouchStart),
      'onTouch' + ev,
      { nativeEvent: { pageX: x, pageY: y } },
    );
  await fire('Start', 70, 0);
  await fire('End', 10, 130);
  await s.fire(s.by('A'));
  assert.deepEqual(calls, []);
  await fire('Start', 40, 20);
  await s.fire(s.by('A'));
  await fire('End', 114, 19);
  assert.deepEqual(calls, [2]);
  await fire('Start', 0, 0);
  await fire('Cancel', 0, 0);
  await s.fire(s.by('C'));
  assert.deepEqual(calls, [2]);
  await fire('Start', 10, 10);
  await s.fire(s.by('C'));
  assert.deepEqual(calls, [2]);
  await fire('End', 11, 10);
  assert.deepEqual(calls, [2, true]);
});
test('autoplay clamps its timer and stops for manual pause, reduced motion and preview', async (t) => {
  const s = scene(t),
    calls = [];
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const props = {
    items: photos,
    autoplay: true,
    loop: true,
    autoplayInterval: 20,
    onIndexChange: (i) => calls.push(i),
  };
  await s.render(ui.NeuCarousel, props);
  const tick = (ms) => act(async () => t.mock.timers.tick(ms));
  await tick(999);
  assert.deepEqual(calls, []);
  await tick(1);
  assert.deepEqual(calls, [1]);
  await s.fire(s.by('Pause slideshow'));
  await tick(1000);
  await s.fire(s.by('Play slideshow'));
  await act(async () => {
    for (const fn of motionListeners) fn(true);
  });
  await tick(2000);
  assert.ok(s.by('Pause slideshow').props.disabled);
  await act(async () => {
    for (const fn of motionListeners) fn(false);
  });
  await s.render(ui.NeuCarousel, { ...props, open: true });
  await tick(1500);
  assert.deepEqual(calls, [1]);
});
test('gallery clamps layout, retains source indices in mosaic and hides outgoing items', async (t) => {
  const s = scene(t),
    calls = [];
  const props = {
    items: photos,
    columns: 8,
    gap: 12,
    borderRadius: 2000,
    aspectRatio: 2,
    onIndexChange: (v) => calls.push(v),
    itemTemplate: ({ index, aspectRatio, borderRadius }) =>
      h('Text', {}, index + ' ' + aspectRatio + ' ' + borderRadius),
  };
  await s.render(ui.NeuGallery, props);
  await s.fire(s.by('Gallery'), 'onLayout', { nativeEvent: { layout: { width: 120 } } });
  assert.equal(style(s.by('A')).width, 54);
  queue = [];
  try {
    await s.render(ui.NeuGallery, { ...props, layout: 'mosaic', showCaptions: false });
    const layers = s.all('AnimatedView');
    assert.equal(layers[0].props.pointerEvents, 'none');
    assert.equal(layers[0].props.importantForAccessibility, 'no-hide-descendants');
    assert.ok(s.text().includes('2 2.5 1000'));
    await act(async () => queue.at(-1).finish());
    assert.deepEqual(
      s.text().map((v) => v[0]),
      ['0', '2', '1'],
    );
    await s.fire(s.by('C'));
    assert.deepEqual(calls, [2]);
  } finally {
    queue = null;
  }
});
const fileA = { uri: 'file:///a', name: 'A', size: 3 },
  fileB = { uri: 'file:///b', name: 'B', size: 5 };
const initialFiles = [{ file: fileA, id: 'file-1', state: 'selected', progress: 0 }];
test('picker filters duplicate URIs, respects limits and avoids preexisting IDs', async (t) => {
  const s = scene(t),
    changes = [],
    accepted = [],
    errors = [];
  await s.render(ui.NeuUploader, {
    defaultFiles: initialFiles,
    picker: {
      pick: async (opts) => {
        assert.deepEqual(opts, { multiple: true, type: ['*/*'] });
        return [fileA, { uri: 'file:///bad', name: 'bad', size: 7 }, fileB];
      },
    },
    maxBytes: 6,
    onSelected: (v) => accepted.push(v),
    onFilesChange: (v) => changes.push(v),
    onRejected: (m) => errors.push(m),
  });
  await s.fire(s.by('Choose files'));
  assert.deepEqual(accepted, [[fileB]]);
  assert.deepEqual(errors, ['File rejected: bad']);
  assert.deepEqual(
    changes[0].map((x) => x.id),
    ['file-1', 'file-2'],
  );
  await s.fire(s.by('Remove B'));
  assert.deepEqual(changes.at(-1), initialFiles);
});
test('file picker cancellation, failure and stale completion when disabled are safe', async (t) => {
  const s = scene(t);
  let finish,
    calls = 0;
  const picker = {
    pick: () =>
      new Promise((resolve) => {
        finish = resolve;
        calls++;
      }),
  };
  await s.render(ui.NeuUploader, { picker });
  await s.fire(s.by('Choose files'));
  assert.ok(s.by('Choose files').props.disabled);
  await s.render(ui.NeuUploader, { disabled: true, picker });
  await act(async () => finish([fileA]));
  assert.ok(!s.by('Remove A'));
  assert.equal(calls, 1);
  await s.render(ui.NeuUploader, { picker: { pick: async () => null } });
  await s.fire(s.by('Choose files'));
  assert.ok(!s.by('Remove A'));
  await s.render(ui.NeuUploader, {
    picker: {
      pick: async () => {
        throw Error('Missing');
      },
    },
  });
  await s.fire(s.by('Choose files'));
  assert.ok(s.text().includes('Missing'));
});
test('upload clamps values, allows retry, ignores progress after removal and aborts reused IDs', async (t) => {
  const s = scene(t),
    changes = [],
    done = [];
  let task;
  const upload = (file, progress, signal) =>
    new Promise((resolve, reject) => {
      task = { progress, signal, resolve, reject };
    });
  const props = {
    defaultFiles: initialFiles,
    upload,
    onFilesChange: (v) => changes.push(v),
    onCompleted: (v) => done.push(v),
  };
  await s.render(ui.NeuUploader, props);
  await s.fire(s.by('Upload A'));
  await act(async () => task.progress(162));
  assert.equal(changes.at(-1)[0].progress, 100);
  await act(async () => task.reject(Error('offline')));
  assert.ok(s.text().includes('offline'));
  await s.fire(s.by('Upload A'));
  await act(async () => task.resolve());
  assert.deepEqual(done, [fileA]);
  assert.ok(s.text().includes('Upload complete'));
  await s.render(ui.NeuUploader, { ...props, files: initialFiles });
  await s.fire(s.by('Upload A'));
  await s.render(ui.NeuUploader, { ...props, files: [{ ...initialFiles[0], file: fileB }] });
  assert.equal(task.signal.aborted, true);
  const count = changes.length;
  await act(async () => {
    task.progress(70);
    task.resolve();
  });
  assert.equal(changes.length, count);
  await s.fire(s.by('Upload B'));
  await s.fire(s.by('Remove B'));
  assert.ok(task.signal.aborted);
  await act(async () => task.resolve());
  assert.deepEqual(done, [fileA]);
});

test('nested token overrides change metrics locally without inserting a layout view', async (t) => {
  const render = setup(t);
  const tree = await render(
    h(
      NeuTheme,
      { scheme: 'dark', tokens: { muted: '#c6d8f0' } },
      h(
        ui.NeuThemeScope,
        { tokens: { text: '#f7faff', metricSize: 40, metricLine: 46 } },
        h(ui.NeuStatsCard, { label: 'Focus', value: 42 }),
      ),
      h(ui.NeuStatsCard, { label: 'Orders', value: 2 }),
    ),
  );
  const [focus, orders] = tree.children.map((card) => card.children[0].children[0].children);
  assert.equal(style(focus[0]).color, '#c6d8f0');
  assert.equal(style(focus[1]).color, '#f7faff');
  assert.equal(style(focus[1]).fontSize, 40);
  assert.equal(style(focus[1]).lineHeight, 46);
  assert.equal(style(orders[1]).color, dark.text);
  assert.equal(style(orders[1]).fontSize, 32);
  assert.equal(style(orders[1]).lineHeight, 38);
});

test('web overlays open without Keyboard.metrics, report expanded and update checkbox state', async (t) => {
  const { Keyboard, Platform } = require('react-native');
  const metrics = Keyboard.metrics;
  t.after(() => {
    Keyboard.metrics = metrics;
    Platform.OS = 'ios';
  });
  delete Keyboard.metrics;
  Platform.OS = 'web';
  const s = scene(t);
  await s.render(ui.NeuMenu, { label: 'Actions', items });
  assert.equal(s.by('Actions').props['aria-expanded'], false);
  await s.fire(s.by('Actions'));
  assert.equal(s.by('Actions').props['aria-expanded'], true);
  assert.equal(s.by('Beta').props.disabled, true);
  await s.render(ui.NeuCheckbox, { label: 'Opt in' });
  assert.equal(s.by('Opt in').props['aria-checked'], false);
  await s.fire(s.by('Opt in'));
  assert.equal(s.by('Opt in').props['aria-checked'], true);
});

test('web sheet and sidebar take focus on the named close action instead of the backdrop', async (t) => {
  const { Platform } = require('react-native');
  Platform.OS = 'web';
  t.after(() => {
    Platform.OS = 'ios';
    webFocus = undefined;
  });
  const s = scene(t);
  for (const component of [ui.NeuBottomSheet, ui.NeuSidebar]) {
    webFocus = undefined;
    let opened = 0;
    await s.render(component, {
      title: 'Account',
      open: true,
      closeLabel: 'Dismiss',
      onOpened: () => opened++,
    });
    await s.fire(s.all('Modal')[0], 'onShow');
    assert.equal(webFocus, 'Dismiss');
    assert.equal(opened, 1);
  }
});

test('web numeric input can shrink between actions and the tabs strip uses intrinsic width', async (t) => {
  const { Platform } = require('react-native');
  Platform.OS = 'web';
  t.after(() => {
    Platform.OS = 'ios';
  });
  const s = scene(t);
  await s.render(ui.NeuNumberInput, { label: 'Quantity' });
  assert.equal(s.all('TextInput')[0].props.style.minWidth, 0);
  await s.render(ui.NeuTabs, { tabs: items, label: 'Workspace' });
  assert.equal(s.all('ScrollView')[0].props.contentContainerStyle.flexGrow, 0);
});

test('web virtual rows reserve the unseen tail and remeasure without mixing filtered indices', async (t) => {
  const { Platform } = require('react-native');
  const { useWebRowLayout } = require('../dist/web-row-layout');
  Platform.OS = 'web';
  t.after(() => {
    Platform.OS = 'ios';
  });
  let result;
  function Layout({ rows }) {
    result = useWebRowLayout(rows, 80, 12, true);
    return null;
  }
  const s = scene(t);
  const rows = Array.from({ length: 300 }, (_, i) => ({ id: String(i), label: String(i) }));
  await s.render(Layout, { rows });
  assert.equal(result.getItemLayout(rows, 299).offset, 299 * 92);
  const height = (h) => ({ nativeEvent: { layout: { height: h } } });
  await act(async () => {
    result.measure(0)(height(60));
    result.measure(1)(height(80));
    result.onHeader(height(24));
  });
  assert.deepEqual(result.getItemLayout(rows, 1), { index: 1, length: 92, offset: 96 });
  assert.deepEqual(result.getItemLayout(rows, 299), {
    index: 299,
    length: 70,
    offset: 24 + 299 * 82,
  });
  await s.render(Layout, { rows: rows.slice(5) });
  assert.equal(result.getItemLayout(rows, 1).offset, 116);
  await s.render(ui.NeuDataView, { items: rows, virtualHeight: 280 });
  assert.equal(typeof s.all('FlatList')[0].props.getItemLayout, 'function');
  Platform.OS = 'ios';
  await s.render(ui.NeuVirtualList, { items: rows });
  assert.equal(s.all('FlatList')[0].props.getItemLayout, undefined);
});

test('unavailable text controls expose disabled semantics without a false native override', async (t) => {
  const s = scene(t);
  for (const target of [
    ui.NeuInput,
    ui.NeuTextarea,
    ui.NeuInputMask,
    ui.NeuInputOtp,
    ui.NeuAutocomplete,
    ui.NeuNumberInput,
  ]) {
    const sample = { label: 'Code', mask: '###', options: items };
    await s.render(target, { ...sample, disabled: true });
    const input = s.all('TextInput')[0].props;
    assert.equal(input.editable, false);
    assert.equal(input['aria-disabled'], true);
    await s.render(target, sample);
    assert.equal(s.all('TextInput')[0].props['aria-disabled'], undefined);
  }
});

test('web excludes closed actions and decorative progress from the accessibility tree', async (t) => {
  const { Platform } = require('react-native');
  Platform.OS = 'web';
  t.after(() => { Platform.OS = 'ios'; });
  const s = scene(t);
  await s.render(ui.NeuSpeedDial, { actions: items });
  const layer = () => s.all('AnimatedView')[0].props;
  assert.equal(layer()['aria-hidden'], true);
  assert.equal(layer().inert, true);
  await s.fire(s.by('Quick actions'));
  assert.equal(layer()['aria-hidden'], undefined);
  assert.equal(layer().inert, undefined);
  await s.fire(s.by('Alpha'));
  assert.equal(layer()['aria-hidden'], true);
  await s.render(ui.NeuSpinner, { label: 'Fetching profile' });
  assert.equal(s.all('ActivityIndicator')[0].props['aria-hidden'], true);
  assert.equal(s.all('View')[0].props['aria-busy'], true);
  Platform.OS = 'ios';
  await s.render(ui.NeuSpeedDial, { actions: items });
  assert.equal(layer().inert, undefined);
  assert.equal(layer().accessibilityElementsHidden, true);
});

test('web reports a selected button as pressed and a selected tab as selected', async (t) => {
  const { Platform } = require('react-native');
  const { Action } = require('../dist/control');
  Platform.OS = 'web';
  t.after(() => { Platform.OS = 'ios'; });
  const s = scene(t);
  for (const selected of [true, false]) {
    const props = { accessibilityLabel: 'Day', accessibilityState: { selected } };
    await s.render(Action, { ...props, accessibilityRole: 'button' });
    assert.equal(s.by('Day').props['aria-pressed'], selected);
    assert.equal(s.by('Day').props['aria-selected'], undefined);
    await s.render(Action, { ...props, accessibilityRole: 'tab' });
    assert.equal(s.by('Day').props['aria-selected'], selected);
    assert.equal(s.by('Day').props['aria-pressed'], undefined);
  }
});

test('web anchored dialogs announce their trigger independently of the dismiss action', async (t) => {
  const { Platform } = require('react-native');
  const previous = Platform.OS;
  t.after(() => { Platform.OS = previous; });
  Platform.OS = 'web';
  const s = scene(t);
  for (const Control of [ui.NeuMenu, ui.NeuPopover, ui.NeuContextMenu]) {
    await s.render(Control, { label: 'Project', defaultOpen: true });
    assert.equal(s.all('Modal')[0].props['aria-label'], 'Project');
  }
  await s.render(ui.NeuSelect, { label: 'Team', options: items });
  await s.fire(s.by('Team'));
  assert.equal(s.all('Modal')[0].props['aria-label'], 'Team');
  Platform.OS = 'ios';
  await s.render(ui.NeuMenu, { label: 'Project', defaultOpen: true });
  assert.equal(s.all('Modal')[0].props['aria-label'], undefined);
});

test('progress and meter reverse in place and settle immediately with reduced motion', async (t) => {
  const s = scene(t);
  queue = [];
  try {
    for (const Component of [NeuProgressBar, ui.NeuMeterGroup]) {
      const set = (value) => s.render(Component, Component === NeuProgressBar
        ? { label: 'Files', value }
        : { items: [{ id: 'a', label: 'Files', value }], max: 100 });
      queue.length = 0;
      await set(25);
      const width = () => style(s.by('Files').children[0]).width.value;
      const progress = width();
      assert.equal(progress.value, 25);
      assert.equal(queue.length, 0);
      await set(75);
      assert.equal(queue[0].config.duration, 216);
      assert.equal(queue[0].config.useNativeDriver, false);
      progress.setValue(49);
      await set(18);
      assert.ok(queue[0].stopped);
      assert.equal(progress, width());
      assert.equal(width().value, 49);
      assert.equal(s.by('Files').props.accessibilityValue.now, 18);
      await act(async () => motionListeners.forEach((fn) => fn(true)));
      assert.ok(queue[1].stopped);
      assert.equal(width().value, 18);
      await set(95);
      assert.equal(width().value, 95);
      assert.equal(queue.length, 2);
    }
  } finally { queue = null; }
});
