import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Animated, Easing } from 'react-native';
import { motionDuration } from './collapse';
import { useReducedMotion } from './control';
import { NEU_LIGHT_TOKENS } from './foundation';
import { useNeuTheme } from './theme';

export function ProgressFill({ percent, color }: { percent: number; color: string }) {
  const theme = useNeuTheme();
  const reduced = useReducedMotion();
  const duration = reduced ? 0 : motionDuration(theme?.duration ?? NEU_LIGHT_TOKENS.duration, true);
  const [progress] = useState(() => new Animated.Value(percent));
  const width = useMemo(
    () => progress.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] }),
    [progress],
  );
  const initial = useRef(true);
  useLayoutEffect(() => {
    if (initial.current || !duration) {
      initial.current = false;
      progress.setValue(percent);
      return;
    }
    // Stop without resetting the value so a reversal starts at the displayed width.
    const animation = Animated.timing(progress, {
      toValue: percent,
      duration,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
      isInteraction: false,
    });
    animation.start();
    return () => animation.stop();
  }, [duration, percent, progress]);

  return <Animated.View style={{ height: 6, width, backgroundColor: color }} />;
}
