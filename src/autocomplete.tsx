import { useState, useLayoutEffect } from 'react';
import { View, TextInput, Text } from 'react-native';
import { type NeuOption } from './foundation';
import { useField, FieldMessage, type NeuTextControlProps } from './text-field';
import { NeuListbox } from './listbox';
import { uniqueOptions } from './options';
export interface NeuAutocompleteProps extends NeuTextControlProps {
  options?: readonly NeuOption[];
  emptyLabel?: string;
  minLength?: number;
}
export function NeuAutocomplete(props: NeuAutocompleteProps) {
  const { options = [], emptyLabel = 'No matches', minLength = 1, label } = props;
  const f = useField(props),
    s = f.s;
  const [draft, setDraft] = useState<string | null>(null);
  useLayoutEffect(() => {
    if (f.value) setDraft(null);
  }, [f.value, draft]);
  const searching = !f.value && draft !== null;
  const query = searching ? draft : (options.find((o) => o.id === f.value)?.label ?? '');
  const q = query.trim().toLocaleLowerCase();
  const results = searching && q.length >= minLength;
  function search(text: string) {
    if (f.off) return;
    setDraft(text.trim().length || minLength === 0 ? text : null);
    f.set('');
  }
  function choose(id: string) {
    if (!f.off && options.some((o) => o.id === id && !o.disabled)) {
      f.accept(id);
      setDraft(null);
    }
  }
  return (
    <View style={{ gap: 12 }}>
      <Text style={s.label}>{label}</Text>
      <TextInput
        {...f.input}
        accessibilityLabelledBy={undefined}
        style={s.control}
        value={query}
        onChangeText={search}
        onBlur={props.onTouch}
      />
      {results && (
        <NeuListbox
          label={label}
          options={uniqueOptions(options).filter((o) => o.label.toLocaleLowerCase().includes(q))}
          value={f.value ? [f.value] : []}
          disabled={props.disabled}
          readonly={props.readonly}
          emptyLabel={emptyLabel}
          onSelected={choose}
        />
      )}
      <FieldMessage field={f} props={props} />
    </View>
  );
}
