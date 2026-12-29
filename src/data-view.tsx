import { useWebRowLayout } from './web-row-layout';
import { useCallback, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  Animated,
  Easing,
  FlatList,
  View,
  Text,
  TextInput,
  type LayoutChangeEvent,
} from 'react-native';
import { Action, useModel } from './control';
import { usePresence } from './collapse';
import type { NeuOption } from './foundation';
import { uniqueOptions } from './options';
import { useFieldStyles } from './text-field';
import { NeuIconButton } from './icon-button';
import { NeuAlert } from './alert';
import { NeuSkeleton } from './skeleton';
import { NeuEmptyState } from './empty-state';
const sortIcon =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m7 4-3 3m3-3 3 3M7 4v16m10 0-3-3m3 3 3-3M17 4v16"/></svg>';
const refreshIcon =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 15.4-6.4L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.4 6.4L3 16M3 21v-5h5"/></svg>';
export interface NeuDataViewItemContext {
  item: NeuOption;
  index: number;
}
export interface NeuDataViewProps {
  items?: readonly NeuOption[];
  itemTemplate?: (row: NeuDataViewItemContext) => ReactNode;
  children?: (row: NeuDataViewItemContext) => ReactNode;
  virtualHeight?: number;
  query?: string;
  defaultQuery?: string;
  onQueryChange?: (query: string) => void;
  descending?: boolean;
  defaultDescending?: boolean;
  onDescendingChange?: (value: boolean) => void;
  loading?: boolean;
  error?: string;
  searchLabel?: string;
  sortLabel?: string;
  refreshLabel?: string;
  emptyLabel?: string;
  onSelected?: (id: string) => void;
  onRefresh?: () => void;
}
const AnimatedAction = Animated.createAnimatedComponent(Action);
type Item = NeuDataViewItemContext & {
  content: ReactNode;
  onPress: () => void;
  custom: boolean;
  virtual: boolean;
  measure?: (event: LayoutChangeEvent) => void;
};
function Row({ item, index, content, onPress, custom, virtual, measure }: Item) {
  const s = useFieldStyles();
  const props = {
    accessibilityRole: 'button',
    accessibilityLabel: item.label,
    disabled: !!item.disabled,
    onPress,
    style: { minWidth: 0, ...(!custom ? { ...s.surface, ...s.outline } : {}) },
  } as const;
  if (virtual)
    return (
      <View onLayout={measure}>
        <Action {...props} accessible>
          {content}
        </Action>
      </View>
    );
  return (
    <MovingRow {...props} index={index}>
      {content}
    </MovingRow>
  );
}
function MovingRow({
  index,
  style,
  ...props
}: Omit<React.ComponentProps<typeof Action>, 'style'> & {
  index: number;
  style: import('react-native').ViewStyle;
}) {
  const { progress, duration } = usePresence(true, true, true);
  const [offset] = useState(() => new Animated.Value(0));
  const previous = useRef<{ y: number; index: number } | null>(null),
    generation = useRef(0);
  useLayoutEffect(() => {
    if (!duration) {
      generation.current++;
      offset.stopAnimation();
      offset.setValue(0);
    }
  }, [duration, offset]);
  useLayoutEffect(
    () => () => {
      generation.current++;
      offset.stopAnimation();
    },
    [offset],
  );
  const host = useRef<React.ComponentRef<typeof View>>(null);
  const position = useCallback(
    (y: number) => {
      if (!Number.isFinite(y)) return;
      const old = previous.current;
      previous.current = { y, index };
      if (!old || old.index === index || !duration) return;
      const id = ++generation.current;
      offset.stopAnimation((value) => {
        if (generation.current !== id) return;
        const from = value + old.y - y;
        offset.setValue(from);
        if (from !== 0)
          Animated.timing(offset, {
            toValue: 0,
            duration,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
            isInteraction: false,
          }).start();
      });
    },
    [index, duration, offset],
  );
  // Fabric measure returns the untransformed frame origin relative to the parent.
  // Reorders need this even when a retained row has not resized.
  useLayoutEffect(() => {
    if (!previous.current || previous.current.index === index) return;
    const id = ++generation.current;
    host.current?.measure?.((_x, y) => {
      if (generation.current === id) position(y);
    });
  }, [index, position]);
  return (
    <AnimatedAction
      ref={host}
      {...props}
      onLayout={(e: LayoutChangeEvent) => position(e.nativeEvent.layout.y)}
      style={[style, { opacity: progress, transform: [{ translateY: offset }] }]}
    />
  );
}
const gap = () => <View style={{ height: 12 }} />;
export function NeuDataView({
  items = [],
  itemTemplate,
  children,
  virtualHeight,
  query,
  defaultQuery = '',
  onQueryChange,
  descending,
  defaultDescending = false,
  onDescendingChange,
  loading = false,
  error = '',
  searchLabel = 'Search items',
  sortLabel = 'Reverse order',
  refreshLabel = 'Refresh',
  emptyLabel = 'No items',
  onSelected,
  onRefresh,
}: NeuDataViewProps) {
  const s = useFieldStyles(),
    [q, edit] = useModel(query, defaultQuery, onQueryChange),
    [reverse, sort] = useModel(descending, defaultDescending, onDescendingChange),
    template = itemTemplate ?? children;
  const searchable = useMemo(
    () =>
      uniqueOptions(items).map((item) => ({
        item,
        text: (item.label + ' ' + (item.description ?? '')).toLocaleLowerCase(),
      })),
    [items],
  );
  const sorted = useMemo(
    () =>
      [...searchable].sort((a, b) => a.item.label.localeCompare(b.item.label) * (reverse ? -1 : 1)),
    [searchable, reverse],
  );
  const displayed = useMemo(() => {
    const term = q.trim().toLocaleLowerCase();
    return sorted.filter((o) => o.text.includes(term)).map((o) => o.item);
  }, [sorted, q]);
  const virtual =
    virtualHeight !== undefined && Number.isFinite(virtualHeight) && virtualHeight > 0;
  const web = useWebRowLayout(displayed, 72, 12);
  const render = ({ item, index }: NeuDataViewItemContext) => (
    <Row
      key={item.id}
      item={item}
      index={index}
      virtual={virtual}
      measure={virtual ? web.measure?.(index) : undefined}
      custom={!!template}
      onPress={() => {
        if (!item.disabled && !loading) onSelected?.(item.id);
      }}
      content={
        template ? (
          template({ item, index })
        ) : (
          <>
            <Text style={s.title}>{item.label}</Text>
            <Text style={[s.muted, !item.description && { minHeight: s.muted.lineHeight }]}>
              {item.description}
            </Text>
          </>
        )
      }
    />
  );
  return (
    <View style={{ gap: 12 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 4 }}>
        <NeuIconButton
          label={sortLabel}
          svg={sortIcon}
          tone="neutral"
          variant="text"
          onPressed={() => sort(!reverse)}
        />
        <NeuIconButton
          label={refreshLabel}
          svg={refreshIcon}
          tone="neutral"
          variant="text"
          disabled={loading}
          onPressed={onRefresh}
        />
      </View>
      <TextInput
        style={s.control}
        value={q}
        onChangeText={edit}
        accessibilityLabel={searchLabel}
        placeholder={searchLabel}
        placeholderTextColor={s.t.muted}
      />
      {loading ? (
        <NeuSkeleton />
      ) : error ? (
        <NeuAlert message={error} />
      ) : !displayed.length ? (
        <NeuEmptyState title={emptyLabel} />
      ) : virtual ? (
        <FlatList
          data={displayed}
          getItemLayout={web.getItemLayout}
          keyExtractor={(item) => item.id}
          style={{ height: virtualHeight, flexGrow: 0 }}
          windowSize={5}
          keyboardShouldPersistTaps="handled"
          ItemSeparatorComponent={gap}
          renderItem={render}
        />
      ) : (
        displayed.map((item, index) => render({ item, index }))
      )}
    </View>
  );
}
