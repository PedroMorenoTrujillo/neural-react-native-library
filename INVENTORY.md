# Inventario de Angular Native

Referencia [33e8f38](https://github.com/PedroMorenoTrujillo/neural-native/tree/33e8f388cfc0eb4df42f83cffa85b964cde6cdef/packages/native/src) y catálogo de apps/showcase/src/app/catalogue-data.ts. La revisión de diferencias usa la [rama conjunta de Angular](https://github.com/PedroMorenoTrujillo/neural-native/pull/23) en `3884033`. Se cuentan entradas públicas, no etiquetas internas.

Las 73 entradas del catálogo tienen implementación y recorrido local en emulador Android y simulador iOS. Se incluyen 26 sencillas y 47 difíciles. [La matriz](MATRIX.md) distingue lo comprobado de las variantes pendientes.

Theme está implementado como proveedor de esquema y tokens. Foundation se reutiliza parcialmente. Haptics incluye proveedor, control de frecuencia y adaptador opcional. Son tres módulos fuera del catálogo. TabPanel pertenece a Tabs.

Las sencillas permiten composición, formatos y acciones locales. Las difíciles requieren coordinación de foco, teclado, animaciones, superficies, gestos, datos o servicios nativos. La clasificación incluye las dependencias de cada plantilla. La columna de líneas mide el archivo principal de la revisión de referencia.

## Sencillos · Presentación, contenido y tema

| Entrada | Selector | Líneas | React Native |
| --- | --- | ---: | --- |
| badge | neu-badge | 31 | Probado en Android e iOS |
| card | neu-card | 53 | Probado en Android e iOS |
| divider | neu-divider | 24 | Probado en Android e iOS |
| form-field | neu-form-field | 32 | Probado en Android e iOS |
| meter-group | neu-meter-group | 58 | Probado en Android e iOS |
| progress-bar | neu-progress-bar | 47 | Probado en Android e iOS |
| spinner | neu-spinner | 58 | Probado en Android e iOS |
| stats-card | neu-stats-card | 50 | Probado en Android e iOS |
| timeline | neu-timeline | 44 | Probado en Android e iOS |

## Sencillos · Imágenes y agrupación con iniciales de reserva

| Entrada | Selector | Líneas | React Native |
| --- | --- | ---: | --- |
| avatar | neu-avatar | 77 | Probado en Android e iOS |
| avatar-group | neu-avatar-group | 66 | Probado en Android e iOS |

## Sencillos · Acciones y navegación con pulsaciones y estado local

| Entrada | Selector | Líneas | React Native |
| --- | --- | ---: | --- |
| breadcrumb | neu-breadcrumb | 59 | Probado en Android e iOS |
| button | neu-button | 141 | Probado en Android e iOS |
| button-group | neu-button-group | 127 | Probado en Android e iOS |
| chip | neu-chip | 63 | Probado en Android e iOS |
| detail-list | neu-detail-list | 49 | Probado en Android e iOS |
| empty-state | neu-empty-state | 28 | Probado en Android e iOS |
| icon-button | neu-icon-button | 99 | Probado en Android e iOS |
| nav | neu-nav | 62 | Probado en Android e iOS |
| pagination | neu-pagination | 62 | Probado en Android e iOS |
| rating | neu-rating | 126 | Probado en Android e iOS |
| toggle-button-group | neu-toggle-button-group | 152 | Probado en Android e iOS |
| toolbar | neu-toolbar | 91 | Probado en Android e iOS |

## Sencillos · Selección con estado y respuesta háptica

| Entrada | Selector | Líneas | React Native |
| --- | --- | ---: | --- |
| checkbox | neu-checkbox | 125 | Probado en Android e iOS |
| radio | neu-radio | 107 | Probado en Android e iOS |
| switch | neu-switch | 132 | Probado en Android e iOS |

## Difíciles · Animación, foco, gestos y superficies superpuestas

| Entrada | Selector | Líneas | React Native |
| --- | --- | ---: | --- |
| accordion | neu-accordion | 57 | Probado en Android e iOS |
| alert | neu-alert | 58 | Probado en Android e iOS |
| bottom-sheet | neu-bottom-sheet | 128 | Probado en Android e iOS |
| confirm-dialog | neu-confirm-dialog | 68 | Probado en Android e iOS |
| context-menu | neu-context-menu | 76 | Probado en Android e iOS |
| image-viewer | neu-image-viewer | 309 | Probado en Android e iOS |
| menu | neu-menu | 77 | Probado en Android e iOS |
| modal | neu-modal | 131 | Probado en Android e iOS |
| panel | neu-panel | 44 | Probado en Android e iOS |
| popover | neu-popover | 46 | Probado en Android e iOS |
| sidebar | neu-sidebar | 92 | Probado en Android e iOS |
| skeleton | neu-skeleton | 91 | Probado en Android e iOS |
| slider | neu-slider | 147 | Probado en Android e iOS |
| speed-dial | neu-speed-dial | 165 | Probado en Android e iOS |
| toast | neu-toast | 158 | Probado en Android e iOS |

## Difíciles · Texto, teclado, composición y sincronización de valores

| Entrada | Selector | Líneas | React Native |
| --- | --- | ---: | --- |
| autocomplete | neu-autocomplete | 97 | Probado en Android e iOS |
| cascade-select | neu-cascade-select | 109 | Probado en Android e iOS |
| command-palette | neu-command-palette | 69 | Probado en Android e iOS |
| date-input | neu-date-input | 101 | Probado en Android e iOS |
| filter-bar | neu-filter-bar | 86 | Probado en Android e iOS |
| inline-editor | neu-inline-editor | 113 | Probado en Android e iOS |
| input | neu-input | 91 | Probado en Android e iOS |
| input-mask | neu-input-mask | 90 | Probado en Android e iOS |
| input-otp | neu-input-otp | 180 | Probado en Android e iOS |
| input-tags | neu-input-tags | 127 | Probado en Android e iOS |
| number-input | neu-number-input | 108 | Probado en Android e iOS |
| password | neu-password | 86 | Probado en Android e iOS |
| select | neu-select | 143 | Probado en Android e iOS |
| textarea | neu-textarea | 88 | Probado en Android e iOS |
| tree-select | neu-tree-select | 94 | Probado en Android e iOS |

## Difíciles · Listas, datos, navegación compuesta y virtualización

| Entrada | Selector | Líneas | React Native |
| --- | --- | ---: | --- |
| dashboard-grid | ng-template[neuDashboardTile], neu-dashboard-grid | 86 | Probado en Android e iOS |
| data-view | neu-data-view | 164 | Probado en Android e iOS |
| kanban | neu-kanban | 118 | Probado en Android e iOS |
| listbox | neu-listbox | 94 | Probado en Android e iOS |
| notification-center | neu-notification-center | 74 | Probado en Android e iOS |
| pick-list | neu-pick-list | 147 | Probado en Android e iOS |
| section-list | neu-section-list | 121 | Probado en Android e iOS |
| stepper | neu-stepper | 103 | Probado en Android e iOS |
| table | neu-table | 103 | Probado en Android e iOS |
| tabs | neu-tab-panel, neu-tabs | 88 | Probado en Android e iOS |
| tree | neu-tree | 122 | Probado en Android e iOS |
| virtual-list | neu-virtual-list | 81 | Probado en Android e iOS |

## Difíciles · Calendarios, medios y archivos

| Entrada | Selector | Líneas | React Native |
| --- | --- | ---: | --- |
| calendar | neu-calendar | 457 | Probado en Android e iOS |
| carousel | neu-carousel | 176 | Probado en Android e iOS |
| gallery | neu-gallery | 161 | Probado en Android e iOS |
| scheduler | neu-scheduler | 128 | Probado en Android e iOS |
| uploader | neu-uploader | 244 | Probado en Android e iOS |
