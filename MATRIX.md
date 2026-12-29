# Matriz de paridad de Neural Native

Generada con `npm run build && node tests/audit.cjs ../neural-native` desde `3884033c6e10ed978b135cec1a4c1ab6f629983c` y los tipos de este checkout. La [PR de Angular Native](https://github.com/PedroMorenoTrujillo/neural-native/pull/23) agrupa las correcciones. Las escenas históricas conservan sus referencias en PARITY.md. Una coincidencia de nombres o de una escena no certifica el resto de variantes. Ver [medidas y diferencias](PARITY.md).

El símbolo ! indica un argumento obligatorio. Los valores tras = proceden de señales o parámetros desestructurados. Los valores resueltos dentro de hooks se consultan en el enlace de implementación. La lista CSS incluye reglas locales y clases usadas de mobile.css. Las fórmulas de tema describen la equivalencia que se debe comprobar en React. El listado de lecturas directas de tokens puede excluir estilos heredados o calculados.

## Contrato de tema

Las dos paletas literales de Angular y React coinciden. Las columnas muestran el resultado esperado al resolver cada fórmula con los valores por defecto. Las tintas se calculan con neuTonePalette de React. La tabla no mide el estilo final de cada nodo.

| Variable Angular | Fórmula en unidades lógicas | Claro | Oscuro |
| --- | --- | --- | --- |
| `--neu-accent` | `accent` | `#006ee6` | `#b5c4ff` |
| `--neu-accent-ink` | `neuTonePalette(t, "brand").ink` | `#006bdf` | `#b5c4ff` |
| `--neu-danger-ink` | `neuTonePalette(t, "danger").ink` | `#ca2323` | `#ffb4ab` |
| `--neu-success-ink` | `neuTonePalette(t, "success").ink` | `#147a3a` | `#8fdeb1` |
| `--neu-info-ink` | `neuTonePalette(t, "info").ink` | `#0064d1` | `#7dd3fc` |
| `--neu-on-accent` | `onAccent` | `#ffffff` | `#172955` |
| `--neu-surface` | `surface` | `#ffffff` | `#1b2230` |
| `--neu-canvas` | `canvas` | `#f4f5f7` | `#111722` |
| `--neu-text` | `text` | `#172033` | `#edf1fa` |
| `--neu-muted` | `muted` | `#596477` | `#b4bed0` |
| `--neu-border` | `border` | `#a5afbf` | `#6c7a92` |
| `--neu-surface-border` | `surfaceBorder` | `#e1e6ed` | `#354052` |
| `--neu-divider` | `divider` | `#e7ebf0` | `#303b4c` |
| `--neu-surface-secondary` | `surfaceSecondary` | `#eef1f5` | `#222d3f` |
| `--neu-control-radius` | `radius * 5 / 6` | `10` | `10` |
| `--neu-surface-radius` | `radius * 4 / 3` | `16` | `16` |
| `--neu-overlay-radius` | `radius * 4 / 3` | `16` | `16` |
| `--neu-dialog-radius` | `radius * 2` | `24` | `24` |
| `--neu-caption-size` | `fontSize * 0.8125` | `13` | `13` |
| `--neu-label-size` | `fontSize * 0.875` | `14` | `14` |
| `--neu-row-size` | `fontSize * 0.9375` | `15` | `15` |
| `--neu-heading-size` | `fontSize * 1.125` | `18` | `18` |
| `--neu-metric-size` | `metricSize ?? fontSize * 2` | `32` | `32` |
| `--neu-space-4` | `spacing * 0.25` | `4` | `4` |
| `--neu-space-6` | `spacing * 0.375` | `6` | `6` |
| `--neu-space-8` | `spacing * 0.5` | `8` | `8` |
| `--neu-space-10` | `spacing * 0.625` | `10` | `10` |
| `--neu-space-12` | `spacing * 0.75` | `12` | `12` |
| `--neu-space-16` | `spacing * 1` | `16` | `16` |
| `--neu-space-20` | `spacing * 1.25` | `20` | `20` |
| `--neu-space-24` | `spacing * 1.5` | `24` | `24` |
| `--neu-tonal` | `tonal` | `#eff6ff` | `#293756` |
| `--neu-danger` | `danger` | `#dc2626` | `#ffb4ab` |
| `--neu-success` | `success` | `#15803d` | `#8fdeb1` |
| `--neu-warning` | `warning` | `#f59e0b` | `#efd48f` |
| `--neu-info` | `info` | `#0064d1` | `#7dd3fc` |
| `--neu-radius` | `radius` | `12` | `12` |
| `--neu-spacing` | `spacing` | `16` | `16` |
| `--neu-font-size` | `fontSize` | `16` | `16` |
| `--neu-caption-line` | `fontSize * 1.125` | `18` | `18` |
| `--neu-label-line` | `fontSize * 1.25` | `20` | `20` |
| `--neu-row-line` | `fontSize * 1.3125` | `21` | `21` |
| `--neu-heading-line` | `fontSize * 1.5` | `24` | `24` |
| `--neu-metric-line` | `metricLine ?? fontSize * 2.375` | `38` | `38` |
| `--neu-duration` | `duration` | `120` | `120` |

Otros tokens base sin variable CSS directa

| Propiedad | Claro | Oscuro |
| --- | --- | --- |
| `warningText` | `#92400e` | `#efd48f` |
| `onWarning` | `#111827` | `#111722` |
| `mediaCanvas` | `#111722` | `#111722` |
| `mediaText` | `#edf1fa` | `#edf1fa` |
| `mediaBarStyle` | `light` | `light` |

## Catálogo

- [NeuBadge](#badge) · 0
- [NeuDivider](#divider) · 0
- [NeuSpinner](#spinner) · 0
- [NeuProgressBar](#progress-bar) · 0
- [NeuCard](#card) · 1
- [NeuFormField](#form-field) · 1
- [NeuStatsCard](#stats-card) · 1
- [NeuEmptyState](#empty-state) · 1
- [NeuAvatar](#avatar) · 2
- [NeuAvatarGroup](#avatar-group) · 2
- [NeuTimeline](#timeline) · 2
- [NeuMeterGroup](#meter-group) · 2
- [NeuButton](#button) · 3
- [NeuIconButton](#icon-button) · 3
- [NeuChip](#chip) · 3
- [NeuCheckbox](#checkbox) · 4
- [NeuSwitch](#switch) · 4
- [NeuRadioGroup](#radio) · 4
- [NeuRating](#rating) · 4
- [NeuButtonGroup](#button-group) · 5
- [NeuToggleButtonGroup](#toggle-button-group) · 5
- [NeuToolbar](#toolbar) · 5
- [NeuNav](#nav) · 5
- [NeuBreadcrumb](#breadcrumb) · 6
- [NeuDetailList](#detail-list) · 6
- [NeuPagination](#pagination) · 6
- [NeuAccordion](#accordion) · 7
- [NeuPanel](#panel) · 8
- [NeuAlert](#alert) · 9
- [NeuInput](#input) · 10
- [NeuTextarea](#textarea) · 10
- [NeuPassword](#password) · 10
- [NeuInputMask](#input-mask) · 11
- [NeuNumberInput](#number-input) · 11
- [NeuInlineEditor](#inline-editor) · 11
- [NeuAutocomplete](#autocomplete) · 12
- [NeuListbox](#listbox) · 12
- [NeuCommandPalette](#command-palette) · 13
- [NeuFilterBar](#filter-bar) · 13
- [NeuTabs](#tabs) · 14
- [NeuStepper](#stepper) · 14
- [NeuDashboardGrid](#dashboard-grid) · 15
- [NeuTable](#table) · 15
- [NeuTree](#tree) · 16
- [NeuNotificationCenter](#notification-center) · 16
- [NeuInputOtp](#input-otp) · 17
- [NeuInputTags](#input-tags) · 17
- [NeuSlider](#slider) · 18
- [NeuSkeleton](#skeleton) · 18
- [NeuKanban](#kanban) · 19
- [NeuPickList](#pick-list) · 19
- [NeuVirtualList](#virtual-list) · 20
- [NeuSectionList](#section-list) · 20
- [NeuDataView](#data-view) · 21
- [NeuMenu](#menu) · 22
- [NeuContextMenu](#context-menu) · 22
- [NeuPopover](#popover) · 22
- [NeuSelect](#select) · 23
- [NeuTreeSelect](#tree-select) · 23
- [NeuCascadeSelect](#cascade-select) · 23
- [NeuModal](#modal) · 24
- [NeuConfirmDialog](#confirm-dialog) · 24
- [NeuBottomSheet](#bottom-sheet) · 25
- [NeuSidebar](#sidebar) · 25
- [NeuSpeedDial](#speed-dial) · 26
- [NeuToast](#toast) · 26
- [NeuCalendar](#calendar) · 27
- [NeuDateInput](#date-input) · 28
- [NeuScheduler](#scheduler) · 28
- [NeuCarousel](#carousel) · 29
- [NeuImageViewer](#image-viewer) · 29
- [NeuGallery](#gallery) · 30
- [NeuUploader](#uploader) · 31

## badge

Escena 0 · [neu-badge](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/badge/badge.ts) · [NeuBadge](src/badge.tsx) · referencia `3884033`

- Angular `input label<string> = !` · `input tone<NeuTone> = 'neutral'`
- React `label: string = !` · `tone: NeuTone = 'neutral'`
- Modelos y salidas —
- CSS —
- Estilos enlazados en Angular `backgroundColor = palette().tonal` · `color = palette().ink`
- Lecturas React — · módulos `foundation` · `theme`
- Dependencias Angular `foundation/index` · `foundation/tone`
- Eventos y accesibilidad Angular —
- Eventos y accesibilidad React —
- Movimiento y gestos Angular — · React —
- Estados y comprobaciones Texto, tono, tinta y cambio de tema.
- Rendimiento Escena 0 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 33.3/34.5 y Angular 35.6/38.6. iOS React 34.1/35.1 y Angular 32.5/33.6. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## divider

Escena 0 · [neu-divider](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/divider/divider.ts) · [NeuDivider](src/divider.tsx) · referencia `3884033`

- Angular `input orientation<'horizontal' &#124; 'vertical'> = 'horizontal'`
- React `orientation: "horizontal" &#124; "vertical" = 'horizontal'`
- Modelos y salidas —
- CSS `--neu-border → border (#a5afbf)`
- Lecturas React `border` · módulos `theme`
- Dependencias Angular —
- Eventos y accesibilidad Angular `accessible`
- Eventos y accesibilidad React `accessible`
- Movimiento y gestos Angular — · React —
- Estados y comprobaciones Ambos ejes y exclusión del árbol accesible.
- Rendimiento Escena 0 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 33.3/34.5 y Angular 35.6/38.6. iOS React 34.1/35.1 y Angular 32.5/33.6. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## spinner

Escena 0 · [neu-spinner](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/spinner/spinner.ts) · [NeuSpinner](src/spinner.tsx) · referencia `3884033`

- Angular `input label = 'Loading'` · `input size<'small' &#124; 'large'> = 'small'` · `input active = true` · `input showLabel = false` · `input tone<NeuTone> = 'brand'`
- React `label: string = 'Loading'` · `size: "small" &#124; "large" = 'small'` · `active: boolean = true` · `showLabel: boolean = false` · `tone: NeuTone = 'brand'`
- Modelos y salidas —
- CSS `--neu-muted → muted (#596477)`
- Lecturas React `muted` · módulos `foundation` · `theme`
- Dependencias Angular `foundation/index` · `foundation/tone`
- Eventos y accesibilidad Angular `accessibilityElementsHidden` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessible` · `importantForAccessibility`
- Eventos y accesibilidad React `accessibilityElementsHidden` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessible` · `importantForAccessibility`
- Movimiento y gestos Angular — · React —
- Estados y comprobaciones Carga, texto y único estado ocupado. Referencia corregida 16eef02.
- Rendimiento Escena 0 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 33.3/34.5 y Angular 35.6/38.6. iOS React 34.1/35.1 y Angular 32.5/33.6. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## progress-bar

Escena 0 · [neu-progress-bar](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/progress-bar/progress-bar.ts) · [NeuProgressBar](src/progress-bar.tsx) · referencia `3884033`

- Angular `input label<string> = !` · `input value = 0` · `input max = 100` · `input tone<NeuTone> = 'brand'`
- React `label: string = !` · `value: number = 0` · `max: number = 100` · `tone: NeuTone = 'brand'`
- Modelos y salidas —
- CSS `--neu-accent → accent (#3155d9)` · `--neu-caption-size → fontSize * 0.8125 (13px)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Estilos enlazados en Angular `backgroundColor = color()` · `width = percent() + '%'`
- Lecturas React `fontSize` · `text` · `tonal` · módulos `foundation` · `numbers` · `theme`
- Dependencias Angular `foundation/index` · `foundation/mobile` · `foundation/tone`
- Eventos y accesibilidad Angular `accessibilityLabel` · `accessibilityRole` · `accessibilityValue`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessibilityValue` · `accessible`
- Movimiento y gestos Angular — · React —
- Estados y comprobaciones Límites de porcentaje, anchura y texto de descarga.
- Rendimiento Escena 0 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 33.3/34.5 y Angular 35.6/38.6. iOS React 34.1/35.1 y Angular 32.5/33.6. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## card

Escena 1 · [neu-card](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/card/card.ts) · [NeuCard](src/card.tsx) · referencia `3884033`

- Angular `input title = ''` · `input description = ''` · `input variant<'surface' &#124; 'outlined' &#124; 'tonal'> = 'surface'`
- React `title: string` · `description: string` · `variant: "surface" &#124; "tonal" &#124; "outlined" = 'surface'` · `header: ReactNode` · `footer: ReactNode` · `children: ReactNode`
- Valores omitidos en React que Angular inicializa explícitamente `title = ''` · `description = ''`
- Modelos y salidas —
- CSS `--neu-heading-line → fontSize * 1.5 (24px)` · `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-label-line → fontSize * 1.25 (20px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-spacing → spacing (16px)` · `--neu-surface → surface (#ffffff)` · `--neu-surface-border → surfaceBorder (#e1e6ed)` · `--neu-surface-radius → radius * 4 / 3 (16px)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Lecturas React `fontSize` · `muted` · `spacing` · `text` · módulos `styles`
- Dependencias Angular —
- Eventos y accesibilidad Angular `accessibilityRole`
- Eventos y accesibilidad React `accessibilityRole`
- Movimiento y gestos Angular — · React —
- Estados y comprobaciones Contenido proyectado y orden.
- Rendimiento Escena 1 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 31.1/33.4 y Angular 35.3/54.2. iOS React 33.3/33.6 y Angular 31.7/33.8. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## form-field

Escena 1 · [neu-form-field](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/form-field/form-field.ts) · [NeuFormField](src/form-field.tsx) · referencia `3884033`

- Angular `input label<string> = !` · `input required = false` · `input invalid = false` · `input error = ''` · `input hint = ''`
- React `label: string = !` · `labelId: string` · `required: boolean` · `invalid: boolean` · `error: string` · `hint: string` · `children: ReactNode &#124; ((labelId: string) => ReactNode)`
- Valores omitidos en React que Angular inicializa explícitamente `required = false` · `invalid = false` · `error = ''` · `hint = ''`
- Modelos y salidas —
- CSS `--neu-border → border (#a5afbf)` · `--neu-caption-line → fontSize * 1.125 (18px)` · `--neu-caption-size → fontSize * 0.8125 (13px)` · `--neu-control-radius → radius * 5 / 6 (10px)` · `--neu-danger-ink → neuTonePalette(t, "danger").ink (#b3261e)` · `--neu-label-line → fontSize * 1.25 (20px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-space-6 → spacing * 0.375 (6px)` · `--neu-surface → surface (#ffffff)` · `--neu-text → text (#172033)`
- Lecturas React `spacing` · módulos `styles`
- Dependencias Angular `foundation/control-label`
- Eventos y accesibilidad Angular `accessibilityLabelledBy` · `accessibilityRole`
- Eventos y accesibilidad React `accessibilityRole`
- Movimiento y gestos Angular — · React —
- Estados y comprobaciones Identidad de etiqueta, ayuda y error.
- Rendimiento Escena 1 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 31.1/33.4 y Angular 35.3/54.2. iOS React 33.3/33.6 y Angular 31.7/33.8. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## stats-card

Escena 1 · [neu-stats-card](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/stats-card/stats-card.ts) · [NeuStatsCard](src/stats-card.tsx) · referencia `3884033`

- Angular `input label<string> = !` · `input value<string &#124; number> = !` · `input change = ''` · `input description = ''` · `input svg = ''` · `input tone<NeuTone> = 'brand'`
- React `label: string = !` · `value: string &#124; number = !` · `change: string` · `description: string` · `svg: string` · `tone: NeuTone = 'brand'` · `children: ReactNode`
- Valores omitidos en React que Angular inicializa explícitamente `change = ''` · `description = ''` · `svg = ''`
- Modelos y salidas —
- CSS `--neu-caption-line → fontSize * 1.125 (18px)` · `--neu-caption-size → fontSize * 0.8125 (13px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-metric-line → metricLine ?? fontSize * 2.375 (38px)` · `--neu-metric-size → metricSize ?? fontSize * 2 (32px)` · `--neu-muted → muted (#596477)` · `--neu-surface → surface (#ffffff)` · `--neu-surface-border → surfaceBorder (#e1e6ed)` · `--neu-surface-radius → radius * 4 / 3 (16px)` · `--neu-text → text (#172033)`
- Estilos enlazados en Angular `backgroundColor = palette().tonal`
- Lecturas React `fontSize` · `text` · módulos `foundation` · `icon` · `styles`
- Dependencias Angular `foundation/index` · `foundation/tone`
- Eventos y accesibilidad Angular `accessibilityElementsHidden` · `accessible` · `importantForAccessibility`
- Eventos y accesibilidad React —
- Movimiento y gestos Angular — · React —
- Estados y comprobaciones Métrica e icono decorativo.
- Rendimiento Escena 1 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 31.1/33.4 y Angular 35.3/54.2. iOS React 33.3/33.6 y Angular 31.7/33.8. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## empty-state

Escena 1 · [neu-empty-state](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/empty-state/empty-state.ts) · [NeuEmptyState](src/empty-state.tsx) · referencia `3884033`

- Componentes internos y sus estilos [NeuButton](#button)
- Angular `input title<string> = !` · `input description = ''` · `input actionLabel = ''` · `output action<void>`
- React `title: string = !` · `description: string = ''` · `actionLabel: string` · `onAction: (() => void)` · `children: ReactNode`
- Valores omitidos en React que Angular inicializa explícitamente `actionLabel = ''`
- Modelos y salidas `action → onAction`
- CSS `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-surface → surface (#ffffff)` · `--neu-surface-radius → radius * 4 / 3 (16px)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Lecturas React — · módulos `button` · `styles`
- Dependencias Angular `button/button` · `foundation/mobile`
- Eventos y accesibilidad Angular `pressed`
- Eventos y accesibilidad React `onAction` · `onPressed`
- Movimiento y gestos Angular — · React `onPressed`
- Estados y comprobaciones Contenido proyectado y acción Crear.
- Rendimiento Escena 1 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 31.1/33.4 y Angular 35.3/54.2. iOS React 33.3/33.6 y Angular 31.7/33.8. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## avatar

Escena 2 · [neu-avatar](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/avatar/avatar.ts) · [NeuAvatar](src/avatar.tsx) · referencia `3884033`

- Angular `input label<string> = !` · `input uri = ''` · `input tone<NeuTone> = 'brand'` · `input size<NeuSize> = 'lg'`
- React `label: string = !` · `uri: string` · `tone: NeuTone = 'brand'` · `size: NeuSize = 'lg'`
- Valores omitidos en React que Angular inicializa explícitamente `uri = ''`
- Modelos y salidas —
- CSS `--neu-danger-ink → neuTonePalette(t, "danger").ink (#b3261e)` · `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Estilos enlazados en Angular `backgroundColor = palette().tonal` · `borderRadius = diameter() / 2` · `color = palette().ink` · `fontSize = initialSize()` · `height = diameter()` · `width = diameter()`
- Lecturas React — · módulos `foundation` · `styles`
- Dependencias Angular `foundation/index` · `foundation/tone`
- Eventos y accesibilidad Angular `error` · `accessibilityLabel` · `accessibilityRole`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessible` · `onError`
- Movimiento y gestos Angular — · React —
- Estados y comprobaciones Iniciales Unicode y nueva fuente tras fallo de imagen.
- Rendimiento Escena 2 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 30.1/34.1 y Angular 37.8/50. iOS React 33.8/35.1 y Angular 31.8/32.4. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## avatar-group

Escena 2 · [neu-avatar-group](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/avatar-group/avatar-group.ts) · [NeuAvatarGroup](src/avatar-group.tsx) · referencia `3884033`

- Componentes internos y sus estilos [NeuAvatar](#avatar)
- Angular `input items<readonly (NeuOption & { readonly uri?: string; readonly tone?: NeuTone })[]> = []` · `input max = 4` · `input moreLabel = 'more people'` · `input tone<NeuTone> = 'brand'` · `input size<NeuSize> = 'md'`
- React `items: readonly (NeuOption & { readonly uri?: string; readonly tone?: NeuTone; })[] = []` · `max: number = 4` · `moreLabel: string = 'more people'` · `tone: NeuTone = 'brand'` · `size: NeuSize = 'md'`
- Modelos y salidas —
- CSS `--neu-accent → accent (#3155d9)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-surface → surface (#ffffff)` · `--neu-tonal → tonal (#e9edfc)`
- Estilos enlazados en Angular `backgroundColor = palette().tonal` · `color = palette().ink` · `fontSize = initialSize()` · `height = diameter() + 4` · `width = diameter() + 4`
- Lecturas React `surface` · módulos `avatar` · `foundation` · `numbers` · `styles`
- Dependencias Angular `avatar/avatar` · `foundation/index` · `foundation/mobile` · `foundation/tone`
- Eventos y accesibilidad Angular `accessibilityLabel`
- Eventos y accesibilidad React `accessibilityLabel` · `accessible`
- Movimiento y gestos Angular — · React —
- Estados y comprobaciones Límite de personas, solapamiento y contador.
- Rendimiento Escena 2 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 30.1/34.1 y Angular 37.8/50. iOS React 33.8/35.1 y Angular 31.8/32.4. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## timeline

Escena 2 · [neu-timeline](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/timeline/timeline.ts) · [NeuTimeline](src/timeline.tsx) · referencia `3884033`

- Angular `input label = 'Timeline'` · `input completedLabel = 'Completed'` · `input pendingLabel = 'Pending'` · `input items<readonly (NeuOption & { readonly date?: string; readonly done?: boolean })[]> = []`
- React `label: string = 'Timeline'` · `completedLabel: string = 'Completed'` · `pendingLabel: string = 'Pending'` · `items: readonly (NeuOption & { readonly date?: string; readonly done?: boolean; })[] = []`
- Modelos y salidas —
- CSS `--neu-accent → accent (#3155d9)` · `--neu-border → border (#c6cede)` · `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Lecturas React `border` · módulos `foundation` · `styles`
- Dependencias Angular `foundation/mobile`
- Eventos y accesibilidad Angular `accessibilityLabel`
- Eventos y accesibilidad React `accessibilityLabel`
- Movimiento y gestos Angular — · React —
- Estados y comprobaciones Paso completado y estados localizados.
- Rendimiento Escena 2 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 30.1/34.1 y Angular 37.8/50. iOS React 33.8/35.1 y Angular 31.8/32.4. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## meter-group

Escena 2 · [neu-meter-group](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/meter-group/meter-group.ts) · [NeuMeterGroup](src/meter-group.tsx) · referencia `3884033`

- Angular `input label = 'Distribution'` · `input items<readonly (NeuOption & { readonly value: number })[]> = []` · `input max<number> = undefined` · `input tone<NeuTone> = 'brand'`
- React `label: string = 'Distribution'` · `items: readonly (NeuOption & { readonly value: number; })[] = []` · `max: number` · `tone: NeuTone = 'brand'`
- Modelos y salidas —
- CSS `--neu-accent → accent (#3155d9)` · `--neu-caption-size → fontSize * 0.8125 (13px)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Estilos enlazados en Angular `backgroundColor = color()` · `width = item.percent + '%'`
- Lecturas React — · módulos `foundation` · `numbers` · `styles`
- Dependencias Angular `foundation/index` · `foundation/mobile` · `foundation/tone`
- Eventos y accesibilidad Angular `accessibilityLabel` · `accessibilityRole` · `accessibilityValue`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessibilityValue` · `accessible`
- Movimiento y gestos Angular — · React —
- Estados y comprobaciones Reparto 1 a 3 y normalización de valores.
- Rendimiento Escena 2 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 30.1/34.1 y Angular 37.8/50. iOS React 33.8/35.1 y Angular 31.8/32.4. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## button

Escena 3 · [neu-button](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/button/button.ts) · [NeuButton](src/button.tsx) · referencia `3884033`

- Angular `input haptic<NeuHapticFeedback &#124; false> = 'press'` · `input label<string> = !` · `input accessibilityLabel = ''` · `input variant<NeuVariant> = 'solid'` · `input tone<NeuTone> = 'brand'` · `input size<NeuSize> = 'md'` · `input fullWidth = false` · `input disabled = false` · `input loading = false` · `output pressed<PressEvent>`
- React `label: string = !` · `accessibilityLabel: string` · `variant: NeuVariant = 'solid'` · `tone: NeuTone = 'brand'` · `size: NeuSize = 'md'` · `fullWidth: boolean = false` · `disabled: boolean = false` · `loading: boolean = false` · `haptic: Feedback = 'press'` · `onPressed: ((event: GestureResponderEvent) => void)`
- Valores omitidos en React que Angular inicializa explícitamente `accessibilityLabel = ''`
- Modelos y salidas `pressed → onPressed`
- CSS `--neu-accent → accent (#006ee6)` · `--neu-border → border (#a5afbf)` · `--neu-duration → duration (120ms)` · `--neu-font-size → fontSize (16px)` · `--neu-on-accent → onAccent (#ffffff)` · `--neu-radius → radius (12px)` · `--neu-tonal → tonal (#eff6ff)`
- Estilos enlazados en Angular `alignSelf = fullWidth() ? 'stretch' : 'flex-start'` · `backgroundColor = background()` · `borderColor = variant() === 'outline' ? palette().color : 'transparent'` · `color = loadingColor()` · `fontSize = fontSize()` · `width = fullWidth() ? '100%' : null`
- Lecturas React `duration` · `fontSize` · `radius` · módulos `control` · `foundation` · `haptics` · `styles`
- Dependencias Angular `foundation/haptics` · `foundation/index` · `foundation/native-pressable` · `foundation/tone`
- Eventos y accesibilidad Angular `press` · `pressIn` · `pressOut` · `accessibilityElementsHidden` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessible` · `aria-busy` · `aria-disabled` · `importantForAccessibility`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `aria-busy` · `aria-disabled` · `onColor` · `onPress` · `onPressed`
- Movimiento y gestos Angular `none` · `opacity var(--neu-duration, 120ms)` · React `Animated.createAnimatedComponent` · `onPress` · `onPressed` · `useButtonOpacity`
- Estados y comprobaciones Pulsación, bloqueo y carga. Curva, interrupción y duración cero.
- Rendimiento Escena 3 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 30.6/35 y Angular 36.9/39.8. iOS React 32.4/34.8 y Angular 33.2/33.3. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## icon-button

Escena 3 · [neu-icon-button](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/icon-button/icon-button.ts) · [NeuIconButton](src/icon-button.tsx) · referencia `3884033`

- Angular `input haptic<NeuHapticFeedback &#124; false> = 'press'` · `input label<string> = !` · `input svg<string> = !` · `input variant<NeuVariant> = 'tonal'` · `input tone<NeuTone> = 'brand'` · `input disabled = false` · `input loading = false` · `output pressed<PressEvent>`
- React `svg: string = !` · `label: string = !` · `variant: import("./foundation").NeuVariant = 'tonal'` · `tone: import("./foundation").NeuTone = 'brand'` · `disabled: boolean = false` · `loading: boolean = false` · `haptic: import("./control").Feedback = 'press'` · `onPressed: ((event: import("react-native").GestureResponderEvent) => void)`
- Modelos y salidas `pressed → onPressed`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-border → border (#a5afbf)` · `--neu-radius → radius (12px)` · `--neu-tonal → tonal (#e9edfc)`
- Estilos enlazados en Angular `backgroundColor = variant() === 'solid' ? palette().color : variant() === 'tonal' ? palette().tonal : 'transparent'` · `borderColor = variant() === 'outline' ? palette().color : 'transparent'`
- Lecturas React `radius` · módulos `button` · `control` · `foundation` · `haptics` · `icon` · `styles`
- Dependencias Angular `foundation/haptics` · `foundation/index` · `foundation/native-pressable` · `foundation/tone`
- Eventos y accesibilidad Angular `press` · `pressIn` · `pressOut` · `accessibilityElementsHidden` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessible` · `aria-busy` · `aria-disabled` · `importantForAccessibility`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `aria-busy` · `aria-disabled` · `onColor` · `onPress` · `onPressed`
- Movimiento y gestos Angular — · React `Animated.createAnimatedComponent` · `onPress` · `onPressed` · `useButtonOpacity`
- Estados y comprobaciones Pulsación por nombre, icono y bloqueo.
- Rendimiento Escena 3 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 30.6/35 y Angular 36.9/39.8. iOS React 32.4/34.8 y Angular 33.2/33.3. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## chip

Escena 3 · [neu-chip](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/chip/chip.ts) · [NeuChip](src/chip.tsx) · referencia `3884033`

- Angular `input label<string> = !` · `input tone<NeuTone> = 'brand'` · `model selected = false` · `input selectable = true` · `input removable = false` · `input disabled = false` · `input removeLabel = 'Remove'` · `output removed<void>`
- React `label: string = !` · `tone: NeuTone = 'brand'` · `selected: boolean` · `defaultSelected: boolean = false` · `onSelectedChange: ((value: boolean) => void)` · `selectable: boolean = true` · `removable: boolean = false` · `disabled: boolean = false` · `removeLabel: string = 'Remove'` · `onRemoved: (() => void)`
- Modelos y salidas `selected → defaultSelected, onSelectedChange` · `removed → onRemoved`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-label-line → fontSize * 1.25 (20px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-text → text (#172033)`
- Estilos enlazados en Angular `backgroundColor = selected() ? palette().tonal : 'var(--neu-surface-secondary, #eef1f5)'` · `color = selected() ? palette().ink : 'var(--neu-text, #172033)'`
- Lecturas React `surfaceSecondary` · `text` · módulos `control` · `foundation` · `icon` · `styles`
- Dependencias Angular `foundation/index` · `foundation/native-pressable` · `foundation/tone`
- Eventos y accesibilidad Angular `press` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `onPress` · `onRemoved` · `onSelectedChange`
- Movimiento y gestos Angular — · React `Action` · `onPress`
- Estados y comprobaciones Selección controlada y eliminación independiente.
- Rendimiento Escena 3 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 30.6/35 y Angular 36.9/39.8. iOS React 32.4/34.8 y Angular 33.2/33.3. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## checkbox

Escena 4 · [neu-checkbox](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/checkbox/checkbox.ts) · [NeuCheckbox](src/checkbox.tsx) · referencia `3884033`

- Angular `input haptic<NeuHapticFeedback &#124; false> = 'selection'` · `input label<string> = !` · `input labelPosition<'left' &#124; 'right'> = 'right'` · `model checked = false` · `input disabled = false` · `input readonly = false` · `input invalid = false` · `input touched = false` · `input error = ''` · `output touch<void>`
- React `label: string = !` · `labelPosition: "left" &#124; "right" = 'right'` · `checked: boolean` · `defaultChecked: boolean = false` · `onCheckedChange: ((value: boolean) => void)` · `disabled: boolean = false` · `readonly: boolean = false` · `invalid: boolean = false` · `touched: boolean` · `error: string` · `onTouch: (() => void)` · `haptic: Feedback = 'selection'`
- Valores omitidos en React que Angular inicializa explícitamente `touched = false` · `error = ''`
- Modelos y salidas `checked → defaultChecked, onCheckedChange` · `touch → onTouch`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-border → border (#a5afbf)` · `--neu-danger-ink → neuTonePalette(t, "danger").ink (#b3261e)` · `--neu-row-line → fontSize * 1.3125 (21px)` · `--neu-row-size → fontSize * 0.9375 (15px)` · `--neu-text → text (#172033)`
- Estilos enlazados en Angular `borderColor = invalid() ? errorColor() : undefined` · `borderWidth = invalid() ? 2 : 1`
- Lecturas React `border` · `danger` · `onAccent` · módulos `control` · `foundation` · `haptics` · `icon` · `styles`
- Dependencias Angular `foundation/haptics` · `foundation/index` · `foundation/native-pressable`
- Eventos y accesibilidad Angular `press` · `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `aria-invalid`
- Eventos y accesibilidad React `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `aria-invalid` · `onAccent` · `onCheckedChange` · `onPress` · `onTouch`
- Movimiento y gestos Angular `touched` · React `Action` · `onPress`
- Estados y comprobaciones Error, activación y orden de eventos.
- Rendimiento Escena 4 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 33.6/37.1 y Angular 35.0/52.5. iOS React 32.3/34.6 y Angular 32.5/33.5. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## switch

Escena 4 · [neu-switch](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/switch/switch.ts) · [NeuSwitch](src/switch.tsx) · referencia `3884033`

- Angular `input haptic<NeuHapticFeedback &#124; false> = 'selection'` · `input label<string> = !` · `input labelPosition<'left' &#124; 'right'> = 'left'` · `input size<NeuSize> = 'md'` · `input hint = ''` · `input error = ''` · `model checked = false` · `input disabled = false` · `input readonly = false` · `input invalid = false` · `input touched = false` · `output touch<void>`
- React `size: NeuSize = 'md'` · `hint: string = ''` · `label: string = !` · `labelPosition: "left" &#124; "right" = 'left'` · `checked: boolean` · `defaultChecked: boolean = false` · `onCheckedChange: ((value: boolean) => void)` · `disabled: boolean = false` · `readonly: boolean = false` · `invalid: boolean = false` · `touched: boolean` · `error: string` · `onTouch: (() => void)` · `haptic: import("./control").Feedback = 'selection'`
- Valores omitidos en React que Angular inicializa explícitamente `error = ''` · `touched = false`
- Modelos y salidas `checked → defaultChecked, onCheckedChange` · `touch → onTouch`
- CSS `--neu-danger-ink → neuTonePalette(t, "danger").ink (#b3261e)` · `--neu-muted → muted (#596477)` · `--neu-row-size → fontSize * 0.9375 (15px)` · `--neu-text → text (#172033)`
- Lecturas React `accent` · `border` · `danger` · `muted` · `text` · módulos `checkbox` · `control` · `foundation` · `haptics` · `styles`
- Dependencias Angular `foundation/haptics` · `foundation/index`
- Eventos y accesibilidad Angular `checkedChange` · `touch` · `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `aria-invalid`
- Eventos y accesibilidad React `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `aria-invalid` · `onCheckedChange` · `onTouch` · `onValueChange`
- Movimiento y gestos Angular `touched` · React —
- Estados y comprobaciones Cambio, bloqueo y ranura centrada.
- Rendimiento Escena 4 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 33.6/37.1 y Angular 35.0/52.5. iOS React 32.3/34.6 y Angular 32.5/33.5. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## radio

Escena 4 · [neu-radio](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/radio/radio.ts) · [NeuRadioGroup](src/radio.tsx) · referencia `3884033`

- Angular `input haptic<NeuHapticFeedback &#124; false> = 'selection'` · `input label<string> = !` · `input options<readonly NeuOption[]> = []` · `model value = ''` · `input disabled = false` · `input readonly = false` · `input invalid = false` · `input touched = false` · `input error = ''` · `output touch<void>`
- React `label: string = !` · `options: readonly NeuOption[] = []` · `value: string` · `defaultValue: string = ''` · `onValueChange: ((value: string) => void)` · `disabled: boolean = false` · `readonly: boolean = false` · `invalid: boolean = false` · `touched: boolean` · `error: string` · `onTouch: (() => void)` · `haptic: Feedback = 'selection'`
- Valores omitidos en React que Angular inicializa explícitamente `touched = false` · `error = ''`
- Modelos y salidas `value → defaultValue, onValueChange` · `touch → onTouch`
- CSS `--neu-accent → accent` · `--neu-caption-line → fontSize * 1.125 (18px)` · `--neu-caption-size → fontSize * 0.8125 (13px)` · `--neu-danger → danger (#dc2626)` · `--neu-danger-ink → neuTonePalette(t, "danger").ink (#b3261e)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-row-line → fontSize * 1.3125 (21px)` · `--neu-row-size → fontSize * 0.9375 (15px)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Lecturas React `accent` · `danger` · `muted` · módulos `control` · `foundation` · `haptics` · `styles`
- Dependencias Angular `foundation/haptics` · `foundation/mobile` · `foundation/native-pressable`
- Eventos y accesibilidad Angular `press` · `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `aria-invalid`
- Eventos y accesibilidad React `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `aria-invalid` · `onPress` · `onTouch` · `onValueChange`
- Movimiento y gestos Angular `touched` · React `Action` · `onPress`
- Estados y comprobaciones Cambio único, repetición y opciones bloqueadas.
- Rendimiento Escena 4 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 33.6/37.1 y Angular 35.0/52.5. iOS React 32.3/34.6 y Angular 32.5/33.5. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## rating

Escena 4 · [neu-rating](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/rating/rating.ts) · [NeuRating](src/rating.tsx) · referencia `3884033`

- Angular `input label<string> = !` · `model value = 0` · `input max = 5` · `input disabled = false` · `input readonly = false` · `input clearable = true` · `input clearLabel = 'Clear rating'` · `output touch<void>`
- React `label: string = !` · `value: number` · `defaultValue: number = 0` · `onValueChange: ((value: number) => void)` · `max: number = 5` · `disabled: boolean = false` · `readonly: boolean = false` · `clearable: boolean = true` · `clearLabel: string = 'Clear rating'` · `onTouch: (() => void)`
- Modelos y salidas `value → defaultValue, onValueChange` · `touch → onTouch`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-muted → muted (#64748b)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Lecturas React `accent` · `muted` · módulos `control` · `icon` · `numbers` · `styles`
- Dependencias Angular `foundation/mobile` · `foundation/native-pressable`
- Eventos y accesibilidad Angular `press` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `onPress` · `onTouch` · `onValueChange`
- Movimiento y gestos Angular — · React `Action` · `onPress`
- Estados y comprobaciones Límite de estrellas, selección, borrado y solo lectura.
- Rendimiento Escena 4 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 33.6/37.1 y Angular 35.0/52.5. iOS React 32.3/34.6 y Angular 32.5/33.5. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## button-group

Escena 5 · [neu-button-group](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/button-group/button-group.ts) · [NeuButtonGroup](src/button-group.tsx) · referencia `3884033`

- Angular `input label = 'Actions'` · `input items<readonly NeuOption[]> = []` · `input disabled = false` · `input tone<NeuTone> = 'brand'` · `output activated<string>`
- React `label: string = 'Actions'` · `items: readonly NeuOption[] = []` · `tone: NeuTone = 'brand'` · `disabled: boolean = false` · `onActivated: ((id: string) => void)`
- Modelos y salidas `activated → onActivated`
- CSS `--neu-accent-ink → neuTonePalette(t, "brand").ink (#3155d9)` · `--neu-border → border (#a5afbf)` · `--neu-radius → radius (12px)` · `--neu-surface → surface (#ffffff)`
- Estilos enlazados en Angular `backgroundColor = !disabled() && !item.disabled && held() === item.id ? palette().tonal : tokens().surface` · `borderRightWidth = last ? 0 : 1` · `color = palette().ink` · `minWidth = items().length * 48 + 2`
- Lecturas React `border` · `radius` · `surface` · módulos `control` · `foundation` · `styles`
- Dependencias Angular `foundation/index` · `foundation/mobile` · `foundation/native-pressable` · `foundation/tone`
- Eventos y accesibilidad Angular `press` · `pressIn` · `pressOut` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessible` · `keyboardShouldPersistTaps`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessible` · `keyboardShouldPersistTaps` · `onActivated` · `onPress` · `onPressIn` · `onPressOut`
- Movimiento y gestos Angular — · React `Action` · `onPress` · `onPressIn` · `onPressOut`
- Estados y comprobaciones Identificador de acción y bloqueo.
- Rendimiento Escena 5 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 31.7/35.3 y Angular 42.5/57. iOS React 33.2/34.4 y Angular 32.9/34.2. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## toggle-button-group

Escena 5 · [neu-toggle-button-group](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/toggle-button-group/toggle-button-group.ts) · [NeuToggleButtonGroup](src/toggle-button-group.tsx) · referencia `3884033`

- Angular `input label<string> = !` · `input options<readonly NeuOption[]> = []` · `model value<readonly string[]> = []` · `input multiple = false` · `input disabled = false` · `input tone<NeuTone> = 'brand'` · `output touch<void>`
- React `label: string = !` · `options: readonly NeuOption[] = []` · `tone: NeuTone = 'brand'` · `disabled: boolean = false` · `value: readonly string[]` · `defaultValue: readonly string[] = []` · `multiple: boolean = false` · `onTouch: (() => void)` · `onValueChange: ((value: readonly string[]) => void)`
- Modelos y salidas `value → defaultValue, onValueChange` · `touch → onTouch`
- CSS `--neu-radius → radius (12px)` · `--neu-surface-border → surfaceBorder (#e1e6ed)` · `--neu-surface-secondary → surfaceSecondary (#eef1f5)` · `--neu-text → text (#172033)`
- Estilos enlazados en Angular `backgroundColor = value().includes(item.id) ? (multiple() ? palette().tonal : tokens().surface) : 'transparent'` · `color = value().includes(item.id) ? palette().ink : tokens().muted` · `color = palette().ink` · `minWidth = options().length * 48 + 10` · `opacity = value().includes(item.id) ? 1 : 0`
- Lecturas React `muted` · `radius` · `surface` · `surfaceSecondary` · módulos `control` · `foundation` · `styles`
- Dependencias Angular `foundation/index` · `foundation/mobile` · `foundation/native-pressable` · `foundation/tone`
- Eventos y accesibilidad Angular `press` · `pressIn` · `pressOut` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessible` · `keyboardShouldPersistTaps`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessible` · `keyboardShouldPersistTaps` · `onPress` · `onPressIn` · `onPressOut` · `onTouch` · `onValueChange`
- Movimiento y gestos Angular — · React `Action` · `onPress` · `onPressIn` · `onPressOut`
- Estados y comprobaciones Selección múltiple y deselección.
- Rendimiento Escena 5 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 31.7/35.3 y Angular 42.5/57. iOS React 33.2/34.4 y Angular 32.9/34.2. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## toolbar

Escena 5 · [neu-toolbar](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/toolbar/toolbar.ts) · [NeuToolbar](src/toolbar.tsx) · referencia `3884033`

- Angular `input label = 'Toolbar'` · `input actions<readonly NeuToolbarAction[]> = []` · `input disabled = false` · `output activated<string>`
- React `label: string = 'Toolbar'` · `actions: readonly NeuToolbarAction[] = []` · `disabled: boolean = false` · `onActivated: ((id: string) => void)` · `children: ReactNode`
- Modelos y salidas `activated → onActivated`
- CSS `--neu-divider → divider (#e4e7ec)` · `--neu-radius → radius (12px)` · `--neu-surface → surface (#ffffff)` · `--neu-text → text (#172033)`
- Estilos enlazados en Angular `backgroundColor = held() === action.id && !disabled() && !action.disabled ? tokens().tonal : 'transparent'`
- Lecturas React `divider` · `radius` · `surface` · `text` · `tonal` · módulos `control` · `foundation` · `icon` · `styles`
- Dependencias Angular `foundation/index` · `foundation/mobile` · `foundation/native-pressable`
- Eventos y accesibilidad Angular `press` · `pressIn` · `pressOut` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessible` · `keyboardShouldPersistTaps`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessible` · `keyboardShouldPersistTaps` · `onActivated` · `onPress` · `onPressIn` · `onPressOut`
- Movimiento y gestos Angular — · React `Action` · `onPress` · `onPressIn` · `onPressOut`
- Estados y comprobaciones Acción Editar y bloqueo.
- Rendimiento Escena 5 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 31.7/35.3 y Angular 42.5/57. iOS React 33.2/34.4 y Angular 32.9/34.2. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## nav

Escena 5 · [neu-nav](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/nav/nav.ts) · [NeuNav](src/nav.tsx) · referencia `3884033`

- Angular `input label = 'Navigation'` · `input items<readonly NeuNavItem[]> = []` · `model value = ''` · `input disabled = false` · `output navigate<string>`
- React `label: string = 'Navigation'` · `items: readonly NeuNavItem[] = []` · `disabled: boolean = false` · `value: string` · `defaultValue: string = ''` · `onValueChange: ((value: string) => void)` · `onNavigate: ((id: string) => void)`
- Modelos y salidas `value → defaultValue, onValueChange` · `navigate → onNavigate`
- CSS `--neu-accent-ink → neuTonePalette(t, "brand").ink (#3155d9)` · `--neu-divider → divider (#e7ebf0)` · `--neu-muted → muted (#596477)` · `--neu-surface → surface (#ffffff)`
- Lecturas React `divider` · `muted` · `surface` · módulos `control` · `foundation` · `icon` · `styles`
- Dependencias Angular `foundation/mobile` · `foundation/native-pressable`
- Eventos y accesibilidad Angular `press` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `onNavigate` · `onPress` · `onValueChange`
- Movimiento y gestos Angular — · React `Action` · `onPress`
- Estados y comprobaciones Cambio de página y bloqueo.
- Rendimiento Escena 5 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 31.7/35.3 y Angular 42.5/57. iOS React 33.2/34.4 y Angular 32.9/34.2. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## breadcrumb

Escena 6 · [neu-breadcrumb](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/breadcrumb/breadcrumb.ts) · [NeuBreadcrumb](src/breadcrumb.tsx) · referencia `3884033`

- Angular `input items<readonly NeuBreadcrumbItem[]> = !` · `input separator = '›'` · `input expandLabel = 'Show full path'` · `input collapseLabel = 'Collapse path'` · `output selected<NeuBreadcrumbItem>`
- React `items: readonly NeuBreadcrumbItem[] = !` · `separator: string = '›'` · `expandLabel: string = 'Show full path'` · `collapseLabel: string = 'Collapse path'` · `onSelected: ((item: NeuBreadcrumbItem) => void)`
- Modelos y salidas `selected → onSelected`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Lecturas React — · módulos `control` · `styles`
- Dependencias Angular `foundation/native-pressable`
- Eventos y accesibilidad Angular `layout` · `press` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessible`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessible` · `onLayout` · `onPress` · `onSelected`
- Movimiento y gestos Angular — · React `Action` · `Collapse` · `onPress`
- Estados y comprobaciones Contracción y expansión de la ruta.
- Rendimiento Escena 6 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 30.9/33.5 y Angular 34.1/40.1. iOS React 33.2/33.4 y Angular 31.9/33.2. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## detail-list

Escena 6 · [neu-detail-list](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/detail-list/detail-list.ts) · [NeuDetailList](src/detail-list.tsx) · referencia `3884033`

- Angular `input items<readonly NeuDetailItem[]> = !` · `input columns = 3` · `input emptyValue = '—'` · `output action<NeuDetailItem>`
- React `items: readonly NeuDetailItem[] = !` · `columns: number = 3` · `emptyValue: string = '—'` · `onAction: ((item: NeuDetailItem) => void)`
- Modelos y salidas `action → onAction`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Estilos enlazados en Angular `width = cellWidth()`
- Lecturas React `text` · módulos `control` · `styles`
- Dependencias Angular `foundation/native-pressable`
- Eventos y accesibilidad Angular `layout` · `press` · `accessibilityLabel` · `accessibilityRole`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `onAction` · `onLayout` · `onPress`
- Movimiento y gestos Angular — · React `Action` · `onPress`
- Estados y comprobaciones Adaptación al ancho y acción de detalle.
- Rendimiento Escena 6 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 30.9/33.5 y Angular 34.1/40.1. iOS React 33.2/33.4 y Angular 31.9/33.2. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## pagination

Escena 6 · [neu-pagination](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/pagination/pagination.ts) · [NeuPagination](src/pagination.tsx) · referencia `3884033`

- Angular `input total<number> = !` · `input pageSize = 10` · `model page = 1` · `input maxVisible = 7` · `input emptyLabel = 'No pages'` · `input pageLabel = 'Page'` · `input previousLabel = 'Previous page'` · `input nextLabel = 'Next page'`
- React `total: number = !` · `pageSize: number = 10` · `page: number` · `defaultPage: number = 1` · `onPageChange: ((n: number) => void)` · `maxVisible: number = 7` · `emptyLabel: string = 'No pages'` · `pageLabel: string = 'Page'` · `previousLabel: string = 'Previous page'` · `nextLabel: string = 'Next page'`
- Modelos y salidas `page → defaultPage, onPageChange`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-on-accent → onAccent (#ffffff)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Lecturas React `onAccent` · `text` · módulos `control` · `styles`
- Dependencias Angular `foundation/native-pressable`
- Eventos y accesibilidad Angular `layout` · `press` · `accessibilityLabel` · `accessibilityLiveRegion` · `accessibilityRole` · `accessibilityState`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityLiveRegion` · `accessibilityRole` · `accessibilityState` · `onAccent` · `onLayout` · `onPageChange` · `onPress`
- Movimiento y gestos Angular — · React `Action` · `onPress`
- Estados y comprobaciones Límites de ventana, total vacío y cambio de página.
- Rendimiento Escena 6 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 30.9/33.5 y Angular 34.1/40.1. iOS React 33.2/33.4 y Angular 31.9/33.2. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## accordion

Escena 7 · [neu-accordion](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/accordion/accordion.ts) · [NeuAccordion](src/accordion.tsx) · referencia `3884033`

- Angular `input items<readonly NeuOption[]> = []` · `model expanded<readonly string[]> = []` · `input multiple = false` · `input disabled = false`
- React `items: readonly NeuOption[] = []` · `expanded: readonly string[]` · `defaultExpanded: readonly string[] = []` · `onExpandedChange: ((ids: readonly string[]) => void)` · `multiple: boolean = false` · `disabled: boolean = false`
- Modelos y salidas `expanded → defaultExpanded, onExpandedChange`
- CSS `--neu-divider → divider (#e7ebf0)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-row-line → fontSize * 1.3125 (21px)` · `--neu-row-size → fontSize * 0.9375 (15px)` · `--neu-space-16 → spacing * 1 (16px)` · `--neu-surface → surface (#ffffff)` · `--neu-surface-radius → radius * 4 / 3 (16px)` · `--neu-text → text (#172033)`
- Estilos enlazados en Angular `opacity = disabled() &#124;&#124; item.disabled ? 0.45 : 1`
- Lecturas React `divider` · `muted` · `spacing` · `surface` · módulos `collapse` · `control` · `foundation` · `icon` · `styles`
- Dependencias Angular `foundation/accordion-indicator` · `foundation/collapse` · `foundation/mobile` · `foundation/native-pressable`
- Eventos y accesibilidad Angular `press` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessible` · `onExpandedChange` · `onPress`
- Movimiento y gestos Angular — · React `Action` · `Animated.View` · `Collapse` · `onPress` · `usePresence`
- Estados y comprobaciones Selección simple y múltiple. Apertura, cierre, interrupción y duración cero.
- Rendimiento Escena 7 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 31.5/37.9 y Angular 32.8/38.5. iOS React 33.8/35 y Angular 32.1/34.8. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## panel

Escena 8 · [neu-panel](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/panel/panel.ts) · [NeuPanel](src/panel.tsx) · referencia `3884033`

- Angular `input title<string> = !` · `model collapsed = false` · `input collapsible = true`
- React `title: string = !` · `collapsed: boolean` · `defaultCollapsed: boolean = false` · `onCollapsedChange: ((value: boolean) => void)` · `collapsible: boolean = true` · `header: ReactNode` · `footer: ReactNode` · `children: ReactNode`
- Modelos y salidas `collapsed → defaultCollapsed, onCollapsedChange`
- CSS `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-surface → surface (#ffffff)` · `--neu-surface-border → surfaceBorder (#e1e6ed)` · `--neu-surface-radius → radius * 4 / 3 (16px)` · `--neu-text → text (#172033)`
- Lecturas React — · módulos `collapse` · `control` · `styles`
- Dependencias Angular `foundation/collapse` · `foundation/native-pressable`
- Eventos y accesibilidad Angular `press` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `onCollapsedChange` · `onPress`
- Movimiento y gestos Angular — · React `Action` · `Collapse` · `onPress`
- Estados y comprobaciones Contenido y pie proyectados. Cierre, foco, reapertura y salida sin animación sobre a4c994c.
- Rendimiento Escena 8 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 32.0/34.3 y Angular 36.0/55.2. iOS React 32.9/34.1 y Angular 33.1/34.6. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## alert

Escena 9 · [neu-alert](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/alert/alert.ts) · [NeuAlert](src/alert.tsx) · referencia `3884033`

- Componentes internos y sus estilos [NeuIconButton](#icon-button)
- Angular `input title = ''` · `input tone<NeuTone> = 'info'` · `input variant<NeuAlertVariant> = 'soft'` · `input showIcon = true` · `input svg = ''` · `input message<string> = !` · `model visible = true` · `input closable = false` · `input closeLabel = 'Close'` · `output closed<void>`
- React `title: string` · `tone: NeuTone = 'info'` · `variant: NeuAlertVariant = 'soft'` · `showIcon: boolean = true` · `svg: string` · `message: string = !` · `visible: boolean` · `defaultVisible: boolean = true` · `onVisibleChange: ((value: boolean) => void)` · `closable: boolean = false` · `closeLabel: string = 'Close'` · `onClosed: (() => void)` · `children: ReactNode`
- Valores omitidos en React que Angular inicializa explícitamente `title = ''` · `svg = ''`
- Modelos y salidas `visible → defaultVisible, onVisibleChange` · `closed → onClosed`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-label-line → fontSize * 1.25 (20px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-row-line → fontSize * 1.3125 (21px)` · `--neu-row-size → fontSize * 0.9375 (15px)` · `--neu-space-16 → spacing * 1 (16px)` · `--neu-surface → surface (#ffffff)` · `--neu-surface-border → surfaceBorder (#e1e6ed)` · `--neu-surface-radius → radius * 4 / 3 (16px)` · `--neu-text → text (#172033)`
- Estilos enlazados en Angular `backgroundColor = variant() === 'soft' ? palette().tonal : 'transparent'` · `borderColor = variant() === 'outline' ? palette().color : palette().tonal`
- Lecturas React `spacing` · módulos `collapse` · `control` · `foundation` · `icon` · `icon-button` · `styles`
- Dependencias Angular `foundation/collapse` · `foundation/icons` · `foundation/index` · `foundation/tone` · `icon-button/icon-button`
- Eventos y accesibilidad Angular `pressed` · `accessibilityRole`
- Eventos y accesibilidad React `accessibilityRole` · `onClosed` · `onPressed` · `onVisibleChange`
- Movimiento y gestos Angular — · React `Collapse` · `onPressed`
- Estados y comprobaciones Iconos semánticos, estados tonal y contorno, cierre y accesibilidad durante la salida.
- Rendimiento Escena 9 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 31.4/35.8 y Angular 35.5/45.3. iOS React 32.5/35 y Angular 34.0/36.5. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## input

Escena 10 · [neu-input](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/input/input.ts) · [NeuInput](src/input.tsx) · referencia `3884033`

- Angular `model value = ''` · `input label<string> = !` · `input disabled = false` · `input readonly = false` · `input invalid = false` · `input touched = false` · `input hint = ''` · `input required = false` · `input requiredLabel = 'Required'` · `input error = ''` · `output touch<void>` · `input keyboardType<'default' &#124; 'email-address' &#124; 'numeric' &#124; 'phone-pad'> = 'default'`
- React `keyboardType: "default" &#124; "email-address" &#124; "numeric" &#124; "phone-pad" = 'default'` · `placeholder: string = ''` · `maxLength: number` · `label: string = !` · `value: string` · `defaultValue: string = ''` · `onValueChange: ((text: string) => void)` · `onTouch: (() => void)` · `disabled: boolean` · `readonly: boolean` · `touched: boolean` · `invalid: boolean` · `required: boolean` · `requiredLabel: string = 'Required'` · `error: string` · `hint: string = ''`
- Valores omitidos en React que Angular inicializa explícitamente `disabled = false` · `readonly = false` · `invalid = false` · `touched = false` · `required = false` · `error = ''`
- Modelos y salidas `value → defaultValue, onValueChange` · `touch → onTouch`
- CSS `--neu-border → border (#a5afbf)` · `--neu-control-radius → radius * 5 / 6 (10px)` · `--neu-danger → danger (#b3261e)` · `--neu-danger-ink → neuTonePalette(t, "danger").ink (#b3261e)` · `--neu-font-size → fontSize (16px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-space-6 → spacing * 0.375 (6px)` · `--neu-surface → surface (#ffffff)` · `--neu-text → text (#172033)`
- Estilos enlazados en Angular `opacity = disabled() ? 0.45 : 1`
- Lecturas React — · módulos `text-field`
- Dependencias Angular `foundation/index` · `foundation/native-text-input` · `foundation/native-text-sync` · `foundation/text-control`
- Eventos y accesibilidad Angular `changeText` · `neuralValueChange` · `touch` · `accessibilityHint` · `accessibilityLabel` · `accessibilityLabelledBy` · `accessibilityRole` · `aria-required` · `keyboardType`
- Eventos y accesibilidad React `keyboardType`
- Movimiento y gestos Angular `touched` · React —
- Estados y comprobaciones Teclado, límite, obligatorio, error y solo lectura.
- Rendimiento Escena 10 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 31.6/33.8 y Angular 39.3/41.2. iOS React 32.7/33 y Angular 32.7/33.3. Muestra compartida, sin aislar el componente.
- Límites En el recorrido de revisión se probó la transición de deshabilitado a solo lectura, el valor intacto y la ausencia del teclado. Sin prueba física ni de lector de pantalla.

## textarea

Escena 10 · [neu-textarea](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/textarea/textarea.ts) · [NeuTextarea](src/textarea.tsx) · referencia `3884033`

- Angular `model value = ''` · `input label<string> = !` · `input disabled = false` · `input readonly = false` · `input invalid = false` · `input touched = false` · `input hint = ''` · `input required = false` · `input requiredLabel = 'Required'` · `input error = ''` · `output touch<void>`
- React `placeholder: string = ''` · `maxLength: number` · `label: string = !` · `value: string` · `defaultValue: string = ''` · `onValueChange: ((text: string) => void)` · `onTouch: (() => void)` · `disabled: boolean` · `readonly: boolean` · `touched: boolean` · `invalid: boolean` · `required: boolean` · `requiredLabel: string = 'Required'` · `error: string` · `hint: string = ''`
- Valores omitidos en React que Angular inicializa explícitamente `disabled = false` · `readonly = false` · `invalid = false` · `touched = false` · `required = false` · `error = ''`
- Modelos y salidas `value → defaultValue, onValueChange` · `touch → onTouch`
- CSS `--neu-border → border (#a5afbf)` · `--neu-control-radius → radius * 5 / 6 (10px)` · `--neu-danger → danger (#b3261e)` · `--neu-danger-ink → neuTonePalette(t, "danger").ink (#b3261e)` · `--neu-font-size → fontSize (16px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-surface → surface (#ffffff)` · `--neu-text → text (#172033)`
- Estilos enlazados en Angular `opacity = disabled() ? 0.45 : 1`
- Lecturas React — · módulos `text-field`
- Dependencias Angular `foundation/index` · `foundation/native-text-input` · `foundation/native-text-sync` · `foundation/text-control`
- Eventos y accesibilidad Angular `changeText` · `neuralValueChange` · `touch` · `accessibilityHint` · `accessibilityLabel` · `accessibilityLabelledBy` · `accessibilityRole` · `aria-required`
- Eventos y accesibilidad React —
- Movimiento y gestos Angular `touched` · React —
- Estados y comprobaciones Edición multilínea y límites.
- Rendimiento Escena 10 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 31.6/33.8 y Angular 39.3/41.2. iOS React 32.7/33 y Angular 32.7/33.3. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## password

Escena 10 · [neu-password](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/password/password.ts) · [NeuPassword](src/password.tsx) · referencia `3884033`

- Componentes internos y sus estilos [NeuIconButton](#icon-button)
- Angular `model value = ''` · `input label<string> = !` · `input disabled = false` · `input readonly = false` · `input invalid = false` · `input touched = false` · `input hint = ''` · `input required = false` · `input requiredLabel = 'Required'` · `input error = ''` · `output touch<void>` · `model revealed = false` · `input showLabel = 'Show password'` · `input hideLabel = 'Hide password'`
- React `revealed: boolean` · `defaultRevealed: boolean = false` · `onRevealedChange: ((v: boolean) => void)` · `showLabel: string = 'Show password'` · `hideLabel: string = 'Hide password'` · `label: string = !` · `value: string` · `defaultValue: string = ''` · `onValueChange: ((text: string) => void)` · `onTouch: (() => void)` · `disabled: boolean` · `readonly: boolean` · `touched: boolean` · `invalid: boolean` · `required: boolean` · `requiredLabel: string = 'Required'` · `error: string` · `hint: string = ''`
- Valores omitidos en React que Angular inicializa explícitamente `disabled = false` · `readonly = false` · `invalid = false` · `touched = false` · `required = false` · `error = ''`
- Modelos y salidas `value → defaultValue, onValueChange` · `revealed → defaultRevealed, onRevealedChange` · `touch → onTouch`
- CSS `--neu-border → border (#a5afbf)` · `--neu-control-radius → radius * 5 / 6 (10px)` · `--neu-danger-ink → neuTonePalette(t, "danger").ink (#b3261e)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-surface → surface (#ffffff)` · `--neu-text → text (#172033)`
- Lecturas React — · módulos `control` · `icon-button` · `text-field`
- Dependencias Angular `foundation/icons` · `foundation/mobile` · `foundation/native-text-input` · `foundation/native-text-sync` · `icon-button/icon-button`
- Eventos y accesibilidad Angular `changeText` · `neuralValueChange` · `pressed` · `touch` · `accessibilityHint` · `accessibilityLabel` · `accessibilityLabelledBy` · `accessibilityRole` · `aria-required` · `autoComplete`
- Eventos y accesibilidad React `autoComplete` · `onBlur` · `onChangeText` · `onPressed` · `onRevealedChange` · `onTouch`
- Movimiento y gestos Angular `touched` · React `onPressed`
- Estados y comprobaciones Visibilidad, protección y acción independiente de solo lectura.
- Rendimiento Escena 10 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 31.6/33.8 y Angular 39.3/41.2. iOS React 32.7/33 y Angular 32.7/33.3. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## input-mask

Escena 11 · [neu-input-mask](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/input-mask/input-mask.ts) · [NeuInputMask](src/input-mask.tsx) · referencia `3884033`

- Angular `model value = ''` · `input label<string> = !` · `input disabled = false` · `input readonly = false` · `input invalid = false` · `input touched = false` · `input hint = ''` · `input required = false` · `input requiredLabel = 'Required'` · `input error = ''` · `output touch<void>` · `input mask<string> = !` · `input keyboardType<'default' &#124; 'numeric' &#124; 'phone-pad'> = 'default'`
- React `mask: string = !` · `keyboardType: "default" &#124; "numeric" &#124; "phone-pad" = 'default'` · `label: string = !` · `value: string` · `defaultValue: string = ''` · `onValueChange: ((text: string) => void)` · `onTouch: (() => void)` · `disabled: boolean` · `readonly: boolean` · `touched: boolean` · `invalid: boolean` · `required: boolean` · `requiredLabel: string = 'Required'` · `error: string` · `hint: string = ''`
- Valores omitidos en React que Angular inicializa explícitamente `disabled = false` · `readonly = false` · `invalid = false` · `touched = false` · `required = false` · `error = ''`
- Modelos y salidas `value → defaultValue, onValueChange` · `touch → onTouch`
- CSS `--neu-border → border (#a5afbf)` · `--neu-control-radius → radius * 5 / 6 (10px)` · `--neu-danger-ink → neuTonePalette(t, "danger").ink (#b3261e)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-surface → surface (#ffffff)` · `--neu-text → text (#172033)`
- Lecturas React `muted` · módulos `text-field`
- Dependencias Angular `foundation/index` · `foundation/mobile` · `foundation/native-text-input` · `foundation/native-text-sync`
- Eventos y accesibilidad Angular `changeText` · `neuralValueChange` · `touch` · `accessibilityHint` · `accessibilityLabel` · `accessibilityLabelledBy` · `accessibilityRole` · `aria-required` · `keyboardType`
- Eventos y accesibilidad React `keyboardType` · `onBlur` · `onChangeText` · `onTouch`
- Movimiento y gestos Angular `touched` · React —
- Estados y comprobaciones Normalización y teclado.
- Rendimiento Escena 11 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 33.3/34.7 y Angular 34.5/42.7. iOS React 32.8/34.9 y Angular 31.9/32.1. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## number-input

Escena 11 · [neu-number-input](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/number-input/number-input.ts) · [NeuNumberInput](src/number-input.tsx) · referencia `3884033`

- Angular `input label<string> = !` · `model value = 0` · `input min = 0` · `input max = 100` · `input step = 1` · `input disabled = false` · `input readonly = false` · `input decreaseLabel = 'Decrease'` · `input increaseLabel = 'Increase'` · `output touch<void>`
- React `label: string = !` · `value: number` · `defaultValue: number = 0` · `onValueChange: ((v: number) => void)` · `onTouch: (() => void)` · `min: number = 0` · `max: number = 100` · `step: number = 1` · `disabled: boolean = false` · `readonly: boolean = false` · `decreaseLabel: string = 'Decrease'` · `increaseLabel: string = 'Increase'`
- Modelos y salidas `value → defaultValue, onValueChange` · `touch → onTouch`
- CSS `--neu-border → border (#a5afbf)` · `--neu-control-radius → radius * 5 / 6 (10px)` · `--neu-surface → surface (#ffffff)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Lecturas React — · módulos `control` · `numeric` · `styles` · `text-field`
- Dependencias Angular `foundation/mobile` · `foundation/native-pressable` · `foundation/native-text-input` · `foundation/native-text-sync`
- Eventos y accesibilidad Angular `changeText` · `neuralValueChange` · `press` · `touch` · `accessibilityLabel` · `accessibilityRole` · `keyboardType`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `keyboardType` · `onBlur` · `onChangeText` · `onPress` · `onTouch` · `onValueChange`
- Movimiento y gestos Angular — · React `Action` · `onPress`
- Estados y comprobaciones Paso parcial al máximo y regreso.
- Rendimiento Escena 11 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 33.3/34.7 y Angular 34.5/42.7. iOS React 32.8/34.9 y Angular 31.9/32.1. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## inline-editor

Escena 11 · [neu-inline-editor](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/inline-editor/inline-editor.ts) · [NeuInlineEditor](src/inline-editor.tsx) · referencia `3884033`

- Componentes internos y sus estilos [NeuButton](#button)
- Angular `model value = ''` · `input label<string> = !` · `input disabled = false` · `input readonly = false` · `input invalid = false` · `input touched = false` · `input hint = ''` · `input required = false` · `input requiredLabel = 'Required'` · `input error = ''` · `output touch<void>` · `model editing = false` · `input placeholder = 'Tap to edit'` · `input saveLabel = 'Save'` · `input cancelLabel = 'Cancel'` · `output saved<string>` · `output cancelled<void>`
- React `editing: boolean` · `defaultEditing: boolean = false` · `onEditingChange: ((v: boolean) => void)` · `placeholder: string = 'Tap to edit'` · `saveLabel: string = 'Save'` · `cancelLabel: string = 'Cancel'` · `onSaved: ((v: string) => void)` · `onCancelled: (() => void)` · `label: string = !` · `value: string` · `defaultValue: string = ''` · `onValueChange: ((text: string) => void)` · `onTouch: (() => void)` · `disabled: boolean` · `readonly: boolean` · `touched: boolean` · `invalid: boolean` · `required: boolean` · `requiredLabel: string = 'Required'` · `error: string` · `hint: string = ''`
- Valores omitidos en React que Angular inicializa explícitamente `disabled = false` · `readonly = false` · `invalid = false` · `touched = false` · `required = false` · `error = ''`
- Modelos y salidas `value → defaultValue, onValueChange` · `editing → defaultEditing, onEditingChange` · `touch → onTouch` · `saved → onSaved` · `cancelled → onCancelled`
- CSS `--neu-border → border (#a5afbf)` · `--neu-control-radius → radius * 5 / 6 (10px)` · `--neu-danger-ink → neuTonePalette(t, "danger").ink (#b3261e)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-surface → surface (#ffffff)` · `--neu-text → text (#172033)`
- Lecturas React — · módulos `button` · `control` · `styles` · `text-field`
- Dependencias Angular `button/button` · `foundation/mobile` · `foundation/native-pressable` · `foundation/native-text-input` · `foundation/native-text-sync`
- Eventos y accesibilidad Angular `changeText` · `neuralValueChange` · `press` · `pressed` · `submitEditing` · `accessibilityHint` · `accessibilityLabel` · `accessibilityLabelledBy` · `accessibilityRole` · `accessibilityValue` · `aria-required`
- Eventos y accesibilidad React `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `accessibilityValue` · `onCancelled` · `onChangeText` · `onEditingChange` · `onPress` · `onPressed` · `onSaved` · `onSubmitEditing`
- Movimiento y gestos Angular `touched` · React `Action` · `onPress` · `onPressed`
- Estados y comprobaciones Entrada, borrador, guardar y cancelar.
- Rendimiento Escena 11 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 33.3/34.7 y Angular 34.5/42.7. iOS React 32.8/34.9 y Angular 31.9/32.1. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## autocomplete

Escena 12 · [neu-autocomplete](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/autocomplete/autocomplete.ts) · [NeuAutocomplete](src/autocomplete.tsx) · referencia `3884033`

- Componentes internos y sus estilos [NeuListbox](#listbox)
- Angular `model value = ''` · `input label<string> = !` · `input disabled = false` · `input readonly = false` · `input invalid = false` · `input touched = false` · `input hint = ''` · `input required = false` · `input requiredLabel = 'Required'` · `input error = ''` · `output touch<void>` · `input options<readonly NeuOption[]> = []` · `input emptyLabel = 'No matches'` · `input minLength = 1`
- React `options: readonly NeuOption[] = []` · `emptyLabel: string = 'No matches'` · `minLength: number = 1` · `label: string = !` · `value: string` · `defaultValue: string = ''` · `onValueChange: ((text: string) => void)` · `onTouch: (() => void)` · `disabled: boolean` · `readonly: boolean` · `touched: boolean` · `invalid: boolean` · `required: boolean` · `requiredLabel: string = 'Required'` · `error: string` · `hint: string = ''`
- Valores omitidos en React que Angular inicializa explícitamente `disabled = false` · `readonly = false` · `invalid = false` · `touched = false` · `required = false` · `error = ''`
- Modelos y salidas `value → defaultValue, onValueChange` · `touch → onTouch`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-border → border (#a5afbf)` · `--neu-control-radius → radius * 5 / 6 (10px)` · `--neu-danger-ink → neuTonePalette(t, "danger").ink (#b3261e)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-surface → surface (#ffffff)` · `--neu-text → text (#172033)`
- Lecturas React — · módulos `foundation` · `listbox` · `options` · `text-field`
- Dependencias Angular `foundation/mobile` · `foundation/native-text-input` · `foundation/native-text-sync` · `listbox/listbox`
- Eventos y accesibilidad Angular `changeText` · `neuralValueChange` · `selected` · `touch` · `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `aria-required`
- Eventos y accesibilidad React `accessibilityLabelledBy` · `onBlur` · `onChangeText` · `onSelected` · `onTouch`
- Movimiento y gestos Angular `touched` · React —
- Estados y comprobaciones Consulta transitoria, filtrado y selección.
- Rendimiento Escena 12 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 32.7/34.3 y Angular 33.3/38.6. iOS React 33.2/34.3 y Angular 31.6/33.3. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## listbox

Escena 12 · [neu-listbox](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/listbox/listbox.ts) · [NeuListbox](src/listbox.tsx) · referencia `3884033`

- Angular `input label<string> = !` · `input options<readonly NeuOption[]> = []` · `input appearance<'cards' &#124; 'plain'> = 'cards'` · `input itemTemplate<TemplateRef<NeuListboxItemContext>> = undefined` · `model value<readonly string[]> = []` · `input multiple = false` · `input disabled = false` · `input readonly = false` · `input emptyLabel = 'No options'` · `output selected<string>` · `output touch<void>`
- React `label: string = !` · `options: readonly NeuOption[] = []` · `appearance: "cards" &#124; "plain" = 'cards'` · `itemTemplate: ((context: NeuListboxItemContext) => ReactNode)` · `children: ((context: NeuListboxItemContext) => ReactNode)` · `value: readonly string[]` · `defaultValue: readonly string[] = []` · `onValueChange: ((ids: readonly string[]) => void)` · `multiple: boolean = false` · `disabled: boolean = false` · `readonly: boolean = false` · `emptyLabel: string = 'No options'` · `onSelected: ((id: string) => void)` · `onTouch: (() => void)`
- Modelos y salidas `value → defaultValue, onValueChange` · `selected → onSelected` · `touch → onTouch`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-accent-ink → neuTonePalette(t, "brand").ink (#3155d9)` · `--neu-caption-line → fontSize * 1.125 (18px)` · `--neu-caption-size → fontSize * 0.8125 (13px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-on-accent → onAccent (#ffffff)` · `--neu-row-line → fontSize * 1.3125 (21px)` · `--neu-row-size → fontSize * 0.9375 (15px)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc, #eff6ff)`
- Lecturas React `muted` · `onAccent` · `text` · `tonal` · módulos `control` · `foundation` · `options` · `styles`
- Dependencias Angular `foundation/mobile` · `foundation/native-pressable`
- Eventos y accesibilidad Angular `press` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `onAccent` · `onPress` · `onSelected` · `onTouch` · `onValueChange`
- Movimiento y gestos Angular — · React `Action` · `onPress`
- Estados y comprobaciones Duplicados, deshabilitados, elección múltiple y apariencias.
- Rendimiento Escena 12 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 32.7/34.3 y Angular 33.3/38.6. iOS React 33.2/34.3 y Angular 31.6/33.3. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## command-palette

Escena 13 · [neu-command-palette](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/command-palette/command-palette.ts) · [NeuCommandPalette](src/command-palette.tsx) · referencia `3884033`

- Componentes internos y sus estilos [NeuInput](#input)
- Angular `input commands<readonly NeuCommand[]> = !` · `model query = ''` · `input searchLabel = 'Search commands'` · `input placeholder = 'Type to filter'` · `input emptyLabel = 'No commands found'` · `output commandAction<NeuCommand>`
- React `commands: readonly NeuCommand[] = !` · `query: string` · `defaultQuery: string = ''` · `onQueryChange: ((q: string) => void)` · `searchLabel: string = 'Search commands'` · `placeholder: string = 'Type to filter'` · `emptyLabel: string = 'No commands found'` · `onCommandAction: ((command: NeuCommand) => void)`
- Modelos y salidas `query → defaultQuery, onQueryChange` · `commandAction → onCommandAction`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-dialog-radius → radius * 2 (24px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-surface → surface (#fff, #ffffff)` · `--neu-surface-border → surfaceBorder (#e1e6ed)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Lecturas React `surface` · módulos `control` · `input` · `styles`
- Dependencias Angular `foundation/native-pressable` · `input/input`
- Eventos y accesibilidad Angular `press` · `accessibilityHint` · `accessibilityLabel` · `accessibilityLiveRegion` · `accessibilityRole`
- Eventos y accesibilidad React `accessibilityHint` · `accessibilityLabel` · `accessibilityLiveRegion` · `accessibilityRole` · `onCommandAction` · `onPress` · `onQueryChange` · `onValueChange`
- Movimiento y gestos Angular — · React `Action` · `onPress`
- Estados y comprobaciones Palabras y búsqueda sin acentos.
- Rendimiento Escena 13 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 31.9/34.8 y Angular 37.7/52.5. iOS React 33.5/34.3 y Angular 31.7/33.1. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## filter-bar

Escena 13 · [neu-filter-bar](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/filter-bar/filter-bar.ts) · [NeuFilterBar](src/filter-bar.tsx) · referencia `3884033`

- Componentes internos y sus estilos [NeuButton](#button) · [NeuChip](#chip)
- Angular `input label = 'Filters'` · `input options<readonly NeuOption[]> = []` · `model value<readonly string[]> = []` · `model query = ''` · `input disabled = false` · `input searchLabel = 'Search'` · `input clearLabel = 'Clear filters'`
- React `label: string = 'Filters'` · `options: readonly NeuOption[] = []` · `value: readonly string[]` · `defaultValue: readonly string[] = []` · `onValueChange: ((v: readonly string[]) => void)` · `query: string` · `defaultQuery: string = ''` · `onQueryChange: ((q: string) => void)` · `disabled: boolean = false` · `searchLabel: string = 'Search'` · `clearLabel: string = 'Clear filters'`
- Modelos y salidas `value → defaultValue, onValueChange` · `query → defaultQuery, onQueryChange`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-border → border (#a5afbf)` · `--neu-control-radius → radius * 5 / 6 (10px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-surface → surface (#ffffff)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Estilos enlazados en Angular `opacity = disabled() ? 0.45 : 1`
- Lecturas React `muted` · `text` · módulos `button` · `chip` · `control` · `foundation` · `icon` · `options` · `styles` · `text-field`
- Dependencias Angular `button/button` · `chip/chip` · `foundation/icons` · `foundation/index` · `foundation/mobile` · `foundation/native-text-input` · `foundation/native-text-sync`
- Eventos y accesibilidad Angular `blur` · `changeText` · `focus` · `neuralValueChange` · `pressed` · `selectedChange` · `accessibilityLabel`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityState` · `onBlur` · `onChangeText` · `onFocus` · `onPressed` · `onQueryChange` · `onSelectedChange` · `onValueChange`
- Movimiento y gestos Angular — · React `onPressed`
- Estados y comprobaciones Selección, consulta y orden de limpieza.
- Rendimiento Escena 13 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 31.9/34.8 y Angular 37.7/52.5. iOS React 33.5/34.3 y Angular 31.7/33.1. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## tabs

Escena 14 · [neu-tabs](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/tabs/tabs.ts) · [NeuTabs](src/tabs.tsx) · referencia `3884033`

- Angular `input label = 'Tabs'` · `input tabs<readonly NeuOption[]> = []` · `model value = ''` · `input disabled = false`
- React `label: string = 'Tabs'` · `tabs: readonly NeuOption[] = []` · `value: string` · `defaultValue: string = ''` · `onValueChange: ((v: string) => void)` · `disabled: boolean = false` · `children: ReactNode`
- Modelos y salidas `value → defaultValue, onValueChange`
- CSS `--neu-accent → accent (#006ee6, #3155d9)` · `--neu-accent-ink → neuTonePalette(t, "brand").ink (#3155d9)` · `--neu-divider → divider (#e7ebf0)` · `--neu-label-line → fontSize * 1.25 (20px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Estilos enlazados en Angular `opacity = value() === tab.id ? 1 : 0`
- Lecturas React `accent` · `disabled` · `divider` · `id` · `label` · `muted` · módulos `control` · `foundation` · `styles`
- Dependencias Angular `foundation/mobile` · `foundation/native-pressable`
- Eventos y accesibilidad Angular `press` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `keyboardShouldPersistTaps`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `keyboardShouldPersistTaps` · `onPress` · `onValueChange`
- Movimiento y gestos Angular — · React `Action` · `onPress`
- Estados y comprobaciones Pestaña bloqueada, selección automática, arrastre y último panel. Referencia 77955cd.
- Rendimiento Escena 14 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 32.5/36.1 y Angular 32.8/47.7. iOS React 33.5/34.5 y Angular 32.6/33.3. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## stepper

Escena 14 · [neu-stepper](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/stepper/stepper.ts) · [NeuStepper](src/stepper.tsx) · referencia `3884033`

- Componentes internos y sus estilos [NeuButton](#button)
- Angular `input steps<readonly NeuOption[]> = []` · `model activeStep = 0` · `input linear = false` · `input completed<readonly string[]> = []` · `input disabled = false` · `input previousLabel = 'Previous'` · `input nextLabel = 'Next'` · `input finishLabel = 'Finish'` · `output finished<void>`
- React `steps: readonly NeuOption[] = []` · `activeStep: number` · `defaultActiveStep: number = 0` · `onActiveStepChange: ((index: number) => void)` · `linear: boolean = false` · `completed: readonly string[] = []` · `disabled: boolean = false` · `previousLabel: string = 'Previous'` · `nextLabel: string = 'Next'` · `finishLabel: string = 'Finish'` · `onFinished: (() => void)` · `children: ReactNode`
- Modelos y salidas `activeStep → defaultActiveStep, onActiveStepChange` · `finished → onFinished`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-border → border (#c6cede)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-on-accent → onAccent (#ffffff)` · `--neu-surface → surface (#ffffff)` · `--neu-surface-border → surfaceBorder (#e1e6ed)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Lecturas React `border` · `muted` · `onAccent` · `surface` · `text` · módulos `button` · `control` · `foundation` · `icon` · `numeric` · `styles`
- Dependencias Angular `button/button` · `foundation/icons` · `foundation/mobile` · `foundation/native-pressable`
- Eventos y accesibilidad Angular `press` · `pressed` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `onAccent` · `onActiveStepChange` · `onFinished` · `onPress` · `onPressed`
- Movimiento y gestos Angular — · React `Action` · `onPress` · `onPressed`
- Estados y comprobaciones Paso lineal, validación, fin y vuelta.
- Rendimiento Escena 14 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 32.5/36.1 y Angular 32.8/47.7. iOS React 33.5/34.5 y Angular 32.6/33.3. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## dashboard-grid

Escena 15 · [neu-dashboard-grid](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/dashboard-grid/dashboard-grid.ts) · [NeuDashboardGrid](src/dashboard-grid.tsx) · referencia `3884033`

- Angular `model order<readonly string[]> = []` · `input columns = 4` · `input minTileWidth = 160` · `input framed = true` · `input editing = false` · `input earlierLabel = 'Move earlier'` · `input laterLabel = 'Move later'`
- React `order: readonly string[]` · `defaultOrder: readonly string[] = []` · `onOrderChange: ((ids: readonly string[]) => void)` · `columns: number = 4` · `minTileWidth: number = 160` · `framed: boolean = true` · `editing: boolean = false` · `earlierLabel: string = 'Move earlier'` · `laterLabel: string = 'Move later'` · `children: ReactNode`
- Modelos y salidas `order → defaultOrder, onOrderChange`
- CSS `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-surface → surface (#fff, #ffffff)` · `--neu-surface-border → surfaceBorder (#e1e6ed)` · `--neu-surface-radius → radius * 4 / 3 (16px)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Estilos enlazados en Angular `width = tileWidth(tile.span())`
- Lecturas React `props` · `surface` · módulos `control` · `styles`
- Dependencias Angular `foundation/native-pressable`
- Eventos y accesibilidad Angular `layout` · `press` · `accessibilityLabel` · `accessibilityRole`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `onLayout` · `onOrderChange` · `onPress`
- Movimiento y gestos Angular — · React `Action` · `onPress`
- Estados y comprobaciones Orden de tarjetas y área de acción tras intercambio.
- Rendimiento Escena 15 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 37.5/40.7 y Angular 35.0/41.8. iOS React 33.2/34.8 y Angular 32.8/33.7. Muestra compartida, sin aislar el componente.
- Límites Dos bordes de controles difieren un píxel tras intercambiar las tarjetas en Android. En la escena 15active cambian 424 píxeles de la captura.

## table

Escena 15 · [neu-table](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/table/table.ts) · [NeuTable](src/table.tsx) · referencia `3884033`

- Angular `input rows<readonly Row[]> = !` · `input columns<readonly NeuTableColumn<Row>[]> = !` · `input query = ''` · `model selection = ''` · `model sort<NeuTableSort &#124; null> = null` · `output selected<Row>` · `input emptyLabel = 'No results'` · `input ascendingLabel = 'Ascending'` · `input descendingLabel = 'Descending'`
- React `rows: readonly Row[] = !` · `columns: readonly NeuTableColumn<Row>[] = !` · `query: string = ''` · `selection: string` · `defaultSelection: string = ''` · `onSelectionChange: ((id: string) => void)` · `sort: NeuTableSort &#124; null` · `defaultSort: NeuTableSort &#124; null = null` · `onSortChange: ((sort: NeuTableSort &#124; null) => void)` · `onSelected: ((row: Row) => void)` · `emptyLabel: string = 'No results'` · `ascendingLabel: string = 'Ascending'` · `descendingLabel: string = 'Descending'`
- Modelos y salidas `selection → defaultSelection, onSelectionChange` · `sort → defaultSort, onSortChange` · `selected → onSelected`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-surface → surface (#fff)` · `--neu-surface-border → surfaceBorder (#e1e6ed)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Lecturas React `surface` · módulos `control` · `styles`
- Dependencias Angular `foundation/native-pressable`
- Eventos y accesibilidad Angular `layout` · `press` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessibilityValue`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessibilityValue` · `onLayout` · `onPress` · `onSelected` · `onSelectionChange` · `onSortChange`
- Movimiento y gestos Angular — · React `Action` · `onPress`
- Estados y comprobaciones Ordenación, formato compacto y selección de fila.
- Rendimiento Escena 15 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 37.5/40.7 y Angular 35.0/41.8. iOS React 33.2/34.8 y Angular 32.8/33.7. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## tree

Escena 16 · [neu-tree](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/tree/tree.ts) · [NeuTree](src/tree.tsx) · referencia `3884033`

- Angular `input label = 'Tree'` · `input nodes<readonly NeuTreeNode[]> = []` · `model expanded<readonly string[]> = []` · `model value = ''` · `input disabled = false` · `input readonly = false` · `input leafOnly = false` · `input expandLabel = 'Expand'` · `input emptyLabel = 'No items'` · `output selected<string>` · `output touch<void>`
- React `label: string = 'Tree'` · `nodes: readonly NeuTreeNode[] = []` · `expanded: readonly string[]` · `defaultExpanded: readonly string[] = []` · `onExpandedChange: ((ids: readonly string[]) => void)` · `value: string` · `defaultValue: string = ''` · `onValueChange: ((id: string) => void)` · `disabled: boolean = false` · `readonly: boolean = false` · `leafOnly: boolean = false` · `expandLabel: string = 'Expand'` · `emptyLabel: string = 'No items'` · `onSelected: ((id: string) => void)` · `onTouch: (() => void)`
- Modelos y salidas `expanded → defaultExpanded, onExpandedChange` · `value → defaultValue, onValueChange` · `selected → onSelected` · `touch → onTouch`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-accent-ink → neuTonePalette(t, "brand").ink (#3155d9)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Estilos enlazados en Angular `opacity = disabled() &#124;&#124; row.disabled ? 0.45 : 1` · `paddingLeft = row.depth * 16`
- Lecturas React `muted` · `text` · módulos `control` · `foundation` · `icon` · `styles` · `tree-icons`
- Dependencias Angular `foundation/icons` · `foundation/mobile` · `foundation/native-pressable` · `foundation/tree`
- Eventos y accesibilidad Angular `press` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `onExpandedChange` · `onPress` · `onSelected` · `onTouch` · `onValueChange`
- Movimiento y gestos Angular — · React `Action` · `onPress`
- Estados y comprobaciones Expandir, elegir hoja y cerrar. Ciclos y antecesores deshabilitados.
- Rendimiento Escena 16 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 31.9/34.8 y Angular 33.9/54.6. iOS React 33.9/34.4 y Angular 32.9/33.4. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## notification-center

Escena 16 · [neu-notification-center](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/notification-center/notification-center.ts) · [NeuNotificationCenter](src/notification-center.tsx) · referencia `3884033`

- Componentes internos y sus estilos [NeuButton](#button)
- Angular `input label = 'Notifications'` · `input items<readonly NeuOption[]> = []` · `model readIds<readonly string[]> = []` · `input disabled = false` · `input markAllLabel = 'Mark all read'` · `input unreadLabel = 'Unread'` · `input emptyLabel = 'No notifications'` · `output activated<string>`
- React `label: string = 'Notifications'` · `items: readonly NeuOption[] = []` · `readIds: readonly string[]` · `defaultReadIds: readonly string[] = []` · `onReadIdsChange: ((v: readonly string[]) => void)` · `disabled: boolean = false` · `markAllLabel: string = 'Mark all read'` · `unreadLabel: string = 'Unread'` · `emptyLabel: string = 'No notifications'` · `onActivated: ((id: string) => void)`
- Modelos y salidas `readIds → defaultReadIds, onReadIdsChange` · `activated → onActivated`
- CSS `--neu-accent → accent` · `--neu-accent-ink → neuTonePalette(t, "brand").ink (#3155d9)` · `--neu-border → border` · `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-surface → surface` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Lecturas React `accent` · `border` · `muted` · `surface` · `text` · `tonal` · módulos `button` · `control` · `foundation` · `icon` · `styles` · `tree-icons`
- Dependencias Angular `button/button` · `foundation/icons` · `foundation/mobile` · `foundation/native-pressable`
- Eventos y accesibilidad Angular `press` · `pressed` · `accessibilityLabel` · `accessibilityRole`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `onActivated` · `onPress` · `onPressed` · `onReadIdsChange`
- Movimiento y gestos Angular — · React `Action` · `onPress` · `onPressed`
- Estados y comprobaciones Lectura individual y conjunta.
- Rendimiento Escena 16 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 31.9/34.8 y Angular 33.9/54.6. iOS React 33.9/34.4 y Angular 32.9/33.4. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## input-otp

Escena 17 · [neu-input-otp](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/input-otp/input-otp.ts) · [NeuInputOtp](src/input-otp.tsx) · referencia `3884033`

- Angular `model value = ''` · `input label<string> = !` · `input disabled = false` · `input readonly = false` · `input invalid = false` · `input touched = false` · `input hint = ''` · `input required = false` · `input requiredLabel = 'Required'` · `input error = ''` · `output touch<void>` · `input length = 6` · `output completed<string>`
- React `length: number = 6` · `onCompleted: ((value: string) => void)` · `label: string = !` · `value: string` · `defaultValue: string = ''` · `onValueChange: ((text: string) => void)` · `onTouch: (() => void)` · `disabled: boolean` · `readonly: boolean` · `touched: boolean` · `invalid: boolean` · `required: boolean` · `requiredLabel: string = 'Required'` · `error: string` · `hint: string = ''`
- Valores omitidos en React que Angular inicializa explícitamente `disabled = false` · `readonly = false` · `invalid = false` · `touched = false` · `required = false` · `error = ''`
- Modelos y salidas `value → defaultValue, onValueChange` · `touch → onTouch` · `completed → onCompleted`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-border → border (#a5afbf)` · `--neu-danger → danger (#b3261e)` · `--neu-danger-ink → neuTonePalette(t, "danger").ink (#b3261e)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-surface → surface (#ffffff)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Lecturas React `border` · `danger` · `surface` · `text` · módulos `control` · `numbers` · `styles` · `text-field`
- Dependencias Angular `foundation/mobile` · `foundation/native-pressable` · `foundation/native-text-input` · `foundation/native-text-sync`
- Eventos y accesibilidad Angular `blur` · `changeText` · `focus` · `neuralValueChange` · `press` · `selectionChange` · `touch` · `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `accessible` · `aria-required` · `autoComplete` · `focusable` · `keyboardType` · `testID`
- Eventos y accesibilidad React `accessibilityLabelledBy` · `accessible` · `autoComplete` · `focusable` · `importantForAccessibility` · `keyboardType` · `onBlur` · `onChangeText` · `onCompleted` · `onFocus` · `onPress` · `onSelectionChange` · `onTouch` · `testID`
- Movimiento y gestos Angular `border-color 150ms ease, background-color 150ms ease` · `none` · `touched` · React `Action` · `Animated.Color` · `Animated.createAnimatedComponent` · `Animated.timing` · `Easing.bezier` · `onPress` · `useReducedMotion`
- Estados y comprobaciones Dígitos, pegado, límite, selección, estados de error y completado.
- Rendimiento Escena 17 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 32.0/36.2 y Angular 30.3/32.4. iOS React 33.3/33.4 y Angular 33.3/39.2. Muestra compartida, sin aislar el componente.
- Límites Tras corregir las casillas, coinciden 34 de 34 registros Android en la revisión vacía y completa. Sin prueba de locución en TalkBack o VoiceOver.

## input-tags

Escena 17 · [neu-input-tags](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/input-tags/input-tags.ts) · [NeuInputTags](src/input-tags.tsx) · referencia `3884033`

- Componentes internos y sus estilos [NeuIconButton](#icon-button) · [NeuChip](#chip)
- Angular `input label<string> = !` · `model value<readonly string[]> = []` · `input disabled = false` · `input readonly = false` · `input max = 20` · `input addLabel = 'Add'` · `input placeholder = ''` · `input removeLabel = 'Remove'` · `input duplicateLabel = 'Duplicate'` · `output touch<void>`
- React `label: string = !` · `value: readonly string[]` · `defaultValue: readonly string[] = []` · `onValueChange: ((tags: readonly string[]) => void)` · `disabled: boolean = false` · `readonly: boolean = false` · `max: number = 20` · `addLabel: string = 'Add'` · `placeholder: string = ''` · `removeLabel: string = 'Remove'` · `duplicateLabel: string = 'Duplicate'` · `onTouch: (() => void)`
- Modelos y salidas `value → defaultValue, onValueChange` · `touch → onTouch`
- CSS `--neu-border → border (#a5afbf)` · `--neu-control-radius → radius * 5 / 6 (10px)` · `--neu-danger-ink → neuTonePalette(t, "danger").ink (#b3261e)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-surface → surface (#ffffff)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Lecturas React `muted` · módulos `chip` · `control` · `foundation` · `icon-button` · `styles` · `text-field`
- Dependencias Angular `chip/chip` · `foundation/index` · `foundation/native-text-input` · `foundation/native-text-sync` · `icon-button/icon-button`
- Eventos y accesibilidad Angular `changeText` · `neuralValueChange` · `pressed` · `removed` · `submitEditing` · `accessibilityLabel` · `accessibilityRole`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `onChangeText` · `onPressed` · `onRemoved` · `onSubmitEditing` · `onTouch` · `onValueChange`
- Movimiento y gestos Angular — · React `onPressed`
- Estados y comprobaciones Duplicados, alta, baja, límite y solo lectura.
- Rendimiento Escena 17 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 32.0/36.2 y Angular 30.3/32.4. iOS React 33.3/33.4 y Angular 33.3/39.2. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## slider

Escena 18 · [neu-slider](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/slider/slider.ts) · [NeuSlider](src/slider.tsx) · referencia `3884033`

- Angular `input haptic<NeuHapticFeedback &#124; false> = 'selection'` · `input label<string> = !` · `model value = 0` · `input min = 0` · `input max = 100` · `input step = 1` · `input showButtons = true` · `input disabled = false` · `input readonly = false` · `input increaseLabel = 'Increase'` · `input decreaseLabel = 'Decrease'` · `output touch<void>`
- React `label: string = !` · `value: number` · `defaultValue: number = 0` · `onValueChange: ((value: number) => void)` · `min: number = 0` · `max: number = 100` · `step: number = 1` · `showButtons: boolean = true` · `disabled: boolean = false` · `readonly: boolean = false` · `haptic: Feedback = 'selection'` · `increaseLabel: string = 'Increase'` · `decreaseLabel: string = 'Decrease'` · `onTouch: (() => void)`
- Modelos y salidas `value → defaultValue, onValueChange` · `touch → onTouch`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-on-accent → onAccent (#ffffff)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Estilos enlazados en Angular `left = percent() + '%'` · `marginLeft = -12` · `width = '100%'` · `width = percent() + '%'`
- Lecturas React `onAccent` · módulos `control` · `haptics` · `numeric` · `styles`
- Dependencias Angular `foundation/haptics` · `foundation/mobile` · `foundation/native-pressable`
- Eventos y accesibilidad Angular `accessibilityAction` · `layout` · `press` · `accessibilityAction` · `accessibilityActions` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessibilityValue` · `accessible`
- Eventos y accesibilidad React `accessibilityActions` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessibilityValue` · `accessible` · `onAccent` · `onAccessibilityAction` · `onLayout` · `onPress` · `onResponderGrant` · `onResponderMove` · `onResponderRelease` · `onResponderTerminationRequest` · `onStartShouldSetResponder` · `onTouch` · `onValueChange`
- Movimiento y gestos Angular `onResponderGrant` · `onResponderMove` · `onResponderRelease` · `onResponderTerminationRequest` · `setResponder` · React `Action` · `onPress` · `onResponderGrant` · `onResponderMove` · `onResponderRelease` · `onResponderTerminationRequest`
- Estados y comprobaciones Arrastre, límite, acción accesible y último paso parcial.
- Rendimiento Escena 18 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 31.5/34 y Angular 34.7/35.7. iOS React 33.5/35.2 y Angular 31.7/33.1. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## skeleton

Escena 18 · [neu-skeleton](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/skeleton/skeleton.ts) · [NeuSkeleton](src/skeleton.tsx) · referencia `3884033`

- Angular `input label = 'Loading'` · `input lines = 3` · `input variant<NeuSkeletonVariant> = 'text'` · `input width<string &#124; number &#124; undefined> = undefined` · `input height<number &#124; undefined> = undefined` · `input borderRadius = 8` · `input gap = 12` · `input lastLineWidth<string &#124; number> = '65%'` · `input animation<NeuSkeletonAnimation> = 'pulse'`
- React `label: string = 'Loading'` · `lines: number = 3` · `variant: NeuSkeletonVariant = 'text'` · `width: string &#124; number` · `height: number` · `borderRadius: number = 8` · `gap: number = 12` · `lastLineWidth: string &#124; number = '65%'` · `animation: NeuSkeletonAnimation = 'pulse'`
- Modelos y salidas —
- CSS `--neu-border → border (#a5afbf)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Estilos enlazados en Angular `borderRadius = resolvedRadius()` · `gap = resolvedGap()` · `height = resolvedHeight()` · `maxWidth = '100%'` · `width = resolvedWidth()` · `width = variant() === 'text' && line === rows().length - 1 ? resolvedLastLineWidth() : '100%'`
- Lecturas React `border` · `duration` · módulos `control` · `numbers` · `styles`
- Dependencias Angular `foundation/index` · `foundation/mobile`
- Eventos y accesibilidad Angular `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessible`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessible`
- Movimiento y gestos Angular `Animated.Value` · `Animated.sequence` · `Animated.timing` · `Easing.ease` · `Easing.inOut` · `reduceMotion` · React `Animated.Value` · `Animated.View` · `Animated.sequence` · `Animated.timing` · `Easing.ease` · `Easing.inOut` · `useReducedMotion`
- Estados y comprobaciones Texto, círculo, rectángulo, recorte de dimensiones y pulso.
- Rendimiento Escena 18 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 31.5/34 y Angular 34.7/35.7. iOS React 33.5/35.2 y Angular 31.7/33.1. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## kanban

Escena 19 · [neu-kanban](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/kanban/kanban.ts) · [NeuKanban](src/kanban.tsx) · referencia `3884033`

- Angular `input columns<readonly NeuKanbanColumn[]> = !` · `model cards<readonly NeuKanbanCard[]> = !` · `model current = ''` · `output cardMove<NeuKanbanMove>` · `input readonly = false` · `input moveLabel = 'Move to'` · `input emptyLabel = 'No cards'` · `input fullLabel = 'Full'`
- React `columns: readonly NeuKanbanColumn[] = !` · `onCardsChange: ((cards: readonly NeuKanbanCard[]) => void)` · `current: string` · `defaultCurrent: string = ''` · `onCurrentChange: ((id: string) => void)` · `onCardMove: ((event: NeuKanbanMove) => void)` · `readonly: boolean = false` · `moveLabel: string = 'Move to'` · `emptyLabel: string = 'No cards'` · `fullLabel: string = 'Full'` · `cards: readonly NeuKanbanCard[]` · `defaultCards: readonly NeuKanbanCard[]`
- Kanban exige una de las dos propiedades `cards` o `defaultCards`. La unión de tipos impide enviar ambas.
- Modelos y salidas `cards → defaultCards, onCardsChange` · `current → defaultCurrent, onCurrentChange` · `cardMove → onCardMove`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-on-accent → onAccent (#ffffff)` · `--neu-surface → surface (#fff)` · `--neu-surface-border → surfaceBorder (#e1e6ed)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Lecturas React `id` · `label` · `onAccent` · `surface` · módulos `control` · `styles`
- Dependencias Angular `foundation/native-pressable`
- Eventos y accesibilidad Angular `layout` · `press` · `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessibilityValue`
- Eventos y accesibilidad React `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessibilityValue` · `onAccent` · `onCardMove` · `onCardsChange` · `onCurrentChange` · `onLayout` · `onPress`
- Movimiento y gestos Angular — · React `Action` · `onPress`
- Estados y comprobaciones Vista compacta y amplia, límites de columna, lectura y cambio de destino.
- Rendimiento Escena 19 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 32.9/35.1 y Angular 32.7/58. iOS React 34.0/34.8 y Angular 32.5/35.6. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## pick-list

Escena 19 · [neu-pick-list](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/pick-list/pick-list.ts) · [NeuPickList](src/pick-list.tsx) · referencia `3884033`

- Componentes internos y sus estilos [NeuIconButton](#icon-button)
- Angular `input label<string> = !` · `input options<readonly NeuOption[]> = []` · `model value<readonly string[]> = []` · `input disabled = false` · `input readonly = false` · `input selectedLabel = 'Selected'` · `input availableLabel = 'Available'` · `input upLabel = 'Move up'` · `input downLabel = 'Move down'` · `input removeLabel = 'Remove'` · `input addLabel = 'Add'` · `input emptySelectedLabel = 'No items selected'` · `input emptyAvailableLabel = 'All items selected'` · `output touch<void>`
- React `label: string = !` · `options: readonly NeuOption[] = []` · `value: readonly string[]` · `defaultValue: readonly string[] = []` · `onValueChange: ((ids: readonly string[]) => void)` · `disabled: boolean = false` · `readonly: boolean = false` · `selectedLabel: string = 'Selected'` · `availableLabel: string = 'Available'` · `upLabel: string = 'Move up'` · `downLabel: string = 'Move down'` · `removeLabel: string = 'Remove'` · `addLabel: string = 'Add'` · `emptySelectedLabel: string = 'No items selected'` · `emptyAvailableLabel: string = 'All items selected'` · `onTouch: (() => void)`
- Modelos y salidas `value → defaultValue, onValueChange` · `touch → onTouch`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-accent-ink → neuTonePalette(t, "brand").ink (#3155d9)` · `--neu-divider → divider (#e7ebf0)` · `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-surface → surface (#ffffff)` · `--neu-surface-border → surfaceBorder (#e1e6ed)` · `--neu-surface-radius → radius * 4 / 3 (16px)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Lecturas React `divider` · `muted` · `radius` · `surface` · módulos `control` · `foundation` · `icon` · `icon-button` · `options` · `styles` · `tree-icons`
- Dependencias Angular `foundation/icons` · `foundation/mobile` · `foundation/native-pressable` · `icon-button/icon-button`
- Eventos y accesibilidad Angular `press` · `pressed` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `onPress` · `onPressed` · `onTouch` · `onValueChange`
- Movimiento y gestos Angular — · React `Action` · `onPress` · `onPressed`
- Estados y comprobaciones Alta, baja, identidad estable, duplicados, orden y límites.
- Rendimiento Escena 19 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 32.9/35.1 y Angular 32.7/58. iOS React 34.0/34.8 y Angular 32.5/35.6. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## virtual-list

Escena 20 · [neu-virtual-list](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/virtual-list/virtual-list.ts) · [NeuVirtualList](src/virtual-list.tsx) · referencia `3884033`

- Angular `input items<readonly NeuOption[]> = []` · `input disabled = false` · `input estimatedItemHeight = 84` · `input height = 400` · `input emptyLabel = 'No items'` · `output selected<string>` · `output endReached<void>`
- React `ref: Ref<NeuVirtualListHandle>` · `items: readonly NeuOption[] = []` · `disabled: boolean = false` · `estimatedItemHeight: number = 84` · `height: number = 400` · `emptyLabel: string = 'No items'` · `onSelected: ((id: string) => void)` · `onEndReached: (() => void)` · `listHeader: ReactNode` · `listFooter: ReactNode` · `children: ((row: NeuVirtualListItemContext) => ReactNode)` · `itemTemplate: ((row: NeuVirtualListItemContext) => ReactNode)`
- Modelos y salidas `selected → onSelected` · `endReached → onEndReached`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-surface → surface (#ffffff)` · `--neu-surface-border → surfaceBorder (#e1e6ed)` · `--neu-surface-radius → radius * 4 / 3 (16px)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Estilos enlazados en Angular `height = height()`
- Lecturas React — · módulos `control` · `foundation` · `styles`
- Dependencias Angular `foundation/mobile` · `foundation/native-pressable`
- Eventos y accesibilidad Angular `endReached` · `press` · `accessibilityElementsHidden` · `accessibilityLabel` · `accessibilityRole` · `accessible` · `importantForAccessibility` · `keyboardShouldPersistTaps`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessible` · `keyboardShouldPersistTaps` · `onEndReached` · `onEndReachedThreshold` · `onPress` · `onScrollToIndexFailed` · `onSelected`
- Movimiento y gestos Angular — · React `Action` · `onPress`
- Estados y comprobaciones Selección, desplazamiento y posición visible. El desplazamiento imperativo no se verificó en físico.
- Rendimiento Escena 20 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 33.0/40.7 y Angular 51.2/60.3. iOS React 32.6/33.4 y Angular 32.9/33.8. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## section-list

Escena 20 · [neu-section-list](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/section-list/section-list.ts) · [NeuSectionList](src/section-list.tsx) · referencia `3884033`

- Componentes internos y sus estilos [NeuEmptyState](#empty-state) · [NeuButton](#button) · [NeuAlert](#alert) · [NeuSkeleton](#skeleton)
- Angular `input sections<readonly NeuSectionListSection[]> = []` · `input height = 400` · `input itemHeight<number> = undefined` · `input headerHeight<number> = undefined` · `input stickyHeaders = true` · `input loading = false` · `input error = ''` · `input emptyLabel = 'No items'` · `input refreshEnabled = false` · `input refreshing = false` · `input refreshLabel = 'Refresh'` · `output selected<NeuSectionListSelection>` · `output refresh<void>`
- React `sections: readonly NeuSectionListSection[] = []` · `height: number = 400` · `itemHeight: number` · `headerHeight: number` · `stickyHeaders: boolean = true` · `loading: boolean = false` · `error: string = ''` · `emptyLabel: string = 'No items'` · `refreshEnabled: boolean = false` · `refreshing: boolean = false` · `refreshLabel: string = 'Refresh'` · `onSelected: ((selection: NeuSectionListSelection) => void)` · `onRefresh: (() => void)`
- Modelos y salidas `selected → onSelected` · `refresh → onRefresh`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-border → border (#a5afbf)` · `--neu-danger-ink → neuTonePalette(t, "danger").ink (#b3261e)` · `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-surface → surface (#ffffff)` · `--neu-surface-border → surfaceBorder (#e1e6ed)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Estilos enlazados en Angular `height = viewportHeight()`
- Lecturas React `surface` · `surfaceBorder` · módulos `alert` · `button` · `control` · `empty-state` · `foundation` · `skeleton` · `styles`
- Dependencias Angular `alert/alert` · `button/button` · `empty-state/empty-state` · `foundation/mobile` · `foundation/native-pressable` · `skeleton/skeleton`
- Eventos y accesibilidad Angular `press` · `pressed` · `refresh` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `keyboardShouldPersistTaps`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `keyboardShouldPersistTaps` · `onPress` · `onPressed` · `onRefresh` · `onSelected`
- Movimiento y gestos Angular — · React `Action` · `onPress` · `onPressed`
- Estados y comprobaciones Encabezados, identidad de sección e ítem, actualización y estados vacíos.
- Rendimiento Escena 20 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 33.0/40.7 y Angular 51.2/60.3. iOS React 32.6/33.4 y Angular 32.9/33.8. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## data-view

Escena 21 · [neu-data-view](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/data-view/data-view.ts) · [NeuDataView](src/data-view.tsx) · referencia `3884033`

- Componentes internos y sus estilos [NeuEmptyState](#empty-state) · [NeuIconButton](#icon-button) · [NeuAlert](#alert) · [NeuSkeleton](#skeleton)
- Angular `input items<readonly NeuOption[]> = []` · `input itemTemplate<TemplateRef<NeuDataViewItemContext>> = undefined` · `input virtualHeight<number> = undefined` · `model query = ''` · `model descending = false` · `input loading = false` · `input error = ''` · `input searchLabel = 'Search items'` · `input sortLabel = 'Reverse order'` · `input refreshLabel = 'Refresh'` · `input emptyLabel = 'No items'` · `output selected<string>` · `output refresh<void>`
- React `items: readonly NeuOption[] = []` · `itemTemplate: ((row: NeuDataViewItemContext) => ReactNode)` · `children: ((row: NeuDataViewItemContext) => ReactNode)` · `virtualHeight: number` · `query: string` · `defaultQuery: string = ''` · `onQueryChange: ((query: string) => void)` · `descending: boolean` · `defaultDescending: boolean = false` · `onDescendingChange: ((value: boolean) => void)` · `loading: boolean = false` · `error: string = ''` · `searchLabel: string = 'Search items'` · `sortLabel: string = 'Reverse order'` · `refreshLabel: string = 'Refresh'` · `emptyLabel: string = 'No items'` · `onSelected: ((id: string) => void)` · `onRefresh: (() => void)`
- Modelos y salidas `query → defaultQuery, onQueryChange` · `descending → defaultDescending, onDescendingChange` · `selected → onSelected` · `refresh → onRefresh`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-border → border (#a5afbf)` · `--neu-control-radius → radius * 5 / 6 (10px)` · `--neu-danger-ink → neuTonePalette(t, "danger").ink (#b3261e)` · `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-surface → surface (#ffffff)` · `--neu-surface-border → surfaceBorder (#e1e6ed)` · `--neu-surface-radius → radius * 4 / 3 (16px)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Estilos enlazados en Angular `height = height`
- Lecturas React `muted` · módulos `alert` · `collapse` · `control` · `empty-state` · `foundation` · `icon-button` · `options` · `skeleton` · `text-field`
- Dependencias Angular `alert/alert` · `empty-state/empty-state` · `foundation/index` · `foundation/mobile` · `foundation/native-pressable` · `foundation/native-text-input` · `foundation/native-text-sync` · `icon-button/icon-button` · `skeleton/skeleton`
- Eventos y accesibilidad Angular `changeText` · `neuralValueChange` · `press` · `pressed` · `accessibilityElementsHidden` · `accessibilityLabel` · `accessibilityRole` · `accessible` · `importantForAccessibility` · `keyboardShouldPersistTaps`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessible` · `keyboardShouldPersistTaps` · `onChangeText` · `onDescendingChange` · `onLayout` · `onPress` · `onPressed` · `onQueryChange` · `onRefresh` · `onSelected`
- Movimiento y gestos Angular — · React `Action` · `Animated.Value` · `Animated.createAnimatedComponent` · `Animated.timing` · `Easing.cubic` · `Easing.out` · `onPress` · `onPressed` · `usePresence`
- Estados y comprobaciones Filtrado, orden inverso con movimiento, búsqueda, actualización, estados, personalización y lista virtual.
- Rendimiento Escena 21 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 40.9/60.8 y Angular 38.1/41.7. iOS React 33.2/34.7 y Angular 32.3/33.4. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## menu

Escena 22 · [neu-menu](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/menu/menu.ts) · [NeuMenu](src/menu.tsx) · referencia `3884033`

- El contenedor fijo de la superficie anclada recibe la opacidad. Las medidas pertenecen a la ventana emergente.
- Angular `input label<string> = !` · `input showTrigger = true` · `input closeLabel = 'Dismiss menu'` · `input items<readonly NeuOption[]> = []` · `input disabled = false` · `model open = false` · `output activated<string>`
- React `showTrigger: boolean = true` · `items: readonly import("./foundation").NeuOption[] = []` · `onActivated: ((id: string) => void)` · `label: string = !` · `open: boolean` · `defaultOpen: boolean = false` · `onOpenChange: ((v: boolean) => void)` · `disabled: boolean = false` · `closeLabel: string = 'Dismiss menu'`
- Modelos y salidas `open → defaultOpen, onOpenChange` · `activated → onActivated`
- CSS `--neu-border → border` · `--neu-caption-line → fontSize * 1.125 (18px)` · `--neu-caption-size → fontSize * 0.8125 (13px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-overlay-radius → radius * 4 / 3 (16px)` · `--neu-row-line → fontSize * 1.3125 (21px)` · `--neu-row-size → fontSize * 0.9375 (15px)` · `--neu-surface → surface (#ffffff)` · `--neu-surface-border → surfaceBorder (#e1e6ed)` · `--neu-surface-radius → radius * 4 / 3 (16px)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Estilos enlazados en Angular `bottom = position().bottom` · `height = popupHeight()` · `left = position().left` · `maxHeight = position().height` · `top = position().top` · `width = position().width`
- Lecturas React `border` · `radius` · `surface` · módulos `anchored-layout` · `anchored-overlay` · `collapse` · `control` · `foundation` · `icon` · `menu-options` · `styles` · `tree-icons`
- Dependencias Angular `foundation/anchored-overlay` · `foundation/icons` · `foundation/mobile` · `foundation/native-pressable`
- Eventos y accesibilidad Angular `contentSizeChange` · `layout` · `press` · `requestClose` · `show` · `accessibilityElementsHidden` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessibilityViewIsModal` · `importantForAccessibility` · `keyboardShouldPersistTaps` · `keyboardTop`
- Eventos y accesibilidad React `accessibilityElementsHidden` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessibilityViewIsModal` · `importantForAccessibility` · `keyboardDidHide` · `keyboardDidShow` · `keyboardShouldPersistTaps` · `keyboardWillChangeFrame` · `onActivated` · `onClose` · `onContentSizeChange` · `onLayout` · `onOpenChange` · `onPress` · `onRequestClose` · `onShow`
- Movimiento y gestos Angular `neuPresence` · React `Action` · `Animated.View` · `onPress` · `usePresence`
- Estados y comprobaciones Apertura por botón, elemento inactivo, elección, cierre controlado y sin disparador. Se midió el fundido al abrir y cerrar, con reducción de movimiento en Android.
- Rendimiento Escena 22 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 31.9/33.5 y Angular 32.9/50.2. iOS React 33.0/33.6 y Angular 33.2/34.6. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## context-menu

Escena 22 · [neu-context-menu](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/context-menu/context-menu.ts) · [NeuContextMenu](src/context-menu.tsx) · referencia `3884033`

- El contenedor fijo de la superficie anclada recibe la opacidad. Las medidas pertenecen a la ventana emergente.
- Componentes internos y sus estilos [NeuIconButton](#icon-button)
- Angular `input label<string> = !` · `input items<readonly NeuOption[]> = []` · `input hint = 'Long press for actions'` · `input actionsLabel = 'Actions'` · `input closeLabel = 'Dismiss actions'` · `input disabled = false` · `model open = false` · `output activated<string>` · `output pressed<void>`
- React `hint: string = 'Long press for actions'` · `actionsLabel: string = 'Actions'` · `onPressed: (() => void)` · `children: ReactNode` · `items: readonly import("./foundation").NeuOption[] = []` · `onActivated: ((id: string) => void)` · `label: string = !` · `open: boolean` · `defaultOpen: boolean = false` · `onOpenChange: ((v: boolean) => void)` · `disabled: boolean = false` · `closeLabel: string = 'Dismiss actions'`
- Modelos y salidas `open → defaultOpen, onOpenChange` · `activated → onActivated` · `pressed → onPressed`
- CSS `--neu-caption-line → fontSize * 1.125 (18px)` · `--neu-caption-size → fontSize * 0.8125 (13px)` · `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-overlay-radius → radius * 4 / 3 (16px)` · `--neu-row-line → fontSize * 1.3125 (21px)` · `--neu-row-size → fontSize * 0.9375 (15px)` · `--neu-surface → surface (#ffffff)` · `--neu-surface-border → surfaceBorder (#e1e6ed)` · `--neu-surface-radius → radius * 4 / 3 (16px)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Estilos enlazados en Angular `bottom = position().bottom` · `height = popupHeight()` · `left = position().left` · `maxHeight = position().height` · `top = position().top` · `width = position().width`
- Lecturas React `radius` · `surface` · módulos `anchored-layout` · `anchored-overlay` · `collapse` · `control` · `foundation` · `icon-button` · `menu-options` · `styles` · `tree-icons`
- Dependencias Angular `foundation/anchored-overlay` · `foundation/icons` · `foundation/mobile` · `foundation/native-pressable` · `icon-button/icon-button`
- Eventos y accesibilidad Angular `contentSizeChange` · `layout` · `longPress` · `press` · `pressed` · `requestClose` · `show` · `accessibilityElementsHidden` · `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessibilityViewIsModal` · `importantForAccessibility` · `keyboardShouldPersistTaps` · `keyboardTop`
- Eventos y accesibilidad React `accessibilityElementsHidden` · `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `accessibilityViewIsModal` · `importantForAccessibility` · `keyboardDidHide` · `keyboardDidShow` · `keyboardShouldPersistTaps` · `keyboardWillChangeFrame` · `onActivated` · `onClose` · `onContentSizeChange` · `onLayout` · `onLongPress` · `onOpenChange` · `onPress` · `onPressed` · `onRequestClose` · `onShow`
- Movimiento y gestos Angular `neuPresence` · React `Action` · `Animated.View` · `onPress` · `onPressed` · `usePresence`
- Estados y comprobaciones Pulsación breve, mantenida y botón de acciones, selección y cierre. En Android se observa un píxel en el borde inferior.
- Rendimiento Escena 22 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 31.9/33.5 y Angular 32.9/50.2. iOS React 33.0/33.6 y Angular 33.2/34.6. Muestra compartida, sin aislar el componente.
- Límites 22long Android presenta 2273 píxeles distintos en contornos e iconos. Ver comparación de los tres menús.

## popover

Escena 22 · [neu-popover](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/popover/popover.ts) · [NeuPopover](src/popover.tsx) · referencia `3884033`

- El contenedor fijo de la superficie anclada recibe la opacidad. Las medidas pertenecen a la ventana emergente.
- Componentes internos y sus estilos [NeuButton](#button) · [NeuIconButton](#icon-button)
- Angular `input label<string> = !` · `input title = ''` · `input closeLabel = 'Close information'` · `input dismissLabel = 'Dismiss information'` · `input disabled = false` · `model open = false`
- React `title: string = ''` · `dismissLabel: string = 'Dismiss information'` · `children: ReactNode` · `label: string = !` · `open: boolean` · `defaultOpen: boolean = false` · `onOpenChange: ((v: boolean) => void)` · `disabled: boolean = false` · `closeLabel: string = 'Close information'`
- Modelos y salidas `open → defaultOpen, onOpenChange`
- CSS `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-overlay-radius → radius * 4 / 3 (16px)` · `--neu-surface → surface (#ffffff)` · `--neu-surface-border → surfaceBorder (#e1e6ed)` · `--neu-surface-radius → radius * 4 / 3 (16px)` · `--neu-text → text (#172033)`
- Estilos enlazados en Angular `bottom = position().bottom` · `height = popupHeight()` · `left = position().left` · `maxHeight = position().height` · `top = position().top` · `width = position().width`
- Lecturas React `radius` · `surface` · módulos `anchored-layout` · `anchored-overlay` · `button` · `collapse` · `control` · `foundation` · `icon-button` · `menu-options` · `styles` · `tree-icons`
- Dependencias Angular `button/button` · `foundation/anchored-overlay` · `foundation/icons` · `icon-button/icon-button`
- Eventos y accesibilidad Angular `contentSizeChange` · `layout` · `press` · `pressed` · `requestClose` · `show` · `accessibilityElementsHidden` · `accessibilityLabel` · `accessibilityRole` · `accessibilityViewIsModal` · `importantForAccessibility` · `keyboardShouldPersistTaps` · `keyboardTop`
- Eventos y accesibilidad React `accessibilityElementsHidden` · `accessibilityLabel` · `accessibilityRole` · `accessibilityViewIsModal` · `importantForAccessibility` · `keyboardDidHide` · `keyboardDidShow` · `keyboardShouldPersistTaps` · `keyboardWillChangeFrame` · `onActivated` · `onClose` · `onContentSizeChange` · `onLayout` · `onOpenChange` · `onPress` · `onPressed` · `onRequestClose` · `onShow`
- Movimiento y gestos Angular `neuPresence` · React `Action` · `Animated.View` · `onPress` · `onPressed` · `usePresence`
- Estados y comprobaciones Botón tonal, título y contenido proyectado, cierre por icono y fondo, claro y oscuro.
- Rendimiento Escena 22 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 31.9/33.5 y Angular 32.9/50.2. iOS React 33.0/33.6 y Angular 33.2/34.6. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## select

Escena 23 · [neu-select](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/select/select.ts) · [NeuSelect](src/select.tsx) · referencia `3884033`

- El contenedor fijo de la superficie anclada recibe la opacidad. Las medidas pertenecen a la ventana emergente.
- Componentes internos y sus estilos [NeuListbox](#listbox)
- Angular `model value = ''` · `input label<string> = !` · `input disabled = false` · `input readonly = false` · `input invalid = false` · `input touched = false` · `input hint = ''` · `input required = false` · `input requiredLabel = 'Required'` · `input error = ''` · `output touch<void>` · `input options<readonly NeuOption[]> = []` · `input placeholder = 'Choose'` · `input closeLabel = 'Dismiss options'` · `input multiple = false` · `model values<readonly string[]> = []` · `input searchable = false` · `input searchLabel = 'Search options'` · `input searchPlaceholder = 'Type to filter'` · `input emptyLabel = 'No matching options'`
- React `options: readonly NeuOption[] = []` · `multiple: boolean = false` · `values: readonly string[]` · `defaultValues: readonly string[] = []` · `onValuesChange: ((values: readonly string[]) => void)` · `searchable: boolean = false` · `searchLabel: string = 'Search options'` · `searchPlaceholder: string = 'Type to filter'` · `emptyLabel: string = 'No matching options'` · `itemTemplate: ((ctx: NeuSelectItemContext) => ReactNode)` · `selectedTemplate: ((ctx: NeuSelectSelectedContext) => ReactNode)` · `children: ((ctx: NeuSelectItemContext) => ReactNode)` · `placeholder: string = 'Choose'` · `closeLabel: string = 'Dismiss options'` · `label: string = !` · `value: string` · `defaultValue: string = ''` · `onValueChange: ((text: string) => void)` · `onTouch: (() => void)` · `disabled: boolean` · `readonly: boolean` · `touched: boolean` · `invalid: boolean` · `required: boolean` · `requiredLabel: string = 'Required'` · `error: string` · `hint: string = ''`
- Valores omitidos en React que Angular inicializa explícitamente `disabled = false` · `readonly = false` · `invalid = false` · `touched = false` · `required = false` · `error = ''`
- Modelos y salidas `value → defaultValue, onValueChange` · `values → defaultValues, onValuesChange` · `touch → onTouch`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-border → border (#a5afbf)` · `--neu-control-radius → radius * 5 / 6 (10px)` · `--neu-danger-ink → neuTonePalette(t, "danger").ink (#b3261e)` · `--neu-font-size → fontSize (16px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-overlay-radius → radius * 4 / 3 (16px)` · `--neu-surface → surface (#ffffff)` · `--neu-surface-border → surfaceBorder (#e1e6ed)` · `--neu-surface-radius → radius * 4 / 3 (16px)` · `--neu-text → text (#172033)`
- Estilos enlazados en Angular `bottom = position().bottom` · `height = popupHeight()` · `left = position().left` · `maxHeight = position().height` · `top = position().top` · `width = position().width`
- Lecturas React `fontSize` · `muted` · `radius` · `surface` · módulos `anchored-layout` · `anchored-overlay` · `choice-field` · `collapse` · `control` · `foundation` · `icon` · `listbox` · `options` · `styles` · `text-field` · `tree-icons`
- Dependencias Angular `foundation/anchored-overlay` · `foundation/icons` · `foundation/index` · `foundation/mobile` · `foundation/native-pressable` · `foundation/native-text-input` · `foundation/native-text-sync` · `listbox/listbox`
- Eventos y accesibilidad Angular `changeText` · `contentSizeChange` · `layout` · `neuralValueChange` · `press` · `requestClose` · `selected` · `show` · `accessibilityElementsHidden` · `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessibilityValue` · `accessibilityViewIsModal` · `importantForAccessibility` · `keyboardShouldPersistTaps` · `keyboardTop`
- Eventos y accesibilidad React `accessibilityElementsHidden` · `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessibilityValue` · `accessibilityViewIsModal` · `importantForAccessibility` · `keyboardDidHide` · `keyboardDidShow` · `keyboardShouldPersistTaps` · `keyboardWillChangeFrame` · `onChangeText` · `onClose` · `onContentSizeChange` · `onLayout` · `onOpen` · `onPress` · `onRequestClose` · `onSelected` · `onShow` · `onTouch` · `onValuesChange`
- Movimiento y gestos Angular `neuPresence` · React `Action` · `Animated.View` · `onPress` · `usePresence`
- Estados y comprobaciones Búsqueda con teclado, tildes, selección simple, múltiple y plantilla, reapertura y solo lectura. El teclado predictivo iOS dio una entrada incompleta en un primer recorrido.
- Rendimiento Escena 23 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 30.0/34.8 y Angular 31.6/36.8. iOS React 32.9/34.5 y Angular 32.0/32.7. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## tree-select

Escena 23 · [neu-tree-select](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/tree-select/tree-select.ts) · [NeuTreeSelect](src/tree-select.tsx) · referencia `3884033`

- El contenedor fijo de la superficie anclada recibe la opacidad. Las medidas pertenecen a la ventana emergente.
- Componentes internos y sus estilos [NeuTree](#tree)
- Angular `model value = ''` · `input label<string> = !` · `input disabled = false` · `input readonly = false` · `input invalid = false` · `input touched = false` · `input hint = ''` · `input required = false` · `input requiredLabel = 'Required'` · `input error = ''` · `output touch<void>` · `input nodes<readonly NeuTreeNode[]> = []` · `input leafOnly = true` · `input placeholder = 'Choose item'` · `input closeLabel = 'Dismiss options'` · `input expandLabel = 'Expand'` · `input emptyLabel = 'No items'`
- React `nodes: readonly NeuTreeNode[] = []` · `leafOnly: boolean = true` · `expandLabel: string = 'Expand'` · `emptyLabel: string = 'No items'` · `placeholder: string = 'Choose item'` · `closeLabel: string = 'Dismiss options'` · `label: string = !` · `value: string` · `defaultValue: string = ''` · `onValueChange: ((text: string) => void)` · `onTouch: (() => void)` · `disabled: boolean` · `readonly: boolean` · `touched: boolean` · `invalid: boolean` · `required: boolean` · `requiredLabel: string = 'Required'` · `error: string` · `hint: string = ''`
- Valores omitidos en React que Angular inicializa explícitamente `disabled = false` · `readonly = false` · `invalid = false` · `touched = false` · `required = false` · `error = ''`
- Modelos y salidas `value → defaultValue, onValueChange` · `touch → onTouch`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-border → border (#a5afbf)` · `--neu-control-radius → radius * 5 / 6 (10px)` · `--neu-danger-ink → neuTonePalette(t, "danger").ink (#b3261e)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-overlay-radius → radius * 4 / 3 (16px)` · `--neu-surface → surface (#ffffff)` · `--neu-surface-border → surfaceBorder (#e1e6ed)` · `--neu-surface-radius → radius * 4 / 3 (16px)` · `--neu-text → text (#172033)`
- Estilos enlazados en Angular `bottom = position().bottom` · `height = popupHeight()` · `left = position().left` · `maxHeight = position().height` · `top = position().top` · `width = position().width`
- Lecturas React `muted` · `radius` · `surface` · módulos `anchored-layout` · `anchored-overlay` · `choice-field` · `collapse` · `control` · `icon` · `styles` · `text-field` · `tree` · `tree-icons`
- Dependencias Angular `foundation/anchored-overlay` · `foundation/icons` · `foundation/mobile` · `foundation/native-pressable` · `foundation/tree` · `tree/tree`
- Eventos y accesibilidad Angular `contentSizeChange` · `expandedChange` · `layout` · `press` · `requestClose` · `selected` · `show` · `accessibilityElementsHidden` · `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessibilityValue` · `accessibilityViewIsModal` · `importantForAccessibility` · `keyboardShouldPersistTaps` · `keyboardTop`
- Eventos y accesibilidad React `accessibilityElementsHidden` · `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessibilityValue` · `accessibilityViewIsModal` · `importantForAccessibility` · `keyboardDidHide` · `keyboardDidShow` · `keyboardShouldPersistTaps` · `keyboardWillChangeFrame` · `onClose` · `onContentSizeChange` · `onExpandedChange` · `onLayout` · `onOpen` · `onPress` · `onRequestClose` · `onSelected` · `onShow`
- Movimiento y gestos Angular `neuPresence` · React `Action` · `Animated.View` · `onPress` · `usePresence`
- Estados y comprobaciones Rama expandida, hoja inactiva, selección y devolución del valor. El cambio de tamaño se contrastó también con la corrección de Angular. En Android hay diferencias de un píxel.
- Rendimiento Escena 23 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 30.0/34.8 y Angular 31.6/36.8. iOS React 32.9/34.5 y Angular 32.0/32.7. Muestra compartida, sin aislar el componente.
- Límites 23tree Android presenta 4889 píxeles distintos. El límite inferior de filas puede variar un píxel.

## cascade-select

Escena 23 · [neu-cascade-select](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/cascade-select/cascade-select.ts) · [NeuCascadeSelect](src/cascade-select.tsx) · referencia `3884033`

- El contenedor fijo de la superficie anclada recibe la opacidad. Las medidas pertenecen a la ventana emergente.
- Angular `model value = ''` · `input label<string> = !` · `input disabled = false` · `input readonly = false` · `input invalid = false` · `input touched = false` · `input hint = ''` · `input required = false` · `input requiredLabel = 'Required'` · `input error = ''` · `output touch<void>` · `input nodes<readonly NeuTreeNode[]> = []` · `input backLabel = 'Back'` · `input placeholder = 'Choose item'` · `input closeLabel = 'Dismiss options'` · `input rootLabel = 'All categories'`
- React `nodes: readonly NeuTreeNode[] = []` · `backLabel: string = 'Back'` · `rootLabel: string = 'All categories'` · `placeholder: string = 'Choose item'` · `closeLabel: string = 'Dismiss options'` · `label: string = !` · `value: string` · `defaultValue: string = ''` · `onValueChange: ((text: string) => void)` · `onTouch: (() => void)` · `disabled: boolean` · `readonly: boolean` · `touched: boolean` · `invalid: boolean` · `required: boolean` · `requiredLabel: string = 'Required'` · `error: string` · `hint: string = ''`
- Valores omitidos en React que Angular inicializa explícitamente `disabled = false` · `readonly = false` · `invalid = false` · `touched = false` · `required = false` · `error = ''`
- Modelos y salidas `value → defaultValue, onValueChange` · `touch → onTouch`
- CSS `--neu-border → border (#a5afbf)` · `--neu-caption-line → fontSize * 1.125 (18px)` · `--neu-caption-size → fontSize * 0.8125 (13px)` · `--neu-control-radius → radius * 5 / 6 (10px)` · `--neu-danger-ink → neuTonePalette(t, "danger").ink (#b3261e)` · `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-overlay-radius → radius * 4 / 3 (16px)` · `--neu-row-line → fontSize * 1.3125 (21px)` · `--neu-row-size → fontSize * 0.9375 (15px)` · `--neu-surface → surface (#ffffff)` · `--neu-surface-border → surfaceBorder (#e1e6ed)` · `--neu-surface-radius → radius * 4 / 3 (16px)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Estilos enlazados en Angular `bottom = position().bottom` · `height = popupHeight()` · `left = position().left` · `maxHeight = position().height` · `top = position().top` · `width = position().width`
- Lecturas React `muted` · `radius` · `surface` · `text` · módulos `anchored-layout` · `anchored-overlay` · `choice-field` · `collapse` · `control` · `foundation` · `icon` · `styles` · `text-field` · `tree` · `tree-icons`
- Dependencias Angular `foundation/anchored-overlay` · `foundation/icons` · `foundation/mobile` · `foundation/native-pressable` · `foundation/tree`
- Eventos y accesibilidad Angular `contentSizeChange` · `layout` · `press` · `requestClose` · `show` · `accessibilityElementsHidden` · `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessibilityValue` · `accessibilityViewIsModal` · `importantForAccessibility` · `keyboardShouldPersistTaps` · `keyboardTop`
- Eventos y accesibilidad React `accessibilityElementsHidden` · `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessibilityValue` · `accessibilityViewIsModal` · `importantForAccessibility` · `keyboardDidHide` · `keyboardDidShow` · `keyboardShouldPersistTaps` · `keyboardWillChangeFrame` · `onClose` · `onContentSizeChange` · `onLayout` · `onOpen` · `onPress` · `onRequestClose` · `onShow`
- Movimiento y gestos Angular `neuPresence` · React `Action` · `Animated.View` · `onPress` · `usePresence`
- Estados y comprobaciones Navegación por nivel, retroceso, hoja desactivada, ruta y selección. En Android difiere un píxel en algunos límites.
- Rendimiento Escena 23 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 30.0/34.8 y Angular 31.6/36.8. iOS React 32.9/34.5 y Angular 32.0/32.7. Muestra compartida, sin aislar el componente.
- Límites 23path Android presenta 3141 píxeles distintos. El límite inferior de filas puede variar un píxel.

## modal

Escena 24 · [neu-modal](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/modal/modal.ts) · [NeuModal](src/modal.tsx) · referencia `3884033`

- Angular `model open = false` · `input title<string> = !` · `input dismissible = true` · `input showCloseButton = true` · `input closeLabel = 'Close'` · `output closed<'native' &#124; 'action' &#124; 'backdrop'>` · `output opened<void>` · `output dismissed<void>`
- React `children: ReactNode` · `header: ReactNode` · `footer: ReactNode` · `showCloseButton: boolean = true` · `dismissible: boolean = true` · `onClosed: ((reason: NeuModalCloseReason) => void)` · `title: string = !` · `closeLabel: string = 'Close'` · `onOpened: (() => void)` · `onDismissed: (() => void)` · `open: boolean` · `defaultOpen: boolean = false` · `onOpenChange: ((open: boolean) => void)`
- Modelos y salidas `open → defaultOpen, onOpenChange` · `closed → onClosed` · `opened → onOpened` · `dismissed → onDismissed`
- CSS `--neu-dialog-radius → radius * 2 (24px)` · `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-surface → surface (#ffffff)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Lecturas React `radius` · `surface` · módulos `collapse` · `control` · `presentation` · `styles`
- Dependencias Angular `foundation/motion` · `foundation/native-pressable`
- Eventos y accesibilidad Angular `dismiss` · `press` · `requestClose` · `show` · `accessibilityElementsHidden` · `accessibilityLabel` · `accessibilityRole` · `accessibilityViewIsModal` · `importantForAccessibility` · `keyboardShouldPersistTaps`
- Eventos y accesibilidad React `accessibilityElementsHidden` · `accessibilityLabel` · `accessibilityRole` · `accessibilityViewIsModal` · `importantForAccessibility` · `keyboardShouldPersistTaps` · `onClose` · `onClosed` · `onDismiss` · `onDismissed` · `onOpenChange` · `onOpened` · `onPress` · `onRequestClose` · `onShow`
- Movimiento y gestos Angular `neuPresence` · React `Action` · `Animated.Value` · `Animated.View` · `Animated.createAnimatedComponent` · `onPress` · `usePresence`
- Estados y comprobaciones Título, cabecera y pie personalizados, cierre nativo o por acción, contenido no descartable. En iOS se editó Alias y se cerró con el teclado activo. Se midió el fundido en ambas plataformas.
- Rendimiento Escena 24 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 33.2/34.9 y Angular 33.5/36.6. iOS React 33.6/34.3 y Angular 33.0/33.3. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## confirm-dialog

Escena 24 · [neu-confirm-dialog](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/confirm-dialog/confirm-dialog.ts) · [NeuConfirmDialog](src/confirm-dialog.tsx) · referencia `3884033`

- Componentes internos y sus estilos [NeuButton](#button) · [NeuModal](#modal)
- Angular `model open = false` · `input title<string> = !` · `input message<string> = !` · `input confirmLabel = 'Confirm'` · `input cancelLabel = 'Cancel'` · `input intent<'default' &#124; 'danger'> = 'default'` · `input busy = false` · `input showCloseButton = true` · `input closeLabel = 'Close'` · `input closeOnConfirm = true` · `output confirmed<void>` · `output cancelled<void>` · `output opened<void>` · `output dismissed<void>`
- React `message: string = !` · `confirmLabel: string = 'Confirm'` · `cancelLabel: string = 'Cancel'` · `intent: "danger" &#124; "default" = 'default'` · `busy: boolean = false` · `showCloseButton: boolean = true` · `closeOnConfirm: boolean = true` · `onConfirmed: (() => void)` · `onCancelled: (() => void)` · `title: string = !` · `closeLabel: string = 'Close'` · `onOpened: (() => void)` · `onDismissed: (() => void)` · `open: boolean` · `defaultOpen: boolean = false` · `onOpenChange: ((open: boolean) => void)`
- Modelos y salidas `open → defaultOpen, onOpenChange` · `confirmed → onConfirmed` · `cancelled → onCancelled` · `opened → onOpened` · `dismissed → onDismissed`
- CSS `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-muted → muted (#596477)` · `--neu-text → text (#172033)`
- Lecturas React `muted` · módulos `button` · `collapse` · `control` · `modal` · `presentation` · `styles`
- Dependencias Angular `button/button` · `modal/modal` · `modal/modal-templates`
- Eventos y accesibilidad Angular `closed` · `dismissed` · `opened` · `pressed`
- Eventos y accesibilidad React `accessibilityElementsHidden` · `importantForAccessibility` · `onCancelled` · `onClose` · `onClosed` · `onConfirmed` · `onDismiss` · `onDismissed` · `onOpenChange` · `onOpened` · `onPressed` · `onRequestClose` · `onShow`
- Movimiento y gestos Angular — · React `Animated.Value` · `Animated.createAnimatedComponent` · `onPressed` · `usePresence`
- Estados y comprobaciones Intención danger, confirmación y cancelación, modo ocupado y confirmación sin cierre automático. En Android varía el último píxel del borde inferior.
- Rendimiento Escena 24 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 33.2/34.9 y Angular 33.5/36.6. iOS React 33.6/34.3 y Angular 33.0/33.3. Muestra compartida, sin aislar el componente.
- Límites El límite inferior del diálogo difiere en un píxel en Android.

## bottom-sheet

Escena 25 · [neu-bottom-sheet](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/bottom-sheet/bottom-sheet.ts) · [NeuBottomSheet](src/bottom-sheet.tsx) · referencia `3884033`

- Angular `model open = false` · `input title<string> = !` · `input dismissible = true` · `input closeLabel = 'Close'` · `input height<NeuBottomSheetHeight> = 'auto'` · `output closed<void>` · `output opened<void>` · `output dismissed<void>`
- React `height: NeuBottomSheetHeight = 'auto'` · `children: ReactNode` · `dismissible: boolean = true` · `onClosed: (() => void)` · `title: string = !` · `closeLabel: string = 'Close'` · `onOpened: (() => void)` · `onDismissed: (() => void)` · `open: boolean` · `defaultOpen: boolean = false` · `onOpenChange: ((open: boolean) => void)`
- Modelos y salidas `open → defaultOpen, onOpenChange` · `closed → onClosed` · `opened → onOpened` · `dismissed → onDismissed`
- CSS `--neu-border → border (#c6cede)` · `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-surface → surface (#ffffff)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Estilos enlazados en Angular `height = panelHeight()` · `maxHeight = panelHeight() ? '100%' : '85%'`
- Lecturas React `border` · `surface` · módulos `collapse` · `control` · `presentation` · `styles`
- Dependencias Angular `foundation/motion` · `foundation/native-pressable`
- Eventos y accesibilidad Angular `dismiss` · `press` · `requestClose` · `show` · `touchEnd` · `touchStart` · `accessibilityElementsHidden` · `accessibilityLabel` · `accessibilityRole` · `accessibilityViewIsModal` · `accessible` · `focusable` · `importantForAccessibility` · `keyboardShouldPersistTaps`
- Eventos y accesibilidad React `accessibilityElementsHidden` · `accessibilityLabel` · `accessibilityRole` · `accessibilityViewIsModal` · `accessible` · `focusable` · `importantForAccessibility` · `keyboardShouldPersistTaps` · `onClose` · `onClosed` · `onDismiss` · `onDismissed` · `onOpenChange` · `onOpened` · `onPress` · `onRequestClose` · `onShow` · `onTouchCancel` · `onTouchEnd` · `onTouchStart`
- Movimiento y gestos Angular `neuPresence` · `touchEnd` · `touchStart` · React `Action` · `Animated.Value` · `Animated.createAnimatedComponent` · `onPress` · `onTouchCancel` · `onTouchEnd` · `onTouchStart` · `usePresence`
- Estados y comprobaciones Alturas auto y md en dispositivos virtuales. Todas las alturas, umbral estricto de 80 puntos y cancelación del gesto en pruebas unitarias. Deslizamiento real de cabecera y botón de cierre.
- Rendimiento Escena 25 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 34.0/34.7 y Angular 33.0/34.4. iOS React 33.2/34.8 y Angular 33.3/34.8. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## sidebar

Escena 25 · [neu-sidebar](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/sidebar/sidebar.ts) · [NeuSidebar](src/sidebar.tsx) · referencia `3884033`

- Angular `model open = false` · `input title<string> = !` · `input items<readonly NeuOption[]> = []` · `model value = ''` · `input disabled = false` · `input fullWidth = false` · `input closeLabel = 'Close navigation'` · `output navigate<string>` · `output opened<void>` · `output dismissed<void>`
- React `items: readonly NeuOption[] = []` · `value: string` · `defaultValue: string = ''` · `onValueChange: ((value: string) => void)` · `disabled: boolean = false` · `fullWidth: boolean = false` · `onNavigate: ((id: string) => void)` · `children: ReactNode` · `title: string = !` · `closeLabel: string = 'Close navigation'` · `onOpened: (() => void)` · `onDismissed: (() => void)` · `open: boolean` · `defaultOpen: boolean = false` · `onOpenChange: ((open: boolean) => void)`
- Modelos y salidas `open → defaultOpen, onOpenChange` · `value → defaultValue, onValueChange` · `navigate → onNavigate` · `opened → onOpened` · `dismissed → onDismissed`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-accent-ink → neuTonePalette(t, "brand").ink (#3155d9)` · `--neu-border → border (#c6cede)` · `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-surface → surface (#ffffff)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Lecturas React `border` · `surface` · módulos `collapse` · `control` · `foundation` · `presentation` · `styles`
- Dependencias Angular `foundation/mobile` · `foundation/motion` · `foundation/native-pressable`
- Eventos y accesibilidad Angular `dismiss` · `layout` · `press` · `requestClose` · `show` · `accessibilityElementsHidden` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessibilityViewIsModal` · `accessible` · `focusable` · `importantForAccessibility` · `keyboardShouldPersistTaps`
- Eventos y accesibilidad React `accessibilityElementsHidden` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessibilityViewIsModal` · `accessible` · `focusable` · `importantForAccessibility` · `keyboardShouldPersistTaps` · `onClose` · `onDismiss` · `onDismissed` · `onLayout` · `onNavigate` · `onOpenChange` · `onOpened` · `onPress` · `onRequestClose` · `onShow` · `onValueChange`
- Movimiento y gestos Angular `neuPresence` · React `Action` · `Animated.Value` · `Animated.View` · `Animated.createAnimatedComponent` · `onPress` · `usePresence`
- Estados y comprobaciones Medición inicial, panel al 86 % y ancho completo, opción desactivada, cambio de destino y cierre. En Android los límites inferiores de tres filas varían un píxel.
- Rendimiento Escena 25 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 34.0/34.7 y Angular 33.0/34.4. iOS React 33.2/34.8 y Angular 33.3/34.8. Muestra compartida, sin aislar el componente.
- Límites El límite inferior de las filas difiere en un píxel en Android.

## speed-dial

Escena 26 · [neu-speed-dial](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/speed-dial/speed-dial.ts) · [NeuSpeedDial](src/speed-dial.tsx) · referencia `3884033`

- Angular `input label = 'Quick actions'` · `input actions<readonly NeuSpeedDialAction[]> = []` · `model open = false` · `input disabled = false` · `output activated<string>`
- React `label: string = 'Quick actions'` · `actions: readonly NeuSpeedDialAction[] = []` · `disabled: boolean = false` · `onActivated: ((id: string) => void)` · `open: boolean` · `defaultOpen: boolean = false` · `onOpenChange: ((open: boolean) => void)`
- Modelos y salidas `open → defaultOpen, onOpenChange` · `activated → onActivated`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-on-accent → onAccent (#ffffff)` · `--neu-surface → surface (#ffffff)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Lecturas React `accent` · `onAccent` · `surface` · `text` · módulos `collapse` · `control` · `foundation` · `icon` · `presentation` · `styles`
- Dependencias Angular `foundation/index` · `foundation/mobile` · `foundation/motion` · `foundation/native-pressable`
- Eventos y accesibilidad Angular `press` · `accessibilityElementsHidden` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessible` · `focusable` · `importantForAccessibility`
- Eventos y accesibilidad React `accessibilityElementsHidden` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessible` · `focusable` · `importantForAccessibility` · `onAccent` · `onActivated` · `onClose` · `onDismiss` · `onDismissed` · `onOpenChange` · `onOpened` · `onPress` · `onRequestClose` · `onShow`
- Movimiento y gestos Angular `neuPresence` · React `Action` · `Animated.Value` · `Animated.View` · `Animated.createAnimatedComponent` · `onPress` · `usePresence`
- Estados y comprobaciones Expansión, rotación, selección y exclusión del foco al cerrar. En iOS hay diferencias pequeñas de composición del rótulo desactivado.
- Rendimiento Escena 26 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 33.5/34.8 y Angular 32.2/44.7. iOS React 33.6/34.9 y Angular 32.1/33.5. Muestra compartida, sin aislar el componente.
- Límites 26dial iOS muestra 623 píxeles con diferencias de hasta diez niveles por canal en la etiqueta inactiva.

## toast

Escena 26 · [neu-toast](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/toast/toast.ts) · [NeuToast](src/toast.tsx) · referencia `3884033`

- Angular `model open = false` · `input message<string> = !` · `input duration = 0` · `input closeLabel = 'Dismiss'` · `input actionLabel = ''` · `input tone<NeuTone> = 'neutral'` · `output action<void>` · `output dismissed<void>`
- React `message: string = !` · `duration: number = 0` · `closeLabel: string = 'Dismiss'` · `actionLabel: string = ''` · `tone: NeuTone = 'neutral'` · `onAction: (() => void)` · `onDismissed: (() => void)` · `open: boolean` · `defaultOpen: boolean = false` · `onOpenChange: ((open: boolean) => void)`
- Modelos y salidas `open → defaultOpen, onOpenChange` · `action → onAction` · `dismissed → onDismissed`
- CSS `--neu-radius → radius` · `--neu-surface → surface` · `--neu-text → text` · `--neu-tonal → tonal (#e9edfc)`
- Estilos enlazados en Angular `backgroundColor = palette().color` · `color = palette().onColor`
- Lecturas React `radius` · módulos `collapse` · `control` · `foundation` · `icon` · `presentation` · `styles` · `tree-icons`
- Dependencias Angular `foundation/icons` · `foundation/index` · `foundation/motion` · `foundation/native-pressable` · `foundation/tone`
- Eventos y accesibilidad Angular `press` · `accessibilityElementsHidden` · `accessibilityLabel` · `accessibilityRole` · `importantForAccessibility`
- Eventos y accesibilidad React `accessibilityElementsHidden` · `accessibilityLabel` · `accessibilityRole` · `importantForAccessibility` · `onAction` · `onClose` · `onColor` · `onDismiss` · `onDismissed` · `onOpenChange` · `onOpened` · `onPress` · `onRequestClose` · `onShow`
- Movimiento y gestos Angular `neuPresence` · React `Action` · `Animated.Value` · `Animated.View` · `Animated.createAnimatedComponent` · `onPress` · `usePresence`
- Estados y comprobaciones Aviso neutral y success, cierre manual, acción y descarte. Se probó la sustitución del temporizador con reloj simulado.
- Rendimiento Escena 26 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 33.5/34.8 y Angular 32.2/44.7. iOS React 33.6/34.9 y Angular 32.1/33.5. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## calendar

Escena 27 · [neu-calendar](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/calendar/calendar.ts) · [NeuCalendar](src/calendar.tsx) · referencia `3884033`

- Componentes internos y sus estilos [NeuButton](#button) · [NeuIconButton](#icon-button)
- Angular `input label = 'Calendar'` · `model value = ''` · `model month = todayISO().slice(0, 7)` · `input locale = 'en'` · `input firstDay = 1` · `input min = ''` · `input max = ''` · `input disabled = false` · `input readonly = false` · `input previousLabel = 'Previous month'` · `input nextLabel = 'Next month'` · `input previousYearLabel = 'Previous year'` · `input nextYearLabel = 'Next year'` · `input previousYearsLabel = 'Previous 12 years'` · `input nextYearsLabel = 'Next 12 years'` · `input events<readonly NeuCalendarEvent[]> = []` · `input showAgenda = true` · `input editable = false` · `input agendaLabel = 'Agenda'` · `input emptyAgendaLabel = 'No events on this day'` · `input hasEventsLabel = 'Day with events'` · `input addEventLabel = 'Add event'` · `input editEventLabel = 'Edit'` · `input deleteEventLabel = 'Delete'` · `output eventCreateRequested<string>` · `output eventEditRequested<NeuCalendarEvent>` · `output eventDeleteRequested<NeuCalendarEvent>` · `output touch<void>`
- React `label: string = 'Calendar'` · `value: string` · `defaultValue: string = ''` · `onValueChange: ((date: string) => void)` · `month: string` · `defaultMonth: string = todayISO().slice(0, 7)` · `onMonthChange: ((month: string) => void)` · `firstDay: number = 1` · `disabled: boolean = false` · `readonly: boolean = false` · `events: readonly NeuCalendarEvent[] = noEvents` · `showAgenda: boolean = true` · `editable: boolean = false` · `agendaLabel: string = 'Agenda'` · `emptyAgendaLabel: string = 'No events on this day'` · `hasEventsLabel: string = 'Day with events'` · `addEventLabel: string = 'Add event'` · `editEventLabel: string = 'Edit'` · `deleteEventLabel: string = 'Delete'` · `onEventCreateRequested: ((date: string) => void)` · `onEventEditRequested: ((event: NeuCalendarEvent) => void)` · `onEventDeleteRequested: ((event: NeuCalendarEvent) => void)` · `onTouch: (() => void)` · `min: string = ''` · `max: string = ''` · `locale: string = 'en'` · `previousLabel: string = 'Previous month'` · `nextLabel: string = 'Next month'` · `previousYearLabel: string = 'Previous year'` · `nextYearLabel: string = 'Next year'` · `previousYearsLabel: string = 'Previous 12 years'` · `nextYearsLabel: string = 'Next 12 years'`
- Modelos y salidas `value → defaultValue, onValueChange` · `month → defaultMonth, onMonthChange` · `eventCreateRequested → onEventCreateRequested` · `eventEditRequested → onEventEditRequested` · `eventDeleteRequested → onEventDeleteRequested` · `touch → onTouch`
- CSS `--neu-accent → accent (#006ee6, #3155d9)` · `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-on-accent → onAccent (#ffffff)` · `--neu-row-line → fontSize * 1.3125 (21px)` · `--neu-row-size → fontSize * 0.9375 (15px)` · `--neu-surface-border → surfaceBorder (#e1e6ed)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Lecturas React `accent` · `onAccent` · `surfaceBorder` · módulos `button` · `calendar-dates` · `control` · `foundation` · `icon-button` · `styles` · `tree-icons`
- Dependencias Angular `button/button` · `foundation/calendar` · `foundation/icons` · `foundation/mobile` · `foundation/native-pressable` · `icon-button/icon-button`
- Eventos y accesibilidad Angular `press` · `pressed` · `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessible`
- Eventos y accesibilidad React `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessible` · `onAccent` · `onEventCreateRequested` · `onEventDeleteRequested` · `onEventEditRequested` · `onMonthChange` · `onPress` · `onPressed` · `onTouch` · `onValueChange`
- Movimiento y gestos Angular — · React `Action` · `onPress` · `onPressed`
- Estados y comprobaciones Febrero bisiesto y días adyacentes, años y meses, límites, agenda y alta/edición/baja sin mutar eventos. Prueba de 42 claves únicas en los extremos del año ISO.
- Rendimiento Escena 27 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 33.2/35.8 y Angular 35.5/55.3. iOS React 33.1/34.1 y Angular 33.9/36.5. Muestra compartida, sin aislar el componente.
- Límites Al aparecer dentro de DateInput en Android, siete celdas deshabilitadas difieren en un píxel de altura.

## date-input

Escena 28 · [neu-date-input](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/date-input/date-input.ts) · [NeuDateInput](src/date-input.tsx) · referencia `3884033`

- Componentes internos y sus estilos [NeuBottomSheet](#bottom-sheet) · [NeuCalendar](#calendar)
- Angular `model value = ''` · `input label<string> = !` · `input disabled = false` · `input readonly = false` · `input invalid = false` · `input touched = false` · `input hint = ''` · `input required = false` · `input requiredLabel = 'Required'` · `input error = ''` · `output touch<void>` · `input min = ''` · `input max = ''` · `input locale = 'en'` · `input placeholder = 'Choose date'` · `input closeLabel = 'Close'` · `input previousLabel = 'Previous month'` · `input nextLabel = 'Next month'` · `input previousYearLabel = 'Previous year'` · `input nextYearLabel = 'Next year'` · `input previousYearsLabel = 'Previous 12 years'` · `input nextYearsLabel = 'Next 12 years'`
- React `placeholder: string = 'Choose date'` · `closeLabel: string = 'Close'` · `label: string = !` · `value: string` · `defaultValue: string = ''` · `onValueChange: ((text: string) => void)` · `onTouch: (() => void)` · `disabled: boolean` · `readonly: boolean` · `touched: boolean` · `invalid: boolean` · `required: boolean` · `requiredLabel: string = 'Required'` · `error: string` · `hint: string = ''` · `min: string = ''` · `max: string = ''` · `locale: string = 'en'` · `previousLabel: string = 'Previous month'` · `nextLabel: string = 'Next month'` · `previousYearLabel: string = 'Previous year'` · `nextYearLabel: string = 'Next year'` · `previousYearsLabel: string = 'Previous 12 years'` · `nextYearsLabel: string = 'Next 12 years'`
- Valores omitidos en React que Angular inicializa explícitamente `disabled = false` · `readonly = false` · `invalid = false` · `touched = false` · `required = false` · `error = ''`
- Modelos y salidas `value → defaultValue, onValueChange` · `touch → onTouch`
- CSS `--neu-border → border (#a5afbf)` · `--neu-control-radius → radius * 5 / 6 (10px)` · `--neu-danger-ink → neuTonePalette(t, "danger").ink (#b3261e)` · `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-surface → surface (#ffffff)` · `--neu-text → text (#172033)`
- Lecturas React — · módulos `bottom-sheet` · `calendar` · `calendar-dates` · `control` · `text-field`
- Dependencias Angular `bottom-sheet/bottom-sheet` · `calendar/calendar` · `foundation/calendar` · `foundation/mobile` · `foundation/native-pressable`
- Eventos y accesibilidad Angular `press` · `valueChange` · `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessibilityValue`
- Eventos y accesibilidad React `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `accessibilityValue` · `onOpenChange` · `onPress` · `onValueChange`
- Movimiento y gestos Angular — · React `Action` · `onPress`
- Estados y comprobaciones Fecha vacía, teclado de selección por hoja inferior, cambio al 29 de febrero, límites, eventos de valor y toque, solo lectura y formato de respaldo. Se midió el fundido de la hoja.
- Rendimiento Escena 28 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 31.9/34.1 y Angular 34.1/36.1. iOS React 33.3/34.5 y Angular 34.0/38.3. Muestra compartida, sin aislar el componente.
- Límites 28sheet Android muestra 122 píxeles distintos en el tirador. En siete celdas del calendario el límite inferior difiere en un píxel.

## scheduler

Escena 28 · [neu-scheduler](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/scheduler/scheduler.ts) · [NeuScheduler](src/scheduler.tsx) · referencia `3884033`

- Angular `model date = todayISO()` · `input events<readonly NeuSchedulerEvent[]> = !` · `input locale = 'en'` · `input firstDay<0 &#124; 1> = 1` · `input view<'auto' &#124; 'day' &#124; 'week'> = 'auto'` · `model selection = ''` · `output selected<NeuSchedulerEvent>` · `input previousLabel = 'Previous week'` · `input nextLabel = 'Next week'` · `input emptyLabel = 'No events'`
- React `date: string` · `defaultDate: string = todayISO()` · `onDateChange: ((date: string) => void)` · `events: readonly NeuSchedulerEvent[] = !` · `locale: string = 'en'` · `firstDay: 0 &#124; 1 = 1` · `view: "auto" &#124; "day" &#124; "week" = 'auto'` · `selection: string` · `defaultSelection: string = ''` · `onSelectionChange: ((id: string) => void)` · `onSelected: ((event: NeuSchedulerEvent) => void)` · `previousLabel: string = 'Previous week'` · `nextLabel: string = 'Next week'` · `emptyLabel: string = 'No events'`
- Modelos y salidas `date → defaultDate, onDateChange` · `selection → defaultSelection, onSelectionChange` · `selected → onSelected`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-on-accent → onAccent (#fff, #ffffff)` · `--neu-surface → surface (#fff)` · `--neu-surface-border → surfaceBorder (#e1e6ed)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Estilos enlazados en Angular `width = dayWidth()`
- Lecturas React `onAccent` · `surface` · módulos `calendar-dates` · `control` · `scheduler-dates` · `styles`
- Dependencias Angular `foundation/calendar` · `foundation/native-pressable`
- Eventos y accesibilidad Angular `layout` · `press` · `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState`
- Eventos y accesibilidad React `accessibilityHint` · `accessibilityLabel` · `accessibilityRole` · `accessibilityState` · `onAccent` · `onDateChange` · `onLayout` · `onPress` · `onSelected` · `onSelectionChange`
- Movimiento y gestos Angular — · React `Action` · `onPress`
- Estados y comprobaciones Orden cronológico y eventos inválidos, cambio de semana, selección, vaciado de agenda. Pruebas unitarias en 319 y 700 puntos y límites 0001 y 9999.
- Rendimiento Escena 28 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 31.9/34.1 y Angular 34.1/36.1. iOS React 33.3/34.5 y Angular 34.0/38.3. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## carousel

Escena 29 · [neu-carousel](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/carousel/carousel.ts) · [NeuCarousel](src/carousel.tsx) · referencia `3884033`

- Componentes internos y sus estilos [NeuIconButton](#icon-button) · [NeuImageViewer](#image-viewer)
- Angular `input items<readonly NeuImageItem[]> = []` · `model index = 0` · `model open = false` · `input preview = true` · `input viewerLabels<NeuImageViewerLabels> = {}` · `input loop = false` · `input autoplay = false` · `input autoplayInterval = 4000` · `input pauseLabel = 'Pause slideshow'` · `input playLabel = 'Play slideshow'` · `input previousLabel = 'Previous image'` · `input nextLabel = 'Next image'` · `input emptyLabel = 'No images'`
- React `preview: boolean = true` · `viewerLabels: NeuImageViewerLabels = {}` · `loop: boolean = false` · `autoplay: boolean = false` · `autoplayInterval: number = 4000` · `pauseLabel: string = 'Pause slideshow'` · `playLabel: string = 'Play slideshow'` · `previousLabel: string = 'Previous image'` · `nextLabel: string = 'Next image'` · `emptyLabel: string = 'No images'` · `items: readonly import("./media").NeuImageItem[] = []` · `index: number` · `defaultIndex: number = 0` · `onIndexChange: ((index: number) => void)` · `open: boolean` · `defaultOpen: boolean = false` · `onOpenChange: ((open: boolean) => void)`
- Modelos y salidas `index → defaultIndex, onIndexChange` · `open → defaultOpen, onOpenChange`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-caption-line → fontSize * 1.125 (18px)` · `--neu-caption-size → fontSize * 0.8125 (13px)` · `--neu-danger-ink → neuTonePalette(t, "danger").ink (#b3261e)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-radius → radius (12px)` · `--neu-surface → surface (#ffffff)` · `--neu-surface-radius → radius * 4 / 3 (16px)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Lecturas React `duration` · `radius` · módulos `collapse` · `control` · `foundation` · `icon-button` · `image-viewer` · `media` · `media-icons` · `numbers` · `presentation` · `styles` · `theme` · `tree-icons`
- Dependencias Angular `foundation/icons` · `foundation/mobile` · `foundation/motion` · `foundation/native-pressable` · `icon-button/icon-button` · `image-viewer/image-viewer`
- Eventos y accesibilidad Angular `error` · `load` · `press` · `pressed` · `touchCancel` · `touchEnd` · `touchStart` · `accessibilityElementsHidden` · `accessibilityLabel` · `accessibilityRole` · `accessible` · `importantForAccessibility`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `accessible` · `onError` · `onIndexChange` · `onLoad` · `onOpenChange` · `onPress` · `onPressed` · `onTouchCancel` · `onTouchEnd` · `onTouchStart`
- Movimiento y gestos Angular `neuCrossfade` · `reduceMotion` · `touchCancel` · `touchEnd` · `touchStart` · `touching` · React `Action` · `Animated.Image` · `Animated.Value` · `Animated.timing` · `Easing.cubic` · `Easing.inOut` · `onPress` · `onPressed` · `onTouchCancel` · `onTouchEnd` · `onTouchStart` · `useCrossfade` · `useReducedMotion`
- Estados y comprobaciones Escena 29. Pausa, cambio por arrastre, toque para abrir y cambio de índice desde el visor. Umbrales, cancelación, bucle, reproducción automática, carga tardía y movimiento reducido con reloj controlado.
- Rendimiento Escena 29 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 30.8/32.1 y Angular 43.1/52.2. iOS React 32.6/35.3 y Angular 40.1/60.8. Muestra compartida, sin aislar el componente.
- Límites La sonda temporal registra muestras de color y no puede detectar movimientos más breves que el intervalo de captura.

## image-viewer

Escena 29 · [neu-image-viewer](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/image-viewer/image-viewer.ts) · [NeuImageViewer](src/image-viewer.tsx) · referencia `3884033`

- Componentes internos y sus estilos [NeuIconButton](#icon-button)
- Angular `model open = false` · `input items<readonly NeuImageItem[]> = []` · `model index = 0` · `input label = 'Image viewer'` · `input closeLabel = 'Close viewer'` · `input previousLabel = 'Previous image'` · `input nextLabel = 'Next image'` · `input zoomLabel = 'Zoom in'` · `input zoomOutLabel = 'Zoom out'` · `input errorLabel = 'Image could not be loaded'` · `output closed<void>` · `output opened<void>` · `output dismissed<void>`
- React `onClosed: (() => void)` · `onOpened: (() => void)` · `onDismissed: (() => void)` · `label: string = 'Image viewer'` · `closeLabel: string = 'Close viewer'` · `previousLabel: string = 'Previous image'` · `nextLabel: string = 'Next image'` · `zoomLabel: string = 'Zoom in'` · `zoomOutLabel: string = 'Zoom out'` · `errorLabel: string = 'Image could not be loaded'` · `items: readonly NeuImageItem[] = []` · `index: number` · `defaultIndex: number = 0` · `onIndexChange: ((index: number) => void)` · `open: boolean` · `defaultOpen: boolean = false` · `onOpenChange: ((open: boolean) => void)`
- Modelos y salidas `open → defaultOpen, onOpenChange` · `index → defaultIndex, onIndexChange` · `closed → onClosed` · `opened → onOpened` · `dismissed → onDismissed`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-caption-line → fontSize * 1.125 (18px)` · `--neu-caption-size → fontSize * 0.8125 (13px)` · `--neu-danger-ink → neuTonePalette(t, "danger").ink (#b3261e)` · `--neu-heading-line → fontSize * 1.5 (24px)` · `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-surface → surface (#ffffff)` · `--neu-surface-radius → radius * 4 / 3 (16px)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Lecturas React `canvas` · `duration` · `fontSize` · `mediaBarStyle` · `mediaCanvas` · `mediaText` · `surface` · `text` · módulos `collapse` · `control` · `foundation` · `icon-button` · `media` · `media-icons` · `numbers` · `presentation` · `styles` · `theme` · `tree-icons`
- Dependencias Angular `foundation/icons` · `foundation/index` · `foundation/mobile` · `foundation/motion` · `icon-button/icon-button` · `theme/theme`
- Eventos y accesibilidad Angular `dismiss` · `error` · `load` · `pressed` · `requestClose` · `show` · `touchCancel` · `touchEnd` · `touchMove` · `touchStart` · `accessibilityElementsHidden` · `accessibilityRole` · `accessibilityViewIsModal` · `accessible` · `importantForAccessibility`
- Eventos y accesibilidad React `accessibilityElementsHidden` · `accessibilityRole` · `accessibilityViewIsModal` · `importantForAccessibility` · `onAccent` · `onClose` · `onClosed` · `onDismiss` · `onDismissed` · `onError` · `onIndexChange` · `onLoad` · `onOpenChange` · `onOpened` · `onPressed` · `onRequestClose` · `onShow` · `onTouchCancel` · `onTouchEnd` · `onTouchMove` · `onTouchStart`
- Movimiento y gestos Angular `Animated.Value` · `Animated.timing` · `Easing.cubic` · `Easing.out` · `neuCrossfade` · `neuPresence` · `reduceMotion` · `touchCancel` · `touchDistance` · `touchEnd` · `touchMove` · `touchStart` · `touches` · React `Animated.Image` · `Animated.Value` · `Animated.View` · `Animated.createAnimatedComponent` · `Animated.timing` · `Easing.cubic` · `Easing.inOut` · `Easing.out` · `onPressed` · `onTouchCancel` · `onTouchEnd` · `onTouchMove` · `onTouchStart` · `useCrossfade` · `usePresence` · `useReducedMotion`
- Estados y comprobaciones Escena 29. Apertura, zoom de 100 a 200 % y vuelta, siguiente foto, error de carga y cierre en Release. Pinza, límites e interrupción de gestos en pruebas unitarias.
- Rendimiento Escena 29 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 30.8/32.1 y Angular 43.1/52.2. iOS React 32.6/35.3 y Angular 40.1/60.8. Muestra compartida, sin aislar el componente.
- Límites Pinza probada con eventos simulados. La escena 29 mide el cambio de tema con el visor cerrado. No mide la decodificación ni el coste del zoom.

## gallery

Escena 30 · [neu-gallery](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/gallery/gallery.ts) · [NeuGallery](src/gallery.tsx) · referencia `3884033`

- Componentes internos y sus estilos [NeuImageViewer](#image-viewer)
- Angular `input label = 'Gallery'` · `input viewerLabels<NeuGalleryViewerLabels> = {}` · `input items<readonly NeuImageItem[]> = []` · `input emptyLabel = 'No images'` · `input layout<NeuGalleryLayout> = 'grid'` · `input columns = 2` · `input gap = 10` · `input aspectRatio = 1` · `input borderRadius = 12` · `input showCaptions = true` · `model index = 0` · `model open = false`
- React `label: string = 'Gallery'` · `viewerLabels: NeuImageViewerLabels = {}` · `emptyLabel: string = 'No images'` · `layout: NeuGalleryLayout = 'grid'` · `columns: number = 2` · `gap: number = 10` · `aspectRatio: number = 1` · `borderRadius: number = 12` · `showCaptions: boolean = true` · `children: Template` · `itemTemplate: Template = children` · `captionTemplate: Template` · `items: readonly NeuImageItem[] = []` · `index: number` · `defaultIndex: number = 0` · `onIndexChange: ((index: number) => void)` · `open: boolean` · `defaultOpen: boolean = false` · `onOpenChange: ((open: boolean) => void)`
- Modelos y salidas `index → defaultIndex, onIndexChange` · `open → defaultOpen, onOpenChange`
- CSS `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Estilos enlazados en Angular `aspectRatio = tileRatio(tile.index, layer.scene)` · `borderRadius = layer.scene.radius` · `flexBasis = 'auto'` · `flexDirection = layer.scene.layout === 'mosaic' ? 'column' : 'row'` · `flexDirection = layer.scene.layout === 'mosaic' ? 'row' : 'column'` · `flexGrow = 0` · `flexShrink = 0` · `gap = layer.scene.gap` · `width = layer.scene.columnWidth` · `width = layer.scene.layout === 'mosaic' ? '100%' : layer.scene.columnWidth` · `width = layer.scene.layout === 'mosaic' ? layer.scene.columnWidth : '100%'`
- Lecturas React `duration` · `index` · módulos `collapse` · `control` · `foundation` · `image-viewer` · `media` · `numbers` · `presentation` · `styles` · `theme`
- Dependencias Angular `foundation/mobile` · `foundation/motion` · `foundation/native-pressable` · `image-viewer/image-viewer`
- Eventos y accesibilidad Angular `layout` · `press` · `accessibilityElementsHidden` · `accessibilityLabel` · `accessibilityRole` · `importantForAccessibility`
- Eventos y accesibilidad React `accessibilityElementsHidden` · `accessibilityLabel` · `accessibilityRole` · `importantForAccessibility` · `onClose` · `onDismiss` · `onDismissed` · `onIndexChange` · `onLayout` · `onOpenChange` · `onOpened` · `onPress` · `onRequestClose` · `onShow`
- Movimiento y gestos Angular `neuCrossfade` · React `Action` · `Animated.Value` · `Animated.View` · `Animated.createAnimatedComponent` · `Animated.timing` · `Easing.cubic` · `Easing.inOut` · `onPress` · `useCrossfade` · `usePresence` · `useReducedMotion`
- Estados y comprobaciones Escena 30. Cuadrícula clara y mosaico oscuro, abrir la tercera imagen y volver. Límites, plantillas e inaccesibilidad de la capa saliente en pruebas unitarias.
- Rendimiento Escena 30 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 51.6/61 y Angular 80.9/89.3. iOS React 33.3/34.3 y Angular 37.0/52.3. Muestra compartida, sin aislar el componente.
- Límites Quedan variantes sin medir y dispositivos físicos sin probar.

## uploader

Escena 31 · [neu-uploader](https://github.com/PedroMorenoTrujillo/neural-native/blob/3884033c6e10ed978b135cec1a4c1ab6f629983c/packages/native/src/uploader/uploader.ts) · [NeuUploader](src/uploader.tsx) · referencia `3884033`

- Componentes internos y sus estilos [NeuProgressBar](#progress-bar) · [NeuButton](#button)
- Angular `input label = 'Files'` · `model files<readonly NeuUploadItem[]> = []` · `input disabled = false` · `input types<readonly string[]> = ['*/*']` · `input multiple = true` · `input maxFiles = 10` · `input maxBytes = 10 * 1024 * 1024` · `input chooseLabel = 'Choose files'` · `input uploadLabel = 'Upload'` · `input removeLabel = 'Remove'` · `input stateLabels<Readonly<Record<NeuUploadItem['state'], string>>> = { selected: 'File selected', uploading: 'Uploading', complete: 'Upload complete', error: 'Upload failed', }` · `input upload<NeuUpload> = undefined` · `output selected<readonly NeuFile[]>` · `output completed<NeuFile>` · `output rejected<string>`
- React `label: string = 'Files'` · `files: readonly NeuUploadItem[]` · `defaultFiles: readonly NeuUploadItem[] = []` · `onFilesChange: ((items: readonly NeuUploadItem[]) => void)` · `disabled: boolean = false` · `types: readonly string[] = ['*/*']` · `multiple: boolean = true` · `maxFiles: number = 10` · `maxBytes: number = 10 * 1024 * 1024` · `chooseLabel: string = 'Choose files'` · `uploadLabel: string = 'Upload'` · `removeLabel: string = 'Remove'` · `stateLabels: Readonly<Record<"error" &#124; "selected" &#124; "uploading" &#124; "complete", string>> = { selected: 'File selected', uploading: 'Uploading', complete: 'Upload complete', error: 'Upload failed', }` · `upload: NeuUpload` · `picker: NeuFilePicker = expoPicker` · `onSelected: ((files: readonly NeuFile[]) => void)` · `onCompleted: ((file: NeuFile) => void)` · `onRejected: ((message: string) => void)`
- Modelos y salidas `files → defaultFiles, onFilesChange` · `selected → onSelected` · `completed → onCompleted` · `rejected → onRejected`
- CSS `--neu-accent → accent (#3155d9)` · `--neu-danger-ink → neuTonePalette(t, "danger").ink (#b3261e)` · `--neu-heading-size → fontSize * 1.125 (18px)` · `--neu-label-size → fontSize * 0.875 (14px)` · `--neu-muted → muted (#596477)` · `--neu-surface → surface (#ffffff)` · `--neu-surface-border → surfaceBorder (#e1e6ed)` · `--neu-surface-radius → radius * 4 / 3 (16px)` · `--neu-text → text (#172033)` · `--neu-tonal → tonal (#e9edfc)`
- Lecturas React — · módulos `button` · `control` · `file-picker` · `numbers` · `progress-bar` · `styles`
- Dependencias Angular `button/button` · `foundation/file-picker` · `foundation/mobile` · `progress-bar/progress-bar`
- Eventos y accesibilidad Angular `pressed` · `accessibilityLabel` · `accessibilityRole`
- Eventos y accesibilidad React `accessibilityLabel` · `accessibilityRole` · `onCompleted` · `onFilesChange` · `onPressed` · `onRejected` · `onSelected`
- Movimiento y gestos Angular — · React `onPressed`
- Estados y comprobaciones Escena 31. Archivo sintético, progreso y finalización locales, quitar y cancelar el selector nativo. Límites, duplicados, reintento, cancelación, respuesta tardía y errores con adaptadores de prueba.
- Rendimiento Escena 31 en ms, mediana/máximo de dos callbacks de fotograma tras cambiar el tema. Android React 29.9/35.2 y Angular 33.2/39.8. iOS React 33.2/34.1 y Angular 32.7/34.4. Muestra compartida, sin aislar el componente.
- Límites Se abrió y canceló el selector del sistema. La selección positiva se simuló y no se envió ningún archivo a un servidor.
