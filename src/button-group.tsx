import { webGroup } from './control';
import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { type NeuOption, type NeuTone, neuTonePalette } from './foundation';
import { useMobile, center, scroll } from './styles';
import { Action } from './control';
export interface NeuButtonGroupProps {
  label?: string;
  items?: readonly NeuOption[];
  tone?: NeuTone;
  disabled?: boolean;
  onActivated?: (id: string) => void;
}
export function NeuButtonGroup({
  label = 'Actions',
  items = [],
  tone = 'brand',
  disabled = false,
  onActivated,
}: NeuButtonGroupProps) {
  const { t } = useMobile(),
    p = neuTonePalette(t, tone),
    [held, hold] = useState<string | null>(null);
  if (!items.length) return null;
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
          borderRadius: t.radius,
          borderWidth: 1,
          borderColor: t.border,
          overflow: 'hidden',
          minWidth: items.length * 48 + 2,
        }}
      >
        {items.map((item, i) => {
          const off = disabled || !!item.disabled;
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
                flexGrow: 1,
                flexShrink: 1,
                flexBasis: 0,
                paddingVertical: 12,
                paddingHorizontal: 8,
                borderColor: t.border,
                borderRightWidth: i === items.length - 1 ? 0 : 1,
                backgroundColor: !off && held === item.id ? p.tonal : t.surface,
              }}
              onPressIn={() => hold(item.id)}
              onPressOut={() => hold(null)}
              onPress={() => onActivated?.(item.id)}
            >
              <Text
                pointerEvents="none"
                accessible={false}
                numberOfLines={2}
                ellipsizeMode="tail"
                style={{
                  color: p.ink,
                  fontSize: 14,
                  lineHeight: 20,
                  textAlign: 'center',
                  flexShrink: 1,
                  opacity: off ? 0.45 : 1,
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
