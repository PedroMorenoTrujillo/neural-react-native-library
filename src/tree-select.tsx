import { useState } from 'react';
import { ChoiceField, useChoice, type ChoiceProps } from './choice-field';
import { findTreeNode, NeuTree, type NeuTreeNode } from './tree';
export interface NeuTreeSelectProps extends ChoiceProps {
  nodes?: readonly NeuTreeNode[];
  leafOnly?: boolean;
  expandLabel?: string;
  emptyLabel?: string;
}
export function NeuTreeSelect(props: NeuTreeSelectProps) {
  const {
    nodes = [],
    leafOnly = true,
    placeholder = 'Choose item',
    expandLabel = 'Expand',
    emptyLabel = 'No items',
  } = props;
  const field = useChoice(props),
    [expanded, expand] = useState<readonly string[]>([]);
  function choose(id: string) {
    const found = findTreeNode(nodes, id);
    if (field.off || !found || found.disabled || (leafOnly && found.node.children?.length)) return;
    field.accept(id);
    field.close();
  }
  return (
    <ChoiceField
      choice={field}
      placeholder={placeholder}
      selectedLabel={findTreeNode(nodes, field.value)?.node.label ?? ''}
    >
      <NeuTree
        label={props.label}
        nodes={nodes}
        value={field.value}
        expanded={expanded}
        leafOnly={leafOnly}
        expandLabel={expandLabel}
        emptyLabel={emptyLabel}
        disabled={props.disabled}
        readonly={props.readonly}
        onExpandedChange={expand}
        onSelected={choose}
      />
    </ChoiceField>
  );
}
