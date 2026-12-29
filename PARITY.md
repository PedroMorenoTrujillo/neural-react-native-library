# Paridad de los 26 componentes sencillos

Verificación local del 29 de diciembre de 2026. La referencia fue [Angular Native de Neural en 33e8f38](https://github.com/PedroMorenoTrujillo/neural-native/tree/33e8f388cfc0eb4df42f83cffa85b964cde6cdef/packages/native/src), con @neural-ui/native 0.1.0-beta.24, @ng-native 0.34.1 y los contratos de sus pruebas de presentación, controles, formularios, selección, temas, navegación y distribución. El catálogo de la referencia contiene 73 entradas. Esta fase cubre las 26 identificadas como sencillas en [INVENTORY.md](INVENTORY.md).

## Escenas ejecutadas

El [registro](tests/native/cases.json) relaciona cada entrada con su selector original y su exportación en React. [La escena React](tests/native/index.jsx) y [la de Angular](tests/native/angular/main.ts) comparten las mismas entradas y distribución. Change, Reset y Next son controles del recorrido. No se ha modificado el showcase ni duplicado el laboratorio permanente de Angular.

| Escena | Entradas | Comprobaciones |
| --- | --- | --- |
| 0 | Badge, Divider, Spinner, ProgressBar | Texto, línea decorativa, carga activa e inactiva, 65 % a 100 % y vuelta |
| 1 | Card, FormField, StatsCard, EmptyState | Contenido proyectado, ayuda y error, métrica con icono, acción Crear |
| 2 | Avatar, AvatarGroup, Timeline, MeterGroup | Iniciales, límite de personas, estado completado y reparto 1 a 3 |
| 3 | Button, IconButton, Chip | Guardar, carga, acción deshabilitada, icono, selección y eliminación |
| 4 | Checkbox, Switch, RadioGroup, Rating | Error, marcar, cambiar interruptor, elegir opción, puntuar y borrar |
| 5 | ButtonGroup, ToggleButtonGroup, Toolbar, Nav | Acción por id, bloqueo, multiselección, edición y navegación |
| 6 | Breadcrumb, DetailList, Pagination | Expandir, navegar, acción de detalle y cambio de página |

## Resultados

- Compilación TypeScript, 20 pruebas unitarias, subrutas y tipos de consumidor TSX válidos e inválidos. El tarball de React se instaló físicamente en .candidate con las dependencias pares de la instalación principal. Se verificaron el SHA-512 y los 71 archivos del paquete en la ejecución de dispositivos. Sin enlaces ni parches a node_modules.
- Aplicaciones Expo 58.1.2 Release con JavaScript embebido. Android 35 arm64 en emulador Pixel 6 con 41 pulsaciones por implementación. iOS 27.3 en simulador iPhone 17 con 39 pulsaciones y dos comprobaciones de deshabilitado por implementación. Los recorridos de React Native y de Angular Native terminaron correctamente.
- Comparación de píxeles de la zona de contenido al ancho completo. Cada plataforma tuvo 14 pares de capturas en tema claro y oscuro y cinco pares tras las acciones. Las bandas del sistema y la cabecera de control se excluyeron. Los fotogramas de los indicadores animados no se sincronizaron.

| Plataforma | Región vertical inclusiva | Pares idénticos | Diferencias en Spinner claro | Diferencias en Button cargando oscuro |
| --- | --- | --- | --- | --- |
| Android 1080 × 2400 | 315–2149 | 17 de 19 | 199 píxeles | 285 píxeles |
| iOS 1206 × 2622 | 360–2449 | 17 de 19 | 812 píxeles | 810 píxeles |

Los píxeles distintos quedaron dentro de los dos indicadores animados. La tabla compara el candidato final de React con la referencia publicada en Android y con el candidato corregido de Angular en iOS. También se completaron las 19 comparaciones contra la versión publicada de iOS, con diferencias en las mismas dos animaciones.

## Diferencias corregidas

- Switch de React Native aplicaba alignSelf flex-start en iOS. El control aparecía un píxel a la izquierda. Se centró en su contenedor. Las tres capturas de la escena 4 pasaron a ser idénticas. Se añadió cobertura de los tres tamaños.
- Spinner de Angular Native perdía la fila accesible en UIAutomator. En el árbol de la versión publicada faltaba el nombre del grupo con su estado busy. Era la única diferencia encontrada al comparar los nodos con nombre por clase, etiqueta, estado habilitado, selección, pulsación y límites en Android. La prueba de regresión falló antes del cambio. La rama local feature/spinner-accessibility de neural-native contiene la corrección en 16eef02. El nuevo APK, compilado desde un npm pack verificado del candidato, mostró «Cargando, busy» al iniciarse y «Cargando» al detenerse. La aplicación candidata de iOS pasó el recorrido completo. No se ha enviado la rama al repositorio público.
- En Angular pasaron las 56 pruebas de components.test.ts con el entorno unitario local @ng-native/testing 0.22.2. La ejecución parcial con cobertura no alcanza el umbral global del 95 %. Se repitió ese archivo sin cobertura. No se ejecutó la suite completa de Angular. El paquete candidato se compiló con el entorno 0.34.1 de la comparación nativa.

No se han comprobado dispositivos físicos, vibración real, lectura manual con TalkBack o VoiceOver ni todas las combinaciones posibles de props. Las pruebas nativas incluyeron nombres y estados accesibles y la comprobación de los resultados de las acciones. Todos los procesos y dispositivos de prueba se cerraron y se retiraron las capturas, compilaciones y archivos temporales.

## Repetición

Usar una carpeta .candidate nueva y una carpeta .native-run para los resultados. Para repetir la instalación en la misma app de prueba, usar node tests/native/prepare.cjs --refresh. El SDK de Android, el JDK, CocoaPods, Xcode y la gema xcodeproj deben estar en el entorno. Usar solo dispositivos de prueba propios.

```sh
npm ci --strict-peer-deps
npm test
npm install --no-save --strict-peer-deps --no-audit --no-fund @angular/core@22.2.2 @angular/common@22.2.2 @angular/compiler-cli@22.2.2 @angular/forms@22.2.2 @neural-ui/native@0.1.0-beta.24 @ng-native/metro@0.34.1 @ng-native/platform@0.34.1 @ng-native/components@0.34.1 @ng-native/icons@0.34.1 @ng-native/device@0.34.1 @ng-native/fabric@0.34.1 react-native-svg@15.15.4 expo-haptics@58.0.8
node tests/native/prepare.cjs
mkdir -p .native-run
(cd .native-run && ruby ../tests/native/ios-test.rb)
export EXPO_OFFLINE=1 EXPO_NO_TELEMETRY=1 NODE_ENV=production CI=1
(cd .candidate && ../node_modules/.bin/expo prebuild --no-install)
(cd .candidate/ios && pod install)
```

Definir RUN como react o angular según la ejecución. Con ANDROID_SERIAL apuntando al emulador y SIM_ID al simulador iniciado, ejecutar desde la raíz el bloque siguiente primero en React Native y después en Angular.

```sh
(cd .candidate/android && ./gradlew :app:assembleRelease --no-daemon --max-workers=3 -PreactNativeArchitectures=arm64-v8a)
adb -s "$ANDROID_SERIAL" install -r .candidate/android/app/build/outputs/apk/release/app-release.apk
node tests/native/android.cjs "$ANDROID_SERIAL" ".native-run/$RUN"
(cd .candidate/ios && xcodebuild -workspace Neuralparity.xcworkspace -scheme Neuralparity -configuration Release -destination "platform=iOS Simulator,id=$SIM_ID" -derivedDataPath ../../.native-run/build -jobs 3 CODE_SIGNING_ALLOWED=NO ONLY_ACTIVE_ARCH=YES build)
xcrun simctl install "$SIM_ID" .native-run/build/Build/Products/Release-iphonesimulator/Neuralparity.app
(cd .native-run && xcodebuild test -project Parity.xcodeproj -scheme ParityTests -destination "platform=iOS Simulator,id=$SIM_ID" -derivedDataPath TestBuild -parallel-testing-enabled NO -jobs 2 -resultBundlePath "$RUN.xcresult")
```

Para cambiar la escena aislada a la referencia de Angular, ejecutar `node tests/native/reference.cjs` y repetir el bloque de compilación y pruebas. Verificar en los logs de Metro que la entrada cambió de index.jsx a main.ts. Comparar las capturas con los mismos ajustes de pantalla y estado. Al terminar, cerrar los procesos propios, retirar exclusivamente los resultados regenerables y restaurar las dependencias declaradas con npm ci.
