import { useMemo } from 'react';
import { Text, View } from 'react-native';
import { type NeuOption, NEU_PLUS_ICON, neuTonePalette } from './foundation';
import { NEU_ARROW_UP, NEU_ARROW_DOWN, NEU_CLOSE } from './tree-icons';
import { Icon } from './icon';
import { NeuIconButton } from './icon-button';
import { Action, useModel } from './control';
import { uniqueOptions } from './options';
import { useMobile, row, center } from './styles';
export interface NeuPickListProps {
  label: string;
  options?: readonly NeuOption[];
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (ids: readonly string[]) => void;
  disabled?: boolean;
  readonly?: boolean;
  selectedLabel?: string;
  availableLabel?: string;
  upLabel?: string;
  downLabel?: string;
  removeLabel?: string;
  addLabel?: string;
  emptySelectedLabel?: string;
  emptyAvailableLabel?: string;
  onTouch?: () => void;
}
export function NeuPickList({
  label,
  options = [],
  value,
  defaultValue = [],
  onValueChange,
  disabled = false,
  readonly = false,
  selectedLabel = 'Selected',
  availableLabel = 'Available',
  upLabel = 'Move up',
  downLabel = 'Move down',
  removeLabel = 'Remove',
  addLabel = 'Add',
  emptySelectedLabel = 'No items selected',
  emptyAvailableLabel = 'All items selected',
  onTouch,
}: NeuPickListProps) {
  const s = useMobile(),
    [ids, set] = useModel(value, defaultValue, onValueChange),
    off = disabled || readonly,
    ink = s.theme ? neuTonePalette(s.t, 'brand').ink : s.accent;
  const index = useMemo(() => new Map(uniqueOptions(options).map((x) => [x.id, x])), [options]),
    selected = new Set(ids);
  const picked = [...selected].map((id) => index.get(id)).filter((v): v is NeuOption => !!v),
    available = [...index.values()].filter((x) => !selected.has(x.id));
  function commit(next: string[]) {
    if (off) return;
    set(next);
    onTouch?.();
  }
  function move(i: number, d: number) {
    const next = picked.map((x) => x.id),
      j = i + d;
    if (j < 0 || j >= next.length) return;
    [next[i], next[j]] = [next[j]!, next[i]!];
    commit(next);
  }
  const separator = (i: number) =>
    i > 0 ? { borderTopWidth: 1, borderColor: s.t.divider ?? '#e7ebf0' } : {};
  const radius = (s.t.radius * 4) / 3;
  const copy = (item: NeuOption, opacity = 1) => (
    <View style={{ flex: 1, gap: 4, opacity }}>
      <Text style={{ ...s.label, lineHeight: 22, fontWeight: '600' }}>{item.label}</Text>
      {!!item.description && <Text style={s.muted}>{item.description}</Text>}
    </View>
  );
  function section(title: string, list: NeuOption[], empty: string, isPicked: boolean) {
    return (
      <View style={{ gap: 10 }}>
        <View style={{ ...row, gap: 12 }}>
          <Text style={{ ...s.label, flex: 1 }}>{title}</Text>
          <View
            style={{
              minWidth: 28,
              paddingVertical: 2,
              paddingHorizontal: 8,
              alignItems: 'center',
              borderRadius: 12,
              backgroundColor: s.tonal,
            }}
          >
            <Text style={{ fontSize: 13, lineHeight: 20, fontWeight: '600', color: s.t.muted }}>
              {list.length}
            </Text>
          </View>
        </View>
        <View style={{ ...s.outline, backgroundColor: s.t.surface, borderRadius: radius }}>
          {!list.length && <Text style={{ ...s.muted, padding: 16 }}>{empty}</Text>}
          {list.map((item, i) => {
            const unavailable = off || !!item.disabled,
              opacity = unavailable ? 0.45 : 1;
            return isPicked ? (
              <View key={item.id} style={{ padding: 12, gap: 8, ...separator(i) }}>
                <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
                  <View
                    style={{
                      ...center,
                      width: 28,
                      height: 28,
                      borderRadius: 14,
                      backgroundColor: s.tonal,
                    }}
                  >
                    <Text style={{ fontSize: 14, fontWeight: '600', color: ink }}>{i + 1}</Text>
                  </View>
                  {copy(item)}
                </View>
                <View style={{ ...row, justifyContent: 'flex-end', gap: 4 }}>
                  <NeuIconButton
                    svg={NEU_ARROW_UP}
                    label={upLabel + ' ' + item.label}
                    variant="text"
                    tone="neutral"
                    disabled={off || i === 0}
                    onPressed={() => move(i, -1)}
                  />
                  <NeuIconButton
                    svg={NEU_ARROW_DOWN}
                    label={downLabel + ' ' + item.label}
                    variant="text"
                    tone="neutral"
                    disabled={off || i === picked.length - 1}
                    onPressed={() => move(i, 1)}
                  />
                  <NeuIconButton
                    svg={NEU_CLOSE}
                    label={removeLabel + ' ' + item.label}
                    variant="text"
                    tone="neutral"
                    disabled={unavailable}
                    onPressed={() => {
                      if (!unavailable) commit(ids.filter((id) => id !== item.id));
                    }}
                  />
                </View>
              </View>
            ) : (
              <Action
                key={item.id}
                style={{
                  ...row,
                  gap: 10,
                  minHeight: 72,
                  padding: 12,
                  borderRadius: radius,
                  ...separator(i),
                }}
                accessibilityRole="button"
                accessibilityLabel={addLabel + ' ' + item.label}
                disabled={unavailable}
                onPress={() => {
                  if (!unavailable && !selected.has(item.id)) commit([...ids, item.id]);
                }}
              >
                {copy(item, opacity)}
                <View
                  style={{
                    ...center,
                    width: 32,
                    height: 32,
                    borderRadius: 16,
                    backgroundColor: s.tonal,
                    opacity,
                  }}
                >
                  <Icon svg={NEU_PLUS_ICON} size={20} color={s.accent} />
                </View>
              </Action>
            );
          })}
        </View>
      </View>
    );
  }
  return (
    <View style={{ gap: 20 }}>
      <Text style={s.title}>{label}</Text>
      {section(selectedLabel, picked, emptySelectedLabel, true)}
      {section(availableLabel, available, emptyAvailableLabel, false)}
    </View>
  );
}
