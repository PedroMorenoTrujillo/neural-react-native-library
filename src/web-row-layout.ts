import { useMemo, useState } from 'react';
import { Platform, type LayoutChangeEvent } from 'react-native';

// Without a layout estimate RN Web truncates the trailing spacer at the
// last measured cell. Keep a sparse prefix sum for variable-height rows.
export function useWebRowLayout(
  items: readonly { id: string }[],
  estimate: number,
  gap = 0,
  hasHeader = false,
) {
  const [measures, setMeasures] = useState<ReadonlyMap<number, { id: string; height: number }>>(
    () => new Map(),
  );
  const [header, setHeader] = useState(0);
  return useMemo(() => {
    if (Platform.OS !== 'web') return {};
    const sorted = [...measures]
      .filter(([i, row]) => items[i]?.id === row.id)
      .sort(([a], [b]) => a - b);
    const mean = sorted.length
      ? sorted.reduce((sum, [, { height }]) => sum + height, 0) / sorted.length
      : estimate;
    let sum = 0;
    const offsets = sorted.map(([index, { height }]) => ({ index, delta: (sum += height - mean) }));
    return {
      getItemLayout: (_: unknown, index: number) => {
        let lo = 0,
          hi = offsets.length;
        while (lo < hi) {
          const mid = (lo + hi) >>> 1;
          if (offsets[mid]!.index < index) lo = mid + 1;
          else hi = mid;
        }
        const offset =
          (hasHeader ? header : 0) + index * (mean + gap) + (offsets[lo - 1]?.delta ?? 0);
        const length =
          ((measures.get(index)?.id === items[index]?.id
            ? measures.get(index)?.height
            : undefined) ?? mean) + (index + 1 < items.length ? gap : 0);
        return { offset, length, index };
      },
      onHeader: ({ nativeEvent: { layout } }: LayoutChangeEvent) => setHeader(layout.height),
      measure:
        (index: number) =>
        ({ nativeEvent: { layout } }: LayoutChangeEvent) => {
          const h = layout.height;
          if (!Number.isFinite(h) || h <= 0) return;
          const id = items[index]?.id;
          if (id === undefined) return;
          setMeasures((prev) =>
            prev.get(index)?.height === h && prev.get(index)?.id === id
              ? prev
              : new Map(prev).set(index, { id, height: h }),
          );
        },
    };
  }, [items, estimate, gap, header, measures, hasHeader]);
}
