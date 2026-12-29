import { useState, useLayoutEffect } from 'react';
import { Text, TextInput, View } from 'react-native';
import { Action, useModel } from './control';
import { useFieldStyles } from './text-field';
import { bounded, stepBounded } from './numeric';
import { row } from './styles';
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
    const decimal = text.trim().replace(',', '.');
    const n = Number(decimal);
    const valid = /^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(decimal) && Number.isFinite(n);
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
