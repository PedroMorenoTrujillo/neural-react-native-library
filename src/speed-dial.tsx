import { Animated, View, Text } from 'react-native';
import { Action } from './control';
import { row, center, useMobile } from './styles';
import { Icon } from './icon';
import { type NeuOption } from './foundation';
import { usePresence } from './collapse';
import { useOpen, accessibility, interpolate, type OpenProps } from './presentation';
export interface NeuSpeedDialAction extends NeuOption {
  readonly svg?: string;
}
export interface NeuSpeedDialProps extends OpenProps {
  label?: string;
  actions?: readonly NeuSpeedDialAction[];
  disabled?: boolean;
  onActivated?: (id: string) => void;
}
export function NeuSpeedDial(props: NeuSpeedDialProps) {
  const { label = 'Quick actions', disabled = false, actions = [], onActivated } = props,
    [open, set] = useOpen(props),
    s = useMobile(),
    { progress } = usePresence(open, true);
  const line = {
    position: 'absolute',
    left: 1,
    top: 11,
    width: 22,
    height: 2,
    borderRadius: 1,
    backgroundColor: s.theme?.onAccent ?? '#ffffff',
  } as const;
  return (
    <View style={{ position: 'relative', minHeight: 56, alignItems: 'flex-end' }}>
      <Animated.View
        style={{
          position: 'absolute',
          right: 0,
          bottom: 72,
          alignItems: 'flex-end',
          gap: 12,
          opacity: progress,
          transform: [{ translateY: interpolate(progress, 8) }],
        }}
        {...accessibility(open)}
      >
        {actions.map((item) => {
          const off = disabled || !!item.disabled,
            opacity = off ? 0.45 : 1;
          return (
            <Action
              key={item.id}
              style={{ ...row, gap: 12, minHeight: 48 }}
              accessibilityRole="button"
              accessibilityLabel={item.label}
              disabled={!open || off}
              focusable={open && !off}
              onPress={() => {
                if (open && !off) {
                  set(false);
                  onActivated?.(item.id);
                }
              }}
            >
              <Text
                style={{
                  flexShrink: 1,
                  fontSize: 14,
                  color: s.t.text,
                  backgroundColor: s.t.surface,
                  paddingVertical: 7,
                  paddingHorizontal: 11,
                  borderWidth: 1,
                  borderColor: s.t.muted,
                  borderRadius: 8,
                  opacity,
                }}
              >
                {item.label}
              </Text>
              <View
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 24,
                  borderWidth: 1,
                  borderColor: s.t.muted,
                  ...center,
                  backgroundColor: s.tonal,
                  opacity,
                }}
                accessible={false}
              >
                {item.svg ? (
                  <Icon svg={item.svg} size={22} color={s.t.accent} />
                ) : (
                  <Text style={{ fontSize: 20, color: s.accent }}>{item.label.slice(0, 1)}</Text>
                )}
              </View>
            </Action>
          );
        })}
      </Animated.View>
      <Action
        style={{ width: 56, height: 56, borderRadius: 28, ...center, backgroundColor: s.accent }}
        accessibilityRole="button"
        accessibilityLabel={label}
        disabled={disabled}
        accessibilityState={{ expanded: open }}
        onPress={() => {
          if (!disabled) set(!open);
        }}
      >
        <Animated.View
          style={{
            width: 24,
            height: 24,
            opacity: disabled ? 0.45 : 1,
            transform: [
              {
                rotate: progress.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0deg', '45deg'],
                }),
              },
            ],
          }}
          pointerEvents="none"
          accessible={false}
        >
          <View style={line} />
          <View style={{ ...line, transform: [{ rotate: '90deg' }] }} />
        </Animated.View>
      </Action>
    </View>
  );
}
