import { Text, TextInput, View } from 'react-native';
import { NeuIconButton } from './icon-button';
import { useModel } from './control';
import { useField, FieldMessage, type NeuTextControlProps } from './text-field';
const svg = (path: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
const NEU_EYE = svg(
  '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12ZM9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0z"/>',
);
const NEU_EYE_OFF = svg(
  '<path d="m3 3 18 18M10.6 5.1A11.7 11.7 0 0 1 12 5c6.5 0 10 7 10 7a19 19 0 0 1-3.3 4.3M6.2 6.2A20 20 0 0 0 2 12s3.5 7 10 7a12 12 0 0 0 5.8-1.8M10 10a3 3 0 0 0 4 4"/>',
);
export interface NeuPasswordProps extends NeuTextControlProps {
  revealed?: boolean;
  defaultRevealed?: boolean;
  onRevealedChange?: (v: boolean) => void;
  showLabel?: string;
  hideLabel?: string;
}
export function NeuPassword(props: NeuPasswordProps) {
  const f = useField(props),
    s = f.s;
  const [revealed, reveal] = useModel(
    props.revealed,
    props.defaultRevealed ?? false,
    props.onRevealedChange,
  );
  return (
    <View style={{ gap: 12 }}>
      <Text nativeID={f.id} style={s.label}>
        {props.label}
      </Text>
      <View style={{ position: 'relative', minWidth: 0 }}>
        <TextInput
          {...f.input}
          style={{ ...s.control, minHeight: 56, paddingRight: 60 }}
          value={f.value}
          secureTextEntry={!revealed}
          textContentType="password"
          autoComplete="current-password"
          autoCorrect={false}
          autoCapitalize="none"
          onChangeText={f.accept}
          onBlur={props.onTouch}
        />
        <View style={{ position: 'absolute', right: 4, top: 4 }}>
          <NeuIconButton
            label={
              revealed ? (props.hideLabel ?? 'Hide password') : (props.showLabel ?? 'Show password')
            }
            svg={revealed ? NEU_EYE_OFF : NEU_EYE}
            variant="text"
            tone="neutral"
            disabled={props.disabled}
            onPressed={() => {
              if (!props.disabled) reveal(!revealed);
            }}
          />
        </View>
      </View>
      <FieldMessage field={f} props={props} />
    </View>
  );
}
