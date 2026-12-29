import { useRef, type ComponentRef, type ReactNode } from 'react';
import { Text, View } from 'react-native';
import { Action, useModel } from './control';
import { AnchoredOverlay } from './anchored-overlay';
import { MenuOptions, type MenuChoices } from './menu-options';
import { useMobile, row } from './styles';
import { NeuIconButton } from './icon-button';
import { NEU_MORE } from './tree-icons';
export interface NeuContextMenuProps extends MenuChoices {
  hint?: string;
  actionsLabel?: string;
  onPressed?: () => void;
  children?: ReactNode;
}
export function NeuContextMenu({
  label,
  items = [],
  hint = 'Long press for actions',
  actionsLabel = 'Actions',
  closeLabel = 'Dismiss actions',
  disabled = false,
  open,
  defaultOpen = false,
  onOpenChange,
  onActivated,
  onPressed,
  children,
}: NeuContextMenuProps) {
  const s = useMobile(),
    target = useRef<ComponentRef<typeof View>>(null),
    [visible, set] = useModel(open, defaultOpen, onOpenChange);
  function show() {
    if (!disabled) set(true);
  }
  function choose(id: string) {
    if (disabled || !items.some((x) => x.id === id && !x.disabled)) return;
    set(false);
    onActivated?.(id);
  }
  return (
    <>
      <View style={{ ...s.surface, ...s.outline, ...row }}>
        <Action
          ref={target}
          style={{ minHeight: 64, justifyContent: 'center', gap: 6, flex: 1 }}
          accessibilityRole="button"
          accessibilityLabel={label}
          accessibilityHint={hint}
          disabled={disabled}
          onLongPress={show}
          onPress={() => {
            if (!disabled) onPressed?.();
          }}
        >
          {children}
          <Text style={s.title}>{label}</Text>
          <Text style={s.muted}>{hint}</Text>
        </Action>
        <NeuIconButton
          label={actionsLabel}
          svg={NEU_MORE}
          variant="text"
          disabled={disabled}
          onPressed={show}
        />
      </View>
      <AnchoredOverlay
        label={label}
        open={visible}
        onClose={() => set(false)}
        anchor={target}
        minimumWidth={240}
        closeLabel={closeLabel}
      >
        <MenuOptions
          context
          label={actionsLabel}
          items={items}
          disabled={disabled}
          choose={choose}
        />
      </AnchoredOverlay>
    </>
  );
}
