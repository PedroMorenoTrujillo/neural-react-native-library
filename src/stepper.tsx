import type { ReactNode } from 'react';
import { Text, View } from 'react-native';
import { Action, useModel } from './control';
import { NEU_CHECK_ICON, type NeuOption } from './foundation';
import { NeuButton } from './button';
import { Icon } from './icon';
import { center, row, useMobile } from './styles';
import { clamp } from './numeric';
export interface NeuStepperProps {
  steps?: readonly NeuOption[];
  activeStep?: number;
  defaultActiveStep?: number;
  onActiveStepChange?: (index: number) => void;
  linear?: boolean;
  completed?: readonly string[];
  disabled?: boolean;
  previousLabel?: string;
  nextLabel?: string;
  finishLabel?: string;
  onFinished?: () => void;
  children?: ReactNode;
}
export function NeuStepper({
  steps = [],
  activeStep,
  defaultActiveStep = 0,
  onActiveStepChange,
  linear = false,
  completed = [],
  disabled = false,
  previousLabel = 'Previous',
  nextLabel = 'Next',
  finishLabel = 'Finish',
  onFinished,
  children,
}: NeuStepperProps) {
  const s = useMobile(),
    [active, set] = useModel(activeStep, defaultActiveStep, onActiveStepChange);
  const current = Math.floor(clamp(active, 0, Math.max(0, steps.length - 1)));
  const done = new Set(completed);
  const firstPending = steps.findIndex((x) => !done.has(x.id));
  function canGo(i: number) {
    return (
      !disabled &&
      i >= 0 &&
      i < steps.length &&
      !steps[i]?.disabled &&
      (!linear || i <= current || firstPending < 0 || i <= firstPending)
    );
  }
  const last = current === steps.length - 1;
  const advance =
    !disabled &&
    steps.length > 0 &&
    (!linear || done.has(steps[current]!.id)) &&
    (last || canGo(current + 1));
  function go(i: number) {
    if (canGo(i)) set(i);
  }
  return (
    <View style={{ gap: 12 }}>
      <View style={{ flexDirection: 'row', alignItems: 'stretch' }}>
        {steps.map((step, i) => {
          const complete = done.has(step.id),
            selected = current === i;
          return (
            <View key={step.id} style={{ flex: 1, minWidth: 0, position: 'relative' }}>
              {i < steps.length - 1 && (
                <View
                  style={{
                    position: 'absolute',
                    top: 23,
                    left: '50%',
                    width: '100%',
                    height: 2,
                    backgroundColor: complete ? s.accent : (s.theme?.border ?? '#c6cede'),
                  }}
                />
              )}
              <Action
                style={{ minHeight: 80, padding: 8, gap: 8, alignItems: 'center' }}
                accessibilityRole="button"
                accessibilityLabel={step.label}
                accessibilityState={{ selected }}
                disabled={!canGo(i)}
                onPress={() => go(i)}
              >
                <View
                  style={{
                    ...center,
                    width: 32,
                    height: 32,
                    borderRadius: 16,
                    borderWidth: 2,
                    borderColor: selected || complete ? s.accent : s.outline.borderColor,
                    backgroundColor: selected || complete ? s.accent : s.t.surface,
                  }}
                >
                  {complete ? (
                    <Icon svg={NEU_CHECK_ICON} size={18} color={s.t.onAccent} />
                  ) : (
                    <Text style={selected ? { fontSize: 16, color: s.t.onAccent } : s.muted}>
                      {i + 1}
                    </Text>
                  )}
                </View>
                <Text
                  style={{
                    fontSize: 13,
                    color: selected ? s.t.text : s.t.muted,
                    textAlign: 'center',
                    fontWeight: selected ? '600' : undefined,
                  }}
                >
                  {step.label}
                </Text>
              </Action>
            </View>
          );
        })}
      </View>
      {children}
      <View style={{ ...row, gap: 10 }}>
        <NeuButton
          label={previousLabel}
          variant="outline"
          disabled={disabled || current <= 0}
          onPressed={() => go(current - 1)}
        />
        <NeuButton
          label={last ? finishLabel : nextLabel}
          disabled={!advance}
          onPressed={() => {
            if (advance) {
              if (last) onFinished?.();
              else go(current + 1);
            }
          }}
        />
      </View>
    </View>
  );
}
