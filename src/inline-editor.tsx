import { useLayoutEffect, useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { Action, useModel } from './control';
import { NeuButton } from './button';
import { row } from './styles';
import { useField, FieldMessage, type NeuTextControlProps } from './text-field';
export interface NeuInlineEditorProps extends NeuTextControlProps {
  editing?: boolean;
  defaultEditing?: boolean;
  onEditingChange?: (v: boolean) => void;
  placeholder?: string;
  saveLabel?: string;
  cancelLabel?: string;
  onSaved?: (v: string) => void;
  onCancelled?: () => void;
}
export function NeuInlineEditor(props: NeuInlineEditorProps) {
  const f = useField(props),
    s = f.s;
  const [editing, change] = useModel(
    props.editing,
    props.defaultEditing ?? false,
    props.onEditingChange,
  );
  const [draft, setDraft] = useState(f.value);
  useLayoutEffect(() => {
    if (editing) setDraft(f.value);
  }, [editing, f.value]);
  const blocked = f.off || !!(props.required && !draft.trim());
  function save() {
    if (!editing || blocked) return;
    f.accept(draft);
    change(false);
    props.onSaved?.(draft);
  }
  function cancel() {
    change(false);
    setDraft(f.value);
    props.onCancelled?.();
  }
  const display = f.value || (props.placeholder ?? 'Tap to edit');
  return (
    <View style={{ gap: 12 }}>
      {editing ? (
        <>
          <Text style={s.label} nativeID={f.id}>
            {props.label}
          </Text>
          <TextInput
            {...f.input}
            style={s.control}
            value={draft}
            onChangeText={setDraft}
            onSubmitEditing={save}
          />
          <View style={{ ...row, gap: 10 }}>
            <NeuButton
              label={props.saveLabel ?? 'Save'}
              size="sm"
              disabled={blocked}
              onPressed={save}
            />
            <NeuButton
              label={props.cancelLabel ?? 'Cancel'}
              size="sm"
              variant="text"
              onPressed={cancel}
            />
          </View>
        </>
      ) : (
        <Action
          style={s.control}
          accessibilityRole="button"
          accessibilityLabel={props.label}
          accessibilityHint={f.input.accessibilityHint}
          accessibilityValue={{ text: display }}
          disabled={f.off}
          onPress={() => change(true)}
        >
          <Text style={s.label}>{display}</Text>
        </Action>
      )}
      <FieldMessage field={f} props={props} />
    </View>
  );
}
