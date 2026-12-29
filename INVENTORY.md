# Inventario de Angular Native

Referencia [33e8f38](https://github.com/PedroMorenoTrujillo/neural-native/tree/33e8f388cfc0eb4df42f83cffa85b964cde6cdef/packages/native/src) y catálogo de apps/showcase/src/app/catalogue-data.ts. Se cuentan entradas públicas, no etiquetas internas.

73 entradas del catálogo. 26 sencillas, de las que 4 están portadas y 22 pendientes. 47 difíciles pendientes.

Theme está implementado como proveedor de esquema y tokens. Foundation se reutiliza parcialmente. Haptics queda pendiente. Son tres módulos fuera del catálogo. TabPanel pertenece a Tabs.

Las sencillas permiten composición, formatos y acciones locales. Las difíciles requieren coordinación de foco, teclado, animaciones, superficies, gestos, datos o servicios nativos. La clasificación incluye las dependencias de cada plantilla. La columna de líneas mide el archivo principal de la revisión de referencia.

## Sencillos · Presentación, contenido y tema

| Entrada | Selector | Líneas | React Native |
| --- | --- | ---: | --- |
| badge | neu-badge | 31 | Probado en Android e iOS |
| card | neu-card | 53 | Pendiente |
| divider | neu-divider | 24 | Probado en Android e iOS |
| form-field | neu-form-field | 32 | Pendiente |
| meter-group | neu-meter-group | 58 | Pendiente |
| progress-bar | neu-progress-bar | 47 | Probado en Android e iOS |
| spinner | neu-spinner | 58 | Probado en Android e iOS |
| stats-card | neu-stats-card | 50 | Pendiente |
| timeline | neu-timeline | 44 | Pendiente |

## Sencillos · Imágenes y agrupación con iniciales de reserva

| Entrada | Selector | Líneas | React Native |
| --- | --- | ---: | --- |
| avatar | neu-avatar | 77 | Pendiente |
| avatar-group | neu-avatar-group | 66 | Pendiente |

## Sencillos · Acciones y navegación con pulsaciones y estado local

| Entrada | Selector | Líneas | React Native |
| --- | --- | ---: | --- |
| breadcrumb | neu-breadcrumb | 59 | Pendiente |
| button | neu-button | 141 | Pendiente |
| button-group | neu-button-group | 127 | Pendiente |
| chip | neu-chip | 63 | Pendiente |
| detail-list | neu-detail-list | 49 | Pendiente |
| empty-state | neu-empty-state | 28 | Pendiente |
| icon-button | neu-icon-button | 99 | Pendiente |
| nav | neu-nav | 62 | Pendiente |
| pagination | neu-pagination | 62 | Pendiente |
| rating | neu-rating | 126 | Pendiente |
| toggle-button-group | neu-toggle-button-group | 152 | Pendiente |
| toolbar | neu-toolbar | 91 | Pendiente |

## Sencillos · Selección con estado y respuesta háptica

| Entrada | Selector | Líneas | React Native |
| --- | --- | ---: | --- |
| checkbox | neu-checkbox | 125 | Pendiente |
| radio | neu-radio | 107 | Pendiente |
| switch | neu-switch | 132 | Pendiente |

## Difíciles · Animación, foco, gestos y superficies superpuestas

| Entrada | Selector | Líneas | React Native |
| --- | --- | ---: | --- |
| accordion | neu-accordion | 57 | Pendiente |
| alert | neu-alert | 58 | Pendiente |
| bottom-sheet | neu-bottom-sheet | 128 | Pendiente |
| confirm-dialog | neu-confirm-dialog | 68 | Pendiente |
| context-menu | neu-context-menu | 76 | Pendiente |
| image-viewer | neu-image-viewer | 309 | Pendiente |
| menu | neu-menu | 77 | Pendiente |
| modal | neu-modal | 131 | Pendiente |
| panel | neu-panel | 44 | Pendiente |
| popover | neu-popover | 46 | Pendiente |
| sidebar | neu-sidebar | 92 | Pendiente |
| skeleton | neu-skeleton | 91 | Pendiente |
| slider | neu-slider | 147 | Pendiente |
| speed-dial | neu-speed-dial | 165 | Pendiente |
| toast | neu-toast | 158 | Pendiente |

## Difíciles · Texto, teclado, composición y sincronización de valores

| Entrada | Selector | Líneas | React Native |
| --- | --- | ---: | --- |
| autocomplete | neu-autocomplete | 97 | Pendiente |
| cascade-select | neu-cascade-select | 109 | Pendiente |
| command-palette | neu-command-palette | 69 | Pendiente |
| date-input | neu-date-input | 101 | Pendiente |
| filter-bar | neu-filter-bar | 86 | Pendiente |
| inline-editor | neu-inline-editor | 113 | Pendiente |
| input | neu-input | 91 | Pendiente |
| input-mask | neu-input-mask | 90 | Pendiente |
| input-otp | neu-input-otp | 180 | Pendiente |
| input-tags | neu-input-tags | 127 | Pendiente |
| number-input | neu-number-input | 108 | Pendiente |
| password | neu-password | 86 | Pendiente |
| select | neu-select | 143 | Pendiente |
| textarea | neu-textarea | 88 | Pendiente |
| tree-select | neu-tree-select | 94 | Pendiente |

## Difíciles · Listas, datos, navegación compuesta y virtualización

| Entrada | Selector | Líneas | React Native |
| --- | --- | ---: | --- |
| dashboard-grid | ng-template[neuDashboardTile], neu-dashboard-grid | 86 | Pendiente |
| data-view | neu-data-view | 164 | Pendiente |
| kanban | neu-kanban | 118 | Pendiente |
| listbox | neu-listbox | 94 | Pendiente |
| notification-center | neu-notification-center | 74 | Pendiente |
| pick-list | neu-pick-list | 147 | Pendiente |
| section-list | neu-section-list | 121 | Pendiente |
| stepper | neu-stepper | 103 | Pendiente |
| table | neu-table | 103 | Pendiente |
| tabs | neu-tab-panel, neu-tabs | 88 | Pendiente |
| tree | neu-tree | 122 | Pendiente |
| virtual-list | neu-virtual-list | 81 | Pendiente |

## Difíciles · Calendarios, medios y archivos

| Entrada | Selector | Líneas | React Native |
| --- | --- | ---: | --- |
| calendar | neu-calendar | 457 | Pendiente |
| carousel | neu-carousel | 176 | Pendiente |
| gallery | neu-gallery | 161 | Pendiente |
| scheduler | neu-scheduler | 128 | Pendiente |
| uploader | neu-uploader | 244 | Pendiente |
