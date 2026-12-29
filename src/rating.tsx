import { View, Text } from 'react-native';
import { useMobile, row, center } from './styles';
import { Action, useModel } from './control';
import { Icon } from './icon';
import { clamp } from './numbers';
const STAR =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9Z"/></svg>';
const FILLED_STAR = STAR.replace('fill="none"', 'fill="currentColor"');
export interface NeuRatingProps {
  label: string;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  max?: number;
  disabled?: boolean;
  readonly?: boolean;
  clearable?: boolean;
  clearLabel?: string;
  onTouch?: () => void;
}
export function NeuRating({
  label,
  value,
  defaultValue = 0,
  onValueChange,
  max = 5,
  disabled = false,
  readonly = false,
  clearable = true,
  clearLabel = 'Clear rating',
  onTouch,
}: NeuRatingProps) {
  const [active, set] = useModel(value, defaultValue, onValueChange),
    s = useMobile();
  const count = Math.floor(clamp(max, 1, 10)),
    off = disabled || readonly,
    muted = { color: s.theme?.muted ?? '#64748b', fontSize: 14 };
  const rate = (n: number) => {
    set(n);
    onTouch?.();
  };
  return (
    <View style={{ gap: 4 }}>
      <View style={{ ...row, gap: 8 }}>
        <Text style={[s.label, { flex: 1 }]}>{label}</Text>
        <Text style={muted}>
          {active}/{count}
        </Text>
      </View>
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel={label}
        style={{ width: '100%', maxWidth: 220, flexDirection: 'row', flexWrap: 'wrap', gap: 0 }}
      >
        {Array.from({ length: count }, (_, i) => i + 1).map((n) => (
          <Action
            key={n}
            accessibilityRole="radio"
            accessibilityLabel={n + ' / ' + count}
            accessibilityState={{ checked: n === active }}
            disabled={off}
            style={{ ...center, width: '20%', minWidth: 0, minHeight: 48 }}
            onPress={() => rate(n)}
          >
            <Icon
              svg={n <= active ? FILLED_STAR : STAR}
              size={24}
              color={n <= active ? s.t.accent : s.t.muted}
            />
          </Action>
        ))}
      </View>
      {clearable && (
        <Action
          accessibilityRole="button"
          accessibilityLabel={clearLabel}
          disabled={off}
          onPress={() => rate(0)}
          style={{
            minHeight: 44,
            paddingVertical: 8,
            alignSelf: 'flex-start',
            justifyContent: 'center',
          }}
        >
          <Text style={[muted, { fontWeight: '500' }]}>{clearLabel}</Text>
        </Action>
      )}
    </View>
  );
}
