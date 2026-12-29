import { useLayoutEffect, useState } from 'react';
import { Animated, Easing } from 'react-native';
import { useModel, useReducedMotion } from './control';
import { motionDuration } from './collapse';
import { useNeuTheme } from './theme';
import { NEU_LIGHT_TOKENS } from './foundation';
import { clamp } from './numbers';
import { type OpenProps, useOpen } from './presentation';
export interface NeuImageItem {
  readonly id: string;
  readonly uri: string;
  readonly label: string;
}
export interface ImageModel extends OpenProps {
  items?: readonly NeuImageItem[];
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
}
export const emptyImages: readonly NeuImageItem[] = [];
export const photoKey = (photo: NeuImageItem) => JSON.stringify([photo.id, photo.uri]);
export const samePhoto = (a: NeuImageItem, b: NeuImageItem) => a.id === b.id && a.uri === b.uri;
export function useMedia(props: ImageModel) {
  const { items = emptyImages, index, defaultIndex = 0, onIndexChange } = props;
  const [open, setOpen] = useOpen(props),
    [value, setIndex] = useModel(index, defaultIndex, onIndexChange);
  const position = Math.floor(clamp(value, 0, Math.max(0, items.length - 1)));
  function move(delta: number, loop = false) {
    if (!items.length) return;
    const next = position + delta;
    setIndex(loop ? (next + items.length) % items.length : clamp(next, 0, items.length - 1));
  }
  return { items, value, open, setOpen, setIndex, position, move, current: items[position] };
}
function useMediaMotion() {
  const t = useNeuTheme(),
    reduced = useReducedMotion();
  const duration = reduced
    ? 0
    : Math.min(1000, (motionDuration(t?.duration ?? NEU_LIGHT_TOKENS.duration, true) * 4) / 3);
  return { duration, reduced };
}
// Retain the last fully displayed frame through rapid changes and late image loads.
export function useCrossfade<T>(
  item: T | undefined,
  enabled: boolean,
  same: (a: T, b: T) => boolean,
  waitForLoad = false,
) {
  const { duration, reduced } = useMediaMotion(),
    [progress] = useState(() => new Animated.Value(1)),
    [settled, setSettled] = useState({ item, enabled }),
    [ready, loaded] = useState<T>();
  // Derive both siblings in one render. Waiting until the layout effect would unmount
  // the keyed image and send the previous URI through the native decoder a second time.
  const old = settled.item;
  const changed =
    enabled && settled.enabled && old !== undefined && item !== undefined && !same(old, item);
  const animate = changed && duration > 0;
  const waiting = changed && waitForLoad && (ready === undefined || !same(ready, item));
  const hold = reduced && waiting;
  const outgoing = animate || hold ? old : undefined;
  useLayoutEffect(() => {
    progress.setValue(animate || hold ? 0 : 1);
    if (hold) return;
    if (!animate) {
      if (old !== item || settled.enabled !== enabled) setSettled({ item, enabled });
      return;
    }
    if (waiting) return;
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration,
      easing: Easing.inOut(Easing.cubic),
      useNativeDriver: true,
      isInteraction: false,
    });
    let active = true;
    animation.start(({ finished }) => {
      if (active && finished) {
        setSettled({ item, enabled });
      }
    });
    return () => {
      active = false;
      animation.stop();
    };
  }, [duration, animate, hold, waiting, old, settled.enabled, enabled, item, progress]);
  return { outgoing, progress, loaded, duration, reduced };
}
