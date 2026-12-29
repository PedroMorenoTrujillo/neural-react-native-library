import type { ReactNode } from 'react';
import { Text, View } from 'react-native';
import { Collapse } from './collapse';
import { Action, useModel } from './control';
import { row, useMobile } from './styles';

export interface NeuPanelProps {
  title: string;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (value: boolean) => void;
  collapsible?: boolean;
  header?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
}
export function NeuPanel({
  title,
  collapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  collapsible = true,
  header,
  footer,
  children,
}: NeuPanelProps) {
  const [closed, setClosed] = useModel(collapsed, defaultCollapsed, onCollapsedChange);
  const s = useMobile();
  return (
    <View style={[s.surface, s.outline, { gap: 0 }]}>
      <Action
        style={{ ...row, gap: 10 }}
        accessibilityRole={collapsible ? 'button' : 'header'}
        accessibilityLabel={title}
        accessibilityState={{ expanded: !closed }}
        disabled={!collapsible}
        onPress={() => setClosed(!closed)}
      >
        <View style={{ flex: 1, minWidth: 0 }}>
          {header ?? <Text style={s.title}>{title}</Text>}
        </View>
        {collapsible && <Text style={s.label}>{closed ? '+' : '−'}</Text>}
      </Action>
      <Collapse open={!closed}>
        <View style={{ paddingTop: 12, gap: 12 }}>
          {children}
          {footer}
        </View>
      </Collapse>
    </View>
  );
}
