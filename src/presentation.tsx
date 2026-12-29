import { webHidden } from './styles';
import { useRef, type ComponentRef, type ReactNode } from 'react';
import { Platform, Animated, KeyboardAvoidingView, Modal, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useModel } from './control';
import { useBlurOnExit, usePresence } from './collapse';
export interface OpenProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}
export interface PresentationProps extends OpenProps {
  title: string;
  closeLabel?: string;
  onOpened?: () => void;
  onDismissed?: () => void;
}
export function useOpen({ open, defaultOpen = false, onOpenChange }: OpenProps) {
  return useModel(open, defaultOpen, onOpenChange);
}
export function accessibility(open: boolean) {
  return {
    pointerEvents: open ? ('auto' as const) : ('none' as const),
    ...webHidden(!open),
    accessibilityElementsHidden: !open,
    importantForAccessibility: open ? ('auto' as const) : ('no-hide-descendants' as const),
  };
}
export function interpolate(progress: Animated.Value, from: number, to = 0) {
  return progress.interpolate({ inputRange: [0, 1], outputRange: [from, to] });
}
export const AnimatedArea = Animated.createAnimatedComponent(SafeAreaView);
export const AnimatedKeyboard = Animated.createAnimatedComponent(KeyboardAvoidingView);
export const fill = { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 } as const;
export function usePresentation(
  props: PresentationProps,
  native = false,
): {
  open: boolean;
  set: (value: boolean) => void;
  root: React.RefObject<ComponentRef<typeof View> | null>;
  closeButton: React.RefObject<ComponentRef<typeof View> | null>;
  progress: Animated.Value;
  visible: boolean;
  onShow?: (() => void) | undefined;
  onDismiss?: (() => void) | undefined;
} {
  const [open, set] = useOpen(props),
    motion = usePresence(open, native, true),
    closeButton = useRef<ComponentRef<typeof View>>(null),
    root = useRef<ComponentRef<typeof View>>(null),
    closing = useBlurOnExit(open, root);
  return {
    open,
    set,
    root,
    closeButton,
    progress: motion.progress,
    visible: motion.visible || closing,
    // RN Web's modal trap can initially focus a non-interactive backdrop.
    onShow:
      Platform.OS === 'web'
        ? () => {
            if (open) closeButton.current?.focus();
            props.onOpened?.();
          }
        : props.onOpened,
    onDismiss: props.onDismissed,
  };
}
export function Presentation({
  state,
  onClose,
  children,
  drawer = false,
  over = true,
}: {
  state: ReturnType<typeof usePresentation>;
  onClose: () => void;
  children: ReactNode;
  drawer?: boolean;
  over?: boolean;
}) {
  return (
    <Modal
      visible={state.visible}
      supportedOrientations={['portrait', 'landscape']}
      transparent
      animationType="none"
      presentationStyle={over ? 'overFullScreen' : undefined}
      statusBarTranslucent={drawer}
      onRequestClose={onClose}
      onShow={state.onShow}
      onDismiss={state.onDismiss}
    >
      <SafeAreaProvider style={{ flex: 1 }}>{children}</SafeAreaProvider>
    </Modal>
  );
}
