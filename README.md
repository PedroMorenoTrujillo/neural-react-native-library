# Neural React Native

73 componentes para iOS y Android con React Native, TypeScript, temas claro y oscuro y la API de Neural Native adaptada a React.

## Instalación

```sh
npm install @neural-ui/react-native
```

En una aplicación Expo compatible, instala también los módulos nativos del proyecto y vuelve a compilar la aplicación.

```sh
npx expo install react-native-svg react-native-safe-area-context expo-document-picker
```

Consulta las versiones compatibles en `peerDependencies` antes de actualizar. Usa `SafeAreaProvider` en la raíz y configura los tokens con `NeuTheme`.

## Ejemplo

```tsx
import { NeuBadge, NeuDivider, NeuProgressBar, NeuSpinner, NeuTheme } from '@neural-ui/react-native';

export function Download() {
  return (
    <NeuTheme scheme="system">
      <NeuBadge label="Nuevo" />
      <NeuDivider />
      <NeuSpinner label="Cargando" showLabel />
      <NeuProgressBar label="Descarga" value={65} />
    </NeuTheme>
  );
}
```

Los menús y selectores leen los márgenes de `SafeAreaProvider` de `react-native-safe-area-context`. Sin proveedor usan la separación mínima de Angular de 16 puntos.

Cada componente se exporta por la raíz y por su ruta corta, por ejemplo `@neural-ui/react-native/progress-bar`. Las dependencias pares son React, React Native, react-native-svg, react-native-safe-area-context y expo-document-picker. Las pruebas usan React 19.3.1, React Native 0.88.2 y Expo 58.1.2.

## Contrato de los componentes base

| Componente | Props y valores iniciales |
| --- | --- |
| NeuBadge | `label` obligatorio, `tone="neutral"` |
| NeuDivider | `orientation="horizontal"` o `"vertical"` |
| NeuSpinner | `label="Loading"`, `size="small"`, `active=true`, `showLabel=false`, `tone="brand"` |
| NeuProgressBar | `label` obligatorio, `value=0`, `max=100`, `tone="brand"` |
| NeuTheme | `scheme="system"`, `tokens` parciales, `children` |

Los cuatro componentes de la tabla carecen de eventos propios en Angular Native. Las props de React conservan los nombres de las entradas. El contenido proyectado de Theme se pasa como `children`. El estilo del host de Badge se aplica a su View. Las variables CSS de Theme se resuelven con contexto y los estilos se expresan en unidades de React Native. El árbol usa View, Text y ActivityIndicator.

Los tokens, la paleta semántica y las funciones numéricas proceden de `packages/native/src/foundation` en la revisión indicada en [NOTICE](NOTICE). Angular solo interviene como referencia opcional para la comparación en dispositivos.

## API de los componentes sencillos

Cada selector de Angular se exporta como componente React sin el sufijo Component. La entrada radio se llama NeuRadioGroup. Las props booleanas aceptan booleanos. Para enlazar un modelo se usa la prop y su callback, por ejemplo checked y onCheckedChange. Para dejar que el control gestione el estado, usar defaultChecked, defaultValue, defaultSelected o defaultPage. Una prop controlada sigue siendo la fuente del valor mostrado.

| Componentes | Contenido o interacción |
| --- | --- |
| NeuCard, NeuStatsCard | children, header y footer en Card, svg opcional en StatsCard |
| NeuFormField | children o función que recibe el identificador de etiqueta para accessibilityLabelledBy |
| NeuAvatar, NeuAvatarGroup | uri, iniciales al fallar, límite de personas y moreLabel |
| NeuMeterGroup, NeuTimeline | Segmentos porcentuales y estados traducibles por hito |
| NeuButton, NeuIconButton | onPressed recibe el evento nativo. disabled y loading bloquean la acción |
| NeuEmptyState, NeuChip | onAction, o bien onSelectedChange y onRemoved independientes |
| NeuCheckbox, NeuSwitch | checked, onCheckedChange y onTouch |
| NeuRadioGroup, NeuRating | value, onValueChange y onTouch |
| NeuButtonGroup, NeuToolbar | onActivated recibe el id |
| NeuToggleButtonGroup | value es una lista de ids incluso si multiple es falso |
| NeuNav, NeuBreadcrumb | onNavigate recibe el id y onSelected recibe el elemento original |
| NeuDetailList, NeuPagination | onAction recibe el detalle y onPageChange recibe una página desde 1 |

