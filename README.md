<p align="center">
  <img src="https://raw.githubusercontent.com/PedroMorenoTrujillo/neural-react-native-library/main/brand/neural.svg" width="72" height="72" alt="Neural UI" />
</p>

# Neural React Native

[![npm](https://img.shields.io/npm/v/@neural-ui/react-native)](https://www.npmjs.com/package/@neural-ui/react-native)
[![MIT](https://img.shields.io/badge/license-MIT-blue)](https://github.com/PedroMorenoTrujillo/neural-react-native-library/blob/main/LICENSE)

[English](#install) · [Español](#español) · [Issues](https://github.com/PedroMorenoTrujillo/neural-react-native-library/issues)

**73 React Native components for iOS and Android.** Version 0.1.0 includes typed props, modular imports, light and dark themes, form controls, navigation, data views and feedback. The library shares its design with Neural Native for Angular. It runs in React Native without an Angular runtime.

Documentation address planned for the bilingual showcase — [react-native.neuralui.org](https://react-native.neuralui.org/). While the site is being prepared, use the examples below and the TypeScript declarations included in the package.

## Install

In a React Native or Expo application, install the package from npm.

```sh
npm install @neural-ui/react-native
```

With Expo, use the Expo installer for the native dependencies. Check their versions against the table below and rebuild the development client after adding native modules.

```sh
npx expo install react-native-svg react-native-safe-area-context expo-document-picker
npx expo run:ios
npx expo run:android
```

For a bare React Native project, first configure [Expo modules](https://docs.expo.dev/bare/installing-expo-modules/) for the document picker. Install the same peers, run `npx pod-install` for iOS and rebuild your native application. The picker needs its native module even when a screen has no file upload action.

### Peer dependencies

| Package | Supported range |
| --- | --- |
| `react` | `^19.3.1` |
| `react-native` | `^0.88.2` |
| `react-native-svg` | `15.15.4` |
| `react-native-safe-area-context` | `^5.11.1` |
| `expo-document-picker` | `57.0.3 \|\| ^58.0.0` |

The reference app uses Expo SDK 58. Keep an application lockfile to reproduce native builds. Use a matching React and React Native pair when upgrading.

## First screen

```tsx
import { useState } from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { NeuButton, NeuNumberInput, NeuTheme } from '@neural-ui/react-native';
import { NeuProgressBar } from '@neural-ui/react-native/progress-bar';

export default function App() {
  const [quantity, setQuantity] = useState(2);
  return (
    <SafeAreaProvider>
      <NeuTheme scheme="system">
        <SafeAreaView style={{ padding: 20, gap: 16 }}>
          <NeuNumberInput label="Quantity" value={quantity} min={0} max={10}
            onValueChange={setQuantity} />
          <NeuProgressBar label="Capacity" value={quantity} max={10} />
          <NeuButton label="Reset" disabled={quantity === 0} onPressed={() => setQuantity(0)} />
        </SafeAreaView>
      </NeuTheme>
    </SafeAreaProvider>
  );
}
```

The example imports components from the package root and from a component subpath. `SafeAreaProvider` lets menus and popovers position themselves relative to device insets. Keep controlled values in the parent and update them in the matching change callback. Use `defaultValue` for an uncontrolled input.

## Themes and accessibility

Choose `system`, `light` or `dark` on `NeuTheme`. Pass a partial `NeuTokens` object to override the palette. Use `NeuThemeScope` to change only a subtree without inserting a layout view.

```tsx
import { NeuButton, NeuThemeScope, type NeuTokens } from '@neural-ui/react-native';

const palette: Partial<NeuTokens> = { accent: '#1452AE', onAccent: '#FFFFFF' };

export function Save({ onSave }: { onSave: () => void }) {
  return (
    <NeuThemeScope tokens={palette}>
      <NeuButton label="Save" accessibilityLabel="Save profile" onPressed={onSave} />
    </NeuThemeScope>
  );
}
```

Supply action labels in the user's language, especially for icon-only buttons. Keep the selected date separate from the month being browsed. Progress and meter values change immediately for assistive technology while the visual fill respects reduced motion. Verify your screens with VoiceOver and TalkBack.

## Components

| Group | Exports |
| --- | --- |
| Actions | `NeuButton`, `NeuIconButton`, `NeuButtonGroup`, `NeuToggleButtonGroup`, `NeuSpeedDial`, `NeuToolbar` |
| Form controls | `NeuInput`, `NeuTextarea`, `NeuNumberInput`, `NeuPassword`, `NeuInputMask`, `NeuInputOtp`, `NeuInputTags`, `NeuInlineEditor`, `NeuFormField`, `NeuCheckbox`, `NeuSwitch`, `NeuRadioGroup`, `NeuSlider`, `NeuRating`, `NeuUploader` |
| Selection | `NeuSelect`, `NeuAutocomplete`, `NeuCascadeSelect`, `NeuTreeSelect`, `NeuListbox`, `NeuPickList`, `NeuCalendar`, `NeuDateInput`, `NeuFilterBar` |
| Navigation | `NeuNav`, `NeuTabs`, `NeuStepper`, `NeuMenu`, `NeuContextMenu`, `NeuSidebar`, `NeuBreadcrumb`, `NeuPagination`, `NeuCommandPalette` |
| Surfaces | `NeuCard`, `NeuPanel`, `NeuAccordion`, `NeuDivider`, `NeuModal`, `NeuBottomSheet`, `NeuPopover`, `NeuConfirmDialog` |
| Data & media | `NeuDataView`, `NeuTable`, `NeuScheduler`, `NeuKanban`, `NeuDashboardGrid`, `NeuDetailList`, `NeuVirtualList`, `NeuSectionList`, `NeuTree`, `NeuTimeline`, `NeuStatsCard`, `NeuAvatar`, `NeuAvatarGroup`, `NeuCarousel`, `NeuGallery`, `NeuImageViewer` |
| Feedback | `NeuAlert`, `NeuBadge`, `NeuChip`, `NeuSpinner`, `NeuSkeleton`, `NeuEmptyState`, `NeuProgressBar`, `NeuMeterGroup`, `NeuToast`, `NeuNotificationCenter` |

## Support and contributions

Send questions to [support@neuralui.org](mailto:support@neuralui.org). Report a reproducible issue with the package version, platform, React Native version and a minimal example. Remove credentials and customer data before sharing it.

To contribute, fork the [repository](https://github.com/PedroMorenoTrujillo/neural-react-native-library) and open a [pull request](https://github.com/PedroMorenoTrujillo/neural-react-native-library/pulls). Use Node.js 22, run `npm ci --strict-peer-deps`, `npm test` and `node tests/package.cjs`. Include a regression test and describe the native checks performed. The unit tests use simulated native primitives.

## Español

**73 componentes para iOS y Android con React Native y TypeScript.** La versión 0.1.0 incluye formularios, navegación, superficies, datos y mensajes. Comparte el diseño de Neural Native para Angular y funciona directamente con React Native.

Dirección prevista de la documentación bilingüe — [react-native.neuralui.org](https://react-native.neuralui.org/). Mientras se prepara el sitio, consulta la [primera pantalla](#first-screen) y las declaraciones de tipos del paquete.

```sh
npm install @neural-ui/react-native
npx expo install react-native-svg react-native-safe-area-context expo-document-picker
```

Con Expo, comprueba los [rangos de dependencias](#peer-dependencies) y recompila la aplicación para iOS y Android. Si empleas React Native sin Expo, configura primero los módulos de Expo para el selector de documentos y actualiza los pods de iOS con `npx pod-install`.

Puedes importar cada componente desde la raíz o su ruta individual. Coloca `SafeAreaProvider` y `NeuTheme` en la raíz. Usa `scheme="system"` para seguir el tema del sistema y `NeuThemeScope` para personalizar una sección. Controla el valor mediante `value` y `onValueChange`, o usa `defaultValue` para el estado interno. Traduce las etiquetas de accesibilidad y comprueba la navegación con lector de pantalla.

Para solicitar ayuda, escribe a [support@neuralui.org](mailto:support@neuralui.org). Se admiten incidencias y contribuciones mediante pull request con un ejemplo reproducible y pruebas de regresión.

## License · Licencia

[MIT](https://github.com/PedroMorenoTrujillo/neural-react-native-library/blob/main/LICENSE) © 2026 Pedro Moreno Trujillo.

[NOTICE](https://github.com/PedroMorenoTrujillo/neural-react-native-library/blob/main/NOTICE) preserves the MIT attribution for portions adapted from [Neural Native for Angular](https://github.com/PedroMorenoTrujillo/neural-native). El paquete conserva la atribución MIT de las partes adaptadas de Angular Native.
