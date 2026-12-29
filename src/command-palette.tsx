import { View, Text } from 'react-native';
import { Action, useModel } from './control';
import { useMobile, row } from './styles';
import { NeuInput } from './input';
export interface NeuCommand {
  readonly id: string;
  readonly label: string;
  readonly detail?: string;
  readonly keywords?: readonly string[];
  readonly disabled?: boolean;
}

function normalize(value: string): string {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

export interface NeuCommandPaletteProps {
  commands: readonly NeuCommand[];
  query?: string;
  defaultQuery?: string;
  onQueryChange?: (q: string) => void;
  searchLabel?: string;
  placeholder?: string;
  emptyLabel?: string;
  onCommandAction?: (command: NeuCommand) => void;
}
export function NeuCommandPalette({
  commands,
  query,
  defaultQuery = '',
  onQueryChange,
  searchLabel = 'Search commands',
  placeholder = 'Type to filter',
  emptyLabel = 'No commands found',
  onCommandAction,
}: NeuCommandPaletteProps) {
  const s = useMobile(),
    [q, set] = useModel(query, defaultQuery, onQueryChange);
  const words = normalize(q.trim()).split(/\s+/);
  const results = q.trim()
    ? commands.filter((c) => {
        const text = normalize([c.label, c.detail, ...(c.keywords ?? [])].join(' '));
        return words.every((x) => text.includes(x));
      })
    : commands;
  const item = { padding: 14, minHeight: 48 };
  return (
    <View style={{ gap: 12 }}>
      <NeuInput label={searchLabel} placeholder={placeholder} value={q} onValueChange={set} />
      <View style={{ ...s.outline, backgroundColor: s.t.surface, borderRadius: 16 }}>
        {results.length ? (
          results.map((c, i) => (
            <Action
              key={c.id}
              style={{
                ...row,
                ...item,
                gap: 10,
                ...(i ? { borderTopWidth: 1, borderColor: s.outline.borderColor } : {}),
              }}
              accessibilityRole="button"
              accessibilityLabel={c.label}
              accessibilityHint={c.detail || ''}
              disabled={!!c.disabled}
              onPress={() => {
                if (!c.disabled) onCommandAction?.(c);
              }}
            >
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={s.label}>{c.label}</Text>
                {!!c.detail && <Text style={s.muted}>{c.detail}</Text>}
              </View>
              {!c.disabled && (
                <Text style={{ fontWeight: '600', fontSize: 18, color: s.accent }}>›</Text>
              )}
            </Action>
          ))
        ) : (
          <Text accessibilityLiveRegion="polite" style={[s.muted, item]}>
            {emptyLabel}
          </Text>
        )}
      </View>
    </View>
  );
}
