import { Text, View } from 'react-native';
import { NeuModal } from './modal';
import { NeuButton } from './button';
import { useMobile } from './styles';
import { useOpen, type PresentationProps } from './presentation';
export interface NeuConfirmDialogProps extends PresentationProps {
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  intent?: 'default' | 'danger';
  busy?: boolean;
  showCloseButton?: boolean;
  closeOnConfirm?: boolean;
  onConfirmed?: () => void;
  onCancelled?: () => void;
}
export function NeuConfirmDialog(props: NeuConfirmDialogProps) {
  const {
    title,
    message,
    confirmLabel = 'Confirm',
    cancelLabel = 'Cancel',
    intent = 'default',
    busy = false,
    showCloseButton = true,
    closeLabel = 'Close',
    closeOnConfirm = true,
    onConfirmed,
    onCancelled,
    onOpened,
    onDismissed,
  } = props;
  const [open, set] = useOpen(props),
    s = useMobile();
  function cancel() {
    if (open && !busy) {
      set(false);
      onCancelled?.();
    }
  }
  function confirm() {
    if (open && !busy) {
      if (closeOnConfirm) set(false);
      onConfirmed?.();
    }
  }
  return (
    <NeuModal
      open={open}
      onOpenChange={set}
      title={title}
      dismissible={!busy}
      showCloseButton={showCloseButton}
      closeLabel={closeLabel}
      onClosed={() => onCancelled?.()}
      onOpened={onOpened}
      onDismissed={onDismissed}
      footer={
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'flex-end',
            gap: 8,
            paddingTop: 4,
          }}
        >
          <NeuButton
            label={cancelLabel}
            variant="text"
            size="sm"
            disabled={busy}
            onPressed={cancel}
          />
          <NeuButton
            label={confirmLabel}
            size="sm"
            tone={intent === 'danger' ? 'danger' : 'brand'}
            loading={busy}
            onPressed={confirm}
          />
        </View>
      }
    >
      <Text style={{ fontSize: 16, lineHeight: 24, color: s.t.muted }}>{message}</Text>
    </NeuModal>
  );
}
