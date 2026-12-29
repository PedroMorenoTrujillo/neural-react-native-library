import { View, Text } from 'react-native';
import { NEU_CHECK_ICON } from './foundation';
import { useNeuHaptics } from './haptics';
import { useMobile, center } from './styles';
import { Icon } from './icon';
import { Action, useModel, type Feedback } from './control';
export interface NeuCheckboxProps {
  label: string;
  labelPosition?: 'left' | 'right';
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (value: boolean) => void;
  disabled?: boolean;
  readonly?: boolean;
  invalid?: boolean;
  touched?: boolean;
  error?: string;
  onTouch?: () => void;
  haptic?: Feedback;
}
export function NeuCheckbox({
  label,
  labelPosition = 'right',
  checked,
  defaultChecked = false,
  onCheckedChange,
  disabled = false,
  readonly = false,
  invalid = false,
  error,
  onTouch,
  haptic = 'selection',
}: NeuCheckboxProps) {
  const [active, set] = useModel(checked, defaultChecked, onCheckedChange);
  const s = useMobile(),
    feedback = useNeuHaptics(),
    left = labelPosition === 'left',
    opacity = disabled ? 0.45 : 1;
  return (
    <View style={{ gap: 4, minWidth: 0 }}>
      <Action
        haptic={false}
        style={{
          minHeight: 48,
          flexDirection: left ? 'row-reverse' : 'row',
          alignItems: 'center',
          gap: 12,
          justifyContent: left ? 'flex-end' : undefined,
        }}
        accessibilityRole="checkbox"
        accessibilityLabel={label}
        accessibilityState={{ checked: active }}
        disabled={disabled || readonly}
        accessibilityHint={invalid && error ? error : undefined}
        aria-invalid={invalid || undefined}
        onPress={() => {
          set(!active);
          feedback.play(haptic);
          onTouch?.();
        }}
      >
        <View
          pointerEvents="none"
          style={{
            ...center,
            width: 22,
            height: 22,
            borderWidth: invalid ? 2 : 1,
            borderColor: invalid ? s.t.danger : active ? s.accent : s.t.border,
            borderRadius: 6,
            backgroundColor: active ? s.accent : undefined,
            opacity,
          }}
        >
          {active && <Icon svg={NEU_CHECK_ICON} size={14} color={s.t.onAccent} />}
        </View>
        <Text pointerEvents="none" style={[s.body, { opacity }]}>
          {label}
        </Text>
      </Action>
      {invalid && !!error && (
        <Text accessibilityRole="alert" style={{ fontSize: 13, color: s.dangerInk }}>
          {error}
        </Text>
      )}
    </View>
  );
}
