import { webGroup } from './control';
import { type ReactNode, useMemo, useState } from 'react';
import { View, Text, Animated, Image } from 'react-native';
import { Action } from './control';
import { useMobile } from './styles';
import { accessibility } from './presentation';
import { clamp, finite } from './numbers';
import { NeuImageViewer, type NeuImageViewerLabels } from './image-viewer';
import { useMedia, useCrossfade, type ImageModel, type NeuImageItem } from './media';
export type NeuGalleryLayout = 'grid' | 'mosaic';
export type NeuGalleryViewerLabels = NeuImageViewerLabels;
export interface NeuGalleryItemContext {
  readonly item: NeuImageItem;
  readonly index: number;
  readonly aspectRatio: number;
  readonly borderRadius: number;
}
type Template = (ctx: NeuGalleryItemContext) => ReactNode;
export interface NeuGalleryProps extends ImageModel {
  label?: string;
  viewerLabels?: NeuGalleryViewerLabels;
  emptyLabel?: string;
  layout?: NeuGalleryLayout;
  columns?: number;
  gap?: number;
  aspectRatio?: number;
  borderRadius?: number;
  showCaptions?: boolean;
  children?: Template;
  itemTemplate?: Template;
  captionTemplate?: Template;
}
const fixed = { minWidth: 0, flexGrow: 0, flexShrink: 0, flexBasis: 'auto' } as const;
type Tile = { item: NeuImageItem; index: number };
export function NeuGallery(props: NeuGalleryProps) {
  const {
    label = 'Gallery',
    viewerLabels = {},
    emptyLabel = 'No images',
    layout = 'grid',
    columns = 2,
    gap = 10,
    aspectRatio = 1,
    borderRadius = 12,
    showCaptions = true,
    children,
    itemTemplate = children,
    captionTemplate,
  } = props;
  const { items, value, setIndex, open, setOpen } = useMedia(props),
    s = useMobile(),
    [width, measure] = useState(0);
  const spacing = clamp(finite(gap, 10), 0, 48),
    radius = clamp(finite(borderRadius, 12), 0, 1000),
    ratio = clamp(finite(aspectRatio, 1), 0.25, 4),
    requested = Math.floor(clamp(finite(columns, 2), 1, 4));
  const count =
    width > 0
      ? Math.max(1, Math.min(requested, Math.floor((width + spacing) / (48 + spacing))))
      : requested;
  const scene = useMemo(() => {
    const tiles = items.map((item, index) => ({ item, index })),
      mosaic = layout === 'mosaic';
    const groups: (Tile | null)[][] = [];
    if (mosaic) {
      for (let i = 0; i < Math.min(count, tiles.length); i++)
        groups.push(tiles.filter((t) => t.index % count === i));
    } else
      for (let i = 0; i < tiles.length; i += count)
        groups.push(Array.from({ length: count }, (_, offset) => tiles[i + offset] ?? null));
    return {
      groups,
      mosaic,
      spacing,
      radius,
      ratio,
      captions: showCaptions,
      columnWidth: Math.max(0, (width - spacing * (count - 1)) / count),
    };
  }, [items, count, layout, spacing, radius, ratio, showCaptions, width]);
  const { outgoing, progress } = useCrossfade(
    scene,
    true,
    Object.is as (a: typeof scene, b: typeof scene) => boolean,
  );
  function layer(data: typeof scene, old: boolean) {
    const { mosaic, groups, columnWidth, spacing, radius, ratio, captions } = data;
    return (
      <Animated.View
        key={old ? 'previous' : 'current'}
        style={{
          width: '100%',
          minWidth: 0,
          alignItems: 'flex-start',
          flexDirection: mosaic ? 'row' : 'column',
          gap: spacing,
          opacity: old ? 1 : progress,
          ...(old ? { position: 'absolute' as const, top: 0, left: 0 } : {}),
        }}
        {...accessibility(!old)}
      >
        {groups.length ? (
          groups.map((group, i) => (
            <View
              key={i}
              style={{
                ...fixed,
                alignItems: 'flex-start',
                gap: spacing,
                flexDirection: mosaic ? 'column' : 'row',
                width: mosaic ? columnWidth : '100%',
              }}
            >
              {group.map((tile, j) => {
                if (!tile) return <View key={j} style={{ minWidth: 0, width: columnWidth }} />;
                const { item, index } = tile,
                  aspectRatio = mosaic
                    ? ratio / (index % 3 === 0 ? 1.5 : index % 3 === 1 ? 1 : 0.8)
                    : ratio,
                  ctx = { item, index, aspectRatio, borderRadius: radius };
                return (
                  <Action
                    key={'id:' + item.id}
                    style={{ ...fixed, width: mosaic ? '100%' : columnWidth, gap: 8 }}
                    accessibilityRole="button"
                    accessibilityLabel={item.label}
                    onPress={() => {
                      if (!old && index < items.length) {
                        setIndex(index);
                        setOpen(true);
                      }
                    }}
                  >
                    {itemTemplate ? (
                      itemTemplate(ctx)
                    ) : (
                      <Image
                        style={{ width: '100%', aspectRatio, borderRadius: radius }}
                        source={{ uri: item.uri }}
                        fadeDuration={0}
                        resizeMode="cover"
                        alt={item.label}
                      />
                    )}
                    {captions &&
                      (captionTemplate ? (
                        captionTemplate(ctx)
                      ) : (
                        <Text style={s.muted} numberOfLines={2}>
                          {item.label}
                        </Text>
                      ))}
                  </Action>
                );
              })}
            </View>
          ))
        ) : (
          <Text style={s.muted}>{emptyLabel}</Text>
        )}
      </Animated.View>
    );
  }
  return (
    <>
      <View
        style={{ position: 'relative', width: '100%', minWidth: 0, overflow: 'hidden' }}
        {...webGroup}
        accessibilityLabel={label}
        onLayout={(e) => {
          const w = e.nativeEvent.layout.width;
          if (Number.isFinite(w) && w >= 0) measure(w);
        }}
      >
        {outgoing && layer(outgoing, true)}
        {layer(scene, false)}
      </View>
      <NeuImageViewer
        {...viewerLabels}
        label={viewerLabels.label ?? label}
        items={items}
        index={value}
        onIndexChange={setIndex}
        open={open}
        onOpenChange={setOpen}
      />
    </>
  );
}
