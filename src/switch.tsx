import { View, Text, Switch } from 'react-native';
import type { NeuSize } from './foundation';
import type { NeuCheckboxProps } from './checkbox';
import { useNeuHaptics } from './haptics';
import { useMobile, center } from './styles';
import { useModel } from './control';
export interface NeuSwitchProps extends NeuCheckboxProps {
  size?: NeuSize;
  hint?: string;
}
export function NeuSwitch({
  label,
  labelPosition = 'left',
  size = 'md',
  hint = '',
  checked,
  defaultChecked = false,
  onCheckedChange,
  disabled = false,
  readonly = false,
  invalid = false,
  error,
  onTouch,
  haptic = 'selection',
}: NeuSwitchProps) {
  const [active, set] = useModel(checked, defaultChecked, onCheckedChange);
  const s = useMobile(),
    feedback = useNeuHaptics(),
    off = disabled || readonly;
  return (
    <View
      style={{
        minHeight: 48,
        flexDirection: labelPosition === 'right' ? 'row-reverse' : 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
      }}
    >
      <View style={{ flex: 1, minWidth: 0, gap: 4 }}>
        <Text style={{ fontSize: s.body.fontSize, lineHeight: 21, color: s.t.text }}>{label}</Text>
        {invalid && error ? (
          <Text accessibilityRole="alert" style={{ fontSize: 13, color: s.dangerInk }}>
            {error}
          </Text>
        ) : hint ? (
          <Text style={{ fontSize: 13, color: s.t.muted }}>{hint}</Text>
        ) : null}
      </View>
      <View style={{ ...center, minHeight: 48, width: size === 'lg' ? 72 : 64, flexShrink: 0 }}>
        <Switch
          // RN sets alignSelf to flex-start on iOS, overriding the centered native slot.
          style={{
            alignSelf: 'center',
            transform: [{ scale: size === 'sm' ? 0.85 : size === 'lg' ? 1.15 : 1 }],
          }}
          value={active}
          disabled={off}
          accessibilityLabel={label}
          accessibilityHint={invalid && error ? error : hint}
          aria-invalid={invalid || undefined}
          trackColor={
            invalid
              ? { true: s.t.danger, false: s.t.danger }
              : { true: s.t.accent, false: s.t.border }
          }
          hitSlop={{ top: 10, bottom: 10, left: 8, right: 8 }}
          onValueChange={(next) => {
            if (off) return;
            if (next !== active) {
              set(next);
              feedback.play(haptic);
            }
            onTouch?.();
          }}
        />
      </View>
    </View>
  );
}
