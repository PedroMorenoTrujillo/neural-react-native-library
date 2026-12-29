# Neural React Native

Biblioteca privada de componentes React Native con la API y el aspecto de Neural Native. El paquete local se llama `@neural-ui/react-native`. No se ha publicado.

```tsx
import { NeuBadge, NeuDivider, NeuProgressBar, NeuSpinner, NeuTheme } from '@neural-ui/react-native';

export function Download() {
  return (
    <NeuTheme scheme="system">
      <NeuBadge label="Nuevo" />
      <NeuDivider />
      <NeuSpinner label="Cargando" showLabel />
      <NeuProgressBar label="Descarga" value={65} />
    </NeuTheme>
  );
}
```

Cada componente se exporta por la raíz y por su ruta corta, por ejemplo `@neural-ui/react-native/progress-bar`. React y React Native son dependencias pares. Las pruebas usan React 19.3.1, React Native 0.88.2 y Expo 58.1.2.

## Contrato del primer bloque

| Componente | Props y valores iniciales |
| --- | --- |
| NeuBadge | `label` obligatorio, `tone="neutral"` |
| NeuDivider | `orientation="horizontal"` o `"vertical"` |
| NeuSpinner | `label="Loading"`, `size="small"`, `active=true`, `showLabel=false`, `tone="brand"` |
| NeuProgressBar | `label` obligatorio, `value=0`, `max=100`, `tone="brand"` |
| NeuTheme | `scheme="system"`, `tokens` parciales, `children` |

Los cuatro componentes carecen de eventos propios en Angular Native. Las props de React conservan los nombres de las entradas. El contenido proyectado de Theme se pasa como `children`. El estilo del host de Badge se aplica a su View. Las variables CSS de Theme se resuelven con contexto y los estilos se expresan en unidades de React Native. El árbol usa View, Text y ActivityIndicator.

Los tokens, la paleta semántica y las funciones numéricas proceden de `packages/native/src/foundation` en la revisión indicada en [NOTICE](NOTICE). Angular solo interviene como referencia opcional para la comparación en dispositivos.

## Desarrollo

Ejecutar `npm ci --strict-peer-deps` y `npm test` con Node 22. El segundo comando compila, genera declaraciones y ejecuta las pruebas con primitivas nativas simuladas. El recorrido de dispositivos consume un tarball verificado.

- [Inventario y clasificación](INVENTORY.md)
- [Pruebas nativas y resultados](PARITY.md)
