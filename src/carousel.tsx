import { NeuIconButton } from './icon-button';
import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { Animated, View, Text } from 'react-native';
import { Action } from './control';
import { row, useMobile, hidden } from './styles';
import { NEU_CHEVRON_LEFT, NEU_CHEVRON_RIGHT } from './tree-icons';
import { PAUSE_ICON, PLAY_ICON } from './media-icons';
import { NeuImageViewer, type NeuImageViewerLabels } from './image-viewer';
import { useMedia, useCrossfade, photoKey, samePhoto, type ImageModel } from './media';
export interface NeuCarouselProps extends ImageModel {
  preview?: boolean;
  viewerLabels?: NeuImageViewerLabels;
  loop?: boolean;
  autoplay?: boolean;
  autoplayInterval?: number;
  pauseLabel?: string;
  playLabel?: string;
  previousLabel?: string;
  nextLabel?: string;
  emptyLabel?: string;
}
export function NeuCarousel(props: NeuCarouselProps) {
  const {
    preview = true,
    viewerLabels = {},
    loop = false,
    autoplay = false,
    autoplayInterval = 4000,
    pauseLabel = 'Pause slideshow',
    playLabel = 'Play slideshow',
    previousLabel = 'Previous image',
    nextLabel = 'Next image',
    emptyLabel = 'No images',
  } = props;
  const s = useMobile(),
    { items, value, current, position, move, open, setOpen, setIndex } = useMedia(props),
    count = items.length;
  const { progress, outgoing, loaded, reduced } = useCrossfade(current, true, samePhoto, true);
  const [paused, pause] = useState(false),
    [touching, touch] = useState(false);
  const start = useRef<{ x: number; y: number } | null>(null),
    suppress = useRef(0);
  const interval = !Number.isFinite(autoplayInterval)
    ? 4000
    : autoplayInterval <= 0
      ? 0
      : Math.max(1000, Math.min(60000, autoplayInterval));
  const blocked = !interval || reduced || (!loop && position >= count - 1);
  const advance = useEffectEvent(() => move(1, loop));
  useEffect(() => {
    if (!autoplay) pause(false);
  }, [autoplay]);
  useEffect(() => {
    if (!autoplay || blocked || paused || touching || open || count < 2) return;
    const id = setTimeout(() => advance(), interval);
    return () => clearTimeout(id);
  }, [autoplay, interval, blocked, paused, touching, open, count, position, loop]);
  // A native press may reach the child before the parent's touch end.
  const pendingPreview = useRef(false);
  function show() {
    if (start.current) {
      pendingPreview.current = true;
      return;
    }
    if (preview && current && Date.now() >= suppress.current) setOpen(true);
  }
  function cancel() {
    pendingPreview.current = false;
    start.current = null;
    touch(false);
    suppress.current = Date.now() + 350;
  }
  return (
    <>
      <View style={{ gap: 12 }}>
        <View
          style={s.surface}
          onTouchStart={(e) => {
            pendingPreview.current = false;
            touch(true);
            suppress.current = 0;
            start.current = { x: e.nativeEvent.pageX, y: e.nativeEvent.pageY };
          }}
          onTouchEnd={(e) => {
            const a = start.current;
            start.current = null;
            touch(false);
            if (!a) return;
            const dx = e.nativeEvent.pageX - a.x,
              dy = e.nativeEvent.pageY - a.y;
            if (Math.abs(dx) > 8 || Math.abs(dy) > 8) suppress.current = Date.now() + 350;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1, loop);
            if (pendingPreview.current) {
              pendingPreview.current = false;
              show();
            }
          }}
          onTouchCancel={cancel}
        >
          {current ? (
            <>
              <Action
                style={{
                  width: '100%',
                  minWidth: 0,
                  position: 'relative',
                  overflow: 'hidden',
                  borderRadius: s.t.radius,
                }}
                accessibilityRole={preview ? 'button' : undefined}
                accessible={preview}
                accessibilityLabel={current.label}
                disabled={!preview}
                onPress={show}
              >
                {outgoing && (
                  <Animated.Image
                    key={photoKey(outgoing)}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: 240,
                      opacity: 1,
                    }}
                    source={{ uri: outgoing.uri }}
                    fadeDuration={0}
                    resizeMode="contain"
                    {...hidden}
                    pointerEvents="none"
                  />
                )}
                <Animated.Image
                  key={photoKey(current)}
                  style={{ width: '100%', height: 240, opacity: progress }}
                  source={{ uri: current.uri }}
                  fadeDuration={0}
                  resizeMode="contain"
                  accessibilityRole="image"
                  alt={current.label}
                  onLoad={() => loaded(current)}
                  onError={() => loaded(current)}
                />
              </Action>
              <Text style={s.label}>{current.label}</Text>
            </>
          ) : (
            <Text style={s.muted}>{emptyLabel}</Text>
          )}
        </View>
        <View style={{ ...row, flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 }}>
          <View style={{ ...row, gap: 8 }}>
            <NeuIconButton
              label={previousLabel}
              svg={NEU_CHEVRON_LEFT}
              variant="text"
              disabled={count < 2 || (!loop && position <= 0)}
              onPressed={() => move(-1, loop)}
            />
            <Text
              style={{ ...s.label, ...s.caption, minWidth: 40, flexShrink: 0, textAlign: 'center' }}
              numberOfLines={1}
            >
              {count ? position + 1 : 0} / {count}
            </Text>
            <NeuIconButton
              label={nextLabel}
              svg={NEU_CHEVRON_RIGHT}
              variant="text"
              disabled={count < 2 || (!loop && position >= count - 1)}
              onPressed={() => move(1, loop)}
            />
          </View>
          {autoplay && count > 1 && (
            <NeuIconButton
              label={paused ? playLabel : pauseLabel}
              svg={paused ? PLAY_ICON : PAUSE_ICON}
              variant="text"
              disabled={blocked}
              onPressed={() => pause(!paused)}
            />
          )}
        </View>
      </View>
      <NeuImageViewer
        {...viewerLabels}
        previousLabel={viewerLabels.previousLabel ?? previousLabel}
        nextLabel={viewerLabels.nextLabel ?? nextLabel}
        items={items}
        index={value}
        onIndexChange={setIndex}
        open={open}
        onOpenChange={setOpen}
      />
    </>
  );
}
