import { useRef, useState, type ReactNode, type ComponentRef } from 'react';
import { View, Text } from 'react-native';
import { Action } from './control';
import { row } from './styles';
import { Icon } from './icon';
import { NEU_CHEVRON_DOWN } from './tree-icons';
import { FieldMessage, useField, type NeuTextControlProps } from './text-field';
import { AnchoredOverlay } from './anchored-overlay';
export interface ChoiceProps extends NeuTextControlProps {
  placeholder?: string;
  closeLabel?: string;
}
export function useChoice(
  props: ChoiceProps,
): ReturnType<typeof useField> & {
  props: ChoiceProps;
  open: boolean;
  anchor: React.RefObject<ComponentRef<typeof View> | null>;
  show: () => void;
  close: () => void;
} {
  const field = useField(props),
    [open, set] = useState(false),
    anchor = useRef<ComponentRef<typeof View>>(null);
  return {
    ...field,
    props,
    open,
    anchor,
    show: () => {
      if (!field.off) set(true);
    },
    close: () => set(false),
  };
}
export function ChoiceField({
  choice,
  placeholder,
  selectedLabel,
  renderValue,
  onOpen,
  children,
}: {
  choice: ReturnType<typeof useChoice>;
  placeholder: string;
  selectedLabel: string;
  renderValue?: () => ReactNode;
  onOpen?: () => void;
  children: ReactNode;
}) {
  const { s, props, anchor, input, off, open, show, close } = choice;
  const text = selectedLabel || placeholder;
  return (
    <>
      <View style={{ gap: 12 }}>
        <Text
          style={
            renderValue
              ? { ...s.label, fontSize: s.small.fontSize, lineHeight: 20, fontWeight: '500' }
              : s.label
          }
        >
          {props.label}
        </Text>
        <Action
          ref={anchor}
          style={{ ...s.control, ...row, gap: 10 }}
          accessibilityRole="button"
          accessibilityLabel={renderValue ? props.label : props.label || placeholder}
          accessibilityHint={input.accessibilityHint}
          accessibilityValue={{ text }}
          accessibilityState={{ expanded: open }}
          disabled={off}
          onPress={() => {
            if (!off) {
              onOpen?.();
              show();
            }
          }}
        >
          {renderValue ? (
            <View style={{ flex: 1, minWidth: 0 }}>{renderValue()}</View>
          ) : (
            <Text style={{ ...s.label, flex: 1 }}>{text}</Text>
          )}
          <Icon svg={NEU_CHEVRON_DOWN} size={20} color={s.t.muted} />
        </Action>
        <FieldMessage field={choice} props={props} />
      </View>
      <AnchoredOverlay
        label={props.label || placeholder}
        open={open}
        onClose={close}
        anchor={anchor}
        gap={4}
        closeLabel={props.closeLabel ?? 'Dismiss options'}
      >
        {children}
      </AnchoredOverlay>
    </>
  );
}
