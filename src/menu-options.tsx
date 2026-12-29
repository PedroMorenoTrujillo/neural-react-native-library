import { View, Text } from 'react-native';
import { Action } from './control';
import { useMobile } from './styles';
import type { NeuOption } from './foundation';
export interface MenuModel {
  label: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (v: boolean) => void;
  disabled?: boolean;
  closeLabel?: string;
}
export interface MenuChoices extends MenuModel {
  items?: readonly NeuOption[];
  onActivated?: (id: string) => void;
}
export function MenuOptions({
  items,
  label,
  disabled,
  context = false,
  choose,
}: {
  items: readonly NeuOption[];
  label: string;
  disabled: boolean;
  context?: boolean;
  choose: (id: string) => void;
}) {
  const s = useMobile();
  return (
    <View accessibilityRole="menu" accessibilityLabel={label}>
      {items.map((item) => {
        const off = disabled || !!item.disabled,
          opacity = off ? 0.45 : 1;
        return (
          <Action
            key={item.id}
            style={{
              minHeight: 48,
              gap: 4,
              paddingHorizontal: 12,
              paddingVertical: context ? 12 : 14,
              borderRadius: context ? 8 : 0,
            }}
            accessibilityRole="menuitem"
            accessibilityLabel={item.label}
            disabled={off}
            onPress={() => choose(item.id)}
          >
            <Text style={{ ...s.label, ...s.body, fontWeight: '500', opacity }}>{item.label}</Text>
            {!!item.description && (
              <Text style={{ ...s.muted, ...s.caption, opacity }}>{item.description}</Text>
            )}
          </Action>
        );
      })}
    </View>
  );
}
