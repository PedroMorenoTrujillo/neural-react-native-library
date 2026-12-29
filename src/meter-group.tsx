import { ProgressFill } from './progress-fill';
import { webGroup } from './control';
import { View, Text } from 'react-native';
import { type NeuOption, type NeuTone, neuTonePalette } from './foundation';
import { finite, clamp } from './numbers';
import { useMobile } from './styles';
export interface NeuMeterGroupProps {
  label?: string;
  items?: readonly (NeuOption & { readonly value: number })[];
  max?: number;
  tone?: NeuTone;
}
export function NeuMeterGroup({
  label = 'Distribution',
  items = [],
  max,
  tone = 'brand',
}: NeuMeterGroupProps) {
  const s = useMobile(),
    color = neuTonePalette(s.t, tone).color;
  const segments = items.map((x) => ({ ...x, value: Math.max(0, finite(x.value)) }));
  const limit = Math.max(1, max ?? segments.reduce((n, x) => n + x.value, 0));
  return (
    <View style={{ gap: 12 }} {...webGroup} accessibilityLabel={label}>
      {segments.map((item) => {
        const percent = clamp((item.value / limit) * 100, 0, 100);
        return (
          <View key={item.id} style={{ gap: 12 }}>
            <Text style={[s.label, { fontSize: s.caption.fontSize, lineHeight: 18 }]}>
              {item.label} · {item.value}
            </Text>
            <View
              accessible
              accessibilityRole="progressbar"
              accessibilityLabel={item.label}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={percent}
              accessibilityValue={{ min: 0, max: 100, now: percent }}
              style={{ height: 6, borderRadius: 4, overflow: 'hidden', backgroundColor: s.tonal }}
            >
              <ProgressFill percent={percent} color={color} />
            </View>
          </View>
        );
      })}
    </View>
  );
}
