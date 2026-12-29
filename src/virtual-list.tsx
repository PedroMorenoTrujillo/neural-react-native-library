import { useWebRowLayout } from './web-row-layout';
import { useImperativeHandle, useRef, type Ref, type ReactNode } from 'react';
import { FlatList, View, Text } from 'react-native';
import type { NeuOption } from './foundation';
import { Action } from './control';
import { useMobile } from './styles';
export interface NeuVirtualListItemContext {
  item: NeuOption;
  index: number;
  disabled: boolean;
}
export interface NeuVirtualListHandle {
  scrollToIndex: (index: number) => void;
  scrollToTop: () => void;
}
export interface NeuVirtualListProps {
  ref?: Ref<NeuVirtualListHandle>;
  items?: readonly NeuOption[];
  disabled?: boolean;
  estimatedItemHeight?: number;
  height?: number;
  emptyLabel?: string;
  onSelected?: (id: string) => void;
  onEndReached?: () => void;
  listHeader?: ReactNode;
  listFooter?: ReactNode;
  children?: (row: NeuVirtualListItemContext) => ReactNode;
  itemTemplate?: (row: NeuVirtualListItemContext) => ReactNode;
}
export function NeuVirtualList({
  ref,
  items = [],
  disabled = false,
  estimatedItemHeight = 84,
  height = 400,
  emptyLabel = 'No items',
  onSelected,
  onEndReached,
  listHeader,
  listFooter,
  children,
  itemTemplate,
}: NeuVirtualListProps) {
  const s = useMobile(),
    list = useRef<FlatList<NeuOption>>(null),
    template = itemTemplate ?? children;
  const estimate =
    Number.isFinite(estimatedItemHeight) && estimatedItemHeight > 0 ? estimatedItemHeight : 84;
  const web = useWebRowLayout(items, estimate, 0, listHeader != null);
  useImperativeHandle(
    ref,
    () => ({
      scrollToIndex(index) {
        if (Number.isInteger(index) && index >= 0 && index < items.length)
          list.current?.scrollToIndex({ index, animated: true });
      },
      scrollToTop() {
        list.current?.scrollToOffset({ offset: 0, animated: true });
      },
    }),
    [items.length],
  );
  return (
    <View style={{ gap: 12 }}>
      <FlatList
        ref={list}
        data={items}
        getItemLayout={web.getItemLayout}
        keyExtractor={(item) => item.id}
        style={{ height, flexGrow: 0 }}
        windowSize={5}
        initialNumToRender={Math.max(1, Math.ceil(height / estimate) + 4)}
        keyboardShouldPersistTaps="handled"
        onEndReachedThreshold={2}
        onEndReached={onEndReached}
        onScrollToIndexFailed={({ index, averageItemLength }) =>
          list.current?.scrollToOffset({
            offset: index * (averageItemLength || estimate),
            animated: true,
          })
        }
        ListHeaderComponent={
          listHeader == null ? undefined : web.onHeader ? (
            <View onLayout={web.onHeader}>{listHeader}</View>
          ) : (
            <>{listHeader}</>
          )
        }
        ListFooterComponent={listFooter == null ? undefined : <>{listFooter}</>}
        renderItem={({ item, index }) => {
          const off = disabled || !!item.disabled;
          return (
            <View
              onLayout={web.measure?.(index)}
              style={{ paddingLeft: 4, paddingRight: 12, paddingBottom: 8 }}
            >
              <Action
                style={{ ...s.surface, ...s.outline }}
                accessible
                accessibilityRole="button"
                accessibilityLabel={item.label}
                disabled={off}
                onPress={() => {
                  if (!off) onSelected?.(item.id);
                }}
              >
                {template ? (
                  template({ item, index, disabled: off })
                ) : (
                  <>
                    <Text style={s.title}>{item.label}</Text>
                    <Text style={[s.muted, !item.description && { minHeight: s.muted.lineHeight }]}>
                      {item.description}
                    </Text>
                  </>
                )}
              </Action>
            </View>
          );
        }}
      />
      {!items.length && <Text style={s.muted}>{emptyLabel}</Text>}
    </View>
  );
}
