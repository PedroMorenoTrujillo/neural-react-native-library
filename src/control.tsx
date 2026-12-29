import { useState, useRef, useEffect, useLayoutEffect } from 'react';
import {
  Platform,
  Pressable,
  type PressableProps,
  type View,
  type LayoutChangeEvent,
  Animated,
  Easing,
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
// RN Web consumes individual ARIA attributes instead of accessibilityState.
export const webGroup = Platform.OS === 'web' ? { role: 'group' as const } : {};

export function Action({
  disabled,
  haptic = 'press',
  onPress,
  accessibilityState,
  ...props
}: PressableProps & { haptic?: Feedback; ref?: React.Ref<React.ComponentRef<typeof View>> }) {
  const feedback = useNeuHaptics();
  return (
    <Pressable
      {...(Platform.OS === 'web' && {
        ...(props.focusable === false && { tabIndex: -1 as const }),
        'aria-checked': accessibilityState?.checked,
        'aria-expanded': accessibilityState?.expanded,
        // Button selection is a pressed state. Tabs and options support aria-selected.
        ...(props.accessibilityRole === 'button'
          ? { 'aria-pressed': accessibilityState?.selected }
          : { 'aria-selected': accessibilityState?.selected }),
        'aria-busy': accessibilityState?.busy,
        'aria-valuetext': props.accessibilityValue?.text,
      })}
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
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    let pending = true;
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', (value) => {
      pending = false;
      setReduced(value);
    });
    AccessibilityInfo.isReduceMotionEnabled()
      .then((value) => {
        if (pending) setReduced(value);
      })
      .catch(() => {});
    return () => {
      pending = false;
      sub.remove();
    };
  }, []);
  return reduced;
}

// Default CSS transition timing in Angular Native's mobile renderer.
const ease = Easing.bezier(0.25, 0.1, 0.25, 1);
export function useButtonOpacity(disabled: boolean, duration: number) {
  const [held, setHeld] = useState(false);
  const reduced = useReducedMotion();
  const opacity = useRef(new Animated.Value(disabled ? 0.45 : 1)).current;
  useLayoutEffect(() => {
    if (disabled) setHeld(false);
    const toValue = disabled ? 0.45 : held ? 0.8 : 1;
    if (reduced || duration <= 0) {
      opacity.setValue(toValue);
      return;
    }
    const a = Animated.timing(opacity, { toValue, duration, easing: ease, useNativeDriver: true });
    a.start();
    return () => a.stop();
  }, [disabled, held, opacity, duration, reduced]);
  return { opacity, onPressIn: () => setHeld(true), onPressOut: () => setHeld(false) };
}
