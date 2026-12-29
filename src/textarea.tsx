import { TextField, type TextFieldProps } from './text-field';
export type NeuTextareaProps = TextFieldProps;
export function NeuTextarea(props: NeuTextareaProps) {
  return <TextField props={props} multiline />;
}
