import { useEffect, useEffectEvent } from 'react';
import { Animated, View, Text } from 'react-native';
import { Action } from './control';
import { useMobile, row, center } from './styles';
import { Icon } from './icon';
import { NEU_CLOSE } from './tree-icons';
import { neuTonePalette, type NeuTone } from './foundation';
import { useOpen, accessibility, interpolate, type OpenProps } from './presentation';
import { usePresence } from './collapse';
export interface NeuToastProps extends OpenProps {
  message: string;
  duration?: number;
  closeLabel?: string;
  actionLabel?: string;
  tone?: NeuTone;
  onAction?: () => void;
  onDismissed?: () => void;
}
export function NeuToast(props: NeuToastProps) {
  const {
    message,
    duration = 0,
    closeLabel = 'Dismiss',
    actionLabel = '',
    tone = 'neutral',
    onAction,
    onDismissed,
  } = props;
  const s = useMobile(),
    [open, set] = useOpen(props),
    { visible, progress } = usePresence(open, true, true),
    { color, onColor } = neuTonePalette(s.t, tone);
  function dismiss() {
    if (open) {
      set(false);
      onDismissed?.();
    }
  }
  const timeout = useEffectEvent(dismiss);
  useEffect(() => {
    if (open && duration > 0) {
      const id = setTimeout(() => timeout(), duration);
      return () => clearTimeout(id);
    }
  }, [open, duration]);
  return (
    <View style={{ position: 'absolute', left: 16, right: 16, bottom: 16, zIndex: 1000 }}>
      {visible && (
        <Animated.View
          accessibilityRole="alert"
          {...accessibility(open)}
          style={{
            paddingVertical: 4,
            paddingLeft: 16,
            paddingRight: 8,
            minHeight: 56,
            borderRadius: s.theme?.radius,
            backgroundColor: color,
            gap: 4,
            ...row,
            opacity: progress,
            transform: [{ translateY: interpolate(progress, 8) }],
          }}
        >
          <Text
            style={{
              flex: 1,
              minWidth: 0,
              color: onColor,
              fontSize: 16,
              paddingTop: 8,
              paddingBottom: 4,
            }}
          >
            {message}
          </Text>
          <View style={{ ...row, justifyContent: 'flex-end' }}>
            {!!actionLabel && (
              <Action
                style={{ minHeight: 48, padding: 12, ...center }}
                accessibilityRole="button"
                accessibilityLabel={actionLabel}
                onPress={() => {
                  if (open) {
                    onAction?.();
                    dismiss();
                  }
                }}
              >
                <Text style={{ color: onColor, fontSize: 14, fontWeight: '600' }}>
                  {actionLabel}
                </Text>
              </Action>
            )}
            <Action
              style={{ minWidth: 48, minHeight: 48, ...center }}
              accessibilityRole="button"
              accessibilityLabel={closeLabel}
              onPress={dismiss}
            >
              <Icon svg={NEU_CLOSE} size={18} color={onColor} />
            </Action>
          </View>
        </Animated.View>
      )}
    </View>
  );
}
