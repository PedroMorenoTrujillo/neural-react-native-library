import { Text, View } from 'react-native';
import { type NeuOption, neuTonePalette } from './foundation';
import { useMobile, center } from './styles';
import { Action, useModel } from './control';
import { Icon } from './icon';
export interface NeuNavItem extends NeuOption {
  readonly svg?: string;
}
export interface NeuNavProps {
  label?: string;
  items?: readonly NeuNavItem[];
  disabled?: boolean;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onNavigate?: (id: string) => void;
}
export function NeuNav({
  label = 'Navigation',
  items = [],
  disabled = false,
  value,
  defaultValue = '',
  onValueChange,
  onNavigate,
}: NeuNavProps) {
  const { t, accent, theme } = useMobile(),
    ink = theme ? neuTonePalette(t, 'brand').ink : accent;
  const [active, set] = useModel(value, defaultValue, onValueChange);
  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel={label}
      style={{
        flexDirection: 'row',
        alignItems: 'stretch',
        borderTopWidth: 1,
        borderColor: t.divider ?? '#e7ebf0',
        backgroundColor: t.surface,
      }}
    >
      {items.map((item) => {
        const selected = active === item.id,
          off = disabled || !!item.disabled,
          opacity = off ? 0.45 : 1;
        return (
          <Action
            key={item.id}
            accessibilityRole="tab"
            accessibilityLabel={item.label}
            accessibilityState={{ selected }}
            disabled={off}
            style={{
              ...center,
              position: 'relative',
              flex: 1,
              minWidth: 0,
              minHeight: 64,
              paddingVertical: 8,
              paddingHorizontal: 4,
              gap: 4,
            }}
            onPress={() => {
              set(item.id);
              onNavigate?.(item.id);
            }}
          >
            {!!item.svg && (
              <View style={{ ...center, width: 24, height: 24, opacity }}>
                <Icon svg={item.svg} size={22} color={selected ? accent : t.muted} />
              </View>
            )}
            <Text
              style={{
                fontSize: 12,
                lineHeight: 16,
                fontWeight: '500',
                textAlign: 'center',
                flexShrink: 1,
                color: !item.svg && selected ? ink : t.muted,
                opacity,
              }}
            >
              {item.label}
            </Text>
          </Action>
        );
      })}
    </View>
  );
}
