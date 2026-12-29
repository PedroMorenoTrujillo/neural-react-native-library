import {
  NeuTheme,
  NeuDivider,
  NeuProgressBar,
  NeuSpinner,
  type NeuTone,
} from '@neural-ui/react-native';
import { NeuAccordion } from '@neural-ui/react-native/accordion';
import { NeuPanel } from '@neural-ui/react-native/panel';
import { NeuAlert } from '@neural-ui/react-native/alert';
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

export function Surfaces() {
  return (
    <NeuTheme>
      <NeuAlert
        message="Saved"
        closable
        onVisibleChange={(visible) => !visible}
        onClosed={() => {}}
      />
      <NeuPanel title="Details" footer={<NeuBadge label="End" />} onCollapsedChange={(v) => !v}>
        <NeuAccordion
          items={options}
          defaultExpanded={['a']}
          onExpandedChange={(ids) => ids.slice()}
        />
      </NeuPanel>
    </NeuTheme>
  );
}
// @ts-expect-error An alert always requires a message.
const emptyAlert = <UI.NeuAlert />;
// @ts-expect-error The panel title remains its accessible name even with a custom header.
const unlabeledPanel = <UI.NeuPanel header={<NeuBadge label="X" />} />;

export function Fields() {
  return (
    <>
      <UI.NeuInput label="Search" keyboardType="email-address" onValueChange={(v) => v.trim()} />
      <UI.NeuTextarea label="Text" maxLength={3} />
      <UI.NeuPassword label="Secret" onRevealedChange={(v) => !v} />
      <UI.NeuInputMask label="Day" mask="##" />
      <UI.NeuNumberInput label="Value" onValueChange={(v) => v.toFixed(2)} />
      <UI.NeuInlineEditor label="Name" onSaved={(v) => v.trim()} />
      <UI.NeuInputOtp label="Code" onCompleted={(v) => v.trim()} />
      <UI.NeuInputTags label="Tags" onValueChange={(v) => v.join()} />
      <UI.NeuSlider label="Level" onValueChange={(n) => n.toFixed()} />
      <UI.NeuSkeleton variant="circle" />
      <UI.NeuKanban columns={options} defaultCards={[]} onCardMove={(m) => m.to.trim()} />
      <UI.NeuPickList label="Items" options={options} />
      <UI.NeuDataView items={options}>{({ item, index }) => item.label + index}</UI.NeuDataView>
      <UI.NeuSectionList
        sections={[{ key: 'one', title: 'One', data: options }]}
        onSelected={(v) => v.itemId.trim()}
      />
      <UI.NeuVirtualList items={options} onSelected={(id) => id.trim()} />
      <UI.NeuMenu label="Options" />
      <UI.NeuContextMenu label="Actions" />
      <UI.NeuPopover label="Info" />
      <UI.NeuSelect label="City" />
      <UI.NeuTreeSelect label="Folder" />
      <UI.NeuCascadeSelect label="Path" />
      <UI.NeuModal title="Heading" />
      <UI.NeuConfirmDialog title="Heading" message="Message" />
      <UI.NeuBottomSheet title="Sheet" />
      <UI.NeuSidebar title="Drawer" />
      <UI.NeuSpeedDial />
      <UI.NeuToast message="Message" />
      <UI.NeuCalendar />
      <UI.NeuDateInput label="Date" />
      <UI.NeuScheduler events={[]} />
      <UI.NeuGallery itemTemplate={({ item, index }) => item.label + index} />
      <UI.NeuImageViewer />
      <UI.NeuCarousel defaultIndex={0} onIndexChange={(index) => index.toFixed()} />
      <UI.NeuUploader
        picker={{ pick: async ({ multiple }) => (multiple ? [] : null) }}
        upload={async (file, progress, signal) => {
          if (file.uri && !signal.aborted) progress(100);
        }}
      />
    </>
  );
}
// @ts-expect-error A mask needs a pattern.
const noPattern = <UI.NeuInputMask label="Date" />;

export function SearchControls() {
  return (
    <>
      <UI.NeuCommandPalette commands={options} onCommandAction={(c) => c.id} />
      <UI.NeuAutocomplete options={options} label="Choice" />
      <UI.NeuListbox
        label="List"
        options={options}
        itemTemplate={({ item }) => <NeuBadge label={item.label} />}
      />
      <UI.NeuFilterBar options={options} />
    </>
  );
}
// @ts-expect-error Listbox always takes an array.
const wrongList = <UI.NeuListbox label="List" value="a" />;

export function DataControls() {
  return (
    <>
      <UI.NeuTabs tabs={options}>
        <UI.NeuTabPanel id="a">
          <NeuBadge label="A" />
        </UI.NeuTabPanel>
      </UI.NeuTabs>
      <UI.NeuStepper steps={options} onActiveStepChange={(index) => index.toFixed()} />
      <UI.NeuNotificationCenter items={options} onActivated={(id) => id.trim()} />
      <UI.NeuDashboardGrid>
        <UI.NeuDashboardTile id="a" label="A">
          <NeuBadge label="A" />
        </UI.NeuDashboardTile>
      </UI.NeuDashboardGrid>
      <UI.NeuTable
        rows={[{ id: 'a', age: 42 }]}
        columns={[{ key: 'age', label: 'Years', value: (row) => row.age }]}
        onSelected={(row) => row.age.toFixed()}
      />
      <UI.NeuTree nodes={options} onSelected={(id) => id.trim()} />
    </>
  );
}
// @ts-expect-error Rows must carry stable identifiers.
const noId = <UI.NeuTable rows={[{ age: 42 }]} columns={[]} />;
