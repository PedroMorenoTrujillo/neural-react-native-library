import { webGroup } from './control';
import { useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import { useModel } from './control';
import { type NeuOption } from './foundation';
import { useFieldStyles } from './text-field';
import { uniqueOptions } from './options';
import { NeuChip } from './chip';
import { NeuButton } from './button';
import { Icon } from './icon';
import { row } from './styles';
const searchIcon =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.5a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0zM0 0m16 16 4 4"/></svg>';
export interface NeuFilterBarProps {
  label?: string;
  options?: readonly NeuOption[];
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (v: readonly string[]) => void;
  query?: string;
  defaultQuery?: string;
  onQueryChange?: (q: string) => void;
  disabled?: boolean;
  searchLabel?: string;
  clearLabel?: string;
}
export function NeuFilterBar({
  label = 'Filters',
  options = [],
  value,
  defaultValue = [],
  onValueChange,
  query,
  defaultQuery = '',
  onQueryChange,
  disabled = false,
  searchLabel = 'Search',
  clearLabel = 'Clear filters',
}: NeuFilterBarProps) {
  const [ids, set] = useModel(value, defaultValue, onValueChange),
    [q, search] = useModel(query, defaultQuery, onQueryChange),
    [focused, focus] = useState(false),
    s = useFieldStyles();
  const filters = uniqueOptions(options);
  function toggle(id: string, selected: boolean) {
    if (disabled || !filters.some((x) => x.id === id && !x.disabled)) return;
    const next = new Set(ids);
    if (selected) next.add(id);
    else next.delete(id);
    set([...next]);
  }
  return (
    <View style={{ gap: 8 }}>
      <View
        style={{
          ...row,
          ...s.control,
          gap: 10,
          opacity: disabled ? 0.45 : 1,
          ...(focused ? { borderColor: s.accent, borderWidth: 2, padding: 11 } : {}),
        }}
      >
        <Icon svg={searchIcon} size={20} color={s.t.muted} />
        <TextInput
          style={{ flex: 1, minWidth: 0, minHeight: 24, padding: 0, color: s.t.text, fontSize: 16 }}
          accessibilityLabel={searchLabel}
          placeholder={searchLabel}
          placeholderTextColor={s.t.muted}
          autoCapitalize="none"
          autoCorrect={false}
          onFocus={() => focus(true)}
          onBlur={() => focus(false)}
          aria-disabled={disabled || undefined}
          editable={!disabled}
          accessibilityState={{ disabled }}
          value={q}
          onChangeText={(v) => {
            if (!disabled) search(v);
          }}
        />
      </View>
      <View style={{ ...row, justifyContent: 'space-between', gap: 12 }}>
        <Text style={{ ...s.label, flex: 1, fontSize: 14, lineHeight: 20, fontWeight: '600' }}>
          {label}
        </Text>
        <NeuButton
          label={clearLabel}
          size="sm"
          variant="text"
          disabled={disabled || !(q.length || ids.length)}
          onPressed={() => {
            if (!disabled) {
              set([]);
              search('');
            }
          }}
        />
      </View>
      <View style={{ ...row, flexWrap: 'wrap', gap: 8 }} {...webGroup} accessibilityLabel={label}>
        {filters.map((o) => (
          <NeuChip
            key={o.id}
            label={o.label}
            selected={ids.includes(o.id)}
            disabled={disabled || !!o.disabled}
            onSelectedChange={(v) => toggle(o.id, v)}
          />
        ))}
      </View>
    </View>
  );
}
