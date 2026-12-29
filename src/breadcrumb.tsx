import { Fragment, useState } from 'react';
import { Text, View } from 'react-native';
import { Action, useWidth } from './control';
import { useMobile, row } from './styles';
export interface NeuBreadcrumbItem {
  readonly id: string;
  readonly label: string;
  readonly disabled?: boolean;
}
export interface NeuBreadcrumbProps {
  items: readonly NeuBreadcrumbItem[];
  separator?: string;
  expandLabel?: string;
  collapseLabel?: string;
  onSelected?: (item: NeuBreadcrumbItem) => void;
}
export function NeuBreadcrumb({
  items,
  separator = '›',
  expandLabel = 'Show full path',
  collapseLabel = 'Collapse path',
  onSelected,
}: NeuBreadcrumbProps) {
  const s = useMobile(),
    [width, onLayout] = useWidth(),
    [expanded, set] = useState(false);
  const compact = items.length > 3 && width < 560,
    visible = compact && !expanded ? items.slice(-2) : items;
  const link = { color: s.accent, fontSize: 16, fontWeight: '600' } as const;
  return (
    <View collapsable={false} onLayout={onLayout} style={{ ...row, flexWrap: 'wrap', gap: 4 }}>
      {compact && (
        <Action
          style={s.action}
          accessibilityRole="button"
          accessibilityLabel={expanded ? collapseLabel : expandLabel}
          accessibilityState={{ expanded }}
          onPress={() => set(!expanded)}
        >
          <Text style={link}>{expanded ? '−' : '…'}</Text>
        </Action>
      )}
      {visible.map((item, i) => (
        <Fragment key={item.id}>
          {(i > 0 || (compact && !expanded)) && (
            <Text style={s.muted} accessible={false}>
              {separator}
            </Text>
          )}
          {i === visible.length - 1 ? (
            <Text style={[s.label, { fontWeight: '600' }]} accessibilityRole="header">
              {item.label}
            </Text>
          ) : (
            <Action
              accessibilityRole="button"
              accessibilityLabel={item.label}
              disabled={!!item.disabled}
              style={{
                minHeight: 48,
                minWidth: 48,
                maxWidth: '100%',
                padding: 6,
                justifyContent: 'center',
              }}
              onPress={() => {
                set(false);
                onSelected?.(item);
              }}
            >
              <Text style={item.disabled ? s.muted : link}>{item.label}</Text>
            </Action>
          )}
        </Fragment>
      ))}
    </View>
  );
}
