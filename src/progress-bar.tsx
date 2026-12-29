import { ProgressFill } from './progress-fill';
import { StyleSheet, Text, View } from 'react-native';
import { NEU_LIGHT_TOKENS, neuTonePalette, type NeuTone } from './foundation';
import { clamp, finite } from './numbers';
import { useNeuTheme } from './theme';

export interface NeuProgressBarProps {
  label: string;
  value?: number;
  max?: number;
  tone?: NeuTone;
}

export function NeuProgressBar({
  label,
  value = 0,
  max = 100,
  tone = 'brand',
}: NeuProgressBarProps) {
  const theme = useNeuTheme();
  const tokens = theme ?? NEU_LIGHT_TOKENS;
  const percent = Math.round(clamp((value / Math.max(1, finite(max, 100))) * 100, 0, 100));
  const color = neuTonePalette(tokens, tone).color;
  return (
    <View style={styles.stack}>
      <Text style={[styles.label, { color: tokens.text, fontSize: tokens.fontSize * 0.8125 }]}>
        {label} · {percent}%
      </Text>
      <View
        style={[styles.track, { backgroundColor: theme?.tonal ?? '#e9edfc' }]}
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        accessibilityValue={{ min: 0, max: 100, now: percent }}
      >
        <ProgressFill percent={percent} color={color} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: { gap: 12 },
  label: { flexShrink: 1, lineHeight: 18 },
  track: { height: 6, borderRadius: 4, overflow: 'hidden' },
});
