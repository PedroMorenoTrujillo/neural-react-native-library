import { ActivityIndicator, Animated, Pressable, View } from 'react-native';
import { neuTonePalette } from './foundation';
import { useMobile, center, hidden } from './styles';
import { useButtonOpacity } from './control';
import { useNeuHaptics } from './haptics';
import type { NeuButtonProps } from './button';
import { Icon } from './icon';
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
export interface NeuIconButtonProps
  extends Omit<NeuButtonProps, 'size' | 'fullWidth' | 'accessibilityLabel'> {
  svg: string;
}
export function NeuIconButton({
  label,
  svg,
  variant = 'tonal',
  tone = 'brand',
  disabled = false,
  loading = false,
  haptic = 'press',
  onPressed,
}: NeuIconButtonProps) {
  const { t } = useMobile(),
    p = neuTonePalette(t, tone),
    off = disabled || loading,
    feedback = useNeuHaptics();
  const { opacity, ...events } = useButtonOpacity(off, 0);
  const color = variant === 'solid' ? p.onColor : p.color;
  return (
    // The host follows the parent alignment. Only the inner control aligns to flex-start.
    <View>
      <AnimatedPressable
        {...events}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ disabled: off, busy: loading }}
        aria-disabled={off}
        aria-busy={loading}
        disabled={off}
        style={{
          ...center,
          opacity,
          alignSelf: 'flex-start',
          width: 48,
          height: 48,
          minWidth: 48,
          minHeight: 48,
          padding: 12,
          borderRadius: t.radius,
          backgroundColor:
            variant === 'solid' ? p.color : variant === 'tonal' ? p.tonal : 'transparent',
          borderWidth: variant === 'outline' ? 1 : 0,
          borderColor: variant === 'outline' ? p.color : 'transparent',
        }}
        onPress={(e) => {
          if (!off) {
            feedback.play(haptic);
            onPressed?.(e);
          }
        }}
      >
        {loading ? (
          <ActivityIndicator {...hidden} color={color} />
        ) : (
          <Icon svg={svg} size={24} color={color} />
        )}
      </AnimatedPressable>
    </View>
  );
}
