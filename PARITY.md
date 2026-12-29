# Paridad con Angular Native

[Superficies plegables](#superficies-plegables) documenta el segundo grupo. [Medición temporal de las 29 entradas](#paridad-temporal-de-las-29-entradas) recoge las transiciones y la carga.

## Foco de superficies ancladas en React Native Web

En el showcase local se reprodujo un diálogo sin nombre accesible en Menu, Select y Popover. El botón para descartar y el contenido ya tenían nombre. El SDK transmite ahora la etiqueta del activador a Modal en web. ChoiceField usa el texto de reserva cuando falta la etiqueta. No se modifica la rama nativa.

En Chromium con el paquete instalado desde npm pack se comprobaron el nombre del diálogo, Intro, Tab, Mayús+Tab, Escape y el retorno al activador en los tres casos. React Native Web enfoca el primer control de cierre. Angular Web enfoca el diálogo. Tab lleva a la misma acción en ambos. Se mantiene disponible el cierre de teclado, incluso si no hay opciones habilitadas. La regresión unitaria incluye Context Menu y comprueba que iOS no reciba la prop de web. Los simuladores no se volvieron a compilar para este cambio exclusivo de Web.

## Estado del catálogo

Las [73 entradas](INVENTORY.md) tienen implementación y recorridos en emulador Android y simulador iOS. La [matriz](MATRIX.md) recoge por componente las pruebas, el contrato de propiedades y eventos, los estilos y el rendimiento compartido en 32 escenas. Se comprueban automáticamente las dos paletas base, las fórmulas de 45 variables y la correspondencia entre inventario de pruebas, exportaciones y fichas de resultados.

La [revisión conjunta](#revisión-conjunta-de-la-biblioteca-angular) resolvió el teclado de solo lectura y las etiquetas duplicadas del OTP. Persisten diferencias de un píxel en algunos límites Android y de color en la etiqueta inactiva de SpeedDial en iOS. Se detallan en las fichas afectadas. No se han probado todas las variantes, la locución con lector de pantalla, dispositivos físicos ni el rendimiento de cada control aislado. No se certifica identidad total.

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

## Paridad temporal de las 29 entradas

La prueba temporal usa el mismo APK o aplicación de simulador que el laboratorio, recompilado en Release con una entrada de medición. La referencia de código es `33e8f38` y la comparación se ejecutó contra `@neural-ui/native@0.1.0-beta.24` con `@ng-native` 0.34.1. No se usaron las ramas locales de Spinner ni de foco en esta medición. La escena no contiene un editor.

| Entradas | Movimiento observado en el código |
| --- | --- |
| Accordion, Panel, Alert | Altura medida y opacidad con salida cúbica. Accordion también gira la flecha de 0 a 180 grados. Con el token de 120 ms, abrir dura 216 ms y cerrar 180 ms. El límite es 1000 ms. |
| Spinner, Button, IconButton | Indicadores de carga del sistema. Button añade una transición de opacidad de 120 ms. La pulsación de IconButton cambia de opacidad directamente. |
| Switch | Control y animación propios del sistema. |
| ButtonGroup, ToggleButtonGroup, Toolbar | Cambio inmediato de estado al pulsar y soltar. |
| Avatar, AvatarGroup, Badge, Breadcrumb, Card, Checkbox, Chip, DetailList, Divider, EmptyState, FormField, MeterGroup, Nav, Pagination, ProgressBar, RadioGroup, Rating, StatsCard, Timeline | Sin transición programada en el componente. Esto no cubre efectos propios del sistema al cargar imágenes ni desplazamientos nativos. |

### Qué cambió

La opacidad de Button usaba la curva predeterminada de Animated. El compilador de estilos de Angular Native resuelve la transición sin curva explícita como `cubic-bezier(0.25, 0.1, 0.25, 1)`. Se igualó la curva y se aplicó el cambio antes de pintar. El botón y las superficies comparten la lectura de movimiento reducido. Un aviso del sistema prevalece sobre una respuesta inicial que llegue tarde. La prueba de curva falló antes de corregirla y ahora cubre interrupción y movimiento reducido.

En la fila de prueba se eliminó un contenedor que centraba indebidamente Button. IconButton reproduce su propio host Angular, que sigue la alineación del padre mientras el control interior se alinea al inicio. Se retiró el contenedor equivalente de Alert.

### Cómo se midió

Se sincronizaron los vídeos por el cambio de la banda azul o negra del mismo render que modifica las propiedades. El analizador usa las marcas de tiempo originales y normaliza la anchura a 411 muestras en Android y 402 en iOS. Las distancias entre las bandas de color aíslan las alturas de las tres superficies. El canal rojo muestrea la opacidad del botón sobre el fondo claro. Cada secuencia abre, cierra, invierte dos veces la dirección a intervalos programados de 85 ms, vuelve a cerrar y repite con duración cero. Al final se mantiene pulsado el botón durante 550 ms con ADB o XCTest.

Las cifras son milisegundos desde la marca hasta la primera muestra que se mantiene dentro de dos puntos del destino (tres niveles de rojo para Button). No son las duraciones configuradas en el código. Las parejas indican apertura y cierre de la primera transición completa. En Button indican deshabilitar y habilitar.

| Plataforma y biblioteca | Fotogramas útiles | Accordion | Panel | Alert | Button |
| --- | ---: | ---: | ---: | ---: | ---: |
| Android Angular | 439 | 202 / 111 | 202 / 178 | 249 / 145 | 119 / 111 |
| Android React | 435 | 182 / 119 | 251 / 208 | 209 / 189 | 142 / 85 |
| iOS Angular | 398 | 150 / 133 | 170 / 150 | 170 / 150 | 116 / 133 |
| iOS React | 407 | 153 / 124 | 170 / 140 | 170 / 140 | 120 / 124 |

La mayor separación en esta tabla es de 49 ms en Android al abrir Panel y de 10 ms en iOS. Los intervalos entre muestras durante los primeros 320 ms alcanzaron 40 ms en Android y 22 ms en iOS. El registro mide capturas del emulador y simulador y puede incluir demoras de medición, planificación y codificación. No demuestra sincronía fotograma a fotograma.

- Las dos inversiones produjeron estados intermedios y la reapertura alcanzó la altura de destino. Al cerrar de nuevo se recuperó la altura mínima. No hubo inversiones inesperadas mayores de tres unidades en las alturas ni en el botón en las fases 1 a 8. Ninguna muestra mostró en blanco el cuerpo negro de Panel con más de 40 puntos desplegados. Esto no descarta defectos más breves que el muestreo.
- La flecha giró y volvió a su orientación de reposo. El último cambio de la región de la flecha por encima de 0,4 niveles medios de rojo se registró a 154 / 145 ms en Angular y 209 / 189 ms en React para Android. En iOS fue a 170 / 165 ms y 170 / 157 ms respectivamente. El ángulo no se estimó a partir de los píxeles.
- En la pulsación larga se alcanzó el mismo nivel de rojo en ambas implementaciones (48 en Android y 46 en iOS), compatible con la opacidad 0,8 sobre el fondo. Al soltar volvió a cero. La opacidad en estado deshabilitado es 0,45. Las pruebas unitarias comprueban también la cancelación al soltar antes de completar la transición.
- Switch conservó la animación propia del sistema. Con el mismo umbral, el último cambio detectado al activarlo y desactivarlo en Android se produjo a 265 / 281 ms en Angular y 281 / 250 ms en React. En iOS fue a 500 / 350 ms y 436 / 355 ms. El token de duración cero de la biblioteca no detiene la animación nativa del interruptor.

### Indicadores de carga y movimiento reducido

Se midió el cambio absoluto medio del canal rojo entre fotogramas en zonas fijas de Spinner, Button e IconButton, en ese orden, entre 500 y 4000 ms después de reactivar la carga. Las muestras se tomaron a la frecuencia variable de cada vídeo. Es una medida de actividad, no de velocidad.

| Plataforma | Angular | React |
| --- | --- | --- |
| Android | 2,20 · 0,35 · 0,42 | 2,19 · 0,35 · 0,41 |
| iOS | 3,39 · 1,09 · 0,64 | 3,33 · 1,08 · 0,63 |

Al detener la carga, los tres valores quedaron a cero en ambas plataformas con los ajustes normales. Tras reactivarla se compararon ventanas de 19 × 19 muestras entre pares de fotogramas separados entre 300 y 1700 ms, agrupados en intervalos de 50 ms. En los tres indicadores de ambas bibliotecas las dos coincidencias más próximas se agruparon en 1450 y 1500 ms en Android y en 800 y 1600 ms en iOS. Las coincidencias no determinan por sí solas el periodo exacto de rotación. En capturas PNG de la escena estabilizada, todas las diferencias entre bibliotecas dentro de la franja de 68 a 760 puntos quedaron dentro de los tres indicadores activos.

Con duración cero no hubo alturas ni opacidades intermedias en los puntos medidos. Se repitió la escena con movimiento reducido del sistema (Android con las tres escalas a cero e iOS con ReduceMotionEnabled). En Android se analizaron 35 fotogramas de Angular y 33 de React. En iOS fueron 355 y 353. Se observaron cambios directos de estado, con hasta 43 ms entre la marca y la primera apertura completa. En Android los indicadores dejaron de girar. En iOS los indicadores y el interruptor conservaron actividad en ambas implementaciones. No se forzó su parada desde la biblioteca.

### Repetir la medición temporal

1. Seguir la preparación del laboratorio anterior. En la candidata de React copiar `tests/native/timing.jsx` como `.candidate/index.jsx`. Para Angular ejecutar `node tests/native/reference.cjs` y copiar `tests/native/angular/timing.ts` como `.candidate/main.ts`. En ambos casos copiar `tests/native/timeline.ts` a `.candidate/timeline.ts` antes de compilar la aplicación Release. Alternar las dos implementaciones en la misma candidata.
2. En un emulador Pixel 6 API 35 con densidad 420, iniciar `adb -s "$ANDROID_SERIAL" shell screenrecord --time-limit 12 --size 720x1600 --bit-rate 10M /data/local/tmp/timing.mp4` antes de lanzar la aplicación en frío. Usar el número de serie del emulador en cada comando. Tras el arranque esperar 8,3 s y ejecutar `adb -s "$ANDROID_SERIAL" shell input swipe 500 485 500 485 550`. Recuperar el vídeo mediante `adb -s "$ANDROID_SERIAL" pull`.
3. En el simulador iPhone 17 iOS 27.3 iniciar `xcrun simctl io "$SIM_ID" recordVideo --codec=h264 timing.mp4` antes de ejecutar XCTest con `-only-testing:ParityTests/ParityTests/testTiming`. Detener la grabación con SIGINT. Para el pase de movimiento reducido en iOS se lanzó la app con simctl sin repetir la pulsación larga.
4. Ejecutar `node tests/native/measure.cjs timing.mp4 android` o sustituir el último argumento por `ios`. Requiere ffmpeg y ffprobe. La salida JSON resume las diez fases. Los valores nulos indican que no hubo una muestra válida en esa ventana. Las regiones están ajustadas a esos dispositivos y al tamaño de texto predeterminado. Conservar el informe de texto y retirar vídeos, capturas y candidatos temporales.

Se inventariaron las 29 entradas y se grabaron las siete con transición o control animado. Theme se usó como proveedor. Las pulsaciones inmediatas de los grupos y Toolbar se cubren con el recorrido base y sus pruebas de estado. No se realizó una prueba física ni una sesión manual con lector de pantalla.

La verificación final usó ocho grabaciones con 2455 fotogramas útiles en total. Pasaron 29 pruebas unitarias, compilación TypeScript, consumo TSX desde el paquete físico e instalación limpia con dependencias pares estrictas. Se verificaron los 79 archivos del tarball y el SHA-512 coincidió con el del candidato final grabado.

## Campos de texto y edición

Se contrastaron los templates, `text-control.ts`, `mobile.ts`, los estilos comunes y las pruebas de edición de la revisión `33e8f38`. Se reutilizaron las funciones TypeScript de formato y límites numéricos. El TextInput controlado de React Native se encarga de reconciliar el texto con el editor del sistema.

Las escenas 10 y 11 cubren Input, Textarea, Password, InputMask, NumberInput e InlineEditor. Se escribió con el teclado nativo automatizado en ambos sistemas, se limitó el alias a seis caracteres, se editó texto multilínea, se alternó la visibilidad de la contraseña, se probó el último intervalo de 4 a 5 y vuelta a 4, se canceló y guardó un borrador y se verificó que el modelo `1234` se muestra como `12-34`. Se compararon tema claro y oscuro, validación, lectura, deshabilitación y controles de edición. Ninguno introduce una animación de biblioteca nueva. La transición de opacidad de Button ya se midió en la sección temporal. No se midió la animación del teclado ni la composición de un IME predictivo.

Se ejecutaron dos aplicaciones Expo Release, una por implementación, primero en emulador Pixel 6 API 35 y simulador iPhone 17 iOS 27.3. La zona de contenido coincide en seis pares por plataforma, incluidos los estados de contraseña visible y editor abierto. El icono del ojo usa el mismo trazado combinado que el motor de Angular. En Android se corrigió el estado accesible inicial de solo lectura. En el árbol de UIAutomator hay una diferencia de metadatos al pasar de deshabilitado a solo lectura. El campo «Solo lectura» aparece con enabled=false en ambos y clickable=true en Angular frente a false en React después del cambio de tema. Se mantuvo la protección de edición en React. No se ha demostrado una edición indebida en Angular. El resto de las comparaciones de nombre, clase, límites, activación, marcado y selección coincidieron. Las pruebas unitarias de esta entrega suman 35.

Para repetir, preparar la candidata como en la primera sección y ejecutar `node tests/native/extended.cjs 10 react`. Para la referencia ejecutar `node tests/native/reference.cjs` y luego `node tests/native/extended.cjs 10 angular`. Compilar cada entrada en Release antes de lanzar el recorrido. Pasar `--fields` al controlador Android y `-only-testing:ParityTests/ParityTests/testFields` a XCTest. Se usa una única candidata. Los resultados se comparan por escena en la misma región vertical y con los mismos ajustes de pantalla que las pruebas anteriores.

## Búsqueda y filtros

Coincidieron los 12 pares de capturas de la zona de contenido y los 118 registros Android de nodos con nombre o texto, incluidas sus áreas y estados. Las dos implementaciones completaron los recorridos Release en el emulador Android y el simulador iOS.

Las escenas 12 y 13 comparan Autocomplete, Listbox, CommandPalette y FilterBar. Se probaron texto escrito, filtrado de ciudades y selección por id, exclusión de duplicados, selección múltiple, opción inactiva, presentación en tarjetas y plana, búsqueda de «Fácil» mediante «fac», selección de filtros y limpieza. Los componentes reutilizan la pulsación de Button y no incorporan curvas ni gestos propios. Las pruebas unitarias comprueban además la sustitución externa de la consulta, las plantillas, el foco del filtro y el orden de los eventos. Se verificaron 39 pruebas, la compilación, el consumidor TSX y los 105 archivos del paquete físico.

Para repetir la preparación del bloque de campos, sustituir el número de escena por 12, usar `--search` en Android y `testSearch` en XCTest.

## Navegación, datos y jerarquía

Las escenas 14 a 16 cubren Tabs con TabPanel, Stepper, DashboardGrid con DashboardTile, Table, Tree y NotificationCenter. Los dos componentes auxiliares no suman entradas. Se usaron Expo Release sobre el emulador Pixel 6 API 35 y el simulador iPhone 17 iOS 27.3. Se probó el cambio de tema claro y oscuro, cambio de panel y arrastre hasta la última pestaña, avance, fin y vuelta del asistente, reordenación de tarjetas, ordenación y selección de filas, apertura, selección y cierre de ramas y lectura individual y conjunta de notificaciones.

### Regresión de Tabs en la referencia

Con `@neural-ui/native@0.1.0-beta.24`, UIAutomator no encontraba «Domingo» después de deslizar y XCTest lo encontraba fuera del área pulsable. En Android el contenido medía 954 px, igual que la ventana, aunque el último botón acababa en 1410 px. La rama local independiente `feature/tabs-horizontal-scroll` de Neural Native, commit `77955cd` sobre `33e8f38`, sustituye el mínimo porcentual de la fila por crecimiento flexible tanto en el contenido como en la fila. El test de regresión falló en la base y pasaron los tres tests de Tabs con el cambio. Con el paquete corregido, el contenido de ambas implementaciones mide 1410 px en Android y el deslizamiento permite pulsar la última pestaña y ver «Final» en ambos sistemas. Se mantuvieron separadas las correcciones de Spinner y Collapse.

Para reproducir, preparar la app aislada como en los bloques anteriores. Usar `node tests/native/extended.cjs 14 react` para React. Para Angular usar `node tests/native/reference.cjs` y `node tests/native/extended.cjs 14 angular`. Para la referencia corregida instalar antes en esa app el `npm pack` de `77955cd` compilado con Angular 22.2.2 y `@ng-native` 0.34.1. Se comprobaron el SHA-512 y los 537 archivos de ese paquete físico. Compilar cada entrada en Release y ejecutar el controlador Android con `--data` o XCTest con `testData`.

### Imagen, accesibilidad y movimiento

La referencia corregida coincide píxel a píxel en 10 de 10 pares de capturas iOS y en 9 de 10 pares Android en la región de contenido. En Android se compararon las filas de píxeles 315 a 2149 y en iOS de 360 a 2449. En `15active` difieren 424 píxeles en los controles de DashboardGrid después de intercambiar las tarjetas. Los extremos derechos de «Move later Compras» y «Move later Ventas» están en 488 y 977 px en React frente a 487 y 978 px en Angular. Coinciden antes de moverlas. Se conservaron las mismas reglas de distribución flexible sin correcciones de píxeles por posición. Coincidieron 242 de 244 registros Android con nombre o texto, incluidos clase, estado y límites. Las dos diferencias son los límites anteriores. El icono de archivo de Tree usa el trazado combinado de Angular.

En estos seis componentes no hay curvas ni duraciones personalizadas ni una variante propia para movimiento reducido. Tabs delega arrastre y retorno elástico en el desplazamiento nativo. Una grabación local por plataforma e implementación siguió el texto «Jueves» mediante desplazamiento horizontal de la región de glifos y marcas de tiempo de los fotogramas. Se usó un arrastre Android de 380 ms de (884, 395) a (110, 395) y el gesto de XCTest de la escena 14. Los tiempos se cuentan desde el primer cambio visible hasta el máximo y hasta la primera muestra de la posición final, respectivamente.

| Sistema y biblioteca | Pico en px | Final en px | Hasta el pico en ms | Hasta la muestra final en ms |
| --- | ---: | ---: | ---: | ---: |
| Android Angular | 470 | 456 | 403 | 663 |
| Android React | 475 | 456 | 467 | 751 |
| iOS Angular | 668 | 580 | 484 | 1517 |
| iOS React | 668 | 580 | 500 | 1067 |

Se observó avance y retorno sin inversión adicional en las muestras. El simulador dejó intervalos irregulares al final, incluido un salto de 328 ms entre los últimos dos desplazamientos de Angular en iOS. Los tiempos de la última muestra no miden con precisión cuándo se detuvo el desplazamiento. Una ejecución por caso no certifica igualdad temporal ni rendimiento físico. No se repitió la prueba del ajuste del sistema de movimiento reducido para estos controles. No se probaron dispositivos físicos ni lectores de pantalla.

### Balance de las 16 incorporaciones

En los tres grupos coinciden 43 de 44 pares de capturas de contenido y 456 de 459 registros Android. Quedan la diferencia de metadatos de solo lectura y los dos bordes de DashboardGrid. Pasaron instalación limpia offline con pares estrictos, compilación TypeScript, 45 pruebas React, consumo TSX y verificación de los 119 archivos del paquete físico. Al reconstruir con el README previo a la documentación del grupo se obtuvo el mismo SHA-512 que en el paquete probado en los dos sistemas. Se retiraron los archivos multimedia, las compilaciones de prueba y los dos dispositivos virtuales temporales.

## Código, etiquetas, ajuste y carga

Las escenas 17 y 18 añaden InputOtp, InputTags, Slider y Skeleton. Contra la beta 24 se compararon 6 pares por sistema en Release con las dimensiones y la región de contenido de las escenas anteriores. Coincidieron los 12 pares. Se tocaron cuatro teclas reales del teclado numérico del simulador, se verificó la emisión del código completo, se añadió y retiró una etiqueta y se ajustó el nivel por botón y arrastre hasta el máximo y vuelta. Con el teclado frío faltó la primera cifra en la primera ejecución iOS. El recorrido ahora espera la aparición del teclado y su estabilización antes de teclear.

**Accesibilidad.** Android incluye 20 registros adicionales en React en las tres muestras de OTP, correspondientes a espacios en las casillas vacías y a etiquetas generadas en sus grupos. Cada casilla está excluida como destino accesible y no recibe foco, con una única entrada de texto. Falta validar la locución en TalkBack y VoiceOver. De 103 registros con nombre o texto de la referencia, coinciden 102. Al volver del estado deshabilitado a solo lectura, ambos campos están deshabilitados para edición y persiste la diferencia de clickable de la escena 10. En la prueba local, enviar explícitamente disabled=false reactivó el teclado de Android aunque editable fuese falso. Se mantuvo la protección y se añadió una comprobación nativa del teclado tras el cambio. Los dos bordes de DashboardGrid de la escena 15 siguen registrados. No se introdujeron desplazamientos específicos de un dispositivo.

**Movimiento.** El foco OTP usa 150 ms y la curva CSS ease, con animación nativa de borde y fondo. La primera implementación en JS saltó al color final en una grabación iOS. Con el controlador nativo, el canal rojo del fondo pasó en muestras sucesivas por 254, 250, 246, 244, 241 y 240 en iOS React. En Angular se observaron 254, 250, 246, 244 y 241. En Android también se observaron pasos intermedios. El gesto del Slider conserva el control del responder y limita la posición a la zona útil entre los márgenes de 12 unidades.

Skeleton usa dos tramos de 720 ms con el tema estándar, de 1 a 0,4 y vuelta, sin bloquear interacciones. Se siguió una región interior de 8 × 8 px con las marcas temporales de los vídeos locales. Entre centros de máximos del canal rojo se observaron 1514 y 1507 ms en Android React frente a 1481 y 1467 ms en Angular. En iOS React fueron 1499 y 1503 ms frente a 1501 y 1499 ms en Angular. La medición es aproximada por la compresión, los intervalos de captura y la sincronización entre ciclos. Con la escala de transición del emulador a cero, los dos pulsos desaparecieron y el foco de OTP cambió sin pasos observables. Se restauró la escala 1,0. No se cambió la preferencia de movimiento del simulador iOS.

Repetir con el lanzador de escenas extendidas en 17, `--controls` y `testControls`. El recorrido de movimiento iOS es `testControlMotion`. En Android, tras tocar la primera posición del código y avanzar a la siguiente escena, arrastrar el nivel hasta 100 para activar el pulso. Las mediciones no certifican todas las variantes.

## Comparación de actualización por escena

[La matriz](MATRIX.md) asigna cada medición a los componentes de la escena. El guion [bench.cjs](tests/native/bench.cjs) genera una entrada temporal en la app aislada, con la misma función de prueba en ambos motores. Se usa `node tests/native/bench.cjs react base` o `node tests/native/bench.cjs angular base` tras preparar el paquete correspondiente. Sustituir `base` por `extended` para escenas desde la 10. Tras cada build Release, iniciar la app y recoger el texto entre Bench y End con UIAutomator o con `testBenchmark` de XCTest.

Se usó la referencia publicada de Angular para el rendimiento, con las limitaciones funcionales indicadas para las ramas locales. Cada escena espera 400 ms, alterna el tema ocho veces y descarta las dos primeras. Se registra con performance.now el intervalo entre la petición de cambio en un fotograma y el segundo callback de requestAnimationFrame. Cada dato de la matriz muestra mediana y máximo de las seis muestras restantes. La espera de 125 ms entre cambios es idéntica en las dos implementaciones. Se usaron el mismo emulador Android y el mismo simulador iOS, el mismo contenido y los mismos estados iniciales. La medición incluye planificación de JS y el intervalo de refresco. No mide tiempo de GPU, memoria ni latencia hasta el píxel visible. Tampoco aísla el coste de cada hijo de la escena. Por eso se mantienen pendientes las pruebas de rendimiento en dispositivos físicos y cargas largas.

## Listas y organización

En las escenas 19 a 21 se probaron Kanban, PickList, VirtualList, SectionList y DataView. Ambos recorridos Release cambiaron una tarjeta de columna, añadieron, reordenaron y eliminaron opciones, seleccionaron filas por identidad, solicitaron actualización y verificaron ordenación y filtrado por teclado. En Android se desplazó y pulsó una fila inicialmente recortada. En iOS se exigió que la primera dejara de ser pulsable tras el arrastre.

Coincidieron los 20 pares de imágenes de contenido claro, oscuro y activo. La primera comparación de DataView en Android mostró diferencias crecientes por la medición del texto vacío. La altura mínima de una descripción vacía se toma de la misma línea del texto secundario. Se repitió la escena en las dos plataformas. Coincidieron los 213 nodos Android con nombre o texto y rectángulo de área positiva. Sin descartar los rectángulos vacíos o invertidos, UIAutomator registró 265 filas o controles en Angular y 217 en React. El reciclado de FlatList y SectionList no es idéntico al de Angular Native. En particular, el salto a una fila sin medir usa una estimación a partir de las ya medidas. No se garantiza precisión en saltos lejanos de altura variable.

Para DataView se midió la posición del texto sobre una franja de vídeo normalizada a 360 muestras verticales. En el primer cambio de orden grabado en iOS, el borde superior de la primera etiqueta ocupó las posiciones 17, 75, 125, 166, 108, 81, 60, 44, 33, 25, 20, 18 y 17 en ambas implementaciones. Entre la primera posición distinta y la vuelta a 17 pasaron 184 ms en React y 183 ms en Angular. El código usa 216 ms y salida cúbica. En Android se observaron posiciones intermedias en los dos motores y ninguna al desactivar transiciones en el emulador. La grabación de movimiento y la primera medición de rendimiento preceden al ajuste de la altura vacía. La inversión a mitad de transición se probó también con un valor de desplazamiento intermedio en la prueba de React. La muestra no permite excluir saltos entre fotogramas capturados.

Repetir con escena inicial 19, `--lists` y `testLists`, o solo la escena 21 con `--rows` y `testRows`. El gesto de inversión está en `testSortMotion`. Para medir el grupo, usar `extended 19` en la entrada de rendimiento de cada biblioteca. La matriz registra las muestras por escena.

## Menús y selectores anclados

Escenas 22 y 23 de Expo Release en Pixel 6 API 35 emulado e iPhone 17 iOS 27.3 simulado. Menu, ContextMenu, Popover, Select, TreeSelect y CascadeSelect usan la misma función de geometría de Angular, incluido el límite del teclado y los márgenes seguros. Se ejercitaron los temas claro y oscuro, pulsación breve y larga, selección, búsqueda, apertura de ramas, retroceso y cierre. Se añadieron pruebas unitarias de modo controlado, bloqueo de edición, búsqueda sin tildes, proyección de contenido y selección múltiple. La primera inyección de «Par» en XCTest produjo «Pr» en Angular. Los dos recorridos posteriores y el paquete corregido filtraron correctamente. No se ha aislado esa incidencia del teclado predictivo.

**Regresión reproducida en Angular.** Dos recorridos de beta.24 mostraron el árbol semitransparente después de expandir «Carpeta» aun esperando 900 ms. El cambio de altura volvía a aplicar un estilo de opacidad intermedio. En la rama local independiente `feature/anchored-opacity` (`c2e22e5`) el fundido se aplica al contenedor fijo, dejando la geometría del popup independiente. Una prueba de plantilla falló antes y pasó después junto con cuatro de geometría. Se compiló la biblioteca con ngc y se instaló físicamente el tarball local en el candidato. Los dos recorridos Release pasaron. En React el fundido sigue en el popup según el template original y mantiene la opacidad final. No hubo cambios de showcase, publicación ni merge.

**Comparación con el paquete corregido.** Las 11 capturas de iOS y 8 de 11 en Android son idénticas en la región de contenido. En Android quedan diferencias de un píxel en el borde inferior o en iconos en 22long (2273 píxeles distintos), 23tree (4889) y 23path (3141). Coinciden 110 de 113 registros con etiqueta del XML. Tres filas acaban un píxel más abajo en React y coinciden sus nombres, acciones y estados. Se corrigieron los 12 puntos de separación del host de Menu y los 2 del espaciado de ContextMenu. No se añadieron ajustes específicos de densidad.

**Tiempo.** La opacidad usa JS, cubic out y las duraciones de presencia de 216/180 ms. Sobre la primera opción del menú, el vídeo iOS midió 131/118 ms de cambios visibles en React y 132/118 ms en la rama Angular entre el primer y último salto superior a 5 niveles del canal rojo de una región de 8 × 8. Son tramos de alto contraste, no la duración completa. En Android la segunda entrada y salida por selección registraron 134/188 ms en React y 184/205 ms en beta.24. Con reducción de movimiento se observó un único cambio por acción en ambos. El muestreo variable no permite afirmar igualdad de fotogramas. Las cifras de MATRIX.md son ciclos de cambio de tema con los paneles cerrados frente a beta.24. No miden el coste de navegar por cada panel.

Pasaron npm ci offline con pares estrictos, 64 pruebas, la compilación, el consumidor TSX y la comprobación de 157 archivos empaquetados. Faltan dispositivos físicos, lector de pantalla, rotación y combinaciones exhaustivas de variantes.

## Diálogos, navegación y avisos

Se probaron Modal, ConfirmDialog, BottomSheet, Sidebar, SpeedDial y Toast contra Angular Native beta.24 en las escenas 24–26 del APK y la app iOS Release. Se ejecutó cada recorrido con `--surfaces` o `testSurfaces`. El diálogo incluía un campo prellenado. En iOS se editó y cerró con el teclado activo. En ambos sistemas se confirmó y canceló, se arrastró la cabecera de la hoja, se seleccionó una opción, se cerró la navegación en ancho completo y se ejecutaron acciones rápidas y avisos. El gesto genérico de XCTest sobre el título no cerró la hoja. El recorrido definitivo usa un arrastre explícito de 160 puntos sobre el mismo elemento para superar los 80 del contrato.

Comparación repetible mediante `node tests/native/compare.cjs ios|android <react-dir> <angular-dir>` con parejas PNG identificadas por escena y XML del mismo nombre en Android. Sin diferencias RGB en 11 de 12 pares de iOS. Los 623 píxeles de la etiqueta inactiva de SpeedDial en 26dial difieren como máximo diez niveles por canal. En Android son idénticos 8 de 12 pares. El límite inferior de ConfirmDialog y las filas de Sidebar difieren un píxel. De 108 registros Android, 102 coinciden por completo y seis difieren solo en la coordenada inferior. No se retocó el CSS para compensar el redondeo del emulador.

El fondo del diálogo se midió en una región de 8 × 8 en (52, 672) usando marcas temporales del vídeo y cambios del canal rojo de más de tres niveles. Con cubic out y 216/180 ms configurados, la parte de alto contraste de entrada/salida en iOS duró 99/102 ms en React y 113/101 ms en Angular. En la primera presentación Android se midieron 152/167 ms en React y 130/151 ms en Angular. En dos ciclos por motor con movimiento reducido en Android hubo un solo salto por acción. La escala original se restauró. Hay variabilidad de muestreo. No se midió la trayectoria de cada superficie ni la voz de los lectores de pantalla. El perfil de la matriz recoge cambios de tema en reposo, con los paneles cerrados. No aísla el tiempo de montaje de cada ventana.

Pasaron 70 pruebas de React, compilación TypeScript, consumo desde TSX y la validación de 171 archivos de npm pack con instalación física en el candidato. El entorno de dependencias parte del npm ci estricto del bloque anterior. No hay cambios en las dependencias de este grupo.

## Fechas y agenda

Calendar, DateInput y Scheduler se probaron en las escenas 27 y 28 con un 29 de febrero, creación, edición y eliminación solicitadas por evento, selección de día, mes y año, apertura de BottomSheet, recorrido semanal y ordenación de citas. Se corrigieron los espacios de los intervalos y el borde heredado del indicador de cita. Pasaron 76 pruebas unitarias, compilación TypeScript y consumo de 181 archivos del paquete local.

En la biblioteca Angular, la rama local independiente `feature/calendar-overflow-keys` (`6f8e743`) corrige claves repetidas en los días fuera del año de cuatro cifras. La prueba con 0000-01 devolvía 38 claves para 42 días. Ahora comprueba también 9999-12. Conserva claves ISO extendidas para las celdas que siguen inhabilitadas. El helper independiente se comparte por copia en React. Se compiló la rama con ngc y se instaló su npm pack en el candidato. Los extremos de año se verificaron en pruebas unitarias, no con gestos en pantalla.

Coinciden 10/10 imágenes en iOS y 9/10 en Android. En 28sheet Android el único cambio visual es el tirador de la hoja, 122 píxeles. Coinciden 675/682 registros accesibles Android. La última fila, siete fechas inhabilitadas de marzo, termina un píxel más abajo en React. Los nombres, estados y acciones coinciden.

Calendar y Scheduler cambian de vista sin una transición propia. Para la hoja de DateInput se midió el mismo fondo que en Modal. En iOS el tramo de alto contraste duró 82/115 ms de entrada/salida en React y 96/102 ms en Angular. En la primera apertura Android React solo se observó una muestra por encima del umbral de cambio durante la entrada y 282 ms de tramo de salida, frente a 131/166 ms de Angular. El emulador no permite certificar la curva completa. La reducción de movimiento mostró un único salto por acción en los dos ciclos de cada motor. Las mediciones de vídeo se hicieron antes de las correcciones de texto y del punto, que no afectan a la animación. Sin ensayos en dispositivo físico.

## Visor, carrusel, galería y archivos

Las escenas 29 a 31 usan tres imágenes PNG sintéticas y una carga local. La referencia se compiló con ngc y se instaló desde un tarball físico en el candidato. Para esta comparación se aplicaron en el directorio temporal de empaquetado los dos cambios independientes de Angular sobre 33e8f38. Las ramas permanecen separadas en el checkout local y no se publicaron.

- `feature/carousel-swipe-preview` en `4da033c`. En ambos sistemas el gesto cambiaba de foto y abría también el visor. Fabric podía entregar la pulsación antes del fin del gesto. Se aplaza la decisión hasta conocer el desplazamiento. Un toque breve abre el visor. Pasaron 27 pruebas de component-edge-cases.
- `feature/media-native-fade` en `1db8482` incluye `2aeea52`. La carga nativa de Android añadía otro fundido aunque se pidiera movimiento reducido. Se desactiva en las imágenes de las tres superficies. Con movimiento reducido se conserva la imagen anterior, inaccesible, hasta la señal de carga o error. La sustitución no inicia otra animación. Pasaron 19 pruebas de native-motion. Los dos archivos de pruebas se ejecutaron por separado con Vitest en la instalación local de Angular. Los recorridos Release usaron @ng-native 0.34.1.
- El SVG del zoom usa el trazado que genera mergeShapes de NgIcon para la circunferencia y el mango. Con las dos figuras originales separadas diferían de 5 a 9 píxeles en iOS y de 107 a 122 en Android. Se amplió la zona de comparación del visor para incluir las barras superior e inferior.

Se probaron en Expo Release la pausa, el arrastre y el toque por separado, abrir, ampliar y reducir, cambiar de foto, fallo de imagen, cierre, cuadrícula y mosaico, finalizar una carga simulada, eliminarla y cancelar el selector nativo. Se comprobó que el selector volvía a estar operativo. No se leyó ningún documento personal. Las pruebas unitarias cubren también pinza, interrupción, carga tardía, temporizador, límites, duplicados, reintento y abortar. No se simuló la respuesta de un servidor externo.

En la región comparada coinciden 14/14 pares iOS y 14/14 Android. En Android coinciden los 167 registros con nombre o texto, clase, estados y límites. Las muestras de rendimiento y la referencia estática Android se tomaron tras corregir las lupas y el fundido nativo, antes del último ajuste de retención. Se repitieron los recorridos completos de React y la referencia de iOS, y se volvió a medir el gesto y el zoom Android con ambos paquetes finales. Los resultados del cambio de tema, con el visor cerrado, figuran en la matriz. No miden el tiempo de decodificación.

**Movimiento.** Con el tema base la duración configurada del fundido es 288 ms con Easing.inOut(Easing.cubic), y el zoom usa Easing.out(Easing.cubic) durante 288 ms. Se muestrearon dos regiones de 8 × 8 píxeles con el tiempo de presentación de cada fotograma. En iOS, entre los primeros y últimos cambios consecutivos del azul superiores a tres niveles durante la transición, se midieron 187 ms en React (5403 a 5590) y 184 ms en Angular (11878 a 12062). La muestra roja de la región de zoom llegó a 19 y 18 respectivamente y volvió a 233. En la apertura del visor el vídeo de Angular no muestra los mismos pasos intermedios de opacidad que React. No se pudo distinguir un salto de una pérdida de fotogramas de la grabación. Estos intervalos son partes visibles de la curva y no su duración completa.

En Android la misma sonda del carrusel registró 170 ms en React y 220 ms en Angular con movimiento normal. Con la escala de transición en cero, antes de retener la foto se veía un pico blanco de azul 255 durante 31 ms en React y 48 ms en Angular. En React el primer intento aún desmontaba y volvía a cargar la capa saliente. La prueba comprueba ahora también la identidad de ambas imágenes. En el recorrido final, las dos muestras pasan directamente de 208 a 99, sin pico intermedio registrado. La sonda del zoom pasó de 230 a 17 y volvió a 230 en ambos. Se restauró la escala original de Android. No se midió el ajuste reducido en iOS para estas escenas. Las mediciones no garantizan la ausencia de destellos entre fotogramas.

**Reproducción local.** En el candidato preparado, ejecutar `node tests/native/extended.cjs 29 react` o, tras instalar el paquete Angular y preparar su entrada con reference.cjs, `node tests/native/extended.cjs 29 angular`. Generar Release, abrir la app y ejecutar `node tests/native/android.cjs <emulador> <directorio> --media` y el método testMedia del proyecto XCTest. El comparador usa las filas 130 a 2259 en Android y 189 a 2519 en iOS en las cinco capturas de visor. Para el movimiento se grabó testMediaMotion en iOS. En Pixel 6, pausar en (946,1234), comenzar a grabar, pulsar en (398,1234), (550,630), (844,2188) y (590,2188) con esperas previas de 0,8, 1,1, 0,9 y 1,1 segundos. Analizar sin recodificar con `node tests/native/media-motion.cjs <vídeo> android` o `ios`. Se conservan las mediciones de texto, no los vídeos ni capturas.

**Verificación de cierre.** Pasaron la instalación offline desde el lockfile con pares estrictos, npm ls, TypeScript, 87 pruebas de React y la comprobación de la matriz. El consumidor TSX usó el paquete físico de 195 archivos. El SHA-512 de ese tarball tras reinstalar coincide con el consumido por las últimas aplicaciones Release. Se retiraron el candidato, las grabaciones, las capturas, los dispositivos temporales y sus compilaciones.

## Revisión conjunta de la biblioteca Angular

La [PR 23](https://github.com/PedroMorenoTrujillo/neural-native/pull/23) agrupa las correcciones anteriores y la regresión de solo lectura en `3884033`, sobre `33e8f38`. La revisión de la matriz lee ese único árbol. No depende de ramas locales independientes. Las mediciones históricas se conservan con las versiones que se usaron en cada tanda.

- En Angular pasaron compilación, tipos, lint y 506 pruebas en 44 archivos al instalar las versiones fijadas de Angular 22.2.2 y @ng-native 0.34.1. El consumidor aislado recorrió los 73 ejemplos, pasó 79 pruebas y generó ambos bundles. Su tarball y el de la app de comparación dieron el mismo SHA-256.
- En la referencia anterior se había comprobado el estado de solo lectura sin tocar ese campo concreto después del cambio de tema. Al pulsarlo en Android tras pasar de deshabilitado a solo lectura, se abría el teclado y el campo recibía foco, aunque el valor no cambiaba. Se reprodujo en dos pruebas de Angular. Ahora el control de texto nativo permanece deshabilitado mientras siga siendo de solo lectura. El modelo y los estilos mantienen las dos propiedades independientes. Las aplicaciones Release de ambos motores conservaron «Fijo» sin mostrar teclado en Android e iOS.
- El fundido de superficies ancladas se aplica al mismo contenedor fijo en ambos motores. La altura sigue en el hijo. Se abrió el árbol, se expandió una rama, se seleccionó una hoja y se comprobó la navegación en cascada.
- Android componía una segunda descripción de cada casilla OTP a partir del texto hijo. En React la fila decorativa queda fuera del árbol accesible y cada texto se excluye explícitamente de la descripción automática. Se evita el espacio vacío que el renderer de Angular descarta. Se verificaron la escritura de 1234 y el evento de finalización en ambas plataformas. En Android coincidieron todos los píxeles y los 34 registros con nombre o texto de las dos escenas OTP. En iOS coincidió la escena inicial.
- La matriz comprueba la presencia de cada entrada y salida e identifica los valores de inicialización dentro de hooks y componentes auxiliares, incluidos los valores omitidos. En InlineEditor la ficha ya refleja el texto por defecto de su botón en reposo. Se distingue el modelo controlado de su valor inicial.

**Comparación posterior.** La ruta de nueve pantallas se concentró en las diferencias conocidas. El emulador Android API 35 dio 15 de 25 pares idénticos en la zona de contenido. Coinciden los 428 registros de texto o nombre, clase y estados medidos. Al incluir las coordenadas coinciden 408 de 428. Las veinte diferencias son extremos de un píxel. Las dos capturas de DashboardGrid tras reordenar conservan 424 píxeles diferentes cada una. En Angular el ancho del segundo control acompaña a la tarjeta al cambiar de columna. React mantiene los anchos de cada columna. El intercambio y los nombres son correctos. Las otras diferencias de contorno corresponden a 22long, 23tree, 23path, 24confirm, 24dark, 25side, 25full y 28sheet. No se añadieron correcciones por posición o densidad.

En el simulador iOS 27.3 coinciden 17 de 18 imágenes. La etiqueta inactiva del SpeedDial usa opacidad 0,45 en ambos motores. Persisten 623 píxeles distintos, con diferencias de diez niveles por canal o menos. La comparación combina la ruta completa y la repetición final de la escena 17 tras el ajuste de los dígitos. Los tiempos de la matriz se midieron en las tandas originales. No se volvió a perfilar cada variante.

**Repetición local.** Usar `node tests/native/extended.cjs 10 react --review` o su equivalente `angular` en la app preparada desde el tarball. Ejecutar `android.cjs` con `--review` y el método testReview en iOS. Para repetir solo las casillas, iniciar la escena 17 sin el modificador de ruta y usar `--otp` y testOtp. La prueba de locución con TalkBack y VoiceOver y las pruebas físicas siguen pendientes.

## Alcance local de tokens en los ejemplos

El ejemplo de StatsCard combina métricas de 40/46 y 28/34. Se incorporaron `metricSize`, `metricLine` y `NeuThemeScope` para respetar sus valores por subárbol sin añadir vistas nativas. La regresión comprueba herencia, aislamiento de hermanos y tamaño por defecto. El paquete local pasó 88 pruebas. En la app Release del catálogo, el emulador Android y el simulador iOS pasaron el cambio de periodo de 26,5 h a 21 h. Los dos temas de la vista web se compararon con el ejemplo original. Sin mediciones en dispositivos físicos.
