import { useMemo } from 'react';
import { View, Text } from 'react-native';
import { Action, useModel, useWidth } from './control';
import { row, useMobile } from './styles';
export interface NeuTableColumn<Row> {
  readonly key: string;
  readonly label: string;
  readonly value: (row: Row) => string | number;
  readonly format?: (row: Row) => string;
  readonly align?: 'start' | 'end';
  readonly sortable?: boolean;
}

export interface NeuTableSort {
  readonly key: string;
  readonly direction: 'asc' | 'desc';
}

export interface NeuTableProps<Row extends { readonly id: string }> {
  rows: readonly Row[];
  columns: readonly NeuTableColumn<Row>[];
  query?: string;
  selection?: string;
  defaultSelection?: string;
  onSelectionChange?: (id: string) => void;
  sort?: NeuTableSort | null;
  defaultSort?: NeuTableSort | null;
  onSortChange?: (sort: NeuTableSort | null) => void;
  onSelected?: (row: Row) => void;
  emptyLabel?: string;
  ascendingLabel?: string;
  descendingLabel?: string;
}
function display<R>(c: NeuTableColumn<R>, item: R) {
  return c.format?.(item) ?? String(c.value(item));
}
export function NeuTable<Row extends { readonly id: string }>({
  rows,
  columns,
  query = '',
  selection,
  defaultSelection = '',
  onSelectionChange,
  sort: controlled,
  defaultSort = null,
  onSortChange,
  onSelected,
  emptyLabel = 'No results',
  ascendingLabel = 'Ascending',
  descendingLabel = 'Descending',
}: NeuTableProps<Row>) {
  const [id, select] = useModel(selection, defaultSelection, onSelectionChange),
    [sort, order] = useModel(controlled, defaultSort, onSortChange),
    [width, measure] = useWidth(),
    s = useMobile();
  const compact = width < columns.length * 102 + 28;
  const visible = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    const list = q
      ? rows.filter((r) => columns.some((c) => display(c, r).toLocaleLowerCase().includes(q)))
      : rows;
    const c = sort && columns.find((c) => c.key === sort.key && c.sortable !== false);
    if (!sort || !c) return list;
    const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });
    return [...list].sort((a, b) => {
      const x = c.value(a),
        y = c.value(b);
      return (
        (sort.direction === 'asc' ? 1 : -1) *
        (typeof x === 'number' && typeof y === 'number'
          ? x - y
          : collator.compare(String(x), String(y)))
      );
    });
  }, [rows, columns, sort, query]);
  const line = { ...row, gap: 8, paddingHorizontal: 14 },
    cell = { flex: 1, minWidth: 0, gap: 4 };
  return (
    <View
      style={{ ...s.outline, backgroundColor: s.t.surface, borderRadius: 16, overflow: 'hidden' }}
      collapsable={false}
      onLayout={measure}
    >
      <View style={{ ...line, flexWrap: compact ? 'wrap' : 'nowrap' }}>
        {columns.map((c) => {
          const active = sort?.key === c.key,
            asc = active && sort?.direction === 'asc';
          return (
            <Action
              key={c.key}
              style={{
                ...(!compact ? cell : { flexGrow: 1 }),
                minWidth: 48,
                minHeight: 48,
                justifyContent: 'center',
              }}
              accessibilityRole="button"
              disabled={c.sortable === false}
              accessibilityLabel={c.label}
              accessibilityValue={{ text: active ? (asc ? ascendingLabel : descendingLabel) : '' }}
              onPress={() => {
                if (c.sortable !== false) order({ key: c.key, direction: asc ? 'desc' : 'asc' });
              }}
            >
              <Text
                style={[
                  s.muted,
                  !compact && c.align === 'end' && { textAlign: 'right' },
                  active && { color: s.accent, fontWeight: '600' },
                ]}
              >
                {c.label}
                {active ? (asc ? ' ↑' : ' ↓') : ''}
              </Text>
            </Action>
          );
        })}
      </View>
      {visible.length ? (
        visible.map((r) => (
          <Action
            key={r.id}
            style={[
              line,
              {
                minHeight: 56,
                paddingVertical: 12,
                borderTopWidth: 1,
                borderColor: s.outline.borderColor,
              },
              compact && { flexDirection: 'column', alignItems: 'stretch' },
              id === r.id && { backgroundColor: s.tonal },
            ]}
            accessibilityRole="button"
            accessibilityLabel={columns.map((c) => c.label + ' ' + display(c, r)).join(', ')}
            accessibilityState={{ selected: id === r.id }}
            onPress={() => {
              select(r.id);
              onSelected?.(r);
            }}
          >
            {columns.map((c, i) => (
              <View key={c.key} style={compact ? { ...row, gap: 10 } : cell}>
                {compact && <Text style={[s.muted, { flex: 1 }]}>{c.label}</Text>}
                <Text
                  style={[
                    s.label,
                    i === 0 && { fontWeight: '600' },
                    c.align === 'end' && { textAlign: 'right' },
                  ]}
                >
                  {display(c, r)}
                </Text>
              </View>
            ))}
          </Action>
        ))
      ) : (
        <Text style={[s.muted, { padding: 16 }]}>{emptyLabel}</Text>
      )}
    </View>
  );
}
