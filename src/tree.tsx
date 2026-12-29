import { webGroup } from './control';
import { useMemo } from 'react';
import { View, Text } from 'react-native';
import { Action, useModel } from './control';
import { row, center, useMobile } from './styles';
import { NEU_CHECK_ICON, neuTonePalette, type NeuOption } from './foundation';
import { NEU_FOLDER, NEU_FILE, NEU_CHEVRON_DOWN, NEU_CHEVRON_RIGHT } from './tree-icons';
import { Icon } from './icon';
export interface NeuTreeNode extends NeuOption {
  readonly children?: readonly NeuTreeNode[];
}
export interface NeuTreeRow {
  readonly node: NeuTreeNode;
  readonly depth: number;
  readonly disabled: boolean;
  readonly branch: boolean;
}
export function visibleTree(
  nodes: readonly NeuTreeNode[],
  expanded: readonly string[],
): readonly NeuTreeRow[] {
  const expandedIds = new Set(expanded);
  return Array.from(walkTree(nodes, (node) => expandedIds.has(node.id)));
}
export function findTreeNode(
  nodes: readonly NeuTreeNode[],
  id: string,
): { node: NeuTreeNode; disabled: boolean } | null {
  for (const row of walkTree(nodes, () => true)) {
    if (row.node.id === id) return { node: row.node, disabled: row.disabled };
  }
  return null;
}

function* walkTree(
  nodes: readonly NeuTreeNode[],
  descend: (node: NeuTreeNode) => boolean,
): Generator<NeuTreeRow> {
  const seen = new Set<string>();
  const stack = [{ nodes, index: 0, depth: 0, disabled: false }];
  while (stack.length) {
    const frame = stack[stack.length - 1]!;
    if (frame.index === frame.nodes.length) {
      stack.pop();
      continue;
    }
    const node = frame.nodes[frame.index++]!;
    if (seen.has(node.id)) continue;
    seen.add(node.id);
    const disabled = frame.disabled || !!node.disabled;
    const children = node.children;
    const branch = !!children?.length;
    yield { node, depth: frame.depth, disabled, branch };
    if (children?.length && descend(node)) {
      stack.push({
        nodes: children,
        index: 0,
        depth: frame.depth + 1,
        disabled,
      });
    }
  }
}
export interface NeuTreeProps {
  label?: string;
  nodes?: readonly NeuTreeNode[];
  expanded?: readonly string[];
  defaultExpanded?: readonly string[];
  onExpandedChange?: (ids: readonly string[]) => void;
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  disabled?: boolean;
  readonly?: boolean;
  leafOnly?: boolean;
  expandLabel?: string;
  emptyLabel?: string;
  onSelected?: (id: string) => void;
  onTouch?: () => void;
}
export function NeuTree({
  label = 'Tree',
  nodes = [],
  expanded,
  defaultExpanded = [],
  onExpandedChange,
  value,
  defaultValue = '',
  onValueChange,
  disabled = false,
  readonly = false,
  leafOnly = false,
  expandLabel = 'Expand',
  emptyLabel = 'No items',
  onSelected,
  onTouch,
}: NeuTreeProps) {
  const s = useMobile(),
    [ids, expand] = useModel(expanded, defaultExpanded, onExpandedChange),
    [active, set] = useModel(value, defaultValue, onValueChange);
  const visible = useMemo(() => visibleTree(nodes, ids), [nodes, ids]);
  const opened = new Set(ids),
    ink = s.theme ? neuTonePalette(s.t, 'brand').ink : s.accent;
  function toggle(id: string) {
    const found = findTreeNode(nodes, id);
    if (!disabled && found && !found.disabled && found.node.children?.length)
      expand(opened.has(id) ? ids.filter((x) => x !== id) : [...ids, id]);
  }
  function choose(id: string) {
    const found = findTreeNode(nodes, id);
    if (
      disabled ||
      readonly ||
      !found ||
      found.disabled ||
      (leafOnly && found.node.children?.length)
    )
      return;
    set(id);
    onSelected?.(id);
    onTouch?.();
  }
  return (
    <View {...webGroup} accessibilityLabel={label}>
      {visible.length ? (
        visible.map(({ node, depth, branch, disabled: blocked }) => {
          const off = disabled || blocked,
            selected = active === node.id,
            open = opened.has(node.id);
          return (
            <View
              key={node.id}
              style={{
                ...row,
                minHeight: 52,
                gap: 0,
                paddingLeft: depth * 16,
                opacity: off ? 0.45 : 1,
              }}
            >
              {branch ? (
                <Action
                  style={{ ...center, width: 32, minHeight: 48 }}
                  accessibilityRole="button"
                  accessibilityLabel={node.label + ' ' + expandLabel}
                  accessibilityState={{ expanded: open }}
                  disabled={off}
                  onPress={() => toggle(node.id)}
                >
                  <Icon
                    svg={open ? NEU_CHEVRON_DOWN : NEU_CHEVRON_RIGHT}
                    size={18}
                    color={s.t.muted}
                  />
                </Action>
              ) : (
                <View style={{ width: 32 }} />
              )}
              <Action
                style={{
                  ...row,
                  flex: 1,
                  minHeight: 48,
                  padding: 8,
                  borderRadius: 8,
                  gap: 8,
                  backgroundColor: selected ? s.tonal : undefined,
                }}
                accessibilityRole="radio"
                accessibilityLabel={node.label}
                accessibilityState={{ checked: selected }}
                disabled={off || readonly || (leafOnly && branch)}
                onPress={() => choose(node.id)}
              >
                <Icon svg={branch ? NEU_FOLDER : NEU_FILE} size={20} color={s.t.muted} />
                <View style={{ flex: 1, gap: 4 }}>
                  <Text
                    style={
                      selected || branch
                        ? { fontSize: 16, fontWeight: '600', color: selected ? ink : s.t.text }
                        : s.label
                    }
                  >
                    {node.label}
                  </Text>
                  {!!node.description && <Text style={s.muted}>{node.description}</Text>}
                </View>
                {selected && <Icon svg={NEU_CHECK_ICON} size={18} color={s.accent} />}
              </Action>
            </View>
          );
        })
      ) : (
        <Text style={s.muted}>{emptyLabel}</Text>
      )}
    </View>
  );
}
