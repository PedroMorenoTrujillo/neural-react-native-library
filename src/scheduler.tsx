import { useMemo } from 'react';
import { View, Text } from 'react-native';
import { Action, useModel, useWidth } from './control';
import { useMobile, center, row } from './styles';
import { isoDate, todayISO } from './calendar-dates';
import { offset, timePattern, type NeuSchedulerEvent } from './scheduler-dates';
export type { NeuSchedulerEvent } from './scheduler-dates';
export interface NeuSchedulerProps {
  date?: string;
  defaultDate?: string;
  onDateChange?: (date: string) => void;
  events: readonly NeuSchedulerEvent[];
  locale?: string;
  firstDay?: 0 | 1;
  view?: 'auto' | 'day' | 'week';
  selection?: string;
  defaultSelection?: string;
  onSelectionChange?: (id: string) => void;
  onSelected?: (event: NeuSchedulerEvent) => void;
  previousLabel?: string;
  nextLabel?: string;
  emptyLabel?: string;
}
export function NeuScheduler({
  date,
  defaultDate = todayISO(),
  onDateChange,
  events,
  locale = 'en',
  firstDay = 1,
  view = 'auto',
  selection,
  defaultSelection = '',
  onSelectionChange,
  onSelected,
  previousLabel = 'Previous week',
  nextLabel = 'Next week',
  emptyLabel = 'No events',
}: NeuSchedulerProps) {
  const [current, set] = useModel(date, defaultDate, onDateChange),
    [selected, select] = useModel(selection, defaultSelection, onSelectionChange),
    [width, measure] = useWidth(),
    s = useMobile();
  const { prev, next, heading, week, active } = useMemo(() => {
    const base = isoDate(current) ?? isoDate(todayISO())!,
      start = (base.getUTCDay() - firstDay + 7) % 7;
    function format(d: Date, options: Intl.DateTimeFormatOptions) {
      try {
        return d.toLocaleDateString(locale, { ...options, timeZone: 'UTC' });
      } catch {
        return d.toLocaleDateString('en', { ...options, timeZone: 'UTC' });
      }
    }
    const items = events
      .filter((e) => timePattern.test(e.start) && timePattern.test(e.end) && e.start < e.end)
      .sort((a, b) => a.start.localeCompare(b.start));
    const week = Array.from({ length: 7 }, (_, i) => offset(base, i - start))
      .filter(Boolean)
      .map((date) => {
        const d = isoDate(date)!;
        return {
          date,
          number: d.getUTCDate(),
          short: format(d, { weekday: 'narrow' }),
          label: format(d, { weekday: 'long', day: 'numeric', month: 'short' }),
          items: items.filter((e) => e.date === date),
        };
      });
    return {
      week,
      active: offset(base, 0),
      prev: offset(base, -7),
      next: offset(base, 7),
      heading: format(base, { month: 'long', year: 'numeric' }),
    };
  }, [current, firstDay, events, locale]);
  function change(d: string) {
    if (d && d !== current) {
      set(d);
      select('');
    }
  }
  const days =
      view === 'week' || (view === 'auto' && width >= 680)
        ? week
        : week.filter((d) => d.date === active),
    columns = Math.min(7, Math.max(1, Math.floor(width / 195))),
    size =
      days.length <= 1 || columns === 1
        ? '100%'
        : Math.floor((width - 8 * (columns - 1)) / columns);
  const selectedText = { fontSize: 16, color: s.theme?.onAccent ?? '#ffffff' };
  return (
    <View collapsable={false} onLayout={measure} style={{ gap: 12 }}>
      <View style={{ ...row, gap: 10, justifyContent: 'space-between' }}>
        <Action
          style={s.action}
          accessibilityRole="button"
          accessibilityLabel={previousLabel}
          disabled={!prev}
          onPress={() => change(prev)}
        >
          <Text style={s.title}>‹</Text>
        </Action>
        <Text style={{ ...s.title, textAlign: 'center' }}>{heading}</Text>
        <Action
          style={s.action}
          accessibilityRole="button"
          accessibilityLabel={nextLabel}
          disabled={!next}
          onPress={() => change(next)}
        >
          <Text style={s.title}>›</Text>
        </Action>
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 2 }}>
        {week.map((d) => {
          const chosen = d.date === active;
          return (
            <Action
              key={d.date}
              style={{
                flexGrow: 1,
                width: width < 320 ? '22%' : 0,
                minWidth: 44,
                ...center,
                minHeight: width < 320 ? 64 : 76,
                gap: 3,
                borderRadius: 14,
                backgroundColor: chosen ? s.accent : undefined,
              }}
              accessibilityRole="button"
              accessibilityLabel={d.date}
              accessibilityState={{ selected: chosen }}
              onPress={() => change(d.date)}
            >
              <Text style={chosen ? selectedText : s.muted}>{d.short}</Text>
              <Text
                style={{ ...(chosen ? selectedText : s.label), fontWeight: '700', fontSize: 17 }}
              >
                {d.number}
              </Text>
              <View
                style={{
                  width: 5,
                  height: 5,
                  backgroundColor: chosen ? selectedText.color : s.accent,
                  borderRadius: 3,
                  // The shared .dot rule also contributes its border.
                  borderWidth: 2,
                  borderColor: s.accent,
                  opacity: d.items.length ? 1 : 0,
                }}
              />
            </Action>
          );
        })}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {days.map((d) => (
          <View key={d.date} style={{ gap: 10, width: size }}>
            <Text style={s.muted}>{d.label}</Text>
            {d.items.length ? (
              d.items.map((item) => (
                <Action
                  key={item.id}
                  style={{
                    ...s.outline,
                    borderRadius: 14,
                    padding: 14,
                    gap: 5,
                    backgroundColor: selected === item.id ? s.tonal : s.t.surface,
                    borderLeftWidth: 4,
                    borderLeftColor: s.accent,
                  }}
                  accessibilityRole="button"
                  accessibilityLabel={item.title}
                  accessibilityState={{ selected: selected === item.id }}
                  accessibilityHint={item.start + ' – ' + item.end + ' ' + (item.detail || '')}
                  onPress={() => {
                    set(d.date);
                    select(item.id);
                    onSelected?.(item);
                  }}
                >
                  <Text style={{ fontSize: 14, fontWeight: '600', color: s.accent }}>
                    {item.start} – {item.end}
                  </Text>
                  <Text style={s.title}>{item.title}</Text>
                  {!!item.detail && <Text style={s.muted}>{item.detail}</Text>}
                </Action>
              ))
            ) : (
              <Text style={s.muted}>{emptyLabel}</Text>
            )}
          </View>
        ))}
      </View>
    </View>
  );
}
