import { TextField, type TextFieldProps } from './text-field';
export interface NeuInputProps extends TextFieldProps {
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
}
export function NeuInput(props: NeuInputProps) {
  return <TextField props={props} keyboardType={props.keyboardType ?? 'default'} />;
}
