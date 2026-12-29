import { Children, isValidElement, type ReactNode, type ReactElement } from 'react';
import { View, Text } from 'react-native';
import { Action, useModel, useWidth } from './control';
import { row, useMobile } from './styles';
export interface NeuDashboardTileProps {
  id: string;
  label: string;
  span?: number;
  children?: ReactNode;
}
export function NeuDashboardTile({ children }: NeuDashboardTileProps) {
  return <>{children}</>;
}
export interface NeuDashboardGridProps {
  order?: readonly string[];
  defaultOrder?: readonly string[];
  onOrderChange?: (ids: readonly string[]) => void;
  columns?: number;
  minTileWidth?: number;
  framed?: boolean;
  editing?: boolean;
  earlierLabel?: string;
  laterLabel?: string;
  children?: ReactNode;
}
export function NeuDashboardGrid({
  order,
  defaultOrder = [],
  onOrderChange,
  columns = 4,
  minTileWidth = 160,
  framed = true,
  editing = false,
  earlierLabel = 'Move earlier',
  laterLabel = 'Move later',
  children,
}: NeuDashboardGridProps) {
  const s = useMobile(),
    [ids, set] = useModel(order, defaultOrder, onOrderChange),
    [width, measure] = useWidth();
  const rank = new Map(ids.map((id, i) => [id, i]));
  const tiles = Children.toArray(children)
    .filter(
      (x): x is ReactElement<NeuDashboardTileProps> =>
        isValidElement(x) && x.type === NeuDashboardTile,
    )
    .sort((a, b) => (rank.get(a.props.id) ?? ids.length) - (rank.get(b.props.id) ?? ids.length));
  const count = Math.max(
    1,
    Math.min(
      Math.floor(columns) || 1,
      Math.floor((width + 10) / (Math.max(120, minTileWidth || 160) + 10)),
    ),
  );
  function tileWidth(span = 1) {
    const size = Math.max(1, Math.floor(span) || 1);
    return size >= count ? ('100%' as const) : Math.floor(((width + 10) * size) / count - 10);
  }
  function move(i: number, d: number) {
    const next = tiles.map((t) => t.props.id);
    if (!editing || i + d < 0 || i + d >= next.length) return;
    const [item] = next.splice(i, 1);
    next.splice(i + d, 0, item!);
    set(next);
  }
  return (
    <View collapsable={false} onLayout={measure}>
      <View style={{ flexWrap: 'wrap', flexDirection: 'row', gap: 10 }}>
        {tiles.map(({ props: { id, label, span, children: content } }, i) => (
          <View key={id} style={{ flexGrow: 1, minWidth: 0, width: tileWidth(span) }}>
            <View
              style={{
                flexGrow: 1,
                gap: 8,
                ...(framed
                  ? { ...s.outline, backgroundColor: s.t.surface, borderRadius: 16, padding: 14 }
                  : {}),
              }}
            >
              {framed && <Text style={s.muted}>{label}</Text>}
              {content}
              {editing && (
                <View style={{ ...row, gap: 8 }}>
                  {[-1, 1].map((d) => {
                    const off = i + d < 0 || i + d >= tiles.length;
                    return (
                      <Action
                        key={d}
                        style={{ ...s.action, flex: 1, opacity: off ? 0.4 : 1 }}
                        disabled={off}
                        accessibilityRole="button"
                        accessibilityLabel={(d === -1 ? earlierLabel : laterLabel) + ' ' + label}
                        onPress={() => move(i, d)}
                      >
                        <Text style={s.title}>{d === -1 ? '←' : '→'}</Text>
                      </Action>
                    );
                  })}
                </View>
              )}
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}
