import { useState, useLayoutEffect, useRef, type ComponentRef } from 'react';
import { Platform, Text, TextInput, View } from 'react-native';
import { Action, useModel } from './control';
import { useFieldStyles } from './text-field';
import { bounded, stepBounded } from './numeric';
import { row } from './styles';
const decimalDraft = /^[+-]?\d*(?:[.,]\d*)?$/;

// Prevent invalid web edits before the browser collapses the selected range.
// Native input and non-cancelable changes are still checked in onChangeText.
function preventInvalidEdit(this: HTMLInputElement, event: InputEvent) {
  if (event.data == null || !event.cancelable || !event.inputType.startsWith('insert')) return;
  const start = this.selectionStart ?? this.value.length;
  const end = this.selectionEnd ?? start;
  const next = this.value.slice(0, start) + event.data + this.value.slice(end);
  if (!decimalDraft.test(next)) event.preventDefault();
}

export interface NeuNumberInputProps {
  label: string;
  value?: number;
  defaultValue?: number;
  onValueChange?: (v: number) => void;
  onTouch?: () => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  readonly?: boolean;
  decreaseLabel?: string;
  increaseLabel?: string;
}
export function NeuNumberInput({
  label,
  value: controlled,
  defaultValue = 0,
  onValueChange,
  onTouch,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  readonly = false,
  decreaseLabel = 'Decrease',
  increaseLabel = 'Increase',
}: NeuNumberInputProps) {
  const s = useFieldStyles(),
    off = disabled || readonly;
  const input = useRef<ComponentRef<typeof TextInput>>(null);
  useLayoutEffect(() => {
    const element = input.current;
    if (Platform.OS !== 'web' || typeof HTMLInputElement === 'undefined' || !(element instanceof HTMLInputElement)) return;
    element.addEventListener('beforeinput', preventInvalidEdit);
    return () => element.removeEventListener('beforeinput', preventInvalidEdit);
  }, []);
  const [value, set] = useModel(controlled, defaultValue, onValueChange);
  const [draft, edit] = useState<{ text: string; value: number } | null>(null);
  const current = !off && draft?.value === value;
  useLayoutEffect(() => {
    if (!current) edit(null);
  }, [current, draft]);
  function commit(n: number) {
    if (!off) {
      set(bounded(n, min, max, step));
      onTouch?.();
    }
  }
  function change(d: 1 | -1) {
    if (!off) {
      edit(null);
      commit(stepBounded(value, min, max, step, d));
    }
  }
  function enter(text: string) {
    if (off) return;
    // Reject the whole edit: interpreting a paste like "1e2" as "12" changes its meaning.
    // Keep an empty field, a leading sign and an unfinished decimal editable.
    if (!decimalDraft.test(text)) return;
    const decimal = text.replace(',', '.');
    const n = Number(decimal);
    const valid = /\d/.test(decimal);
    if (valid && !Number.isFinite(n)) return;
    const next = valid ? bounded(n, min, max, step) : value;
    edit({ text, value: next });
    if (valid) commit(next);
  }
  return (
    <View style={{ gap: 12 }}>
      <Text style={s.label}>{label}</Text>
      <View style={{ ...row, gap: 10 }}>
        <Action
          style={s.action}
          accessibilityRole="button"
          accessibilityLabel={decreaseLabel + ' ' + label}
          disabled={off || value <= min}
          onPress={() => change(-1)}
        >
          <Text style={s.label}>−</Text>
        </Action>
        <TextInput
          ref={input}
          accessibilityLabel={label}
          accessibilityState={{ disabled: off }}
          keyboardType="decimal-pad"
          aria-disabled={off || undefined}
          editable={!off}
          style={{ ...s.control, flex: 1, minWidth: 0 }}
          value={current ? draft.text : String(value)}
          onChangeText={enter}
          onBlur={() => {
            edit(null);
            if (!off) onTouch?.();
          }}
        />
        <Action
          style={s.action}
          accessibilityRole="button"
          accessibilityLabel={increaseLabel + ' ' + label}
          disabled={off || value >= max}
          onPress={() => change(1)}
        >
          <Text style={s.label}>+</Text>
        </Action>
      </View>
    </View>
  );
}
