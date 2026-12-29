import 'expo';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { AppRegistry, Image, Platform, processColor } from 'react-native';
import { mount } from '@ng-native/platform';
import { currentConditions, deviceTokens, watchConditions } from '@ng-native/device';
import { getFabricUIManager, registerPlatformComponents } from '@ng-native/fabric';
import { View } from '@ng-native/components';
import { NeuAccordionComponent } from '@neural-ui/native/accordion';
import { NeuAlertComponent } from '@neural-ui/native/alert';
import { NeuButtonComponent } from '@neural-ui/native/button';
import { NeuIconButtonComponent } from '@neural-ui/native/icon-button';
import { NeuPanelComponent } from '@neural-ui/native/panel';
import { NeuSpinnerComponent } from '@neural-ui/native/spinner';
import { NeuSwitchComponent } from '@neural-ui/native/switch';
import { NeuThemeComponent } from '@neural-ui/native/theme';
import { items, phase, play, plus } from './timeline';

@Component({
  selector: 'timing-case',
  imports: [
    View,
    NeuThemeComponent,
    NeuAccordionComponent,
    NeuAlertComponent,
    NeuButtonComponent,
    NeuIconButtonComponent,
    NeuPanelComponent,
    NeuSpinnerComponent,
    NeuSwitchComponent,
  ],
  template: `<neu-theme scheme="light" [tokens]="s().tokens">
    <view class="stage">
      <view [style.height]="16" [style.backgroundColor]="s().marker" />
      <view class="busy">
        <neu-spinner [active]="s().busy" />
        <neu-button label="Carga" [loading]="s().busy" />
        <neu-icon-button label="Nuevo" [svg]="plus" [loading]="s().busy" />
      </view>
      <neu-button label="Acción" [disabled]="s().open" [fullWidth]="true" />
      <neu-switch label="Avisos" [checked]="s().open" />
      <neu-accordion [items]="items" [expanded]="s().expanded" />
      <view [style.height]="10" [style.backgroundColor]="'#00ff00'" />
      <neu-panel title="Panel" [collapsed]="!s().open">
        <view [style.height]="72" [style.backgroundColor]="'#000000'" />
      </neu-panel>
      <view [style.height]="10" [style.backgroundColor]="'#ff00ff'" />
      <neu-alert message="Aviso" [visible]="s().open" />
      <view [style.height]="10" [style.backgroundColor]="'#ff0000'" />
    </view>
  </neu-theme>`,
  styles: `
    :host {
      flex: 1;
    }
    .stage {
      padding-top: 68px;
      padding-left: 20px;
      padding-right: 20px;
    }
    .busy {
      flex-direction: row;
      align-items: center;
      gap: 20px;
      height: 72px;
    }
  `,
})
class TimingCase {
  readonly s = signal(phase(0));
  readonly items = items;
  readonly plus = plus;
  constructor() {
    inject(DestroyRef).onDestroy(play((s) => this.s.set(s)));
  }
}
registerPlatformComponents(Platform.OS);
AppRegistry.registerRunnable('main', ({ rootTag }) => {
  const app = mount(Number(rootTag), TimingCase, getFabricUIManager(), {
    processColor,
    conditions: currentConditions(),
    tokens: deviceTokens(),
    resolveAssetSource: (value) => Image.resolveAssetSource(value as never),
  });
  app.applicationRef.onDestroy(watchConditions(app.engine));
});
