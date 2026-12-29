import type { ReactNode } from 'react';
import { Animated, View, ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useModel, Action, useWidth } from './control';
import { useMobile, center, row } from './styles';
import {
  Presentation,
  usePresentation,
  interpolate,
  fill,
  accessibility,
  type PresentationProps,
} from './presentation';
import { neuTonePalette, type NeuOption } from './foundation';
const Backdrop = Animated.createAnimatedComponent(Action);
export interface NeuSidebarProps extends PresentationProps {
  items?: readonly NeuOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  fullWidth?: boolean;
  onNavigate?: (id: string) => void;
  children?: ReactNode;
}
export function NeuSidebar(props: NeuSidebarProps) {
  const {
    items = [],
    value,
    defaultValue = '',
    onValueChange,
    disabled = false,
    fullWidth = false,
    closeLabel = 'Close navigation',
    title,
    onNavigate,
    children,
  } = props;
  const state = usePresentation(props, true),
    { open, set, progress } = state,
    [selected, choose] = useModel(value, defaultValue, onValueChange),
    s = useMobile(),
    [width, measure] = useWidth();
  function close() {
    set(false);
  }
  function pick(id: string) {
    if (open && !disabled && items.some((i) => i.id === id && !i.disabled)) {
      choose(id);
      close();
      onNavigate?.(id);
    }
  }
  return (
    <Presentation drawer state={state} onClose={close}>
      <View ref={state.root} style={{ flex: 1, flexDirection: 'row' }} {...accessibility(open)}>
        <Backdrop
          style={{ ...fill, backgroundColor: '#000000', opacity: interpolate(progress, 0, 0.36) }}
          accessible={false}
          focusable={false}
          onPress={close}
        />
        <Animated.View
          onLayout={(e) => {
            const w = e.nativeEvent.layout.width;
            if (w > 0 && Number.isFinite(w)) measure(e);
          }}
          style={{
            width: fullWidth ? '100%' : '86%',
            maxWidth: fullWidth ? '100%' : 360,
            backgroundColor: s.t.surface,
            opacity: width > 0 ? 1 : 0,
            transform: [{ translateX: interpolate(progress, -width) }],
          }}
          accessibilityViewIsModal={open}
          {...accessibility(open)}
        >
          <SafeAreaView style={{ flex: 1 }}>
            <View
              style={{
                ...row,
                gap: 10,
                padding: 16,
                borderBottomWidth: 1,
                borderColor: s.theme?.border ?? '#c6cede',
              }}
            >
              <Text accessibilityRole="header" style={{ ...s.title, flex: 1 }}>
                {title}
              </Text>
              <Action
                style={{ width: 48, height: 48, ...center }}
                accessibilityRole="button"
                ref={state.closeButton}
                accessibilityLabel={closeLabel}
                onPress={close}
              >
                <Text style={s.title}>×</Text>
              </Action>
            </View>
            <ScrollView style={{ flex: 1 }} keyboardShouldPersistTaps="handled">
              <View style={{ padding: 8, paddingRight: 16, gap: 4 }} accessibilityLabel={title}>
                {items.map((item) => {
                  const checked = selected === item.id,
                    off = disabled || !!item.disabled,
                    opacity = off ? 0.45 : 1;
                  return (
                    <Action
                      key={item.id}
                      accessibilityRole="radio"
                      accessibilityLabel={item.label}
                      accessibilityState={{ checked }}
                      disabled={!open || off}
                      onPress={() => pick(item.id)}
                      style={{
                        minHeight: 52,
                        padding: 14,
                        gap: 6,
                        borderLeftWidth: 3,
                        borderColor: checked ? s.accent : 'transparent',
                        borderRadius: 8,
                        backgroundColor: checked ? s.tonal : undefined,
                      }}
                    >
                      <Text
                        style={{
                          ...s.label,
                          opacity,
                          ...(checked
                            ? ({
                                color: s.theme ? neuTonePalette(s.t, 'brand').ink : '#3155d9',
                                fontWeight: '600',
                              } as const)
                            : {}),
                        }}
                      >
                        {item.label}
                      </Text>
                      {!!item.description && (
                        <Text style={{ ...s.muted, opacity }}>{item.description}</Text>
                      )}
                    </Action>
                  );
                })}
              </View>
            </ScrollView>
            <View style={{ padding: 16 }}>{children}</View>
          </SafeAreaView>
        </Animated.View>
      </View>
    </Presentation>
  );
}
