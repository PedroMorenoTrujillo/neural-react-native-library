import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Modal,
  StatusBar,
  Text,
  View,
  type GestureResponderEvent,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NeuTheme } from './theme';
import { useMobile, hidden, row } from './styles';
import { usePresence } from './collapse';
import { clamp } from './numbers';
import { NeuIconButton } from './icon-button';
import { NEU_CLOSE, NEU_CHEVRON_RIGHT } from './tree-icons';
import { PREVIOUS_ICON, ZOOM_ICON, ZOOM_OUT_ICON } from './media-icons';
import { AnimatedArea, accessibility, interpolate } from './presentation';
import {
  useCrossfade,
  photoKey,
  samePhoto,
  useMedia,
  type ImageModel,
  type NeuImageItem,
} from './media';
export type { NeuImageItem } from './media';
export interface NeuImageViewerLabels {
  readonly label?: string;
  readonly closeLabel?: string;
  readonly previousLabel?: string;
  readonly nextLabel?: string;
  readonly zoomLabel?: string;
  readonly zoomOutLabel?: string;
  readonly errorLabel?: string;
}
export interface NeuImageViewerProps extends NeuImageViewerLabels, ImageModel {
  onClosed?: () => void;
  onOpened?: () => void;
  onDismissed?: () => void;
}
function distance(e: GestureResponderEvent) {
  const [a, b] = e.nativeEvent.touches ?? [];
  if (
    !a ||
    !b ||
    a.pageX === undefined ||
    a.pageY === undefined ||
    b.pageX === undefined ||
    b.pageY === undefined
  )
    return 0;
  return Math.hypot(a.pageX - b.pageX, a.pageY - b.pageY);
}
export function NeuImageViewer(props: NeuImageViewerProps) {
  const {
    label = 'Image viewer',
    closeLabel = 'Close viewer',
    previousLabel = 'Previous image',
    nextLabel = 'Next image',
    zoomLabel = 'Zoom in',
    zoomOutLabel = 'Zoom out',
    errorLabel = 'Image could not be loaded',
    onClosed,
    onOpened,
    onDismissed,
  } = props;
  const { items, open, setOpen, value, position, current, move } = useMedia(props),
    motion = usePresence(open, true, true);
  const { t } = useMobile(),
    tokens = useMemo(() => {
      const canvas = t.mediaCanvas ?? '#111722',
        ink = t.mediaText ?? '#edf1fa';
      return {
        ...t,
        canvas,
        surface: canvas,
        text: ink,
        muted: ink,
        accent: ink,
        onAccent: canvas,
      };
    }, [t]);
  const [uris, remember] = useState<ReadonlySet<string>>(() => new Set()),
    [failed, fail] = useState(false),
    [zoom, scale] = useState(1),
    [pinching, pinch] = useState(false),
    [zoomValue] = useState(() => new Animated.Value(1));
  const entry = usePresence(open && (failed || uris.has(current?.uri ?? '')), true, true),
    images = useCrossfade(current, open, samePhoto, true),
    duration = images.duration;
  const touch = useRef<{ x?: number; distance: number; zoom: number }>({ distance: 0, zoom: 1 });
  const currentUri = useRef(current?.uri);
  useLayoutEffect(() => {
    currentUri.current = current?.uri;
    if (open) {
      scale(1);
      zoomValue.setValue(1);
    }
    pinch(false);
    fail(false);
    touch.current = { distance: 0, zoom: 1 };
    return () => {
      touch.current = { distance: 0, zoom: 1 };
      currentUri.current = undefined;
    };
  }, [value, current?.uri, open, zoomValue]);
  useEffect(() => {
    if (!open || pinching || !duration) {
      zoomValue.setValue(zoom);
      return;
    }
    const animation = Animated.timing(zoomValue, {
      toValue: zoom,
      duration,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
      isInteraction: false,
    });
    animation.start();
    return () => animation.stop();
  }, [open, zoom, zoomValue, pinching, duration]);
  function close() {
    if (open) {
      setOpen(false);
      onClosed?.();
    }
  }
  function resetGesture() {
    touch.current = { distance: 0, zoom: 1 };
    pinch(false);
  }
  function adjust(delta: number) {
    if (!current || failed) return;
    resetGesture();
    scale((v) => clamp(v + delta, 1, 4));
  }
  function start(e: GestureResponderEvent) {
    const gesture = { x: e.nativeEvent.pageX, distance: distance(e), zoom };
    touch.current = gesture;
    if (gesture.distance > 0) {
      pinch(true);
      zoomValue.stopAnimation((v) => {
        if (touch.current !== gesture) return;
        gesture.zoom = clamp(v, 1, 4);
        scale(gesture.zoom);
      });
    }
  }
  function drag(e: GestureResponderEvent) {
    const d = distance(e),
      g = touch.current;
    if (d > 0 && g.distance > 0) {
      const v = clamp((g.zoom * d) / g.distance, 1, 4);
      zoomValue.setValue(v);
      scale(v);
    }
  }
  function end(e: GestureResponderEvent) {
    const { x, distance } = touch.current,
      final = e.nativeEvent.pageX;
    if (
      !distance &&
      zoom === 1 &&
      x !== undefined &&
      final !== undefined &&
      Math.abs(final - x) > 40
    )
      move(final < x ? 1 : -1);
    resetGesture();
  }
  function loaded(photo: NeuImageItem) {
    if (currentUri.current !== photo.uri) return;
    images.loaded(photo);
    remember((set) => (set.has(photo.uri) ? set : new Set([...set, photo.uri])));
  }
  const image = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: tokens.surface,
    transform: [{ scale: zoomValue }],
  } as const;
  const caption = {
    color: tokens.text,
    fontSize: t.fontSize * 0.8125,
    lineHeight: t.fontSize * 1.125,
    flexShrink: 1,
  };
  return (
    <Modal
      visible={motion.visible}
      supportedOrientations={['portrait', 'landscape']}
      presentationStyle="fullScreen"
      backdropColor={tokens.canvas}
      statusBarTranslucent
      navigationBarTranslucent
      animationType="none"
      onRequestClose={close}
      onShow={onOpened}
      onDismiss={onDismissed}
    >
      {motion.visible && (
        <StatusBar barStyle={tokens.mediaBarStyle === 'dark' ? 'dark-content' : 'light-content'} />
      )}
      <NeuTheme tokens={tokens}>
        <SafeAreaProvider style={{ flex: 1, backgroundColor: tokens.surface }}>
          <AnimatedArea
            style={{
              flex: 1,
              backgroundColor: tokens.surface,
              maxHeight: '100%',
              borderRadius: 0,
              minWidth: 0,
              minHeight: 0,
              overflow: 'hidden',
              padding: 0,
              gap: 0,
              opacity: motion.progress,
            }}
            {...accessibility(open)}
            accessibilityViewIsModal={open}
          >
            <View
              style={{ ...row, gap: 10, paddingVertical: 8, paddingHorizontal: 12, flexShrink: 0 }}
            >
              <Text
                style={{
                  flex: 1,
                  color: tokens.text,
                  fontSize: t.fontSize * 1.125,
                  lineHeight: t.fontSize * 1.5,
                  fontWeight: '600',
                  flexShrink: 1,
                }}
                numberOfLines={2}
              >
                {current?.label || label}
              </Text>
              <NeuIconButton label={closeLabel} svg={NEU_CLOSE} variant="text" onPressed={close} />
            </View>
            <Animated.View
              style={{
                flex: 1,
                minHeight: 0,
                minWidth: 0,
                overflow: 'hidden',
                position: 'relative',
                opacity: entry.progress,
                transform: [{ scale: interpolate(entry.progress, 0.92, 1) }],
              }}
              onTouchStart={start}
              onTouchMove={drag}
              onTouchEnd={end}
              onTouchCancel={resetGesture}
            >
              {failed ? (
                <ViewerError label={errorLabel} />
              ) : (
                current && (
                  <>
                    {images.outgoing && (
                      <Animated.Image
                        key={photoKey(images.outgoing)}
                        style={{ ...image, opacity: 1 }}
                        source={{ uri: images.outgoing.uri }}
                        fadeDuration={0}
                        resizeMode="contain"
                        {...hidden}
                        pointerEvents="none"
                      />
                    )}
                    <Animated.Image
                      key={photoKey(current)}
                      style={{ ...image, opacity: images.progress }}
                      accessibilityRole="image"
                      source={{ uri: current.uri }}
                      fadeDuration={0}
                      resizeMode="contain"
                      alt={current.label}
                      onLoad={() => loaded(current)}
                      onError={() => {
                        if (currentUri.current === current.uri) {
                          fail(true);
                          images.loaded(current);
                        }
                      }}
                    />
                  </>
                )
              )}
            </Animated.View>
            <View
              style={{
                ...row,
                padding: 8,
                gap: 8,
                justifyContent: 'center',
                flexShrink: 0,
                flexWrap: 'wrap',
              }}
            >
              <View style={{ ...row, gap: 2, flexShrink: 0 }}>
                <NeuIconButton
                  label={previousLabel}
                  svg={PREVIOUS_ICON}
                  variant="text"
                  disabled={position <= 0}
                  onPressed={() => move(-1)}
                />
                <Text style={caption}>
                  {items.length ? position + 1 : 0} / {items.length}
                </Text>
                <NeuIconButton
                  label={nextLabel}
                  svg={NEU_CHEVRON_RIGHT}
                  variant="text"
                  disabled={position >= items.length - 1}
                  onPressed={() => move(1)}
                />
              </View>
              <View style={{ ...row, gap: 2, flexShrink: 0 }}>
                <NeuIconButton
                  label={zoomOutLabel}
                  svg={ZOOM_OUT_ICON}
                  variant="text"
                  disabled={!current || failed || zoom <= 1}
                  onPressed={() => adjust(-1)}
                />
                <Text style={{ ...caption, minWidth: 44, textAlign: 'center' }}>
                  {Math.round(zoom * 100)}%
                </Text>
                <NeuIconButton
                  label={zoomLabel}
                  svg={ZOOM_ICON}
                  variant="text"
                  disabled={!current || failed || zoom >= 4}
                  onPressed={() => adjust(1)}
                />
              </View>
            </View>
          </AnimatedArea>
        </SafeAreaProvider>
      </NeuTheme>
    </Modal>
  );
}
function ViewerError({ label }: { label: string }) {
  const s = useMobile();
  return (
    <Text style={{ fontSize: 14, color: s.dangerInk }} accessibilityRole="alert">
      {label}
    </Text>
  );
}
