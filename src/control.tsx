import { useState, useRef, useEffect } from 'react';
import {
  Pressable,
  type PressableProps,
  type LayoutChangeEvent,
  Animated,
  AccessibilityInfo,
} from 'react-native';
import { useNeuHaptics, type NeuHapticFeedback } from './haptics';

export function useModel<T>(value: T | undefined, initial: T, onChange?: (next: T) => void) {
  const [local, set] = useState(initial);
  const current = value === undefined ? local : value;
  return [
    current,
    (next: T) => {
      if (Object.is(current, next)) return;
      if (value === undefined) set(next);
      onChange?.(next);
    },
  ] as const;
}
export function useWidth() {
  const [width, setWidth] = useState(0);
  return [width, (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width)] as const;
}
export type Feedback = NeuHapticFeedback | false;
export function Action({
  disabled,
  haptic = 'press',
  onPress,
  accessibilityState,
  ...props
}: PressableProps & { haptic?: Feedback }) {
  const feedback = useNeuHaptics();
  return (
    <Pressable
      {...props}
      disabled={disabled}
      accessibilityState={{ ...accessibilityState, disabled: !!disabled }}
      onPress={(event) => {
        if (disabled) return;
        feedback.play(haptic);
        onPress?.(event);
      }}
    />
  );
}
export function useButtonOpacity(disabled: boolean, duration: number) {
  const [held, setHeld] = useState(false);
  const [reduced, setReduced] = useState(false);
  const opacity = useRef(new Animated.Value(disabled ? 0.45 : 1)).current;
  useEffect(() => {
    let alive = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((v) => {
        if (alive) setReduced(v);
      })
      .catch(() => {});
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced);
    return () => {
      alive = false;
      sub.remove();
    };
  }, []);
  useEffect(() => {
    if (disabled) setHeld(false);
    const toValue = disabled ? 0.45 : held ? 0.8 : 1;
    if (reduced || duration <= 0) {
      opacity.setValue(toValue);
      return;
    }
    const a = Animated.timing(opacity, { toValue, duration, useNativeDriver: true });
    a.start();
    return () => a.stop();
  }, [disabled, held, opacity, duration, reduced]);
  return { opacity, onPressIn: () => setHeld(true), onPressOut: () => setHeld(false) };
}
