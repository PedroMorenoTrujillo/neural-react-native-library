import {
  NeuTheme,
  NeuDivider,
  NeuProgressBar,
  NeuSpinner,
  type NeuTone,
} from '@neural-ui/react-native';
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

import * as UI from '@neural-ui/react-native';
import type { ComponentProps } from 'react';

const options = [{ id: 'a', label: 'Alpha' }] as const;
export function Inputs() {
  return (
    <NeuTheme>
      <UI.NeuButton label="Go" onPressed={(e) => void e.nativeEvent} />
      <UI.NeuIconButton label="Go" svg={UI.NEU_PLUS_ICON} />
      <UI.NeuButtonGroup items={options} onActivated={(id) => id.toUpperCase()} />
      <UI.NeuToggleButtonGroup
        label="Tabs"
        options={options}
        onValueChange={(ids) => ids.slice()}
      />
      <UI.NeuChip label="Test" onSelectedChange={(value) => !value} />
      <UI.NeuCheckbox label="Check" onCheckedChange={(value) => !value} />
      <UI.NeuRadioGroup label="Choice" options={options} onValueChange={(value) => value.trim()} />
      <UI.NeuSwitch label="Switch" readonly touched />
      <UI.NeuRating label="Rate" onValueChange={(n) => n.toFixed(0)} />
      <UI.NeuCard title="Card">
        <UI.NeuAvatar label="Ada" />
      </UI.NeuCard>
      <UI.NeuAvatarGroup items={options} />
      <UI.NeuStatsCard label="Total" value={0} />
      <UI.NeuEmptyState title="Empty" />
      <UI.NeuFormField label="Name">{(id) => <UI.NeuBadge label={id} />}</UI.NeuFormField>
      <UI.NeuMeterGroup items={[{ ...options[0], value: 1 }]} />
      <UI.NeuTimeline items={options} />
      <UI.NeuPagination total={80} onPageChange={(n) => n.toFixed(0)} />
      <UI.NeuToolbar actions={options} />
      <UI.NeuNav items={options} />
      <UI.NeuDetailList items={[{ ...options[0], value: 'Ada' }]} />
      <UI.NeuBreadcrumb items={options} onSelected={(item) => item.id} />
    </NeuTheme>
  );
}

// @ts-expect-error Single selection also uses an array of ids.
const wrong: ComponentProps<typeof UI.NeuToggleButtonGroup> = { label: 'Tabs', value: 'a' };
