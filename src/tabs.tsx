import { createContext, useContext, useLayoutEffect, useRef, type ReactNode } from 'react';
import { Platform, ScrollView, Text, View } from 'react-native';
import { Action, useModel } from './control';
import { type NeuOption, neuTonePalette } from './foundation';
import { center, scroll, useMobile } from './styles';
const TabsContext = createContext<{ value: string; tabs: readonly NeuOption[] } | null>(null);
export interface NeuTabPanelProps {
  id: string;
  children?: ReactNode;
}
export function NeuTabPanel({ id, children }: NeuTabPanelProps) {
  const ctx = useContext(TabsContext);
  if (!ctx) throw Error('NeuTabPanel requires NeuTabs');
  return (
    <View>
      {ctx.value === id && (
        <View role="tabpanel" accessibilityLabel={ctx.tabs.find((t) => t.id === id)?.label ?? id}>
          {children}
        </View>
      )}
    </View>
  );
}
export interface NeuTabsProps {
  label?: string;
  tabs?: readonly NeuOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (v: string) => void;
  disabled?: boolean;
  children?: ReactNode;
}
export function NeuTabs({
  label = 'Tabs',
  tabs = [],
  value,
  defaultValue = '',
  onValueChange,
  disabled = false,
  children,
}: NeuTabsProps) {
  const s = useMobile();
  const [chosen, set] = useModel(value, defaultValue, onValueChange);
  const active = tabs.some((t) => t.id === chosen && !t.disabled)
    ? chosen
    : (tabs.find((t) => !t.disabled)?.id ?? '');
  const fallback = useRef<string | null>(null);
  useLayoutEffect(() => {
    if (chosen === active) {
      fallback.current = null;
      return;
    }
    const key = JSON.stringify([chosen, active]);
    if (fallback.current === key) return;
    fallback.current = key;
    set(active);
  }, [chosen, active, set]);
  const ink = s.theme ? neuTonePalette(s.t, 'brand').ink : s.accent;
  return (
    <TabsContext.Provider value={{ value: active, tabs }}>
      <View style={{ gap: 12 }}>
        <ScrollView
          horizontal
          // The Angular web renderer measures the horizontal strip at its intrinsic width.
          contentContainerStyle={{ flexGrow: Platform.OS === 'web' ? 0 : 1 }}
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          style={scroll}
        >
          <View
            style={{
              flexDirection: 'row',
              flexGrow: 1,
              borderBottomWidth: 1,
              borderColor: s.t.divider ?? '#e7ebf0',
            }}
            accessibilityRole="tablist"
            accessibilityLabel={label}
          >
            {tabs.map((t) => {
              const off = disabled || !!t.disabled,
                selected = active === t.id;
              return (
                <Action
                  key={t.id}
                  accessibilityRole="tab"
                  accessibilityLabel={t.label}
                  accessibilityState={{ selected }}
                  disabled={off}
                  onPress={() => set(t.id)}
                  style={{
                    ...center,
                    flexGrow: 1,
                    minWidth: 80,
                    minHeight: 48,
                    paddingHorizontal: 16,
                  }}
                >
                  <View
                    style={{
                      ...center,
                      position: 'relative',
                      minHeight: 48,
                      paddingVertical: 12,
                      paddingHorizontal: 4,
                      opacity: off ? 0.45 : 1,
                    }}
                  >
                    <Text
                      style={{
                        ...s.small,
                        fontWeight: '500',
                        flexShrink: 1,
                        color: selected ? ink : s.t.muted,
                      }}
                    >
                      {t.label}
                    </Text>
                    <View
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: 2,
                        borderRadius: 1,
                        backgroundColor: s.t.accent,
                        opacity: selected ? 1 : 0,
                      }}
                    />
                  </View>
                </Action>
              );
            })}
          </View>
        </ScrollView>
        {children}
      </View>
    </TabsContext.Provider>
  );
}
