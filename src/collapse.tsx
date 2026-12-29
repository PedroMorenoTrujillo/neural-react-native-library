import { webHidden } from './styles';
import { useLayoutEffect, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { Animated, Easing, TextInput, View } from 'react-native';
import { NEU_LIGHT_TOKENS } from './foundation';
import { useReducedMotion } from './control';
import { useNeuTheme } from './theme';

export function motionDuration(configured: number, entering: boolean) {
  const base = Number.isFinite(configured) ? configured : NEU_LIGHT_TOKENS.duration;
  return Math.max(0, Math.min(1000, base * (entering ? 1.8 : 1.5)));
}

function useDuration(open: boolean) {
  const reduced = useReducedMotion();
  const theme = useNeuTheme();
  return reduced ? 0 : motionDuration(theme?.duration ?? NEU_LIGHT_TOKENS.duration, open);
}

// A cancelled exit must never unmount content reopened by a later press.
export function usePresence(open: boolean, nativeDriver: boolean, animateInitially = false) {
  const [progress] = useState(() => new Animated.Value(!animateInitially && open ? 1 : 0));
  const [mounted, setMounted] = useState(open);
  const first = useRef(true);
  const duration = useDuration(open);
  useLayoutEffect(() => {
    const initial = first.current;
    first.current = false;
    const toValue = open ? 1 : 0;
    if ((initial && (!animateInitially || !open)) || duration === 0) {
      progress.setValue(toValue);
      setMounted(open);
      return;
    }
    if (open) setMounted(true);
    let current = true;
    const animation = Animated.timing(progress, {
      toValue,
      duration,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: nativeDriver,
      isInteraction: false,
    });
    animation.start(({ finished }) => {
      if (current && finished && !open) setMounted(false);
    });
    return () => {
      current = false;
      animation.stop();
    };
  }, [open, duration, nativeDriver, progress, animateInitially]);
  return { progress, duration, visible: open || mounted };
}

export function useBlurOnExit(
  open: boolean,
  content: React.RefObject<ComponentRef<typeof View> | null>,
) {
  const [blurring, setBlurring] = useState(false);
  useLayoutEffect(() => {
    if (open) {
      setBlurring(false);
      return;
    }
    // Blur only a descendant while it is still mounted. Never close an unrelated keyboard.
    // React Native Web exposes a node via currentlyFocusedField. Older
    // native runtimes may instead return a numeric tag there.
    const state = TextInput.State;
    const candidate: unknown =
      typeof state.currentlyFocusedInput === 'function'
        ? state.currentlyFocusedInput()
        : state.currentlyFocusedField?.();
    if (!candidate || typeof candidate !== 'object' || !('blur' in candidate)) return;
    const focused = candidate as ComponentRef<typeof TextInput>;
    if (!focused || !content.current?.contains(focused)) return;
    // Native blur is asynchronous. Keep the hidden host alive across the
    // native commit and event delivery even when motion has zero duration.
    setBlurring(true);
    focused.blur();
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setBlurring(false));
    });
    return () => cancelAnimationFrame(frame);
  }, [open]);
  return blurring;
}
export function Collapse({ open, children }: { open: boolean; children: ReactNode }) {
  const content = useRef<ComponentRef<typeof View>>(null);
  const { progress, duration, visible } = usePresence(open, false);
  const [height, setHeight] = useState(0);
  const [animatedHeight] = useState(() => new Animated.Value(0));
  const initiallyOpen = useRef(open);
  const measured = useRef(false);
  const blurring = useBlurOnExit(open, content);
  useLayoutEffect(() => {
    const firstMeasurement = height > 0 && !measured.current;
    if (height > 0) measured.current = true;
    const toValue = open ? height : 0;
    if (!height || !duration || (initiallyOpen.current && firstMeasurement)) {
      animatedHeight.setValue(toValue);
      return;
    }
    const animation = Animated.timing(animatedHeight, {
      toValue,
      duration,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    });
    animation.start();
    return () => animation.stop();
  }, [open, duration, height, animatedHeight]);
  if (!visible && !blurring) return null;
  return (
    <Animated.View
      style={{
        position: 'relative',
        overflow: 'hidden',
        height: animatedHeight,
        opacity: progress,
      }}
      pointerEvents={open ? 'auto' : 'none'}
      {...webHidden(!open)}
      accessibilityElementsHidden={!open}
      importantForAccessibility={open ? 'auto' : 'no-hide-descendants'}
    >
      <View
        ref={content}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, gap: 12 }}
        onLayout={(event) => {
          const h = event.nativeEvent.layout.height;
          if (Number.isFinite(h)) setHeight(Math.max(0, h));
        }}
      >
        {children}
      </View>
    </Animated.View>
  );
}
