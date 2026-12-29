import { useEffect, useRef } from 'react';
import { Animated, Easing, View } from 'react-native';
import { useReducedMotion } from './control';
import { useMobile } from './styles';
import { clamp } from './numbers';
export type NeuSkeletonVariant = 'text' | 'rect' | 'circle';
export type NeuSkeletonAnimation = 'pulse' | 'none';
export interface NeuSkeletonProps {
  label?: string;
  lines?: number;
  variant?: NeuSkeletonVariant;
  width?: number | string;
  height?: number;
  borderRadius?: number;
  gap?: number;
  lastLineWidth?: number | string;
  animation?: NeuSkeletonAnimation;
}
function nonnegative(value: number | undefined, fallback: number) {
  return typeof value === 'number' && Number.isFinite(value) ? Math.max(0, value) : fallback;
}
type Scale = number | `${number}%`;
function dimension(value: number | string | undefined, fallback: Scale): Scale {
  if (typeof value === 'number')
    return nonnegative(value, typeof fallback === 'number' ? fallback : 0);
  const text = value?.trim() ?? '';
  if (/^\d+(?:\.\d+)?%$/.test(text)) return `${Math.min(100, Number.parseFloat(text))}%`;
  if (/^\d+(?:\.\d+)?(?:px)?$/.test(text)) return Number.parseFloat(text);
  return fallback;
}
export function NeuSkeleton({
  label = 'Loading',
  lines = 3,
  variant = 'text',
  width,
  height,
  borderRadius = 8,
  gap = 12,
  lastLineWidth = '65%',
  animation = 'pulse',
}: NeuSkeletonProps) {
  const { t } = useMobile(),
    duration = t.duration,
    reduced = useReducedMotion(),
    opacity = useRef(new Animated.Value(1)).current;
  const h = nonnegative(height, variant === 'circle' ? 40 : 16),
    count = variant === 'text' ? Math.floor(clamp(Number.isFinite(lines) ? lines : 3, 1, 20)) : 1;
  useEffect(() => {
    opacity.setValue(1);
    if (animation === 'none' || reduced || duration <= 0) return;
    const half = Math.max(400, Math.min(1500, duration * 6));
    const pulse = Animated.sequence(
      [0.4, 1].map((toValue) =>
        Animated.timing(opacity, {
          toValue,
          duration: half,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
          isInteraction: false,
        }),
      ),
    );
    let active = true;
    function repeat() {
      pulse.start(({ finished }) => {
        if (finished && active) repeat();
      });
    }
    repeat();
    return () => {
      active = false;
      pulse.stop();
      opacity.setValue(1);
    };
  }, [opacity, animation, reduced, duration]);
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityState={{ busy: true }}
      style={{
        width: dimension(width, variant === 'circle' ? h : '100%'),
        maxWidth: '100%',
        gap: nonnegative(gap, 12),
      }}
    >
      {Array.from({ length: count }, (_, i) => (
        <Animated.View
          key={i}
          style={{
            opacity,
            backgroundColor: t.border,
            height: h,
            borderRadius: variant === 'circle' ? 9999 : nonnegative(borderRadius, 8),
            width: variant === 'text' && i === count - 1 ? dimension(lastLineWidth, '65%') : '100%',
          }}
        />
      ))}
    </View>
  );
}
