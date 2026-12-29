import { useMemo, useState } from 'react';
import { View, Text } from 'react-native';
import { Action, useModel, useWidth } from './control';
import { useMobile, center } from './styles';
export interface NeuKanbanColumn {
  readonly id: string;
  readonly label: string;
  readonly limit?: number;
}
export interface NeuKanbanCard {
  readonly id: string;
  readonly column: string;
  readonly title: string;
  readonly description?: string;
  readonly tag?: string;
  readonly disabled?: boolean;
}
export interface NeuKanbanMove {
  readonly id: string;
  readonly from: string;
  readonly to: string;
}
export type NeuKanbanProps = {
  columns: readonly NeuKanbanColumn[];
  onCardsChange?: (cards: readonly NeuKanbanCard[]) => void;
  current?: string;
  defaultCurrent?: string;
  onCurrentChange?: (id: string) => void;
  onCardMove?: (event: NeuKanbanMove) => void;
  readonly?: boolean;
  moveLabel?: string;
  emptyLabel?: string;
  fullLabel?: string;
} & (
  | { cards: readonly NeuKanbanCard[]; defaultCards?: never }
  | { cards?: never; defaultCards: readonly NeuKanbanCard[] }
);
type Lane = NeuKanbanColumn & { items: readonly NeuKanbanCard[] };
const count = (lane: Lane) =>
  String(lane.items.length) + (lane.limit === undefined ? '' : '/' + lane.limit);
const full = (lane: Lane) => lane.limit !== undefined && lane.items.length >= lane.limit;
export function NeuKanban({
  columns,
  cards,
  defaultCards,
  onCardsChange,
  current,
  defaultCurrent = '',
  onCurrentChange,
  onCardMove,
  readonly = false,
  moveLabel = 'Move to',
  emptyLabel = 'No cards',
  fullLabel = 'Full',
}: NeuKanbanProps) {
  const s = useMobile(),
    [items, set] = useModel(cards, defaultCards ?? [], onCardsChange),
    [chosen, choose] = useModel(current, defaultCurrent, onCurrentChange),
    [expanded, expand] = useState<string | null>(null),
    [width, measure] = useWidth();
  const lanes = useMemo(
      () => columns.map((l) => ({ ...l, items: items.filter((card) => card.column === l.id) })),
      [columns, items],
    ),
    active = lanes.find((l) => l.id === chosen)?.id ?? lanes[0]?.id,
    compact = width < 238 * lanes.length;
  function move(card: NeuKanbanCard, target: Lane) {
    if (full(target) || card.disabled || readonly || target.id === card.column) return;
    set(items.map((c) => (c.id === card.id ? { ...c, column: target.id } : c)));
    expand(null);
    choose(target.id);
    onCardMove?.({ id: card.id, from: card.column, to: target.id });
  }
  return (
    <View style={{ gap: 12 }} collapsable={false} onLayout={measure}>
      {compact && (
        <View style={{ gap: 6, flexDirection: 'row', flexWrap: 'wrap' }}>
          {lanes.map((l) => {
            const selected = l.id === active;
            return (
              <Action
                key={l.id}
                style={{
                  ...center,
                  flexGrow: 1,
                  minHeight: 48,
                  padding: 10,
                  backgroundColor: selected ? s.accent : s.tonal,
                  borderRadius: 12,
                }}
                accessibilityRole="tab"
                accessibilityState={{ selected }}
                accessibilityLabel={l.label}
                accessibilityValue={{ text: count(l) }}
                onPress={() => {
                  choose(l.id);
                  expand(null);
                }}
              >
                <Text style={selected ? { color: s.t.onAccent, fontSize: 16 } : s.label}>
                  {l.label + ' · ' + count(l)}
                </Text>
              </Action>
            );
          })}
        </View>
      )}
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 14 }}>
        {lanes
          .filter((l) => !compact || l.id === active)
          .map((l) => (
            <View key={l.id} style={{ flex: 1, minWidth: 0, gap: 12 }}>
              {!compact && <Text style={s.title}>{l.label + ' · ' + count(l)}</Text>}
              {!l.items.length && <Text style={s.muted}>{emptyLabel}</Text>}
              {l.items.map((c) => (
                <View
                  key={c.id}
                  style={{
                    ...s.outline,
                    borderRadius: 16,
                    backgroundColor: s.t.surface,
                    overflow: 'hidden',
                  }}
                >
                  <Action
                    style={{ padding: 16, gap: 6, minHeight: 48 }}
                    accessibilityRole="button"
                    accessibilityLabel={c.title}
                    accessibilityHint={c.description || ''}
                    disabled={readonly || !!c.disabled}
                    accessibilityState={{ expanded: expanded === c.id }}
                    onPress={() => expand(expanded === c.id ? null : c.id)}
                  >
                    {!!c.tag && (
                      <Text style={{ fontWeight: '700', fontSize: 13, color: s.accent }}>
                        {c.tag}
                      </Text>
                    )}
                    <Text style={s.title}>{c.title}</Text>
                    {!!c.description && <Text style={s.muted}>{c.description}</Text>}
                  </Action>
                  {expanded === c.id && !readonly && !c.disabled && (
                    <View style={{ paddingHorizontal: 12, paddingBottom: 12, gap: 6 }}>
                      {lanes
                        .filter((t) => t.id !== l.id)
                        .map((t) => (
                          <Action
                            key={t.id}
                            style={s.action}
                            accessibilityRole="button"
                            disabled={full(t)}
                            accessibilityLabel={moveLabel + ' ' + t.label}
                            onPress={() => move(c, t)}
                          >
                            <Text style={s.label}>
                              {moveLabel + ' ' + t.label + (full(t) ? ' · ' + fullLabel : '')}
                            </Text>
                          </Action>
                        ))}
                    </View>
                  )}
                </View>
              ))}
            </View>
          ))}
      </View>
    </View>
  );
}
