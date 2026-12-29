import 'expo';
import { Component, signal } from '@angular/core';
import { AppRegistry, Image, Platform, processColor } from 'react-native';
import { mount } from '@ng-native/platform';
import { currentConditions, deviceTokens, watchConditions } from '@ng-native/device';
import { getFabricUIManager, registerPlatformComponents } from '@ng-native/fabric';
import { View, Text, Pressable } from '@ng-native/components';
import { NeuBadgeComponent } from '@neural-ui/native/badge';
import { NeuDividerComponent } from '@neural-ui/native/divider';
import { NeuSpinnerComponent } from '@neural-ui/native/spinner';
import { NeuProgressBarComponent } from '@neural-ui/native/progress-bar';
import { NeuThemeComponent } from '@neural-ui/native/theme';

@Component({
  selector: 'parity-case',
  imports: [View, Text, Pressable, NeuBadgeComponent, NeuDividerComponent, NeuSpinnerComponent,
    NeuProgressBarComponent, NeuThemeComponent],
  template: `
    <neu-theme [scheme]="changed() ? 'dark' : 'light'">
      <view class="stage">
        <neu-badge label="Nuevo" [tone]="changed() ? 'warning' : 'neutral'" />
        <neu-divider />
        <neu-spinner label="Cargando" [showLabel]="true" [active]="!changed()" />
        <neu-progress-bar label="Descarga" [value]="changed() ? 200 : 65" />
        <pressable accessibilityRole="button" (press)="changed.set(!changed())">
          <text class="action" [style.color]="changed() ? 'white' : 'black'">{{ changed() ? 'Reset' : 'Change' }}</text>
        </pressable>
      </view>
    </neu-theme>
  `,
  styles: `
    :host { flex: 1; }
    .stage { padding: 24px; padding-top: 100px; gap: 20px; }
    .action { font-size: 16px; padding: 16px; }
  `,
})
class ParityCase {
  readonly changed = signal(false);
}

registerPlatformComponents(Platform.OS);
AppRegistry.registerRunnable('main', ({ rootTag }) => {
  const app = mount(Number(rootTag), ParityCase, getFabricUIManager(), {
    processColor, conditions: currentConditions(), tokens: deviceTokens(),
    resolveAssetSource: value => Image.resolveAssetSource(value as never),
  });
  app.applicationRef.onDestroy(watchConditions(app.engine));
});
