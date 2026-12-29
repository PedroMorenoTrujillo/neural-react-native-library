import { StyleSheet, Text, View } from 'react-native';
import { NEU_LIGHT_TOKENS, neuTonePalette, type NeuTone } from './foundation';
import { useNeuTheme } from './theme';

export interface NeuBadgeProps {
  label: string;
  tone?: NeuTone;
}

export function NeuBadge({ label, tone = 'neutral' }: NeuBadgeProps) {
  const palette = neuTonePalette(useNeuTheme() ?? NEU_LIGHT_TOKENS, tone);
  return (
    <View style={[styles.badge, { backgroundColor: palette.tonal }]}>
      <Text style={[styles.label, { color: palette.ink }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { alignSelf: 'flex-start', paddingVertical: 4, paddingHorizontal: 9, borderRadius: 6 },
  label: { fontSize: 12, fontWeight: '600' },
});
