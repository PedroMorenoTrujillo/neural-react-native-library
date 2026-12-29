# Paridad con Angular Native

[Superficies plegables](#superficies-plegables) documenta el segundo grupo.

## Los 26 componentes sencillos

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
(cd .candidate/android && ./gradlew :app:createBundleReleaseJsAndAssets --rerun :app:assembleRelease --no-daemon --max-workers=3 -PreactNativeArchitectures=arm64-v8a)
adb -s "$ANDROID_SERIAL" install -r .candidate/android/app/build/outputs/apk/release/app-release.apk
node tests/native/android.cjs "$ANDROID_SERIAL" ".native-run/$RUN"
(cd .candidate/ios && xcodebuild -workspace Neuralparity.xcworkspace -scheme Neuralparity -configuration Release -destination "platform=iOS Simulator,id=$SIM_ID" -derivedDataPath ../../.native-run/build -jobs 3 CODE_SIGNING_ALLOWED=NO ONLY_ACTIVE_ARCH=YES build)
xcrun simctl install "$SIM_ID" .native-run/build/Build/Products/Release-iphonesimulator/Neuralparity.app
(cd .native-run && xcodebuild test -project Parity.xcodeproj -scheme ParityTests -destination "platform=iOS Simulator,id=$SIM_ID" -derivedDataPath TestBuild -parallel-testing-enabled NO -jobs 2 -only-testing:ParityTests/ParityTests/testParity -resultBundlePath "$RUN.xcresult")
```

Para cambiar la escena aislada a la referencia de Angular, ejecutar `node tests/native/reference.cjs` y repetir el bloque de compilación y pruebas. Verificar en los logs de Metro que la entrada cambió de index.jsx a main.ts. Comparar las capturas con los mismos ajustes de pantalla y estado. Al terminar, cerrar los procesos propios, retirar exclusivamente los resultados regenerables y restaurar las dependencias declaradas con npm ci.

## Superficies plegables

El segundo grupo reúne las tres entradas que comparten `NeuCollapseComponent`. Reutilizan los tokens, el control de selección y las acciones existentes, sin necesitar un motor de gestos, un portal o una lista virtualizada. Se contrastaron los templates, `mobile.css`, los estilos locales y los contratos de Angular Native en `33e8f38`.

| Escena | Acciones y comprobaciones |
| --- | --- |
| 7 · Accordion | Selección única y múltiple, opción bloqueada, contenido expandido y retirada del contenido al cerrar. |
| 8 · Panel | Cabecera personalizada, editor con foco, pie proyectado, cierre y reapertura con y sin animación, panel fijo que permanece visible. La señal de edición debe volver a Idle al perder el foco. |
| 9 · Alert | Variantes tonal y de contorno, iconos semánticos y ocultos, contenido adicional, botón con nombre accesible y cierre. |

Se ejecutaron apps Expo 58.1.2 Release en el Mac, con un emulador Android 35 Pixel 6 arm64 y un simulador iOS 27.3 iPhone 17. El recorrido usa tema claro con duración normal y oscuro con duración cero. Cada implementación recibió 18 pulsaciones en Android y 17 en iOS, donde XCTest comprueba directamente que la opción bloqueada está deshabilitada.

### Fallo de foco en Angular Native

Con `@neural-ui/native@0.1.0-beta.24`, cerrar Panel con duración cero retiraba el editor antes de recibir su evento nativo de desenfoque. El indicador se quedaba en Editing en ambas plataformas. Se reprodujo también en el primer candidato de React. La corrección retiene brevemente el contenido oculto e inactivo para entregar el evento. Al reabrir se cancela la retirada pendiente. La aplicación de prueba comprueba el evento del campo, sin simularlo desde la cabecera.

La referencia final fue un tarball local de la biblioteca Angular de la rama `feature/collapse-focus`, commit `a4c994c` basado en `33e8f38`. La prueba de regresión falló antes del cambio. Pasaron 91 pruebas en siete archivos de Angular, incluidas las dos de foco. La rama de Spinner `feature/spinner-accessibility` en `16eef02` sigue separada. Ninguna de las dos correcciones se ha integrado ni publicado.

### Resultado de la comparación

Se comparó el ancho completo de la zona de contenido tras estabilizar cada acción. Los diez estados son `7light`, `7single`, `7dark`, `8light`, `8closedlight`, `8dark`, `8closeddark`, `9light`, `9dark` y `9closed`.

| Plataforma | Región vertical inclusiva | Pares idénticos | Píxeles distintos |
| --- | --- | --- | --- |
| Android 1080 × 2400 | 315–2149 | 10 de 10 | 0 |
| iOS 1206 × 2622 | 360–2449 | 10 de 10 | 0 |

Los seis estados anteriores al fallo también coincidieron con la versión publicada en las dos plataformas. En Android se compararon 123 apariciones de nodos con nombre o texto en las diez escenas. Coincidieron el orden, nombre, clase, zona, habilitación, capacidad de pulsación, marca y selección. En iOS se usaron las consultas de XCTest para comprobar la presencia, retirada y deshabilitación de los elementos relevantes.

Las primeras comparaciones revelaron que el botón de Alert no estaba centrado y que al cerrar se perdía el espacio entre elementos. Se conservaron los contenedores equivalentes a los hosts de Angular y el trazado único del icono informativo generado por `@ng-native/icons`. Tras estos cambios se regeneró el bundle Android y se verificó la inclusión del nuevo trazado en el mapa de fuentes.

Pasaron la compilación, 27 pruebas unitarias de React, el consumidor TSX y la comprobación de los 79 archivos del tarball instalado. Hay pruebas de duración, interrupción, movimiento reducido, accesibilidad durante la salida, orden de eventos y foco externo. No se midió cada fotograma de animación ni se probaron dispositivos físicos, VoiceOver o TalkBack manualmente. El bloque usa pulsaciones, sin gestos de arrastre.

### Repetir las escenas 7 a 9

Seguir la preparación anterior, con un único candidato a la vez. Ejecutar `node tests/native/android.cjs "$ANDROID_SERIAL" ".native-run/$RUN" --motion` en Android. En el comando de XCTest usar `-only-testing:ParityTests/ParityTests/testCollapse` y una carpeta de resultados distinta para cada ejecución. El botón Motion lleva a las escenas nuevas.

Para reproducir el fallo usar la referencia publicada de la preparación anterior. Para comprobar la corrección, compilar el paquete Angular de `a4c994c` con Angular 22.2.2 y `@ng-native` 0.34.1 y generar su tarball con `npm pack`. Instalar el tarball como dependencia local de la app aislada antes de ejecutar `node tests/native/reference.cjs`. Mantener las dependencias pares en la instalación superior y comprobar que el paquete físico de la candidata contiene la corrección en `dist/foundation/motion.js`. Ejecutar de nuevo ambas compilaciones Release y los recorridos. No se necesitan cambios del showcase.
