import { type ReactNode } from 'react';
import {
  Animated,
  KeyboardAvoidingView,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { Action } from './control';
import { center, row, useMobile } from './styles';
import {
  AnimatedArea,
  Presentation,
  accessibility,
  interpolate,
  usePresentation,
  type PresentationProps,
} from './presentation';
export type NeuModalCloseReason = 'native' | 'action' | 'backdrop';
export interface NeuModalProps extends PresentationProps {
  children?: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  showCloseButton?: boolean;
  dismissible?: boolean;
  onClosed?: (reason: NeuModalCloseReason) => void;
}
export function NeuModal(props: NeuModalProps) {
  const {
    title,
    header,
    children,
    footer,
    showCloseButton = true,
    dismissible = true,
    closeLabel = 'Close',
    onClosed,
  } = props;
  const s = useMobile(),
    state = usePresentation(props),
    { open, set, progress } = state,
    { height, fontScale } = useWindowDimensions(),
    scrolls = height > 0 && height < 720 * Math.max(1, fontScale);
  function close(reason: NeuModalCloseReason) {
    if (open && dismissible) {
      set(false);
      onClosed?.(reason);
    }
  }
  const actions = footer != null ? <View>{footer}</View> : null;
  return (
    <Presentation state={state} over={false} onClose={() => close('native')}>
      <AnimatedArea
        {...accessibility(open)}
        style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.4)',
          justifyContent: 'center',
          padding: 16,
          opacity: progress,
        }}
      >
        <KeyboardAvoidingView behavior="padding" style={{ flex: 1, justifyContent: 'center' }}>
          <Animated.View
            ref={state.root}
            accessibilityViewIsModal={open}
            style={{
              padding: 20,
              backgroundColor: s.t.surface,
              borderRadius: s.t.radius * 2,
              gap: 16,
              maxHeight: '90%',
              width: '100%',
              maxWidth: 420,
              alignSelf: 'center',
              transform: [
                { translateY: interpolate(progress, 8) },
                { scale: interpolate(progress, 0.985, 1) },
              ],
            }}
          >
            <View style={{ ...row, gap: 10 }}>
              <View style={{ flex: 1, minWidth: 0 }}>
                {header ?? (
                  <Text style={s.title} accessibilityRole="header">
                    {title}
                  </Text>
                )}
              </View>
              {dismissible && showCloseButton && (
                <Action
                  accessibilityRole="button"
                  accessibilityLabel={closeLabel}
                  style={{
                    ...center,
                    minHeight: 48,
                    minWidth: 48,
                    borderRadius: 12,
                    backgroundColor: 'transparent',
                    padding: 0,
                  }}
                  onPress={() => close('action')}
                >
                  <Text style={{ ...s.label, fontSize: 20 }}>×</Text>
                </Action>
              )}
            </View>
            <ScrollView style={{ flexGrow: 0, flexShrink: 1 }} keyboardShouldPersistTaps="handled">
              <View style={{ gap: 16 }}>
                <View style={{ gap: 12, paddingRight: 12 }}>{children}</View>
                {scrolls && actions}
              </View>
            </ScrollView>
            {!scrolls && actions}
          </Animated.View>
        </KeyboardAvoidingView>
      </AnimatedArea>
    </Presentation>
  );
}
