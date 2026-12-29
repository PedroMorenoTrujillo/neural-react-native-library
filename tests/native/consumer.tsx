import { NeuTheme, NeuDivider, NeuProgressBar, NeuSpinner, type NeuTone } from '@neural-ui/react-native';
import { NeuBadge } from '@neural-ui/react-native/badge';

export function Consumer({ tone }: { tone: NeuTone }) {
  return (
    <NeuTheme scheme="system" tokens={{ accent: '#006ee6' }}>
      <NeuBadge label="Nuevo" tone={tone} />
      <NeuDivider orientation="vertical" />
      <NeuSpinner label="Cargando" showLabel active={false} />
      <NeuProgressBar label="Descarga" value={65} />
    </NeuTheme>
  );
}

// @ts-expect-error A badge requires a visible label.
const missing = <NeuBadge />;
// @ts-expect-error The palette does not include arbitrary tone names.
const unknown = <NeuSpinner tone="purple" />;
// @ts-expect-error A progress bar requires an accessibility label.
const unlabeled = <NeuProgressBar value={3} />;
