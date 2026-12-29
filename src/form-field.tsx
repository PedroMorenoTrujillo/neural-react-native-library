import { useId, type ReactNode } from 'react';
import { View, Text } from 'react-native';
import { useMobile } from './styles';
export interface NeuFormFieldProps {
  label: string;
  labelId?: string;
  required?: boolean;
  invalid?: boolean;
  error?: string;
  hint?: string;
  children?: ReactNode | ((labelId: string) => ReactNode);
}
export function NeuFormField({
  label,
  labelId,
  required,
  invalid,
  error,
  hint,
  children,
}: NeuFormFieldProps) {
  const fallback = useId(),
    id = labelId ?? 'neu-control-label-' + fallback;
  const s = useMobile();
  return (
    <View style={{ gap: s.t.spacing * 0.375 }}>
      <Text nativeID={id} style={[s.label, s.small, { fontWeight: '500' }]}>
        {label}
        {required ? ' *' : ''}
      </Text>
      {typeof children === 'function' ? children(id) : children}
      {invalid && error ? (
        <Text accessibilityRole="alert" style={[s.caption, { color: s.dangerInk }]}>
          {error}
        </Text>
      ) : hint ? (
        <Text style={[s.muted, s.caption]}>{hint}</Text>
      ) : null}
    </View>
  );
}
