import { useState, useLayoutEffect } from 'react';
import { View, Text } from 'react-native';
import { Action } from './control';
import { NeuBottomSheet } from './bottom-sheet';
import { NeuCalendar, formatDate, type CalendarOptions } from './calendar';
import { isoDate } from './calendar-dates';
import { useField, FieldMessage, type NeuTextControlProps } from './text-field';
export interface NeuDateInputProps extends NeuTextControlProps, CalendarOptions {
  placeholder?: string;
  closeLabel?: string;
}
export function NeuDateInput(props: NeuDateInputProps) {
  const {
    label,
    placeholder = 'Choose date',
    closeLabel = 'Close',
    locale = 'en',
    min = '',
    max = '',
    previousLabel = 'Previous month',
    nextLabel = 'Next month',
    previousYearLabel = 'Previous year',
    nextYearLabel = 'Next year',
    previousYearsLabel = 'Previous 12 years',
    nextYearsLabel = 'Next 12 years',
  } = props;
  const field = useField(props),
    { s, value, input, off, accept } = field,
    [open, set] = useState(false);
  // The sheet unmounts its contents on dismissal. Retain the browsing month
  // until the owner changes the selected date, without committing navigation.
  const [browsing, browse] = useState<{ selected: string; month: string }>();
  useLayoutEffect(() => {
    if (browsing && browsing.selected !== value) browse(undefined);
  }, [value, browsing]);
  const text = isoDate(value) ? formatDate(value, locale, { dateStyle: 'medium' }) : placeholder;
  function choose(d: string) {
    if (off || !isoDate(d) || (isoDate(min) && d < min) || (isoDate(max) && d > max)) return;
    accept(d);
    set(false);
  }
  return (
    <>
      <View style={{ gap: 12 }}>
        <Text style={s.label}>{label}</Text>
        <Action
          style={s.control}
          accessibilityRole="button"
          accessibilityLabel={label}
          accessibilityHint={input.accessibilityHint}
          accessibilityValue={{ text }}
          accessibilityState={{ expanded: open }}
          disabled={off}
          onPress={() => {
            if (!off) set(true);
          }}
        >
          <Text style={s.label}>{text}</Text>
        </Action>
        <FieldMessage field={field} props={props} />
      </View>
      <NeuBottomSheet open={open} onOpenChange={set} title={label} closeLabel={closeLabel}>
        <NeuCalendar
          label={label}
          showAgenda={false}
          defaultMonth={browsing?.selected === value ? browsing.month : undefined}
          onMonthChange={(month) => browse({ selected: value, month })}
          value={value}
          min={min}
          max={max}
          locale={locale}
          previousLabel={previousLabel}
          nextLabel={nextLabel}
          previousYearLabel={previousYearLabel}
          nextYearLabel={nextYearLabel}
          previousYearsLabel={previousYearsLabel}
          nextYearsLabel={nextYearsLabel}
          disabled={props.disabled}
          readonly={props.readonly}
          onValueChange={choose}
        />
      </NeuBottomSheet>
    </>
  );
}
