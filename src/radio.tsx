import { View, Text } from 'react-native';
import type { NeuOption } from './foundation';
import { useNeuHaptics } from './haptics';
import { useMobile, row, center } from './styles';
import { Action, useModel, type Feedback } from './control';
export interface NeuRadioGroupProps {
  label: string;
  options?: readonly NeuOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  readonly?: boolean;
  invalid?: boolean;
  touched?: boolean;
  error?: string;
  onTouch?: () => void;
  haptic?: Feedback;
}
export function NeuRadioGroup({
  label,
  options = [],
  value,
  defaultValue = '',
  onValueChange,
  disabled = false,
  readonly = false,
  invalid = false,
  error,
  onTouch,
  haptic = 'selection',
}: NeuRadioGroupProps) {
  const [active, set] = useModel(value, defaultValue, onValueChange);
  const s = useMobile(),
    feedback = useNeuHaptics(),
    color = invalid ? s.t.danger : s.t.accent;
  return (
    <View
      style={{ gap: 12 }}
      accessibilityRole="radiogroup"
      accessibilityLabel={label}
      accessibilityHint={invalid && error ? error : undefined}
      aria-invalid={invalid || undefined}
    >
      {options.map((item) => {
        const checked = active === item.id;
        return (
          <Action
            key={item.id}
            haptic={false}
            style={{ ...row, gap: 10, minHeight: 48, paddingVertical: 8 }}
            accessibilityRole="radio"
            accessibilityLabel={item.label}
            accessibilityState={{ checked }}
            disabled={disabled || readonly || !!item.disabled}
            onPress={() => {
              set(item.id);
              if (!checked) feedback.play(haptic);
              onTouch?.();
            }}
          >
            <View
              style={{
                ...center,
                width: 20,
                height: 20,
                borderWidth: 1.5,
                borderColor: invalid || checked ? color : s.t.muted,
                borderRadius: 10,
              }}
            >
              {checked && (
                <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: color }} />
              )}
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.body}>{item.label}</Text>
              {!!item.description && <Text style={[s.muted, s.caption]}>{item.description}</Text>}
            </View>
          </Action>
        );
      })}
      {invalid && !!error && (
        <Text accessibilityRole="alert" style={{ fontSize: 14, color: s.dangerInk }}>
          {error}
        </Text>
      )}
    </View>
  );
}
