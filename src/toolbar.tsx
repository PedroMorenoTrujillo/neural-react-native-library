import { useState, type ReactNode } from 'react';
import { ScrollView, Text, View } from 'react-native';
import type { NeuOption } from './foundation';
import { useMobile, center, row, scroll } from './styles';
import { Action } from './control';
import { Icon } from './icon';
export interface NeuToolbarAction extends NeuOption {
  readonly svg?: string;
}
export interface NeuToolbarProps {
  label?: string;
  actions?: readonly NeuToolbarAction[];
  disabled?: boolean;
  onActivated?: (id: string) => void;
  children?: ReactNode;
}
export function NeuToolbar({
  label = 'Toolbar',
  actions = [],
  disabled = false,
  onActivated,
  children,
}: NeuToolbarProps) {
  const { t, theme } = useMobile(),
    [held, hold] = useState<string | null>(null);
  return (
    <View
      accessibilityLabel={label}
      accessibilityRole="toolbar"
      style={{
        ...row,
        alignSelf: 'stretch',
        minWidth: 0,
        maxWidth: '100%',
        minHeight: 56,
        paddingVertical: 4,
        paddingHorizontal: 8,
        gap: 8,
        backgroundColor: t.surface,
        borderBottomWidth: 1,
        borderColor: theme?.divider ?? '#e4e7ec',
      }}
    >
      <View style={{ ...row, gap: 8, flexGrow: 1, flexShrink: 1, minWidth: 0 }}>{children}</View>
      {actions.length > 0 && (
        <ScrollView
          horizontal
          keyboardShouldPersistTaps="handled"
          showsHorizontalScrollIndicator={false}
          style={scroll}
        >
          <View style={row}>
            {actions.map((item) => {
              const off = disabled || !!item.disabled,
                opacity = off ? 0.45 : 1;
              return (
                <Action
                  key={item.id}
                  accessibilityRole="button"
                  accessibilityLabel={item.label}
                  disabled={off}
                  style={{
                    ...center,
                    minHeight: 48,
                    minWidth: 48,
                    width: item.svg ? 48 : undefined,
                    paddingVertical: item.svg ? 0 : 8,
                    paddingHorizontal: item.svg ? 0 : 12,
                    borderRadius: t.radius,
                    backgroundColor: !off && held === item.id ? t.tonal : 'transparent',
                  }}
                  onPressIn={() => hold(item.id)}
                  onPressOut={() => hold(null)}
                  onPress={() => onActivated?.(item.id)}
                >
                  {item.svg ? (
                    <View pointerEvents="none" accessible={false} style={{ opacity }}>
                      <Icon svg={item.svg} size={22} color={t.text} />
                    </View>
                  ) : (
                    <Text
                      pointerEvents="none"
                      accessible={false}
                      style={{ color: t.text, fontSize: 14, fontWeight: '500', opacity }}
                    >
                      {item.label}
                    </Text>
                  )}
                </Action>
              );
            })}
          </View>
        </ScrollView>
      )}
    </View>
  );
}
