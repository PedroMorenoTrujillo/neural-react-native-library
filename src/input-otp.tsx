import type { ComponentRef } from 'react';
import { useLayoutEffect, useRef, useState } from 'react';
import { processColor, Animated, Easing, Text, TextInput, View } from 'react-native';
import { Action, useReducedMotion } from './control';
import { clamp } from './numbers';
import { center, hidden } from './styles';
import { FieldMessage, useField, type NeuTextControlProps } from './text-field';
export interface NeuInputOtpProps extends NeuTextControlProps {
  length?: number;
  onCompleted?: (value: string) => void;
}
const ease = Easing.bezier(0.25, 0.1, 0.25, 1);
const AnimatedAction = Animated.createAnimatedComponent(Action);
function useTransition(color: string, reduced: boolean) {
  const [current] = useState(() => new Animated.Color(color));
  const last = useRef(color);
  useLayoutEffect(() => {
    const value = processColor(color);
    if (reduced || typeof value !== 'number') {
      last.current = color;
      current.setValue(color);
      return;
    }
    if (last.current === color) return;
    last.current = color;
    const a = Animated.timing(current, {
      toValue: {
        r: (value >>> 16) & 255,
        g: (value >>> 8) & 255,
        b: value & 255,
        a: (value >>> 24) / 255,
      },
      duration: 150,
      easing: ease,
      useNativeDriver: true,
    });
    a.start();
    return () => a.stop();
  }, [current, color, reduced]);
  return current;
}
function Position({
  position,
  field,
  active,
  invalid,
  reduced,
  focus,
}: {
  position: number;
  field: ReturnType<typeof useField>;
  active: boolean;
  invalid: boolean;
  reduced: boolean;
  focus: (pos: number) => void;
}) {
  const { s, value, off } = field;
  const fill = useTransition(active ? s.tonal : s.t.surface, reduced);
  const border = useTransition(
    invalid ? (s.theme?.danger ?? '#b3261e') : active ? s.accent : s.t.border,
    reduced,
  );
  return (
    <AnimatedAction
      accessible={false}
      focusable={false}
      importantForAccessibility="no"
      disabled={off}
      testID={'otp-position-' + position}
      onPress={() => focus(position)}
      style={{
        ...center,
        flexGrow: 1,
        flexBasis: 0,
        minWidth: 0,
        maxWidth: 44,
        minHeight: 48,
        borderWidth: 1,
        borderRadius: 10,
        borderColor: border,
        backgroundColor: fill,
      }}
    >
      <Text
        accessible={false}
        importantForAccessibility="no"
        pointerEvents="none"
        style={{ color: s.t.text, fontSize: 20, fontWeight: '500' }}
      >
        {value[position] ?? ''}
      </Text>
    </AnimatedAction>
  );
}
export function NeuInputOtp(props: NeuInputOtpProps) {
  const field = useField(props),
    { s, value, off, accept, input } = field,
    digits = Math.floor(clamp(props.length ?? 6, 1, 12)),
    ref = useRef<ComponentRef<typeof TextInput>>(null),
    [focused, setFocused] = useState(false),
    [cursor, select] = useState(0),
    reduced = useReducedMotion();
  function focus(pos: number) {
    if (off) return;
    const start = Math.min(pos, value.length);
    select(start);
    ref.current?.focus();
    ref.current?.setSelection(start, Math.min(start + 1, value.length));
  }
  function edit(v: string) {
    if (off) return;
    const next = v.replace(/[^0-9]/g, '').slice(0, digits);
    accept(next);
    select(Math.min(next.length, digits - 1));
    if (next !== value && next.length === digits) props.onCompleted?.(next);
  }
  return (
    <View style={{ gap: 12 }}>
      <Text style={s.label}>{props.label}</Text>
      <View style={{ position: 'relative', gap: 6, opacity: props.disabled ? 0.5 : 1 }}>
        <TextInput
          {...input}
          accessibilityLabelledBy={undefined}
          ref={ref}
          value={value}
          onChangeText={edit}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            props.onTouch?.();
          }}
          onSelectionChange={(e) => select(Math.max(0, e.nativeEvent.selection.start))}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          autoComplete="one-time-code"
          autoCapitalize="none"
          autoCorrect={false}
          spellCheck={false}
          caretHidden
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: 1,
            height: 48,
            padding: 0,
            color: 'transparent',
            opacity: 0.01,
          }}
        />
        {Array.from({ length: Math.ceil(digits / 6) }, (_, i) => (
          <View key={i} {...hidden} style={{ flexDirection: 'row', gap: 6 }}>
            {Array.from({ length: Math.min(6, digits - i * 6) }, (_, j) => {
              const pos = i * 6 + j;
              return (
                <Position
                  key={pos}
                  position={pos}
                  field={field}
                  invalid={!!props.invalid}
                  active={focused && Math.min(cursor, digits - 1) === pos}
                  reduced={reduced}
                  focus={focus}
                />
              );
            })}
          </View>
        ))}
      </View>
      <FieldMessage field={field} props={props} />
    </View>
  );
}
