import { webGroup } from './control';
import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { type NeuOption, type NeuTone, neuTonePalette } from './foundation';
import { useMobile, center, row, scroll } from './styles';
import { Action, useModel } from './control';
export interface NeuToggleButtonGroupProps {
  label: string;
  options?: readonly NeuOption[];
  tone?: NeuTone;
  disabled?: boolean;
  value?: readonly string[];
  defaultValue?: readonly string[];
  multiple?: boolean;
  onTouch?: () => void;
  onValueChange?: (value: readonly string[]) => void;
}
export function NeuToggleButtonGroup({
  label,
  options = [],
  tone = 'brand',
  disabled = false,
  value,
  defaultValue = [],
  multiple = false,
  onTouch,
  onValueChange,
}: NeuToggleButtonGroupProps) {
  const { t, outline } = useMobile(),
    p = neuTonePalette(t, tone),
    [held, hold] = useState<string | null>(null);
  const [ids, set] = useModel(value, defaultValue, onValueChange);
  if (!options.length) return null;
  return (
    <ScrollView
      horizontal
      keyboardShouldPersistTaps="handled"
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ flexGrow: 1 }}
      style={[scroll, { alignSelf: 'stretch', minWidth: 0 }]}
    >
      <View
        {...webGroup}
        accessibilityLabel={label}
        style={{
          flexDirection: 'row',
          flexGrow: 1,
          alignItems: 'stretch',
          gap: 4,
          padding: 4,
          borderRadius: t.radius,
          ...outline,
          backgroundColor: t.surfaceSecondary ?? '#eef1f5',
          minWidth: options.length * 48 + 10,
        }}
      >
        {options.map((item) => {
          const off = disabled || !!item.disabled,
            checked = ids.includes(item.id);
          return (
            <Action
              key={item.id}
              accessibilityRole="checkbox"
              accessibilityLabel={item.label}
              accessibilityState={{ checked }}
              disabled={off}
              style={{
                ...row,
                ...center,
                gap: 6,
                flexGrow: 1,
                flexShrink: 0,
                flexBasis: 'auto',
                minHeight: 48,
                minWidth: 48,
                paddingVertical: 10,
                paddingHorizontal: 4,
                borderRadius: 8,
                backgroundColor: checked ? (multiple ? p.tonal : t.surface) : 'transparent',
              }}
              onPressIn={() => hold(item.id)}
              onPressOut={() => hold(null)}
              onPress={() => {
                set(
                  checked
                    ? ids.filter((x) => x !== item.id)
                    : multiple
                      ? [...ids, item.id]
                      : [item.id],
                );
                onTouch?.();
              }}
            >
              {multiple && (
                <Text
                  pointerEvents="none"
                  accessible={false}
                  style={{
                    position: 'absolute',
                    top: 1,
                    right: 3,
                    fontSize: 10,
                    lineHeight: 12,
                    color: p.ink,
                    opacity: checked ? 1 : 0,
                  }}
                >
                  ✓
                </Text>
              )}
              <Text
                pointerEvents="none"
                accessible={false}
                numberOfLines={2}
                ellipsizeMode="tail"
                style={{
                  color: checked ? p.ink : t.muted,
                  fontSize: 14,
                  fontWeight: '500',
                  lineHeight: 20,
                  textAlign: 'center',
                  flexShrink: 1,
                  opacity: off ? 0.45 : held === item.id ? 0.8 : 1,
                }}
              >
                {item.label}
              </Text>
            </Action>
          );
        })}
      </View>
    </ScrollView>
  );
}
