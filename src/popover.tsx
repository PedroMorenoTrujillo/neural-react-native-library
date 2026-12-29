import { useRef, type ComponentRef, type ReactNode } from 'react';
import { Text, View } from 'react-native';
import { useModel } from './control';
import { AnchoredOverlay } from './anchored-overlay';
import type { MenuModel } from './menu-options';
import { useMobile, row } from './styles';
import { NeuButton } from './button';
import { NeuIconButton } from './icon-button';
import { NEU_CLOSE } from './tree-icons';
export interface NeuPopoverProps extends MenuModel {
  title?: string;
  dismissLabel?: string;
  children?: ReactNode;
}
export function NeuPopover({
  label,
  title = '',
  closeLabel = 'Close information',
  dismissLabel = 'Dismiss information',
  disabled = false,
  open,
  defaultOpen = false,
  onOpenChange,
  children,
}: NeuPopoverProps) {
  const s = useMobile(),
    target = useRef<ComponentRef<typeof View>>(null),
    [visible, set] = useModel(open, defaultOpen, onOpenChange);
  return (
    <View style={{ gap: 12 }}>
      <View ref={target} collapsable={false} style={{ alignSelf: 'flex-start', maxWidth: '100%' }}>
        <NeuButton
          label={label}
          variant="tonal"
          disabled={disabled}
          onPressed={() => {
            if (!disabled) set(true);
          }}
        />
      </View>
      {/* Preserve the Angular overlay host in the stack even while Modal is hidden. */}
      <View>
        <AnchoredOverlay
          label={label}
          open={visible}
          onClose={() => set(false)}
          anchor={target}
          minimumWidth={240}
          closeLabel={dismissLabel}
        >
          <View style={{ paddingTop: 8, paddingHorizontal: 12, paddingBottom: 16, gap: 8 }}>
            <View style={{ ...row, gap: 10 }}>
              <Text style={{ ...s.title, flex: 1 }}>{title || label}</Text>
              <NeuIconButton
                svg={NEU_CLOSE}
                label={closeLabel}
                variant="text"
                onPressed={() => set(false)}
              />
            </View>
            {children}
          </View>
        </AnchoredOverlay>
      </View>
    </View>
  );
}
