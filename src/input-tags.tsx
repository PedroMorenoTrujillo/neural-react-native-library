import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { NEU_PLUS_ICON } from './foundation';
import { NeuChip } from './chip';
import { NeuIconButton } from './icon-button';
import { useModel } from './control';
import { row } from './styles';
import { useFieldStyles } from './text-field';

export interface NeuInputTagsProps {
  label: string;
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (tags: readonly string[]) => void;
  disabled?: boolean;
  readonly?: boolean;
  max?: number;
  addLabel?: string;
  placeholder?: string;
  removeLabel?: string;
  duplicateLabel?: string;
  onTouch?: () => void;
}
export function NeuInputTags({
  label,
  value,
  defaultValue = [],
  onValueChange,
  disabled = false,
  readonly = false,
  max = 20,
  addLabel = 'Add',
  placeholder = '',
  removeLabel = 'Remove',
  duplicateLabel = 'Duplicate',
  onTouch,
}: NeuInputTagsProps) {
  const s = useFieldStyles(),
    [tags, set] = useModel(value, defaultValue, onValueChange),
    [draft, edit] = useState(''),
    [duplicate, warn] = useState('');
  const tag = draft.trim(),
    blocked = disabled || readonly || !tag || tags.length >= max;
  function add() {
    if (blocked) return;
    if (tags.includes(tag)) {
      warn(tag);
      return;
    }
    set([...tags, tag]);
    edit('');
    warn('');
    onTouch?.();
  }
  function remove(item: string) {
    if (disabled || readonly) return;
    if (duplicate === item) warn('');
    set(tags.filter((t) => t !== item));
    onTouch?.();
  }
  return (
    <View style={{ gap: 12 }}>
      <Text style={{ ...s.label, fontWeight: '500' }}>{label}</Text>
      {!readonly && (
        <View style={{ ...row, gap: 8 }}>
          <TextInput
            style={{ ...s.control, flex: 1, minWidth: 0 }}
            value={draft}
            onChangeText={(v) => {
              if (!disabled) {
                warn('');
                edit(v);
              }
            }}
            onSubmitEditing={add}
            accessibilityLabel={label}
            placeholder={placeholder}
            placeholderTextColor={s.t.muted}
            aria-disabled={disabled || undefined}
            editable={!disabled}
            accessibilityState={{ disabled }}
          />
          <NeuIconButton
            svg={NEU_PLUS_ICON}
            variant="tonal"
            label={addLabel}
            disabled={blocked}
            onPressed={add}
          />
        </View>
      )}
      {!!duplicate && tag === duplicate && tags.includes(tag) && (
        <Text style={s.error} accessibilityRole="alert">
          {duplicateLabel + ': ' + tag}
        </Text>
      )}
      {tags.length > 0 && (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {tags.map((item) => (
            <NeuChip
              key={item}
              label={item}
              selectable={false}
              removable={!readonly}
              disabled={disabled}
              removeLabel={removeLabel}
              onRemoved={() => remove(item)}
            />
          ))}
        </View>
      )}
    </View>
  );
}
