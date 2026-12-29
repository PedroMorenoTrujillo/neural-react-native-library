import 'expo';
import { Component, signal } from '@angular/core';
import { AppRegistry, Image, Platform, processColor } from 'react-native';
import { mount } from '@ng-native/platform';
import { currentConditions, deviceTokens, watchConditions } from '@ng-native/device';
import { getFabricUIManager, registerPlatformComponents } from '@ng-native/fabric';
import { View, Text, Pressable, TextInput } from '@ng-native/components';
import { NeuAvatarComponent } from '@neural-ui/native/avatar';
import { NeuAvatarGroupComponent } from '@neural-ui/native/avatar-group';
import { NeuBadgeComponent } from '@neural-ui/native/badge';
import { NeuBreadcrumbComponent } from '@neural-ui/native/breadcrumb';
import { NeuButtonComponent } from '@neural-ui/native/button';
import { NeuButtonGroupComponent } from '@neural-ui/native/button-group';
import { NeuCardComponent } from '@neural-ui/native/card';
import { NeuCheckboxComponent } from '@neural-ui/native/checkbox';
import { NeuChipComponent } from '@neural-ui/native/chip';
import { NeuDetailListComponent } from '@neural-ui/native/detail-list';
import { NeuDividerComponent } from '@neural-ui/native/divider';
import { NeuEmptyStateComponent } from '@neural-ui/native/empty-state';
import { NeuFormFieldComponent } from '@neural-ui/native/form-field';
import { NeuIconButtonComponent } from '@neural-ui/native/icon-button';
import { NeuMeterGroupComponent } from '@neural-ui/native/meter-group';
import { NeuNavComponent } from '@neural-ui/native/nav';
import { NeuPaginationComponent } from '@neural-ui/native/pagination';
import { NeuProgressBarComponent } from '@neural-ui/native/progress-bar';
import { NeuRadioGroupComponent } from '@neural-ui/native/radio';
import { NeuRatingComponent } from '@neural-ui/native/rating';
import { NeuSpinnerComponent } from '@neural-ui/native/spinner';
import { NeuStatsCardComponent } from '@neural-ui/native/stats-card';
import { NeuSwitchComponent } from '@neural-ui/native/switch';
import { NeuTimelineComponent } from '@neural-ui/native/timeline';
import { NeuToggleButtonGroupComponent } from '@neural-ui/native/toggle-button-group';
import { NeuToolbarComponent } from '@neural-ui/native/toolbar';
import { NeuThemeComponent } from '@neural-ui/native/theme';
import { NeuAccordionComponent } from '@neural-ui/native/accordion';
import {
  NeuPanelComponent,
  NeuPanelHeaderDirective,
  NeuPanelFooterDirective,
} from '@neural-ui/native/panel';
import { NeuAlertComponent } from '@neural-ui/native/alert';
@Component({
  selector: 'parity-case',
  imports: [
    View,
    Text,
    Pressable,
    NeuThemeComponent,
    TextInput,
    NeuAccordionComponent,
    NeuPanelComponent,
    NeuPanelHeaderDirective,
    NeuPanelFooterDirective,
    NeuAlertComponent,
    NeuAvatarComponent,
    NeuAvatarGroupComponent,
    NeuBadgeComponent,
    NeuBreadcrumbComponent,
    NeuButtonComponent,
    NeuButtonGroupComponent,
    NeuCardComponent,
    NeuCheckboxComponent,
    NeuChipComponent,
    NeuDetailListComponent,
    NeuDividerComponent,
    NeuEmptyStateComponent,
    NeuFormFieldComponent,
    NeuIconButtonComponent,
    NeuMeterGroupComponent,
    NeuNavComponent,
    NeuPaginationComponent,
    NeuProgressBarComponent,
    NeuRadioGroupComponent,
    NeuRatingComponent,
    NeuSpinnerComponent,
    NeuStatsCardComponent,
    NeuSwitchComponent,
    NeuTimelineComponent,
    NeuToggleButtonGroupComponent,
    NeuToolbarComponent,
  ],
  template: ` <neu-theme
    [tokens]="changed() && page() >= 7 ? { duration: 0 } : {}"
    [scheme]="changed() ? 'dark' : 'light'"
    ><view class="stage">
      <view class="head">
        <pressable accessibilityRole="button" (press)="changed.set(!changed())"
          ><text class="action" [style.color]="color()">{{
            changed() ? 'Reset' : 'Change'
          }}</text></pressable
        >
        <pressable accessibilityRole="button" (press)="next()"
          ><text class="action" [style.color]="color()">Next</text></pressable
        >
        @if (page() === 0) {
          <pressable accessibilityRole="button" (press)="page.set(7); changed.set(false)"
            ><text [style.color]="color()" [style.padding]="8">Motion</text></pressable
          >
        }
        <text class="status" [style.color]="color()">{{ page() }}-{{ result() }}</text>
      </view>
      @if (page() === 0) {
        <neu-badge
          label="Nuevo"
          [tone]="changed() ? 'warning' : 'neutral'"
        /><neu-divider /><neu-spinner
          label="Cargando"
          [showLabel]="true"
          [active]="!changed()"
        /><neu-progress-bar label="Descarga" [value]="changed() ? 200 : 65" />
      }
      @if (page() === 1) {
        <neu-card title="Tarjeta" variant="outlined" description="Resumen"
          ><text [style.color]="color()">Contenido</text></neu-card
        >
        <neu-form-field
          label="Correo"
          [required]="true"
          [invalid]="changed()"
          hint="Personal"
          error="Obligatorio"
          ><text [style.color]="color()">Ada</text></neu-form-field
        >
        <neu-stats-card
          label="Pedidos"
          [value]="42"
          change="+12"
          description="Semana"
          [svg]="plus"
        />
        <neu-empty-state
          title="Sin datos"
          description="Lista"
          actionLabel="Crear"
          (action)="hit('create')"
        />
      }
      @if (page() === 2) {
        <neu-avatar label="Ada Lovelace" tone="success" size="sm" /><neu-avatar-group
          [items]="items"
          [max]="changed() ? 1 : 2"
        /><neu-timeline [items]="steps" /><neu-meter-group [items]="meters" tone="success" />
      }
      @if (page() === 3) {
        <neu-button label="Guardar" [loading]="changed()" (pressed)="hit('save')" /><neu-button
          label="Bloqueado"
          variant="outline"
          [disabled]="true"
          (pressed)="hit('unexpected')"
        />
        <neu-icon-button label="Añadir" [svg]="plus" tone="success" (pressed)="hit('add')" />
        <neu-chip
          label="Angular"
          [removable]="true"
          (selectedChange)="hit('chip' + $event)"
          (removed)="hit('removed')"
        />
      }
      @if (page() === 4) {
        <neu-checkbox
          label="Acepto"
          [invalid]="changed()"
          error="Requerido"
          (checkedChange)="hit('box' + $event)"
        />
        <neu-switch label="Avisos" hint="Envío" (checkedChange)="hit('switch' + $event)" />
        <neu-radio label="Plan" [options]="items" (valueChange)="hit('radio' + $event)" />
        <neu-rating label="Puntos" (valueChange)="hit('rate' + $event)" />
      }
      @if (page() === 5) {
        <neu-button-group [items]="actions" (activated)="hit('button' + $event)" />
        <neu-toggle-button-group
          label="Filtros"
          [options]="items"
          [multiple]="true"
          (valueChange)="hit('toggle' + $event.length)"
        />
        <neu-toolbar [actions]="tools" (activated)="hit('tool' + $event)"
          ><text [style.color]="color()">Notas</text></neu-toolbar
        >
        <neu-nav [items]="pages" value="a" (navigate)="hit('nav' + $event)" />
      }
      @if (page() === 6) {
        <neu-breadcrumb [items]="path" (selected)="hit('crumb' + $event.id)" />
        <neu-detail-list [items]="details" (action)="hit('detail' + $event.id)" />
        <neu-pagination [total]="80" (pageChange)="hit('page' + $event)" />
      }
      @if (page() === 7) {
        <neu-accordion
          [items]="sections"
          [expanded]="initialIds"
          [multiple]="changed()"
          (expandedChange)="hit($event.join('') || 'none')"
        />
      }
      @if (page() === 8) {
        <neu-panel title="Detalles del panel" (collapsedChange)="hit($event ? 'shut' : 'open')">
          <text neuPanelHeader [style.color]="color()" [style.fontSize]="18">Detalles</text>
          <text [style.color]="color()">Contenido del panel</text>
          <text-input
            accessibilityLabel="Editor"
            class="editor"
            [style.color]="color()"
            (focus)="editing.set(true)"
            (blur)="editing.set(false)"
          />
          <text neuPanelFooter [style.color]="color()">Pie del panel</text>
        </neu-panel>
        <neu-panel title="Panel fijo" [collapsible]="false"
          ><text [style.color]="color()">Siempre visible</text></neu-panel
        >
        <text [style.color]="color()">{{ editing() ? 'Editing' : 'Idle' }}</text>
      }
      @if (page() === 9) {
        <neu-alert
          title="Guardado"
          message="Operación completada"
          [tone]="changed() ? 'warning' : 'success'"
          [variant]="changed() ? 'outline' : 'soft'"
          [closable]="true"
          closeLabel="Cerrar aviso"
          (visibleChange)="hit($event ? 'shown' : 'hidden')"
          (closed)="hit('closed')"
        >
          <text [style.color]="color()">Contenido extra</text>
        </neu-alert>
        <neu-alert message="Información" />
        <neu-alert message="Atención" tone="danger" variant="outline" />
        <neu-alert message="Sin icono" [showIcon]="false" />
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
  readonly initialIds = ['a'];
  readonly editing = signal(false);
  readonly sections = [
    { id: 'a', label: 'Primera opción', description: 'Una opción disponible' },
    { id: 'b', label: 'Segunda opción', description: 'Otra opción disponible' },
    { id: 'c', label: 'Bloqueada', description: 'No disponible', disabled: true },
  ];
  readonly changed = signal(false);
  readonly page = signal(0);
  readonly result = signal('ready');
  color() {
    return this.changed() ? 'white' : 'black';
  }
  hit(value: string) {
    this.result.set(value);
  }
  next() {
    this.changed.set(false);
    this.page.set((this.page() + 1) % 10);
    this.hit('ready');
  }
  readonly plus =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
  readonly items = [
    { id: 'a', label: 'Alpha' },
    { id: 'b', label: 'Beta', disabled: true },
    { id: 'c', label: 'Gamma' },
  ];
  readonly steps = [
    { id: 'a', label: 'Inicio', date: 'Lunes', done: true },
    { id: 'b', label: 'Cierre', description: 'En curso', done: false },
  ];
  readonly meters = [
    { id: 'a', label: 'Agua', value: 1 },
    { id: 'b', label: 'Tierra', value: 3 },
  ];
  readonly actions = [
    { id: 'a', label: 'Copiar' },
    { id: 'b', label: 'Cortar', disabled: true },
    { id: 'c', label: 'Pegar' },
  ];
  readonly tools = [
    { id: 'a', label: 'Nuevo', svg: this.plus },
    { id: 'b', label: 'Editar' },
  ];
  readonly pages = [
    { id: 'a', label: 'Inicio' },
    { id: 'b', label: 'Perfil', svg: this.plus },
  ];
  readonly path = [
    { id: 'a', label: 'Casa' },
    { id: 'b', label: 'Tienda' },
    { id: 'c', label: 'Moda' },
    { id: 'd', label: 'Ropa' },
  ];
  readonly details = [
    { id: 'a', label: 'Nombre', value: 'Ada', action: 'Edit' },
    { id: 'b', label: 'País', value: 'ES' },
  ];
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
