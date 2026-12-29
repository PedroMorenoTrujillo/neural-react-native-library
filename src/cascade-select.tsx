import { useState } from 'react';
import { View, Text } from 'react-native';
import { Action } from './control';
import { row, center } from './styles';
import { Icon } from './icon';
import { NEU_CHEVRON_LEFT, NEU_CHEVRON_RIGHT } from './tree-icons';
import { NEU_CHECK_ICON } from './foundation';
import { ChoiceField, useChoice, type ChoiceProps } from './choice-field';
import { findTreeNode, type NeuTreeNode } from './tree';
export interface NeuCascadeSelectProps extends ChoiceProps {
  nodes?: readonly NeuTreeNode[];
  backLabel?: string;
  rootLabel?: string;
}
export function NeuCascadeSelect(props: NeuCascadeSelectProps) {
  const {
    nodes = [],
    backLabel = 'Back',
    placeholder = 'Choose item',
    rootLabel = 'All categories',
  } = props;
  const field = useChoice(props),
    { off, value, s } = field,
    [path, setPath] = useState<readonly string[]>([]);
  const label = (id: string) => findTreeNode(nodes, id)?.node.label ?? '';
  let level = nodes;
  for (const id of path) {
    const next = level.find((n) => n.id === id && !n.disabled);
    if (!next?.children) {
      level = nodes;
      break;
    }
    level = next.children;
  }
  function choose(id: string) {
    const n = level.find((x) => x.id === id && !x.disabled);
    if (!n || off) return;
    if (n.children?.length) setPath((p) => [...p, id]);
    else {
      field.accept(id);
      field.close();
    }
  }
  return (
    <ChoiceField choice={field} placeholder={placeholder} selectedLabel={label(value)}>
      <View style={{ gap: 12 }}>
        <View style={{ ...row, gap: 4, minHeight: 48 }}>
          {path.length > 0 && (
            <Action
              style={{ minWidth: 48, minHeight: 48, ...center, borderRadius: 8 }}
              accessibilityRole="button"
              accessibilityLabel={backLabel}
              disabled={off}
              onPress={() => {
                if (!off) setPath((p) => p.slice(0, -1));
              }}
            >
              <Icon svg={NEU_CHEVRON_LEFT} size={20} color={s.t.text} />
            </Action>
          )}
          <Text style={{ ...s.title, flex: 1 }} accessibilityRole="header">
            {path.map(label).join(' / ') || rootLabel}
          </Text>
        </View>
        {level.map((node) => {
          const branch = !!node.children?.length,
            selected = value === node.id,
            disabled = off || !!node.disabled,
            opacity = disabled ? 0.45 : 1;
          return (
            <Action
              key={node.id}
              style={{
                ...row,
                gap: 10,
                minHeight: 52,
                padding: 12,
                borderRadius: 8,
                backgroundColor: selected ? s.tonal : undefined,
              }}
              accessibilityRole={branch ? 'button' : 'radio'}
              accessibilityLabel={node.label}
              accessibilityState={{ checked: selected }}
              disabled={disabled}
              onPress={() => choose(node.id)}
            >
              <View style={{ flex: 1, gap: 12, opacity }}>
                <Text style={{ ...s.body, fontWeight: '500' }}>{node.label}</Text>
                {!!node.description && (
                  <Text style={{ ...s.muted, ...s.caption }}>{node.description}</Text>
                )}
              </View>
              {branch || selected ? (
                <Icon
                  svg={branch ? NEU_CHEVRON_RIGHT : NEU_CHECK_ICON}
                  size={20}
                  color={branch ? s.t.muted : s.accent}
                  opacity={opacity}
                />
              ) : null}
            </Action>
          );
        })}
      </View>
    </ChoiceField>
  );
}
