import { pictures, sampleFiles, localUpload } from './media-samples';
import { NeuCarouselComponent } from '@neural-ui/native/carousel';
import { NeuImageViewerComponent } from '@neural-ui/native/image-viewer';
import { NeuGalleryComponent } from '@neural-ui/native/gallery';
import { NeuUploaderComponent } from '@neural-ui/native/uploader';
import { NeuCalendarComponent } from '@neural-ui/native/calendar';
import { NeuDateInputComponent } from '@neural-ui/native/date-input';
import { NeuSchedulerComponent } from '@neural-ui/native/scheduler';
import { NeuModalComponent } from '@neural-ui/native/modal';
import { NeuConfirmDialogComponent } from '@neural-ui/native/confirm-dialog';
import { NeuBottomSheetComponent } from '@neural-ui/native/bottom-sheet';
import { NeuSidebarComponent } from '@neural-ui/native/sidebar';
import { NeuSpeedDialComponent } from '@neural-ui/native/speed-dial';
import { NeuToastComponent } from '@neural-ui/native/toast';
import { NeuMenuComponent } from '@neural-ui/native/menu';
import { NeuContextMenuComponent } from '@neural-ui/native/context-menu';
import { NeuPopoverComponent } from '@neural-ui/native/popover';
import { NeuSelectComponent } from '@neural-ui/native/select';
import { NeuTreeSelectComponent } from '@neural-ui/native/tree-select';
import { NeuCascadeSelectComponent } from '@neural-ui/native/cascade-select';
import { NeuKanbanComponent } from '@neural-ui/native/kanban';
import { NeuPickListComponent } from '@neural-ui/native/pick-list';
import { NeuVirtualListComponent } from '@neural-ui/native/virtual-list';
import { NeuSectionListComponent } from '@neural-ui/native/section-list';
import { NeuDataViewComponent } from '@neural-ui/native/data-view';
import { NeuInputOtpComponent } from '@neural-ui/native/input-otp';
import { NeuInputTagsComponent } from '@neural-ui/native/input-tags';
import { NeuSliderComponent } from '@neural-ui/native/slider';
import { NeuSkeletonComponent } from '@neural-ui/native/skeleton';
import { NeuTabPanelComponent, NeuTabsComponent } from '@neural-ui/native/tabs';
import { NeuStepperComponent } from '@neural-ui/native/stepper';
import {
  NeuDashboardTileDirective,
  NeuDashboardGridComponent,
} from '@neural-ui/native/dashboard-grid';
import { NeuTableComponent } from '@neural-ui/native/table';
import { NeuTreeComponent } from '@neural-ui/native/tree';
import { NeuNotificationCenterComponent } from '@neural-ui/native/notification-center';
import { NeuCommandPaletteComponent } from '@neural-ui/native/command-palette';
import { NeuListboxComponent } from '@neural-ui/native/listbox';
import { NeuAutocompleteComponent } from '@neural-ui/native/autocomplete';
import { NeuFilterBarComponent } from '@neural-ui/native/filter-bar';
import 'expo';
import { Component, signal } from '@angular/core';
import { AppRegistry, Image, Platform, processColor } from 'react-native';
import { mount } from '@ng-native/platform';
import { currentConditions, deviceTokens, watchConditions } from '@ng-native/device';
import { getFabricUIManager, registerPlatformComponents } from '@ng-native/fabric';
import { View, Text, Pressable, TextInput } from '@ng-native/components';
import { NeuInputComponent } from '@neural-ui/native/input';
import { NeuTextareaComponent } from '@neural-ui/native/textarea';
import { NeuPasswordComponent } from '@neural-ui/native/password';
import { NeuInputMaskComponent } from '@neural-ui/native/input-mask';
import { NeuNumberInputComponent } from '@neural-ui/native/number-input';
import { NeuInlineEditorComponent } from '@neural-ui/native/inline-editor';
import { NeuThemeComponent } from '@neural-ui/native/theme';
@Component({
  selector: 'extended-case',
  imports: [
    NeuCarouselComponent,
    NeuImageViewerComponent,
    NeuGalleryComponent,
    NeuUploaderComponent,
    NeuCalendarComponent,
    NeuDateInputComponent,
    NeuSchedulerComponent,
    NeuModalComponent,
    NeuConfirmDialogComponent,
    NeuBottomSheetComponent,
    NeuSidebarComponent,
    NeuSpeedDialComponent,
    NeuToastComponent,
    NeuMenuComponent,
    NeuContextMenuComponent,
    NeuPopoverComponent,
    NeuSelectComponent,
    NeuTreeSelectComponent,
    NeuCascadeSelectComponent,
    NeuKanbanComponent,
    NeuPickListComponent,
    NeuVirtualListComponent,
    NeuSectionListComponent,
    NeuDataViewComponent,
    NeuInputOtpComponent,
    NeuInputTagsComponent,
    NeuSliderComponent,
    NeuSkeletonComponent,
    NeuTabPanelComponent,
    NeuDashboardTileDirective,
    NeuTabsComponent,
    NeuStepperComponent,
    NeuDashboardGridComponent,
    NeuTableComponent,
    NeuTreeComponent,
    NeuNotificationCenterComponent,
    NeuCommandPaletteComponent,
    NeuListboxComponent,
    NeuAutocompleteComponent,
    NeuFilterBarComponent,
    View,
    Text,
    Pressable,
    NeuThemeComponent,
    NeuInputComponent,
    NeuTextareaComponent,
    NeuPasswordComponent,
    NeuInputMaskComponent,
    NeuNumberInputComponent,
    NeuInlineEditorComponent,
  ],
  template: `<neu-theme [scheme]="dark() ? 'dark' : 'light'"
    ><view class="stage"
      ><view class="head"
        ><pressable accessibilityRole="button" (press)="dark.set(!dark())"
          ><text class="action" [style.color]="color()">{{
            dark() ? 'Reset' : 'Change'
          }}</text></pressable
        ><pressable accessibilityRole="button" (press)="next()"
          ><text class="action" [style.color]="color()">Next</text></pressable
        ><text class="status" [style.color]="color()">{{ page() }}-{{ result() }}</text></view
      >
      @if (page() === 10) {
        <neu-input
          label="Alias"
          [required]="true"
          value="Ada"
          [maxLength]="6"
          hint="Máximo seis"
          [invalid]="dark()"
          error="Revisa el alias"
          (valueChange)="hit('a' + $event)"
          (touch)="hit('blur')"
        />
        <neu-textarea
          label="Notas"
          placeholder="Escribe"
          value="Mensaje"
          (valueChange)="hit('n' + $event.length)"
        />
        <neu-password
          label="Clave"
          value="abc"
          showLabel="Mostrar"
          hideLabel="Ocultar"
          (revealedChange)="hit($event ? 'shown' : 'hidden')"
        />
        <neu-input label="Solo lectura" value="Fijo" [readonly]="true" [disabled]="dark()" />
      }
      @if (page() === 11) {
        <neu-input-mask
          label="Código"
          mask="##-##"
          keyboardType="numeric"
          hint="Cuatro cifras"
          (valueChange)="hit('m' + $event)"
        />
        <neu-number-input
          label="Total"
          [value]="2"
          [max]="5"
          [step]="2"
          (valueChange)="hit('v' + $event)"
        />
        <neu-inline-editor
          label="Nombre"
          value="Eva"
          [required]="true"
          saveLabel="Aplicar"
          cancelLabel="Anular"
          (editingChange)="hit($event ? 'edit' : 'idle')"
          (saved)="hit('s' + $event)"
          (cancelled)="hit('cancel')"
        />
      }
      @if (page() === 12) {
        <neu-autocomplete
          label="Ciudad"
          [options]="cities"
          (valueChange)="hit('city' + $event)"
          hint="Elige una ciudad"
        />
        <neu-listbox
          label="Colores"
          [options]="colors"
          [appearance]="dark() ? 'plain' : 'cards'"
          [multiple]="true"
          [value]="['a']"
          (valueChange)="hit('list' + $event.join(''))"
        />
      }
      @if (page() === 13) {
        <neu-command-palette
          [commands]="cmds"
          searchLabel="Comando"
          placeholder="Filtrar"
          (queryChange)="hit('q' + $event.toLowerCase())"
          (commandAction)="hit($event.id)"
        />
        <neu-filter-bar
          label="Colores"
          [options]="colors"
          searchLabel="Buscar"
          clearLabel="Limpiar"
          (valueChange)="hit('f' + $event.join(''))"
          (queryChange)="hit('b' + $event)"
        />
      }
      @if (page() === 14) {
        <neu-tabs label="Días" [tabs]="tabs" value="one" (valueChange)="hit('t' + $event)">
          <neu-tab-panel id="one"><text [style.color]="color()">Primero</text></neu-tab-panel>
          <neu-tab-panel id="two"><text [style.color]="color()">Segundo</text></neu-tab-panel>
          <neu-tab-panel id="last"><text [style.color]="color()">Final</text></neu-tab-panel>
        </neu-tabs>
        <neu-stepper
          [steps]="steps"
          [completed]="['a']"
          previousLabel="Volver"
          nextLabel="Avanzar"
          finishLabel="Terminar"
          (activeStepChange)="hit('step' + $event)"
          (finished)="hit('done')"
          ><text [style.color]="color()">Contenido</text></neu-stepper
        >
      }
      @if (page() === 15) {
        <neu-dashboard-grid
          [editing]="true"
          [framed]="!dark()"
          (orderChange)="hit($event.join(''))"
        >
          <ng-template neuDashboardTile="a" label="Ventas"
            ><text [style.color]="color()">Uno</text></ng-template
          >
          <ng-template neuDashboardTile="b" label="Compras"
            ><text [style.color]="color()">Dos</text></ng-template
          >
        </neu-dashboard-grid>
        <view [style.width]="dark() ? '210px' : '100%'"
          ><neu-table
            [columns]="cols"
            [rows]="records"
            (sortChange)="hit($event!.direction)"
            (selected)="hit('row' + $event.id)"
        /></view>
      }
      @if (page() === 16) {
        <neu-tree
          [nodes]="nodes"
          [leafOnly]="true"
          (expandedChange)="hit('open' + $event.length)"
          (selected)="hit('sel' + $event)"
        />
        <neu-notification-center
          [items]="notices"
          label="Avisos"
          markAllLabel="Leer todo"
          unreadLabel="Pendiente"
          (activated)="hit($event)"
          (readIdsChange)="hit('read' + $event.length)"
        />
      }
      @if (page() === 17) {
        <neu-input-otp
          label="Código"
          [length]="4"
          [required]="true"
          hint="Cuatro"
          [invalid]="dark()"
          error="Reintenta"
          (completed)="hit('otp' + $event)"
        /><neu-input-tags
          label="Temas"
          placeholder="Otro"
          [value]="['React']"
          (valueChange)="hit('tags' + $event.length)"
        />
      }
      @if (page() === 18) {
        <neu-slider
          label="Nivel"
          [value]="20"
          [step]="10"
          (valueChange)="hit('v' + $event)"
        /><neu-slider label="Fijo" [value]="50" [readonly]="true" [showButtons]="false" /><neu-input
          label="Solo lectura"
          value="Fijo"
          [readonly]="true"
          [disabled]="dark()"
        />
        <neu-skeleton label="Texto" animation="none" /><neu-skeleton
          label="Avatar"
          variant="circle"
          animation="none"
        /><neu-skeleton
          label="Carga"
          width="70%"
          variant="rect"
          [animation]="result() === 'v100' ? 'pulse' : 'none'"
        />
      }
      @if (page() === 19) {
        <neu-kanban
          [columns]="lanes"
          [cards]="tickets"
          (cardMove)="hit('move' + $event.to)"
        /><neu-pick-list
          label="Prioridad"
          [options]="cities.slice(0, 2)"
          [value]="['p']"
          (valueChange)="hit($event.join(''))"
        />
      }
      @if (page() === 20) {
        <neu-virtual-list
          [items]="samples"
          [height]="220"
          (selected)="hit('v' + $event)"
        /><neu-section-list
          [sections]="groups"
          [height]="240"
          [refreshEnabled]="true"
          (refresh)="hit('refresh')"
          (selected)="hit($event.sectionKey + $event.itemId)"
        />
      }
      @if (page() === 21) {
        <neu-data-view
          [items]="cities"
          [virtualHeight]="dark() ? 210 : undefined"
          (selected)="hit($event)"
          (descendingChange)="hit($event ? 'desc' : 'asc')"
          (queryChange)="hit('q' + $event)"
          (refresh)="hit('refresh')"
        />
      }
      @if (page() === 22) {
        <neu-menu
          label="Opciones"
          [items]="cities"
          (activated)="hit('x' + $event)"
        /><neu-context-menu
          label="Viaje"
          [items]="cities"
          (activated)="hit('y' + $event)"
          (pressed)="hit('press')"
        /><neu-popover label="Info" title="Detalle"
          ><text [style.color]="color()">Contenido</text></neu-popover
        >
      }
      @if (page() === 23) {
        <neu-select
          label="Ciudad"
          [searchable]="true"
          [options]="cities"
          (valueChange)="hit('x' + $event)"
        /><neu-tree-select
          label="Archivo"
          [nodes]="nodes"
          (valueChange)="hit('y' + $event)"
        /><neu-cascade-select label="Ruta" [nodes]="nodes" (valueChange)="hit('z' + $event)" />
      }
      @if (page() === 24) {
        <pressable accessibilityRole="button" (press)="surface.set('m')"
          ><text [style.color]="color()">Dialogo</text></pressable
        >
        <pressable accessibilityRole="button" (press)="surface.set('c')"
          ><text [style.color]="color()">Confirmar</text></pressable
        >
        <neu-modal
          title="Ficha"
          [open]="surface() === 'm'"
          (openChange)="surface.set('')"
          (closed)="hit($event)"
          ><neu-input label="Alias" value="Ana"
        /></neu-modal>
        <neu-confirm-dialog
          [open]="surface() === 'c'"
          (openChange)="surface.set('')"
          title="Eliminar"
          message="Quitar registro"
          intent="danger"
          (confirmed)="hit('yes')"
          (cancelled)="hit('no')"
        />
      }
      @if (page() === 25) {
        <pressable accessibilityRole="button" (press)="surface.set('b')"
          ><text [style.color]="color()">Hoja</text></pressable
        >
        <pressable accessibilityRole="button" (press)="surface.set('s')"
          ><text [style.color]="color()">Lateral</text></pressable
        >
        <neu-bottom-sheet
          title="Detalles"
          [height]="dark() ? 'auto' : 'md'"
          [open]="surface() === 'b'"
          (openChange)="surface.set('')"
          (closed)="hit('bye')"
          ><text [style.color]="color()">Contenido</text></neu-bottom-sheet
        >
        <neu-sidebar
          [open]="surface() === 's'"
          (openChange)="surface.set('')"
          title="Destinos"
          [items]="cities"
          value="p"
          [fullWidth]="dark()"
          (navigate)="hit($event)"
          ><text [style.color]="color()">Fin</text></neu-sidebar
        >
      }
      @if (page() === 26) {
        <pressable accessibilityRole="button" (press)="surface.set('t')"
          ><text [style.color]="color()">Aviso</text></pressable
        >
        <view [style.height]="320" [style.justifyContent]="'flex-end'"
          ><neu-speed-dial [actions]="cities" (activated)="hit($event)"
        /></view>
        <neu-toast
          message="Actualizado"
          [open]="surface() === 't'"
          (openChange)="surface.set('')"
          actionLabel="Undo"
          [tone]="dark() ? 'success' : 'neutral'"
          (action)="hit('undo')"
        />
      }
      @if (page() === 27) {
        <neu-calendar
          value="2024-02-29"
          min="2023-02-10"
          max="2025-08-20"
          [editable]="true"
          [events]="agenda"
          (eventEditRequested)="hit('edit' + $event.id)"
          (eventDeleteRequested)="hit('delete' + $event.id)"
          (eventCreateRequested)="hit('add' + $event.slice(-2))"
          (valueChange)="hit('d' + $event.slice(-2))"
        />
      }
      @if (page() === 28) {
        <neu-date-input
          label="Fecha"
          min="2024-02-01"
          max="2024-02-29"
          (valueChange)="hit('d' + $event.slice(-2))"
        /><neu-scheduler
          date="2024-03-06"
          [events]="meetings"
          (selected)="hit('s' + $event.id)"
          (dateChange)="hit('w' + $event.slice(-2))"
        />
      }
      @if (page() === 29) {
        <neu-carousel
          [items]="pictures"
          [autoplay]="true"
          [autoplayInterval]="60000"
          (indexChange)="hit('i' + $event)"
        /><pressable accessibilityRole="button" (press)="surface.set('bad')"
          ><text [style.color]="color()">Error local</text></pressable
        ><neu-image-viewer
          [open]="surface() === 'bad'"
          (openChange)="surface.set('')"
          [items]="broken"
          (closed)="hit('closed')"
        />
      }
      @if (page() === 30) {
        <neu-gallery
          [items]="pictures"
          [layout]="dark() ? 'mosaic' : 'grid'"
          (indexChange)="hit('i' + $event)"
        />
      }
      @if (page() === 31) {
        <neu-uploader
          [files]="sampleFiles"
          [upload]="localUpload"
          (completed)="hit('ok')"
          (filesChange)="hit('f' + $event.length)"
        />
      }</view
  ></neu-theme>`,
  styles: `
    :host {
      flex: 1;
    }
    .editor {
      height: 44px;
      font-size: 16px;
      padding: 8px;
    }
    .stage {
      padding: 24px;
      padding-top: 68px;
      gap: 12px;
    }
    .head {
      flex-direction: row;
      align-items: center;
      height: 48px;
      gap: 12px;
    }
    .action {
      font-size: 16px;
      padding: 10px;
    }
    .status {
      font-size: 14px;
    }
  `,
})
class ParityCase {
  readonly pictures = pictures;
  readonly sampleFiles = sampleFiles;
  readonly localUpload = localUpload;
  readonly broken = [
    { id: 'missing', label: 'Sin foto', uri: 'file:///neural-parity-missing.png' },
  ];
  readonly agenda = [{ id: 'a', label: 'Cita', date: '2024-02-29', description: 'Dentista' }];
  readonly meetings = [
    {
      id: '1',
      date: '2024-03-06',
      title: 'Visita',
      detail: 'Centro',
      start: '10:00',
      end: '11:00',
    },
    { id: '2', date: '2024-03-06', title: 'Salida', start: '08:15', end: '08:45' },
  ];
  readonly surface = signal('');
  readonly lanes = [
    { id: 'a', label: 'Inicio' },
    { id: 'b', label: 'Fin', limit: 1 },
  ];
  readonly tickets = [
    { id: 't', title: 'Billete', tag: 'Equipo', description: 'Mañana', column: 'a' },
  ];
  readonly samples = Array.from({ length: 36 }, (_, i) => ({
    id: String(i),
    label: 'Dato ' + String(i).padStart(2, '0'),
    description: 'Detalle',
  }));
  readonly groups = [
    {
      key: 'p',
      title: 'Ciudad',
      data: [
        { id: 'p', label: 'Paris' },
        { id: 'r', label: 'Roma' },
        { id: 'v', label: 'Viena', disabled: true },
      ],
    },
    { key: 's', title: 'Otras', data: this.samples },
  ];
  readonly tabs = [
    { id: 'one', label: 'Lunes' },
    { id: 'two', label: 'Martes' },
    { id: 'x', label: 'Miércoles', disabled: true },
    { id: 'y', label: 'Jueves' },
    { id: 'z', label: 'Viernes' },
    { id: 'last', label: 'Domingo' },
  ];
  readonly steps = [
    { id: 'a', label: 'Inicio' },
    { id: 'b', label: 'Resumen' },
  ];
  readonly records = [
    { id: 'a', name: 'Ana', age: 30 },
    { id: 'b', name: 'Luis', age: 8 },
  ];
  readonly cols = [
    {
      key: 'name',
      label: 'Cliente',
      value: (r: { id: string; name: string; age: number }) => r.name,
    },
    {
      key: 'age',
      label: 'Edad',
      align: 'end' as const,
      value: (r: { id: string; name: string; age: number }) => r.age,
    },
  ];
  readonly notices = [
    { id: 'n', label: 'Alerta', description: 'Revisar' },
    { id: 'z', label: 'Archivo', disabled: true },
  ];
  readonly nodes = [
    {
      id: 'one',
      label: 'Carpeta',
      children: [
        { id: 'a', label: 'Carta', description: 'Nota' },
        { id: 'b', label: 'Borrador', disabled: true },
      ],
    },
    { id: 'two', label: 'Factura' },
  ];
  readonly cities = [
    { id: 'p', label: 'Paris' },
    { id: 'r', label: 'Roma' },
    { id: 'v', label: 'Viena', disabled: true },
  ];
  readonly colors = [
    { id: 'a', label: 'Azul', description: 'Agua' },
    { id: 'b', label: 'Rojo', disabled: true },
    { id: 'c', label: 'Verde' },
    { id: 'c', label: 'Duplicado' },
  ];
  readonly cmds = [
    { id: 'f', label: 'Fácil', detail: 'Entrada', keywords: ['Abrir'] },
    { id: 's', label: 'Salir', disabled: true },
  ];
  readonly page = signal(START_SCENE);
  readonly result = signal('ready');
  readonly dark = signal(false);
  hit(v: string) {
    this.result.set(v);
  }
  color() {
    return this.dark() ? 'white' : 'black';
  }
  next() {
    this.dark.set(false);
    this.page.set(this.page() + 1);
    this.hit('ready');
  }
}
registerPlatformComponents(Platform.OS);
AppRegistry.registerRunnable('main', ({ rootTag }) => {
  const app = mount(Number(rootTag), ParityCase, getFabricUIManager(), {
    processColor,
    conditions: currentConditions(),
    tokens: deviceTokens(),
    resolveAssetSource: (value) => Image.resolveAssetSource(value as never),
  });
  app.applicationRef.onDestroy(watchConditions(app.engine));
});
