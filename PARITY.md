# Paridad del primer bloque

Referencia [Neural Native 33e8f38](https://github.com/PedroMorenoTrujillo/neural-native/tree/33e8f388cfc0eb4df42f83cffa85b964cde6cdef/packages/native/src), paquete `@neural-ui/native@0.1.0-beta.24` y Angular Native 0.34.1. Se revisaron las plantillas, :host, mobile.css, theme, foundation, catalogue-data y las pruebas components, base-catalog y semantic-tones.

## Cobertura

Los casos de [neural-native-lab](https://github.com/PedroMorenoTrujillo/neural-native-lab) ya existen para las cuatro entradas de Angular. La escena de comparación de React Native está en tests/native/index.jsx. El control de prueba Change/Reset pertenece a la escena. El código de los componentes no contiene ese control. El mismo recorrido se ejecuta en tests/native/angular/main.ts con los componentes publicados de Angular. Ambos usan una misma instalación de Expo en el Mac.

| Entrada | Estado inicial | Cambio | Comprobación |
| --- | --- | --- | --- |
| badge | Nuevo, neutral | warning | Texto y color |
| divider | horizontal, claro | oscuro | Línea decorativa, grosor y color |
| spinner | Cargando, activo | detenido | Etiqueta, animación y estado de accesibilidad |
| progress-bar | Descarga, 65 de 100 | 200 de 100 | Etiqueta, ancho y límite del 100 % |
| theme | claro | oscuro | Colores de la escena y vuelta al tema claro |

## Ejecución local del 29 de diciembre de 2026

- Instalación limpia con npm ci offline y pares estrictos. Compilación TypeScript y cinco pruebas de render, límites, semántica y exportaciones superadas. Consumidor TSX con casos válidos y negativos comprobado contra el archivo instalado.
- npm pack con comprobación SHA-512 y comparación byte a byte de los archivos instalados. Sin enlaces ni cambios en node_modules. El paquete de prueba solo comparte las dependencias pares y las herramientas con la instalación principal.
- Android 35 arm64, emulador Pixel 6. APK Release con JavaScript embebido. Ambas implementaciones superaron las dos pulsaciones con adb y las lecturas de UIAutomator. El ancho al 65 % fue de 620 píxeles sobre una pista de 954 en la escena React Native.
- iPhone 17, simulador iOS 27.3. App Release con JavaScript embebido. XCTest superó el recorrido en las dos implementaciones. Se comprobó Nuevo, Cargando y la secuencia Descarga 65 %, 100 %, 65 %.
- Comparación RGBA de capturas a ancho completo en la zona de la escena. Android 1080 × 2400, filas 240 a 879. En claro hubo 541 píxeles distintos dentro del indicador animado y en oscuro no hubo diferencias. iOS 1206 × 2622, filas 260 a 999. En claro las diferencias se limitaron al indicador animado. Las capturas no sincronizan los fotogramas de la animación.
- Sin pruebas en dispositivos físicos, lectura manual con VoiceOver/TalkBack ni comparación de píxeles en iOS oscuro. No se ha verificado cada combinación de props en dispositivos. No se reprodujeron defectos en la biblioteca de Angular durante este bloque.
- Se retiraron los archivos generados, capturas, compilaciones, AVD y simulador de prueba. Se mantuvo una única instalación del proyecto. Ninguna prueba accede a servicios desplegados.

## Repetición

Usar una carpeta .candidate nueva y una carpeta .native-run para los resultados. El script de preparación exige una carpeta candidata inexistente para proteger ejecuciones anteriores. El SDK de Android, el JDK, CocoaPods, Xcode y la gema xcodeproj deben estar en el entorno. Usar solo dispositivos de prueba propios.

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

Con ANDROID_SERIAL apuntando al emulador y SIM_ID al simulador iniciado, ejecutar desde la raíz el bloque siguiente primero en React Native y después en Angular.

```sh
(cd .candidate/android && ./gradlew :app:assembleRelease --no-daemon --max-workers=3 -PreactNativeArchitectures=arm64-v8a)
adb -s "$ANDROID_SERIAL" install -r .candidate/android/app/build/outputs/apk/release/app-release.apk
node tests/native/android.cjs "$ANDROID_SERIAL"
(cd .candidate/ios && xcodebuild -workspace Neuralparity.xcworkspace -scheme Neuralparity -configuration Release -destination "platform=iOS Simulator,id=$SIM_ID" -derivedDataPath ../../.native-run/build -jobs 3 CODE_SIGNING_ALLOWED=NO ONLY_ACTIVE_ARCH=YES build)
xcrun simctl install "$SIM_ID" .native-run/build/Build/Products/Release-iphonesimulator/Neuralparity.app
(cd .native-run && xcodebuild test -project Parity.xcodeproj -scheme ParityTests -destination "platform=iOS Simulator,id=$SIM_ID" -derivedDataPath TestBuild -parallel-testing-enabled NO -jobs 2)
```

Para cambiar la escena aislada a la referencia de Angular, ejecutar `node tests/native/reference.cjs` y repetir el bloque de compilación y pruebas. Verificar en los logs de Metro que la entrada cambió de index.jsx a main.ts. Comparar las capturas con los mismos ajustes de pantalla y estado. Al terminar, cerrar los procesos propios, retirar exclusivamente los resultados regenerables y restaurar las dependencias declaradas con npm ci.
