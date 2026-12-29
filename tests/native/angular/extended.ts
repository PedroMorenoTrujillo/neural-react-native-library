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
