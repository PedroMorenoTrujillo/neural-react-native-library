import { Text, TextInput, View } from 'react-native';
import { useField, FieldMessage, type NeuTextControlProps } from './text-field';
export function formatMask(value: string, mask: string): { raw: string; display: string } {
  const rest = Array.from(value);
  let raw = '',
    display = '';
  for (const token of mask) {
    const pattern =
      token === '#' ? /[0-9]/ : token === 'A' ? /[a-zA-Z]/ : token === '*' ? /[a-zA-Z0-9]/ : null;
    if (!pattern) {
      if (rest[0] === token) rest.shift();
      if (rest.length) display += token;
      continue;
    }
    let char = rest.shift();
    while (char !== undefined && !pattern.test(char)) char = rest.shift();
    if (char === undefined) break;
    raw += char;
    display += char;
  }
  return { raw, display };
}

export interface NeuInputMaskProps extends NeuTextControlProps {
  mask: string;
  keyboardType?: 'default' | 'numeric' | 'phone-pad';
}
export function NeuInputMask(props: NeuInputMaskProps) {
  const f = useField(props),
    s = f.s;
  return (
    <View style={{ gap: 12 }}>
      <Text nativeID={f.id} style={s.label}>
        {props.label}
      </Text>
      <TextInput
        {...f.input}
        style={s.control}
        value={formatMask(f.value, props.mask).display}
        placeholder={props.mask.replace(/[#A*]/g, '_')}
        placeholderTextColor={s.t.muted}
        keyboardType={props.keyboardType ?? 'default'}
        onChangeText={(v) => f.accept(formatMask(v, props.mask).raw)}
        onBlur={props.onTouch}
      />
      <FieldMessage field={f} props={props} always />
    </View>
  );
}
