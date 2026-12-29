import { Text, View } from 'react-native';
import { NEU_CHECK_ICON, type NeuTone, neuTonePalette } from './foundation';
import { useMobile, row, center } from './styles';
import { Action, useModel } from './control';
import { Icon } from './icon';
export interface NeuChipProps {
  label: string;
  tone?: NeuTone;
  selected?: boolean;
  defaultSelected?: boolean;
  onSelectedChange?: (value: boolean) => void;
  selectable?: boolean;
  removable?: boolean;
  disabled?: boolean;
  removeLabel?: string;
  onRemoved?: () => void;
}
export function NeuChip({
  label,
  tone = 'brand',
  selected,
  defaultSelected = false,
  onSelectedChange,
  selectable = true,
  removable = false,
  disabled = false,
  removeLabel = 'Remove',
  onRemoved,
}: NeuChipProps) {
  const [active, set] = useModel(selected, defaultSelected, onSelectedChange);
  const s = useMobile(),
    p = neuTonePalette(s.t, tone),
    text = { ...s.label, ...s.small, fontWeight: '500', color: active ? p.ink : s.t.text } as const;
  return (
    <View
      style={{
        ...row,
        position: 'relative',
        alignSelf: 'flex-start',
        maxWidth: '100%',
        minWidth: 0,
        minHeight: 48,
        opacity: disabled ? 0.45 : 1,
      }}
    >
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          top: 6,
          bottom: 6,
          left: 0,
          right: 0,
          borderRadius: 18,
          backgroundColor: active ? p.tonal : (s.t.surfaceSecondary ?? '#eef1f5'),
        }}
      />
      <Action
        style={{
          minHeight: 48,
          minWidth: 48,
          flexShrink: 1,
          ...row,
          ...center,
          gap: 6,
          paddingVertical: 8,
          paddingHorizontal: 12,
        }}
        accessibilityRole={selectable ? 'checkbox' : 'text'}
        accessibilityLabel={label}
        disabled={disabled || !selectable}
        accessibilityState={selectable ? { checked: active, disabled } : { disabled }}
        onPress={() => set(!active)}
      >
        {active && <Icon svg={NEU_CHECK_ICON} size={16} color={p.ink} />}
        <Text style={text}>{label}</Text>
      </Action>
      {removable && (
        <Action
          style={{ ...center, width: 48, minHeight: 48 }}
          accessibilityRole="button"
          accessibilityLabel={removeLabel + ' ' + label}
          disabled={disabled}
          onPress={() => onRemoved?.()}
        >
          <Text style={text}>×</Text>
        </Action>
      )}
    </View>
  );
}
