import { Platform, ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { NEU_LIGHT_TOKENS, neuTonePalette, type NeuTone } from './foundation';
import { useNeuTheme } from './theme';

export interface NeuSpinnerProps {
  label?: string;
  size?: 'small' | 'large';
  active?: boolean;
  showLabel?: boolean;
  tone?: NeuTone;
}

export function NeuSpinner({
  label = 'Loading', size = 'small', active = true, showLabel = false, tone = 'brand',
}: NeuSpinnerProps) {
  const theme = useNeuTheme() ?? NEU_LIGHT_TOKENS;
  return (
    <View style={styles.row} accessible accessibilityRole="progressbar"
      accessibilityLabel={label} accessibilityState={{ busy: active }} {...(Platform.OS === 'web' && { 'aria-busy': active })}>
      <ActivityIndicator
        size={size}
        animating={active}
        color={neuTonePalette(theme, tone).color}
        {...(Platform.OS === 'web' && { 'aria-hidden': true })}
        accessible={false}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      />
      {showLabel && <Text style={{ fontSize: 14, color: theme.muted }}>{label}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 32 },
});
