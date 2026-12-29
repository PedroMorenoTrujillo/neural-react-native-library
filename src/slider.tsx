import { useRef } from 'react';
import { Text, View, type GestureResponderEvent } from 'react-native';
import { Action, useModel, type Feedback } from './control';
import { useNeuHaptics } from './haptics';
import { row, useMobile } from './styles';
import { bounded, clamp, stepBounded } from './numeric';
export interface NeuSliderProps {
  label: string;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  showButtons?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  haptic?: Feedback;
  increaseLabel?: string;
  decreaseLabel?: string;
  onTouch?: () => void;
}
export function NeuSlider({
  label,
  value,
  defaultValue = 0,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  showButtons = true,
  disabled = false,
  readonly = false,
  haptic = 'selection',
  increaseLabel = 'Increase',
  decreaseLabel = 'Decrease',
  onTouch,
}: NeuSliderProps) {
  const s = useMobile(),
    [current, set] = useModel(value, defaultValue, onValueChange),
    width = useRef(0),
    feedback = useNeuHaptics(),
    off = disabled || readonly;
  const percent =
    `${clamp(((current - min) / Math.max(Number.EPSILON, max - min)) * 100, 0, 100)}%` as const;
  function commit(v: number) {
    if (off) return;
    const next = bounded(v, min, max, step);
    if (next === current) return;
    set(next);
    feedback.play(haptic);
    onTouch?.();
  }
  function change(d: 1 | -1) {
    commit(stepBounded(current, min, max, step, d));
  }
  function drag(e: GestureResponderEvent) {
    const x = e.nativeEvent.locationX;
    if (width.current > 24 && Number.isFinite(x))
      commit(min + clamp((x - 12) / (width.current - 24), 0, 1) * (max - min));
  }
  function button(d: 1 | -1) {
    return (
      showButtons && (
        <Action
          style={s.action}
          accessibilityRole="button"
          accessibilityLabel={(d === 1 ? increaseLabel : decreaseLabel) + ' ' + label}
          disabled={off || (d === 1 ? current >= max : current <= min)}
          haptic={false}
          onPress={() => change(d)}
        >
          <Text style={s.label}>{d === 1 ? '+' : '−'}</Text>
        </Action>
      )
    );
  }
  return (
    <View style={{ gap: 12 }}>
      <Text style={s.label}>{label + ' · ' + current}</Text>
      <View style={{ ...row, gap: 10 }}>
        {button(-1)}
        <View
          style={{ ...s.action, flex: 1 }}
          accessible
          accessibilityRole="adjustable"
          accessibilityLabel={label}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={current}
          accessibilityValue={{ min, max, now: current }}
          accessibilityState={{ disabled: off }}
          accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
          onAccessibilityAction={(e) => {
            switch (e.nativeEvent.actionName as string) {
              case 'increment':
                change(1);
                break;
              case 'decrement':
                change(-1);
                break;
              case 'setMinimum':
                commit(min);
                break;
              case 'setMaximum':
                commit(max);
            }
          }}
          onLayout={(e) => {
            width.current = e.nativeEvent.layout.width;
          }}
          onStartShouldSetResponder={() => !off && width.current > 24}
          onResponderGrant={(e) => {
            drag(e);
            return true;
          }}
          onResponderMove={drag}
          onResponderRelease={drag}
          onResponderTerminationRequest={() => false}
        >
          <View pointerEvents="none" style={{ width: '100%', height: 24, position: 'relative' }}>
            <View
              style={{
                width: '100%',
                position: 'absolute',
                top: 8,
                height: 8,
                borderRadius: 4,
                overflow: 'hidden',
                backgroundColor: s.tonal,
              }}
            >
              <View style={{ width: percent, height: 8, backgroundColor: s.accent }} />
            </View>
            <View
              style={{
                left: percent,
                marginLeft: -12,
                width: 24,
                height: 24,
                borderRadius: 12,
                borderWidth: 2,
                borderColor: s.accent,
                backgroundColor: s.t.onAccent,
                position: 'absolute',
                top: 0,
              }}
            />
          </View>
        </View>
        {button(1)}
      </View>
    </View>
  );
}
