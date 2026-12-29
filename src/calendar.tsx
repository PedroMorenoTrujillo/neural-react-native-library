import { webGroup } from './control';
import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Text, View } from 'react-native';
import { Action, useModel } from './control';
import { NeuButton } from './button';
import { NeuIconButton } from './icon-button';
import { NEU_EDIT, NEU_CLOSE } from './tree-icons';
import { center, row, useMobile } from './styles';
import type { NeuOption } from './foundation';
import { isoDate, monthCells, shiftMonth, todayISO } from './calendar-dates';
export interface NeuCalendarEvent extends NeuOption {
  readonly date: string;
}
export interface CalendarOptions {
  min?: string;
  max?: string;
  locale?: string;
  previousLabel?: string;
  nextLabel?: string;
  previousYearLabel?: string;
  nextYearLabel?: string;
  previousYearsLabel?: string;
  nextYearsLabel?: string;
}
export interface NeuCalendarProps extends CalendarOptions {
  label?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (date: string) => void;
  month?: string;
  defaultMonth?: string;
  onMonthChange?: (month: string) => void;
  firstDay?: number;
  disabled?: boolean;
  readonly?: boolean;
  events?: readonly NeuCalendarEvent[];
  showAgenda?: boolean;
  editable?: boolean;
  agendaLabel?: string;
  emptyAgendaLabel?: string;
  hasEventsLabel?: string;
  addEventLabel?: string;
  editEventLabel?: string;
  deleteEventLabel?: string;
  onEventCreateRequested?: (date: string) => void;
  onEventEditRequested?: (event: NeuCalendarEvent) => void;
  onEventDeleteRequested?: (event: NeuCalendarEvent) => void;
  onTouch?: () => void;
}
const grid = { flexDirection: 'row', flexWrap: 'wrap', gap: 0 } as const;
const day = {
  width: '14.2857%',
  minWidth: 0,
  minHeight: 48,
  padding: 4,
  ...center,
  borderRadius: 8,
} as const;
const heading = { minHeight: 48, paddingHorizontal: 8, ...center };
const padYear = (year: number) => String(year).padStart(4, '0');
export function formatDate(
  date: string,
  locale: string,
  format: Intl.DateTimeFormatOptions,
  raw = date,
) {
  const d = isoDate(date);
  if (!d) return raw;
  try {
    return new Intl.DateTimeFormat(locale, { ...format, timeZone: 'UTC' }).format(d);
  } catch {
    return raw;
  }
}
const noEvents: readonly NeuCalendarEvent[] = [];
export function NeuCalendar({
  label = 'Calendar',
  value,
  defaultValue = '',
  onValueChange,
  month: controlled,
  defaultMonth,
  onMonthChange,
  locale = 'en',
  firstDay = 1,
  min = '',
  max = '',
  disabled = false,
  readonly = false,
  previousLabel = 'Previous month',
  nextLabel = 'Next month',
  previousYearLabel = 'Previous year',
  nextYearLabel = 'Next year',
  previousYearsLabel = 'Previous 12 years',
  nextYearsLabel = 'Next 12 years',
  events = noEvents,
  showAgenda = true,
  editable = false,
  agendaLabel = 'Agenda',
  emptyAgendaLabel = 'No events on this day',
  hasEventsLabel = 'Day with events',
  addEventLabel = 'Add event',
  editEventLabel = 'Edit',
  deleteEventLabel = 'Delete',
  onEventCreateRequested,
  onEventEditRequested,
  onEventDeleteRequested,
  onTouch,
}: NeuCalendarProps) {
  const s = useMobile(),
    [date, setDate] = useModel(value, defaultValue, onValueChange),
    [month, setMonth] = useModel(controlled, defaultMonth ?? todayISO().slice(0, 7), onMonthChange);
  const [view, change] = useState<'days' | 'months' | 'years'>('days'),
    [start, block] = useState(0);
  const year = (isoDate(month + '-01') ?? isoDate(todayISO())!).getUTCFullYear(),
    yearBlock = Math.max(1, Math.floor(year / 12) * 12);
  const low = isoDate(min) ? min.slice(0, 7) : '',
    high = isoDate(max) ? max.slice(0, 7) : '';
  const lower = Number(low.slice(0, 4)),
    upper = Number(high.slice(0, 4));
  const first = Math.floor(Math.min(6, Math.max(0, Number.isFinite(firstDay) ? firstDay : 0)));
  const cells = useMemo(() => monthCells(month, first), [month, first]);
  const weekdays = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const index = (first + i) % 7;
        return formatDate(
          '2020-06-' + String(7 + index).padStart(2, '0'),
          locale,
          { weekday: 'short' },
          ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][index],
        );
      }),
    [locale, first],
  );
  const index = useMemo(() => {
    const map = new Map<string, NeuCalendarEvent[]>();
    for (const e of events) {
      if (!isoDate(e.date)) continue;
      const list = map.get(e.date) ?? [];
      list.push(e);
      map.set(e.date, list);
    }
    return map;
  }, [events]);
  const agenda = index.get(date) ?? [],
    formatted = isoDate(date) ? formatDate(date, locale, { dateStyle: 'full' }) : '';
  function clamp(m: string) {
    if (low && high && low > high) return m;
    return low && m < low ? low : high && m > high ? high : m;
  }
  // An explicit starting month can differ from the selected day on reopen.
  const previousDate = useRef<string | undefined>(
    controlled === undefined && defaultMonth && isoDate(defaultMonth + '-01') ? date : undefined,
  );
  useLayoutEffect(() => {
    const selected = date !== previousDate.current && isoDate(date) ? date.slice(0, 7) : month;
    previousDate.current = date;
    const next = clamp(selected);
    if (next !== month) setMonth(next);
    if (view === 'years' && ((low && start + 11 < lower) || (high && start > upper)))
      block(yearBlock);
  }, [date, month, low, high, view, start, yearBlock]);
  function unavailable(d: string) {
    return disabled || readonly || !isoDate(d) || (!!low && d < min) || (!!high && d > max);
  }
  function yearAvailable(y: number) {
    return !disabled && y >= 1 && y <= 9999 && (!low || y >= lower) && (!high || y <= upper);
  }
  function monthAvailable(m: string) {
    return !disabled && !!isoDate(m + '-01') && (!low || m >= low) && (!high || m <= high);
  }
  function chooseYear(y: number) {
    if (yearAvailable(y)) {
      setMonth(clamp(padYear(y) + '-' + month.slice(5, 7)));
      change('months');
    }
  }
  function navigate(delta: number) {
    const next = start + delta * 12,
      shifted = shiftMonth(month, delta),
      allowed =
        view === 'years'
          ? next >= 1 && next <= 9999 && (!low || next + 11 >= lower) && (!high || next <= upper)
          : view === 'months'
            ? yearAvailable(year + delta)
            : monthAvailable(shifted);
    const back = delta < 0;
    return (
      <Action
        style={{ width: 40, minHeight: 48, ...center }}
        accessibilityRole="button"
        accessibilityLabel={
          view === 'days'
            ? back
              ? previousLabel
              : nextLabel
            : view === 'months'
              ? back
                ? previousYearLabel
                : nextYearLabel
              : back
                ? previousYearsLabel
                : nextYearsLabel
        }
        disabled={disabled || !allowed}
        onPress={() => {
          if (!allowed || disabled) return;
          if (view === 'years') block(next);
          else if (view === 'months') chooseYear(year + delta);
          else setMonth(shifted);
        }}
      >
        <Text style={s.title}>{back ? '‹' : '›'}</Text>
      </Action>
    );
  }
  const monthName = (m: string) => formatDate(m + '-01', locale, { month: 'long' }, m);
  const selectedText = { fontSize: 16, color: s.theme?.onAccent ?? '#ffffff' };
  const years = Array.from({ length: Math.min(12, 10000 - start) }, (_, i) => start + i);
  function period(key: string, name: string, current: boolean, enabled: boolean, pick: () => void) {
    return (
      <Action
        key={key}
        style={{
          width: '33.3333%',
          minWidth: 0,
          minHeight: 52,
          padding: 6,
          borderRadius: 8,
          ...center,
          backgroundColor: current ? s.accent : undefined,
        }}
        accessibilityRole="button"
        accessibilityLabel={name}
        accessibilityState={{ selected: current }}
        disabled={!enabled}
        onPress={pick}
      >
        <Text style={current ? selectedText : s.label}>{name}</Text>
      </Action>
    );
  }
  const locked = unavailable(date);
  return (
    <View style={{ gap: 12 }}>
      <View style={{ ...row, gap: 10 }}>
        {navigate(-1)}
        <View style={{ ...row, flex: 1, justifyContent: 'center', gap: 4 }}>
          <Action
            accessibilityRole="button"
            disabled={disabled}
            accessibilityState={{ expanded: view === 'months' }}
            onPress={() => change(view === 'months' ? 'days' : 'months')}
            style={heading}
          >
            <Text style={s.title}>{monthName(month)}</Text>
          </Action>
          <Action
            accessibilityRole="button"
            disabled={disabled}
            accessibilityState={{ expanded: view === 'years' }}
            onPress={() => {
              block(yearBlock);
              change(view === 'years' ? 'days' : 'years');
            }}
            style={heading}
          >
            <Text style={s.title}>{year}</Text>
          </Action>
        </View>
        {navigate(1)}
      </View>
      {view === 'years' && (
        <Text style={s.muted}>
          {years[0]} – {years[years.length - 1]}
        </Text>
      )}
      <View style={grid} {...webGroup} accessibilityLabel={label}>
        {view === 'years' ? (
          years.map((y) =>
            period(String(y), String(y), year === y, yearAvailable(y), () => chooseYear(y)),
          )
        ) : view === 'months' ? (
          Array.from({ length: 12 }, (_, i) => {
            const m = padYear(year) + '-' + String(i + 1).padStart(2, '0');
            return period(m, monthName(m), month === m, monthAvailable(m), () => {
              if (monthAvailable(m)) {
                setMonth(m);
                change('days');
              }
            });
          })
        ) : (
          <>
            {weekdays.map((name, i) => (
              <View key={i} style={day}>
                <Text style={s.muted}>{name}</Text>
              </View>
            ))}
            {cells.map((c) => {
              const current = date === c.date,
                marked = index.has(c.date);
              return (
                <Action
                  key={c.date}
                  style={day}
                  accessibilityRole="button"
                  accessibilityLabel={c.date}
                  accessibilityHint={marked ? hasEventsLabel : undefined}
                  accessibilityState={{ selected: current }}
                  disabled={unavailable(c.date)}
                  onPress={() => {
                    if (!unavailable(c.date)) {
                      setDate(c.date);
                      onTouch?.();
                    }
                  }}
                >
                  <View
                    style={{
                      minWidth: 32,
                      minHeight: 32,
                      padding: 4,
                      borderRadius: 16,
                      ...center,
                      backgroundColor: current ? s.accent : undefined,
                    }}
                  >
                    <Text
                      style={
                        current
                          ? {
                              ...selectedText,
                              fontSize: s.body.fontSize,
                              lineHeight: s.body.lineHeight,
                            }
                          : c.current
                            ? s.body
                            : s.muted
                      }
                    >
                      {c.day}
                    </Text>
                  </View>
                  {marked && (
                    <View
                      accessible={false}
                      pointerEvents="none"
                      style={{
                        width: 4,
                        height: 4,
                        borderRadius: 2,
                        backgroundColor: s.t.accent,
                        position: 'absolute',
                        bottom: 4,
                        alignSelf: 'center',
                      }}
                    />
                  )}
                </Action>
              );
            })}
          </>
        )}
      </View>
      {showAgenda && !!formatted && (
        <View
          style={{
            gap: 12,
            marginTop: 12,
            paddingTop: 16,
            borderTopWidth: 1,
            borderColor: s.t.surfaceBorder ?? '#e1e6ed',
          }}
        >
          <Text style={s.label} accessibilityRole="header">
            {agendaLabel}
          </Text>
          <Text style={s.muted}>{formatted}</Text>
          {editable && (
            <NeuButton
              label={addEventLabel}
              size="sm"
              variant="outline"
              disabled={locked}
              onPressed={() => {
                if (!locked) onEventCreateRequested?.(date);
              }}
            />
          )}
          {agenda.length ? (
            agenda.map((event) => {
              const off = locked || !!event.disabled;
              return (
                <View key={event.id} style={{ gap: 12, paddingVertical: 12 }}>
                  <View style={{ ...row, gap: 8 }}>
                    <Text style={{ ...s.label, flex: 1, minWidth: 0 }}>{event.label}</Text>
                    {editable && (
                      <View style={{ ...row, flexShrink: 0, gap: 0 }}>
                        <NeuIconButton
                          label={editEventLabel + ' ' + event.label}
                          svg={NEU_EDIT}
                          variant="text"
                          disabled={off}
                          onPressed={() => {
                            if (!off) onEventEditRequested?.(event);
                          }}
                        />
                        <NeuIconButton
                          label={deleteEventLabel + ' ' + event.label}
                          svg={NEU_CLOSE}
                          tone="danger"
                          variant="text"
                          disabled={off}
                          onPressed={() => {
                            if (!off) onEventDeleteRequested?.(event);
                          }}
                        />
                      </View>
                    )}
                  </View>
                  {!!event.description && <Text style={s.muted}>{event.description}</Text>}
                </View>
              );
            })
          ) : (
            <Text style={s.muted}>{emptyAgendaLabel}</Text>
          )}
        </View>
      )}
    </View>
  );
}
