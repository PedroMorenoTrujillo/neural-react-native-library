import { useMemo, useState, type ReactNode } from 'react';
import { View, Text, TextInput } from 'react-native';
import { useModel } from './control';
import { type ChoiceProps, ChoiceField, useChoice } from './choice-field';
import { uniqueOptions } from './options';
import { NeuListbox, type NeuListboxItemContext } from './listbox';
import type { NeuOption } from './foundation';
export type NeuSelectItemContext = NeuListboxItemContext;
export interface NeuSelectSelectedContext {
  options: readonly NeuOption[];
  value: string;
  values: readonly string[];
  placeholder: string;
}
export interface NeuSelectProps extends ChoiceProps {
  options?: readonly NeuOption[];
  multiple?: boolean;
  values?: readonly string[];
  defaultValues?: readonly string[];
  onValuesChange?: (values: readonly string[]) => void;
  searchable?: boolean;
  searchLabel?: string;
  searchPlaceholder?: string;
  emptyLabel?: string;
  itemTemplate?: (ctx: NeuSelectItemContext) => ReactNode;
  selectedTemplate?: (ctx: NeuSelectSelectedContext) => ReactNode;
  children?: (ctx: NeuSelectItemContext) => ReactNode;
}
const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
export function NeuSelect(props: NeuSelectProps) {
  const {
    options = [],
    multiple = false,
    values,
    defaultValues = [],
    onValuesChange,
    searchable = false,
    searchLabel = 'Search options',
    searchPlaceholder = 'Type to filter',
    placeholder = 'Choose',
    emptyLabel = 'No matching options',
    itemTemplate,
    selectedTemplate,
    children,
  } = props;
  const choice = useChoice(props),
    { value, s, off, accept, close } = choice,
    [ids, set] = useModel(values, defaultValues, onValuesChange),
    [query, edit] = useState('');
  const choices = useMemo(() => uniqueOptions(options), [options]);
  const selected = multiple ? ids : value ? [value] : [],
    resolved = choices.filter((o) => selected.includes(o.id)),
    label = resolved.map((o) => o.label).join(', ');
  const q = normalize(query.trim()),
    filtered = useMemo(
      () =>
        !searchable || !q
          ? choices
          : choices.filter((o) => normalize(o.label + ' ' + (o.description ?? '')).includes(q)),
      [searchable, q, choices],
    );
  function choose(id: string) {
    if (off || !options.some((x) => x.id === id && !x.disabled)) return;
    if (multiple) {
      set(ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]);
      props.onTouch?.();
    } else {
      accept(id);
      close();
    }
  }
  return (
    <ChoiceField
      choice={choice}
      placeholder={placeholder}
      selectedLabel={label}
      onOpen={() => edit('')}
      renderValue={() =>
        selectedTemplate ? (
          selectedTemplate({ options: resolved, value, values: selected, placeholder })
        ) : (
          <Text style={s.label}>{label || placeholder}</Text>
        )
      }
    >
      <View style={{ gap: 8 }}>
        {searchable && (
          <TextInput
            style={{ ...s.control, paddingHorizontal: 14, fontSize: s.t.fontSize }}
            value={query}
            onChangeText={(v) => {
              if (!off) edit(v);
            }}
            accessibilityLabel={searchLabel}
            placeholder={searchPlaceholder}
            placeholderTextColor={s.t.muted}
            aria-disabled={off || undefined}
            editable={!off}
            accessibilityState={{ disabled: off }}
          />
        )}
        <NeuListbox
          appearance="plain"
          label={props.label}
          options={filtered}
          itemTemplate={itemTemplate ?? children}
          value={selected}
          multiple={multiple}
          emptyLabel={emptyLabel}
          disabled={props.disabled}
          readonly={props.readonly}
          onSelected={choose}
        />
      </View>
    </ChoiceField>
  );
}
