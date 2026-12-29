import { webGroup } from './control';
import type { ReactNode } from 'react';
import { View, Text } from 'react-native';
import { Action, useModel } from './control';
import { type NeuOption, neuTonePalette } from './foundation';
import { useMobile, row } from './styles';
import { uniqueOptions } from './options';
export interface NeuListboxItemContext {
  item: NeuOption;
  index: number;
  selected: boolean;
  disabled: boolean;
}
export interface NeuListboxProps {
  label: string;
  options?: readonly NeuOption[];
  appearance?: 'cards' | 'plain';
  itemTemplate?: (context: NeuListboxItemContext) => ReactNode;
  children?: (context: NeuListboxItemContext) => ReactNode;
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (ids: readonly string[]) => void;
  multiple?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  emptyLabel?: string;
  onSelected?: (id: string) => void;
  onTouch?: () => void;
}
export function NeuListbox({
  label,
  options = [],
  appearance = 'cards',
  itemTemplate,
  children,
  value,
  defaultValue = [],
  onValueChange,
  multiple = false,
  disabled = false,
  readonly = false,
  emptyLabel = 'No options',
  onSelected,
  onTouch,
}: NeuListboxProps) {
  const s = useMobile(),
    plain = appearance === 'plain',
    template = itemTemplate ?? children;
  const [ids, set] = useModel(value, defaultValue, onValueChange);
  const choices = uniqueOptions(options);
  const selectedText = {
    fontSize: 16,
    color: plain ? (s.theme ? neuTonePalette(s.t, 'brand').ink : s.accent) : s.t.onAccent,
  };
  return (
    <View
      style={{ gap: plain ? 6 : 12 }}
      accessibilityRole={multiple ? undefined : 'radiogroup'}
      {...(multiple && webGroup)}
      accessibilityLabel={label}
    >
      {choices.length ? (
        choices.map((item, index) => {
          const selected = ids.includes(item.id),
            off = disabled || readonly || !!item.disabled;
          const opacity = off ? 0.45 : 1;
          return (
            <Action
              key={item.id}
              accessibilityRole={multiple ? 'checkbox' : 'radio'}
              accessibilityLabel={item.label}
              accessibilityState={{ checked: selected }}
              disabled={off}
              style={{
                ...s.action,
                ...row,
                gap: 10,
                ...(plain
                  ? {
                      paddingVertical: 10,
                      paddingHorizontal: 12,
                      borderRadius: 8,
                      backgroundColor: selected ? (s.theme?.tonal ?? '#eff6ff') : 'transparent',
                    }
                  : selected
                    ? { backgroundColor: s.accent }
                    : {}),
              }}
              onPress={() => {
                if (off) return;
                set(
                  multiple
                    ? selected
                      ? ids.filter((x) => x !== item.id)
                      : [...ids, item.id]
                    : [item.id],
                );
                onSelected?.(item.id);
                onTouch?.();
              }}
            >
              <View
                style={{ flex: 1, gap: plain ? 4 : 12, minWidth: plain ? 0 : undefined, opacity }}
              >
                {template ? (
                  template({ item, index, selected, disabled: off })
                ) : (
                  <>
                    <Text
                      style={[
                        selected ? selectedText : s.label,
                        plain && {
                          ...s.body,
                          fontWeight: '500',
                          color: selected ? selectedText.color : s.t.text,
                        },
                      ]}
                    >
                      {item.label}
                    </Text>
                    {!!item.description && (
                      <Text
                        style={[
                          selected ? selectedText : s.muted,
                          plain && {
                            ...s.caption,
                            color: selected ? selectedText.color : s.t.muted,
                          },
                        ]}
                      >
                        {item.description}
                      </Text>
                    )}
                  </>
                )}
              </View>
              <Text style={[selected ? selectedText : s.label, { opacity }]}>
                {selected ? '✓' : ''}
              </Text>
            </Action>
          );
        })
      ) : (
        <Text style={s.muted}>{emptyLabel}</Text>
      )}
    </View>
  );
}
