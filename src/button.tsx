import {
  ActivityIndicator,
  Text,
  Animated,
  Pressable,
  type GestureResponderEvent,
} from 'react-native';
import { neuTonePalette, type NeuVariant, type NeuSize, type NeuTone } from './foundation';
import { useMobile, center, hidden } from './styles';
import { useButtonOpacity, type Feedback } from './control';
import { useNeuHaptics } from './haptics';
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface NeuButtonProps {
  label: string;
  accessibilityLabel?: string;
  variant?: NeuVariant;
  tone?: NeuTone;
  size?: NeuSize;
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  haptic?: Feedback;
  onPressed?: (event: GestureResponderEvent) => void;
}
export function NeuButton({
  label,
  accessibilityLabel,
  variant = 'solid',
  tone = 'brand',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  haptic = 'press',
  onPressed,
}: NeuButtonProps) {
  const { t } = useMobile(),
    p = neuTonePalette(t, tone),
    off = disabled || loading,
    feedback = useNeuHaptics();
  const { opacity, ...events } = useButtonOpacity(off, t.duration);
  const color = variant === 'solid' ? p.onColor : p.ink;
  const sm = size === 'sm',
    lg = size === 'lg';
  return (
    <AnimatedPressable
      {...events}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || label}
      accessibilityState={{ disabled: off, busy: loading }}
      aria-disabled={off}
      aria-busy={loading}
      disabled={off}
      style={{
        ...center,
        opacity,
        maxWidth: '100%',
        minWidth: 48,
        minHeight: sm ? 48 : lg ? 64 : 56,
        paddingVertical: sm ? 10 : lg ? 16 : 12,
        paddingHorizontal: sm ? 14 : lg ? 24 : 20,
        borderRadius: t.radius,
        flexDirection: 'row',
        gap: 8,
        width: fullWidth ? '100%' : undefined,
        alignSelf: fullWidth ? 'stretch' : 'flex-start',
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
      {loading && <ActivityIndicator {...hidden} size="small" color={color} />}
      <Text
        allowFontScaling
        style={{
          flexShrink: 1,
          color,
          fontSize: t.fontSize * (sm ? 0.875 : lg ? 1.125 : 1),
          fontWeight: '600',
        }}
      >
        {label}
      </Text>
    </AnimatedPressable>
  );
}
