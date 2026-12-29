import { useRef, type ReactNode } from 'react';
import { View, Text, ScrollView } from 'react-native';
import {
  AnimatedArea,
  AnimatedKeyboard,
  Presentation,
  accessibility,
  interpolate,
  usePresentation,
  fill,
  type PresentationProps,
} from './presentation';
import { Action } from './control';
import { row, center, useMobile } from './styles';
export type NeuBottomSheetHeight = 'auto' | 'sm' | 'md' | 'lg' | 'full';
const heights = { sm: '35%', md: '50%', lg: '75%', full: '100%', auto: undefined } as const;
export interface NeuBottomSheetProps extends PresentationProps {
  height?: NeuBottomSheetHeight;
  children?: ReactNode;
  dismissible?: boolean;
  onClosed?: () => void;
}
export function NeuBottomSheet(props: NeuBottomSheetProps) {
  const {
    title,
    height = 'auto',
    closeLabel = 'Close',
    dismissible = true,
    onClosed,
    children,
  } = props;
  const s = useMobile(),
    state = usePresentation(props),
    { open, set, progress } = state,
    start = useRef<number | undefined>(undefined),
    size = heights[height];
  function close() {
    if (open && dismissible) {
      set(false);
      onClosed?.();
    }
  }
  return (
    <Presentation state={state} onClose={close}>
      <AnimatedKeyboard
        behavior="padding"
        style={{
          flex: 1,
          justifyContent: 'flex-end',
          backgroundColor: 'rgba(0,0,0,0.36)',
          opacity: progress,
        }}
        {...accessibility(open)}
      >
        <Action
          style={fill}
          accessible={false}
          focusable={false}
          disabled={!dismissible}
          onPress={close}
        />
        <AnimatedArea
          edges={['bottom']}
          style={{
            height: size,
            maxHeight: size ? '100%' : '85%',
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            backgroundColor: s.t.surface,
            overflow: 'hidden',
            transform: [{ translateY: interpolate(progress, 24) }],
          }}
        >
          <View
            ref={state.root}
            style={{
              padding: 20,
              paddingTop: 8,
              gap: 16,
              flexShrink: 1,
              ...(size ? { flex: 1, minHeight: 0 } : {}),
            }}
            accessibilityViewIsModal={open}
          >
            <View
              style={{
                width: 36,
                height: 4,
                borderRadius: 2,
                backgroundColor: s.theme?.border ?? '#c6cede',
                alignSelf: 'center',
              }}
            />
            <View
              style={{ ...row, gap: 10 }}
              onTouchStart={(e) => {
                start.current = e.nativeEvent.pageY;
              }}
              onTouchCancel={() => {
                start.current = undefined;
              }}
              onTouchEnd={(e) => {
                if (start.current !== undefined && e.nativeEvent.pageY - start.current > 80)
                  close();
                start.current = undefined;
              }}
            >
              <Text style={{ ...s.title, flex: 1 }} accessibilityRole="header">
                {title}
              </Text>
              {dismissible && (
                <Action
                  style={{
                    ...center,
                    minHeight: 48,
                    minWidth: 48,
                    padding: 12,
                    borderRadius: 12,
                    backgroundColor: s.tonal,
                  }}
                  accessibilityRole="button"
                  ref={state.closeButton}
                  accessibilityLabel={closeLabel}
                  onPress={close}
                >
                  <Text style={s.label}>×</Text>
                </Action>
              )}
            </View>
            <ScrollView
              style={{ flexGrow: size ? 1 : 0, flexShrink: 1, minHeight: size ? 0 : undefined }}
              keyboardShouldPersistTaps="handled"
            >
              <View style={{ gap: 12, paddingRight: 12 }}>{children}</View>
            </ScrollView>
          </View>
        </AnimatedArea>
      </AnimatedKeyboard>
    </Presentation>
  );
}