La respuesta háptica es opcional. Proporcionar un driver a NeuHapticsProvider para activarla. nativeHapticsDriver adapta un módulo con impactAsync, notificationAsync y selectionAsync. Sin proveedor no se solicita vibración. El intervalo predeterminado es de 80 ms. Las pruebas comprueban la llamada al driver, sin inferir vibración física.

## Superficies plegables

- `NeuAccordion` recibe `items` y una lista de ids en `expanded` o `defaultExpanded`. Empieza cerrado por defecto. `multiple` permite varias secciones abiertas. `onExpandedChange` devuelve la lista actualizada. Se puede deshabilitar todo el control o una opción concreta.
- `NeuPanel` empieza abierto. Admite `collapsed`, `defaultCollapsed`, `onCollapsedChange` y `collapsible`. El título obligatorio identifica la cabecera incluso con `header` personalizado. El cuerpo y el pie se proyectan mediante `children` y `footer`.
- `NeuAlert` requiere `message`. Empieza visible, con tono informativo y sin botón de cierre. Admite `visible`, `defaultVisible`, `title`, `tone`, `variant`, `showIcon`, `svg` y contenido adicional. Con `closable`, al pulsar el botón identificado por `closeLabel` se emite primero `onVisibleChange(false)` y después `onClosed()` al iniciar la salida.

