import {
  useCallback,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type ComponentRef,
  type RefObject,
} from 'react';
import { Animated, Keyboard, Modal, Platform, ScrollView, View, type KeyboardEvent } from 'react-native';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { anchoredLayout } from './anchored-layout';
import { Action } from './control';
import { usePresence, useBlurOnExit } from './collapse';
import { useMobile, webHidden } from './styles';
type Anchor = RefObject<ComponentRef<typeof View> | null>;
interface Props {
  open: boolean;
  onClose: () => void;
  anchor: Anchor;
  label: string;
  closeLabel?: string;
  minimumWidth?: number;
  gap?: number;
  children: ReactNode;
}
export function AnchoredOverlay({
  open,
  onClose,
  anchor,
  label,
  closeLabel = 'Dismiss options',
  minimumWidth = 160,
  gap = 8,
  children,
}: Props) {
  const s = useMobile(),
    motion = usePresence(open, false, true),
    root = useRef<ComponentRef<typeof View>>(null),
    counter = useRef(0);
  const closing = useBlurOnExit(open, root);
  const insets = useContext(SafeAreaInsetsContext);
  const [view, resize] = useState({ width: 360, height: 800 }),
    [frame, place] = useState({ x: 16, y: 64, width: 328, height: 48 }),
    [origin, setOrigin] = useState(0),
    [content, setContent] = useState(0),
    [keyboard, setKeyboard] = useState<number>();
  const measure = useCallback(() => {
    const target = anchor.current,
      host = root.current;
    if (!open || !host || !target) return;
    const id = ++counter.current;
    const valid = () =>
      id === counter.current && anchor.current === target && root.current === host;
    host.measureInWindow((_left, top, width, height) => {
      if (!valid()) return;
      setOrigin(top);
      if (width > 0 && height > 0) resize({ width, height });
      target.measureInWindow((x, y, w, h) => {
        if (valid()) place({ x: x - _left, y: y - top, width: w, height: h });
      });
    });
  }, [open, anchor]);
  useLayoutEffect(() => {
    measure();
    return () => {
      counter.current++;
    };
  }, [measure]);
  useLayoutEffect(() => {
    if (!open) return;
    setKeyboard(Keyboard.metrics?.()?.screenY);
    const show = (e: KeyboardEvent) => setKeyboard(e.endCoordinates.screenY);
    const a = Keyboard.addListener('keyboardDidShow', show),
      b = Keyboard.addListener('keyboardDidHide', () => setKeyboard(undefined)),
      c = Keyboard.addListener('keyboardWillChangeFrame', show);
    return () => {
      a.remove();
      b.remove();
      c.remove();
    };
  }, [open]);
  const pos = anchoredLayout(
    view,
    frame,
    minimumWidth,
    gap,
    keyboard === undefined ? undefined : keyboard - origin,
    insets ?? undefined,
  );
  return (
    <Modal
      {...(Platform.OS === 'web' && { 'aria-label': label })}
      visible={motion.visible || closing}
      transparent
      animationType="none"
      presentationStyle="overFullScreen"
      supportedOrientations={['portrait', 'landscape']}
      statusBarTranslucent={false}
      onRequestClose={onClose}
      onShow={measure}
    >
      <Animated.View
        ref={root}
        style={{ flex: 1, opacity: motion.progress }}
        collapsable={false}
        onLayout={(e) => {
          const { width, height } = e.nativeEvent.layout;
          if (width > 0 && height > 0) {
            resize({ width, height });
            measure();
          }
        }}
        pointerEvents={open ? 'auto' : 'none'}
        {...webHidden(!open)}
        accessibilityElementsHidden={!open}
        importantForAccessibility={open ? 'auto' : 'no-hide-descendants'}
      >
        <Action
          style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 }}
          accessibilityRole="button"
          accessibilityLabel={closeLabel}
          onPress={onClose}
        />
        <View
          accessibilityViewIsModal={open}
          style={{
            position: 'absolute',
            ...s.outline,
            borderRadius: (s.t.radius * 4) / 3,
            backgroundColor: s.t.surface,
            overflow: 'hidden',
            left: pos.left,
            width: pos.width,
            top: pos.top ?? undefined,
            bottom: pos.bottom ?? undefined,
            height: content > 0 ? Math.min(pos.height, content + 2) : pos.height,
            maxHeight: pos.height,
          }}
        >
          <ScrollView
            style={{ flex: 1, minHeight: 0 }}
            keyboardShouldPersistTaps="handled"
            onContentSizeChange={(_w, h) => setContent(h)}
          >
            <View style={{ padding: 6 }}>{children}</View>
          </ScrollView>
        </View>
      </Animated.View>
    </Modal>
  );
}
