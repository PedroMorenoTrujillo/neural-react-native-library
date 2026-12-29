import { Text, View } from 'react-native';
import { Action, useWidth } from './control';
import { useMobile } from './styles';
export interface NeuDetailItem {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly action?: string;
}
export interface NeuDetailListProps {
  items: readonly NeuDetailItem[];
  columns?: number;
  emptyValue?: string;
  onAction?: (item: NeuDetailItem) => void;
}
export function NeuDetailList({
  items,
  columns = 3,
  emptyValue = '—',
  onAction,
}: NeuDetailListProps) {
  const s = useMobile(),
    [width, onLayout] = useWidth();
  const count = Math.max(
    1,
    Math.min(Math.floor(columns) || 1, Math.floor(width / 165), items.length),
  );
  return (
    <View
      collapsable={false}
      onLayout={onLayout}
      style={{ flexDirection: 'row', flexWrap: 'wrap' }}
    >
      {items.map((item) => (
        <View
          key={item.id}
          style={{
            minWidth: 0,
            gap: 5,
            padding: 14,
            width: `${Math.floor(100000 / count) / 1000}%`,
          }}
        >
          <Text style={s.muted}>{item.label}</Text>
          <Text style={{ fontSize: 17, fontWeight: '600', color: s.t.text }}>
            {item.value || emptyValue}
          </Text>
          {!!item.action && (
            <Action
              style={[s.action, { alignSelf: 'flex-start', maxWidth: '100%' }]}
              accessibilityRole="button"
              accessibilityLabel={item.action + ' ' + item.label}
              onPress={() => onAction?.(item)}
            >
              <Text style={{ fontSize: 15, fontWeight: '600', color: s.accent }}>
                {item.action}
              </Text>
            </Action>
          )}
        </View>
      ))}
    </View>
  );
}
