import { useRef, type ComponentRef } from 'react';
import { Text, View } from 'react-native';
import { Action, useModel } from './control';
import { AnchoredOverlay } from './anchored-overlay';
import { MenuOptions, type MenuChoices } from './menu-options';
import { useMobile, row } from './styles';
import { Icon } from './icon';
import { NEU_CHEVRON_DOWN } from './tree-icons';
export interface NeuMenuProps extends MenuChoices {
  showTrigger?: boolean;
}
export function NeuMenu({
  label,
  showTrigger = true,
  closeLabel = 'Dismiss menu',
  items = [],
  disabled = false,
  open,
  defaultOpen = false,
  onOpenChange,
  onActivated,
}: NeuMenuProps) {
  const s = useMobile(),
    target = useRef<ComponentRef<typeof View>>(null),
    container = useRef<ComponentRef<typeof View>>(null),
    [visible, set] = useModel(open, defaultOpen, onOpenChange);
  function choose(id: string) {
    if (visible && !disabled && items.some((x) => x.id === id && !x.disabled)) {
      set(false);
      onActivated?.(id);
    }
  }
  return (
    <View ref={container} collapsable={false} style={{ gap: 12 }}>
      {showTrigger && (
        <Action
          ref={target}
          style={{
            ...row,
            minHeight: 48,
            alignSelf: 'flex-start',
            maxWidth: '100%',
            justifyContent: 'center',
            gap: 10,
            paddingVertical: 12,
            paddingHorizontal: 16,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: s.theme?.border,
            backgroundColor: s.theme?.surface,
          }}
          accessibilityRole="button"
          accessibilityLabel={label}
          disabled={disabled}
          accessibilityState={{ expanded: visible }}
          onPress={() => set(true)}
        >
          <Text style={s.label}>{label}</Text>
          <Icon svg={NEU_CHEVRON_DOWN} size={18} color={s.accent} />
        </Action>
      )}
      {/* Preserve the Angular overlay host in the stack even while Modal is hidden. */}
      <View>
        <AnchoredOverlay
          label={label}
          open={visible}
          onClose={() => set(false)}
          anchor={showTrigger ? target : container}
          minimumWidth={240}
          closeLabel={closeLabel}
        >
          <MenuOptions label={label} items={items} disabled={disabled} choose={choose} />
        </AnchoredOverlay>
      </View>
    </View>
  );
}
