import { Fragment, useMemo } from 'react';
import { Animated, View, Text } from 'react-native';
import { Collapse, usePresence } from './collapse';
import { Action, useModel } from './control';
import type { NeuOption } from './foundation';
import { Icon } from './icon';
import { row, useMobile } from './styles';

const chevron =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
function Indicator({ open, color }: { open: boolean; color: string }) {
  const { progress } = usePresence(open, true);
  const rotate = useMemo(
    () => progress.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] }),
    [progress],
  );
  return (
    <Animated.View accessible={false} style={{ transform: [{ rotate }] }}>
      <Icon svg={chevron} size={18} color={color} />
    </Animated.View>
  );
}

export interface NeuAccordionProps {
  items?: readonly NeuOption[];
  expanded?: readonly string[];
  defaultExpanded?: readonly string[];
  onExpandedChange?: (ids: readonly string[]) => void;
  multiple?: boolean;
  disabled?: boolean;
}
export function NeuAccordion({
  items = [],
  expanded,
  defaultExpanded = [],
  onExpandedChange,
  multiple = false,
  disabled = false,
}: NeuAccordionProps) {
  const [ids, set] = useModel(expanded, defaultExpanded, onExpandedChange);
  const { t, surface, body, small } = useMobile();
  return (
    <View
      style={{
        gap: 0,
        backgroundColor: t.surface,
        borderRadius: surface.borderRadius,
        overflow: 'hidden',
      }}
    >
      {items.map((item, index) => {
        const open = ids.includes(item.id),
          off = disabled || !!item.disabled;
        return (
          <Fragment key={item.id}>
            {index > 0 && (
              <View
                style={{ height: 1, marginHorizontal: 16, backgroundColor: t.divider ?? '#e7ebf0' }}
              />
            )}
            <View style={{ backgroundColor: t.surface, opacity: off ? 0.45 : 1 }}>
              <Action
                style={{ ...row, gap: 12, minHeight: 52, padding: t.spacing }}
                accessibilityRole="button"
                accessibilityLabel={item.label}
                accessibilityState={{ expanded: open }}
                disabled={off}
                onPress={() =>
                  set(
                    open
                      ? ids.filter((id) => id !== item.id)
                      : multiple
                        ? [...ids, item.id]
                        : [item.id],
                  )
                }
              >
                <Text style={{ ...body, flex: 1, fontWeight: '500' }}>{item.label}</Text>
                <Indicator open={open} color={t.muted} />
              </Action>
              <Collapse open={open}>
                <View style={{ paddingHorizontal: t.spacing, paddingBottom: t.spacing }}>
                  <Text
                    style={{
                      flexShrink: 1,
                      fontSize: small.fontSize,
                      lineHeight: body.lineHeight,
                      color: t.muted,
                    }}
                  >
                    {item.description}
                  </Text>
                </View>
              </Collapse>
            </View>
          </Fragment>
        );
      })}
    </View>
  );
}