Los tres respetan el movimiento reducido y el token `duration`. Durante la salida, el contenido deja de responder y queda oculto a los lectores de pantalla. El cierre solo desenfoca un editor descendiente. [Pruebas de cierre y foco](PARITY.md#superficies-plegables).

## Texto y edición

Los campos admiten `value`, `defaultValue` y `onValueChange`. `onTouch` sigue el contrato de cada control. Input y Textarea notifican al perder el foco. Password e InputMask notifican también al aceptar una edición.

- `NeuInput` y `NeuTextarea` comparten etiqueta, ayuda, validación y límite nativo. Textarea usa cuatro líneas, alineación superior y altura mínima de 112.
- `NeuPassword` admite `revealed`, `defaultRevealed`, `onRevealedChange` y etiquetas para mostrar y ocultar.
- `NeuInputMask` entrega el valor sin formato. La máscara admite `#` para cifras, `A` para letras ASCII y `*` para caracteres alfanuméricos.
- `NeuNumberInput` conserva la escritura parcial mientras se edita. El modelo numérico respeta `min`, `max` y `step`, incluidos los extremos fuera de la cuadrícula.
- `NeuInlineEditor` mantiene un borrador separado, con `editing`, `onEditingChange`, `onSaved` y `onCancelled`.

## Búsqueda y filtros

- `NeuAutocomplete` conserva la consulta temporal aparte del identificador seleccionado. `minLength` regula cuándo ofrecer resultados. Un valor externo reemplaza una búsqueda pendiente.
- `NeuListbox` usa listas de identificadores incluso en selección única. Admite las apariencias `cards` y `plain`. Para sustituir el contenido de cada fila, pasar una función como `itemTemplate` o `children` que reciba `item`, `index`, `selected` y `disabled`. Se mantiene el botón accesible de la biblioteca.
- `NeuCommandPalette` requiere `commands` y busca todas las palabras en etiqueta, detalle y palabras clave. `onCommandAction` entrega el objeto original.
- `NeuFilterBar` ofrece dos modelos independientes, `query` y `value`. Al limpiar se notifica primero la selección y después el texto.

## Navegación, datos y jerarquía

- `NeuTabs` usa identificadores estables para relacionar `tabs` con sus hijos `NeuTabPanel`. Si el valor deja de estar disponible, selecciona la primera opción habilitada. La fila se puede desplazar horizontalmente.
- `NeuStepper` controla el índice mediante `activeStep`. En modo `linear` consulta los identificadores de `completed`. Al terminar emite `onFinished`.
- `NeuDashboardGrid` recibe hijos directos `NeuDashboardTile`, cada uno con `id` único, `label` y `span` opcional. En modo `editing` los botones cambian el orden y `onOrderChange` devuelve la lista de identificadores.
- `NeuTable` usa filas con `id` y columnas con `value` y formato opcional. Admite búsqueda, selección y ordenación. `onSelected` entrega la fila original.
- `NeuTree` separa la expansión de ramas de la selección. `leafOnly` limita la selección a hojas y cada nodo hereda el estado deshabilitado de sus antecesores.
- `NeuNotificationCenter` muestra el recuento pendiente y expone `readIds`, `onReadIdsChange` y `onActivated`.

## Código, etiquetas, ajuste y carga

- `NeuInputOtp` usa una entrada nativa con posiciones pulsables, admite hasta doce dígitos y emite `onCompleted` al completar un código distinto.
- `NeuInputTags` admite alta desde teclado o botón, borrador, eliminación, límite y aviso de duplicados.
- `NeuSlider` permite arrastre, botones opcionales y ajustes accesibles. Conserva los extremos aunque el paso no divida el intervalo.
- `NeuSkeleton` admite texto, rectángulo y círculo. El pulso respeta movimiento reducido y duración cero.

La [matriz por componente](MATRIX.md) relaciona entradas, salidas, modelos, referencias de tema, rendimiento por escena y límites. Las [mediciones](https://github.com/PedroMorenoTrujillo/neural-react-native-library/blob/main/PARITY.md) detallan los recorridos y diferencias.

## Listas y organización

- `NeuKanban` acepta `cards` o `defaultCards` y notifica el cambio de la colección, columna y movimiento. Los destinos llenos se bloquean.
- `NeuPickList` conserva identificadores de selección en orden y separa las acciones para subir, bajar, eliminar y añadir.
- `NeuVirtualList` usa filas medidas de FlatList, `listHeader`, `listFooter` y una función `itemTemplate` o `children`. La referencia expone `scrollToIndex` y `scrollToTop`.
- `NeuSectionList` omite grupos vacíos y devuelve `sectionKey` e `itemId` en la selección. Los tamaños predeterminados consideran la escala de fuente.
- `NeuDataView` usa filas animadas, o una lista virtual para `virtualHeight` positivo. El índice de la plantilla corresponde al resultado filtrado y ordenado.

## Menús y selección

`NeuMenu`, `NeuContextMenu` y `NeuPopover` aceptan `open`, `defaultOpen` y `onOpenChange`. `NeuSelect`, `NeuTreeSelect` y `NeuCascadeSelect` usan `value`, `defaultValue` y `onValueChange`. Para selección múltiple utiliza `multiple`, `values` y `onValuesChange`. La búsqueda se activa con `searchable`.

## Diálogos y avisos

`NeuModal` admite `header`, `footer` y `children`. `NeuConfirmDialog` permite mantener la confirmación abierta mediante `closeOnConfirm={false}`. `NeuBottomSheet`, `NeuSidebar`, `NeuSpeedDial` y `NeuToast` usan el mismo modelo de apertura. `onDismissed` en los diálogos corresponde al evento nativo de iOS. En Toast indica el descarte del aviso.

## Calendario y agenda

`NeuCalendar` y `NeuDateInput` reciben fechas locales `YYYY-MM-DD`. `NeuCalendar` también admite `month` en formato `YYYY-MM`. Las solicitudes de edición devuelven el evento original para que lo actualice la aplicación. `NeuScheduler` admite `day`, `week` o `auto` y horas locales `HH:mm`.

## Imágenes y archivos

- `NeuCarousel`, `NeuGallery` y `NeuImageViewer` comparten `items` con `id`, `label` y `uri`. El índice parte de cero. Se puede controlar con `index` y `onIndexChange` o inicializar mediante `defaultIndex`. Para la visibilidad se usan `open`, `onOpenChange` y `defaultOpen`.
- El carrusel espera 4000 ms entre imágenes si se activa `autoplay`. Las preferencias de movimiento reducido, la pausa manual, el visor abierto y el contacto táctil suspenden el avance. La galería admite `grid`, `mosaic` y funciones de contenido o pie.
- `NeuUploader` utiliza `expo-document-picker` o el adaptador `picker`. La aplicación proporciona `upload(file, progress, signal)` y decide el destino. El límite inicial es de diez archivos y 10 MiB por archivo. El selector requiere una compilación nativa con el módulo instalado.

## Desarrollo

Ejecutar `npm ci --strict-peer-deps` y `npm test` con Node 22. El segundo comando compila, genera declaraciones y ejecuta las pruebas con primitivas nativas simuladas. El recorrido de dispositivos consume un tarball verificado.

- [Inventario y clasificación](https://github.com/PedroMorenoTrujillo/neural-react-native-library/blob/main/INVENTORY.md)
- [Pruebas nativas y resultados](PARITY.md)

## Licencia

MIT © 2026 Pedro Moreno Trujillo. El archivo NOTICE conserva la atribución de las partes adaptadas de Angular Native.
