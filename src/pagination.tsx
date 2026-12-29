import { Text, View } from 'react-native';
import { Action, useModel, useWidth } from './control';
import { useMobile, row } from './styles';
function positive(n: number, fallback: number) {
  return Number.isFinite(n) && n >= 1 ? Math.floor(n) : fallback;
}
export interface NeuPaginationProps {
  total: number;
  pageSize?: number;
  page?: number;
  defaultPage?: number;
  onPageChange?: (n: number) => void;
  maxVisible?: number;
  emptyLabel?: string;
  pageLabel?: string;
  previousLabel?: string;
  nextLabel?: string;
}
export function NeuPagination({
  total,
  pageSize = 10,
  page,
  defaultPage = 1,
  onPageChange,
  maxVisible = 7,
  emptyLabel = 'No pages',
  pageLabel = 'Page',
  previousLabel = 'Previous page',
  nextLabel = 'Next page',
}: NeuPaginationProps) {
  const s = useMobile(),
    [width, onLayout] = useWidth(),
    [active, set] = useModel(page, defaultPage, onPageChange);
  const pages = Math.ceil(positive(total, 0) / positive(pageSize, 10)),
    current = Math.min(pages, positive(active, 1));
  const cell = Math.max(54, String(pages).length * 11 + 20);
  const count = Math.min(
    pages,
    positive(maxVisible, 7),
    Math.max(1, Math.floor((width - 102) / cell)),
  );
  const start = Math.max(1, Math.min(current - Math.floor(count / 2), pages - count + 1));
  const step = (delta: number, label: string, off: boolean) => (
    <Action
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={off}
      style={[s.action, off && { opacity: 0.45 }]}
      onPress={() => set(current + delta)}
    >
      <Text style={{ fontSize: 22, color: s.t.text }}>{delta < 0 ? '‹' : '›'}</Text>
    </Action>
  );
  return (
    <View style={{ gap: 12 }} collapsable={false} onLayout={onLayout}>
      <View style={{ ...row, justifyContent: 'center', flexWrap: 'wrap', gap: 6 }}>
        {step(-1, previousLabel, current <= 1)}
        {Array.from({ length: count }, (_, i) => start + i).map((n) => (
          <Action
            key={n}
            accessibilityRole="button"
            accessibilityLabel={pageLabel + ' ' + n}
            accessibilityState={{ selected: n === current }}
            style={[s.action, { padding: 6 }, n === current && { backgroundColor: s.accent }]}
            onPress={() => set(n)}
          >
            <Text style={n === current ? { color: s.t.onAccent, fontSize: 16 } : s.label}>{n}</Text>
          </Action>
        ))}
        {step(1, nextLabel, current >= pages)}
      </View>
      <Text accessibilityLiveRegion="polite" style={[s.muted, { textAlign: 'center' }]}>
        {pages ? pageLabel + ' ' + current + ' / ' + pages : emptyLabel}
      </Text>
    </View>
  );
}
