import { useId } from 'react';
import { Text, TextInput, View, type TextInputProps } from 'react-native';
import { useMobile } from './styles';
import { useModel } from './control';

export interface NeuTextControlProps {
  label: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (text: string) => void;
  onTouch?: () => void;
  disabled?: boolean;
  readonly?: boolean;
  touched?: boolean;
  invalid?: boolean;
  required?: boolean;
  requiredLabel?: string;
  error?: string;
  hint?: string;
}
export interface TextFieldProps extends NeuTextControlProps {
  placeholder?: string;
  maxLength?: number;
}
export function useFieldStyles() {
  const s = useMobile();
  return {
    ...s,
    control: {
      minHeight: 48,
      padding: 12,
      fontSize: 16,
      color: s.t.text,
      borderWidth: 1,
      borderColor: s.t.border,
      borderRadius: (s.t.radius * 5) / 6,
      backgroundColor: s.t.surface,
    },
    error: { color: s.dangerInk, fontSize: 14 },
  };
}
export function useField(props: NeuTextControlProps) {
  const s = useFieldStyles();
  const [value, set] = useModel(props.value, props.defaultValue ?? '', props.onValueChange);
  const id = useId();
  const off = !!(props.disabled || props.readonly);
  const error = props.invalid && props.error;
  const hint =
    [props.required ? (props.requiredLabel ?? 'Required') : '', error || props.hint]
      .filter(Boolean)
      .join('. ') || undefined;
  const input = {
    accessibilityLabel: props.label,
    accessibilityLabelledBy: props.label ? id : undefined,
    accessibilityHint: hint,
    // Android also maps accessibilityState.disabled to setEnabled. Sending
    // false can reopen the keyboard on a readonly native EditText.
    accessibilityState: { disabled: off },
    'aria-disabled': off || undefined,
    'aria-invalid': props.invalid || undefined,
    'aria-required': props.required || undefined,
    'data-invalid': props.invalid ? '' : undefined,
    'data-touched': props.touched ? '' : undefined,
    editable: !off,
  };
  function accept(text: string) {
    if (off) return;
    set(text);
    props.onTouch?.();
  }
  return { s, input, off, value, set, accept, error, id };
}
export function FieldMessage({
  field,
  props,
  always = false,
}: {
  field: ReturnType<typeof useField>;
  props: NeuTextControlProps;
  always?: boolean;
}) {
  return field.error ? (
    <Text style={field.s.error} accessibilityRole="alert">
      {field.error}
    </Text>
  ) : props.hint || always ? (
    <Text style={field.s.muted}>{props.hint ?? ''}</Text>
  ) : null;
}
export function TextField({
  props,
  multiline = false,
  keyboardType,
}: {
  props: TextFieldProps;
  multiline?: boolean;
  keyboardType?: TextInputProps['keyboardType'];
}) {
  const { s, input, id, off, value, set, error } = useField(props);
  const max = props.maxLength;
  return (
    <View style={{ gap: multiline ? 8 : s.t.spacing * 0.375 }}>
      <Text
        nativeID={id}
        style={{ color: s.t.text, fontSize: s.t.fontSize * 0.875, fontWeight: '500' }}
      >
        {props.label}
      </Text>
      <TextInput
        {...input}
        value={value}
        onChangeText={(v) => {
          if (!off) set(v);
        }}
        onBlur={props.onTouch}
        placeholder={props.placeholder ?? ''}
        placeholderTextColor={s.t.muted}
        maxLength={
          max !== undefined && Number.isFinite(max) ? Math.max(0, Math.trunc(max)) : undefined
        }
        allowFontScaling
        keyboardType={keyboardType}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : undefined}
        numberOfLines={multiline ? 4 : undefined}
        style={{
          ...s.control,
          minHeight: multiline ? 112 : 48,
          paddingHorizontal: 14,
          fontSize: s.t.fontSize,
          borderColor: props.invalid ? s.t.danger : s.t.border,
          opacity: props.disabled ? 0.45 : 1,
        }}
      />
      {error ? (
        <Text accessibilityRole="alert" style={{ color: s.dangerInk, fontSize: 13 }}>
          {error}
        </Text>
      ) : props.hint ? (
        <Text style={{ color: s.t.muted, fontSize: 13 }}>{props.hint}</Text>
      ) : null}
    </View>
  );
}
