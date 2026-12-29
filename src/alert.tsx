import type { ReactNode } from 'react';
import { View, Text } from 'react-native';
import { Collapse } from './collapse';
import { useModel } from './control';
import { NEU_CHECK_ICON, type NeuTone, neuTonePalette } from './foundation';
import { Icon } from './icon';
import { NeuIconButton } from './icon-button';
import { useMobile, center, row } from './styles';

// Match the single path that @ng-native/icons draws for the info circle and glyph.
const INFO =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0zM12 11v6M12 7v.1"/></svg>';
const WARNING =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 10 18H2ZM12 9v5M12 17v.1"/></svg>';
const CLOSE =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6 12 12M18 6 6 18"/></svg>';
export type NeuAlertVariant = 'soft' | 'outline';
export interface NeuAlertProps {
  title?: string;
  tone?: NeuTone;
  variant?: NeuAlertVariant;
  showIcon?: boolean;
  svg?: string;
  message: string;
  visible?: boolean;
  defaultVisible?: boolean;
  onVisibleChange?: (value: boolean) => void;
  closable?: boolean;
  closeLabel?: string;
  onClosed?: () => void;
  children?: ReactNode;
}
export function NeuAlert({
  title,
  tone = 'info',
  variant = 'soft',
  showIcon = true,
  svg,
  message,
  visible,
  defaultVisible = true,
  onVisibleChange,
  closable = false,
  closeLabel = 'Close',
  onClosed,
  children,
}: NeuAlertProps) {
  const [open, set] = useModel(visible, defaultVisible, onVisibleChange);
  const s = useMobile(),
    p = neuTonePalette(s.t, tone);
  const icon =
    svg ||
    (tone === 'success'
      ? NEU_CHECK_ICON
      : tone === 'warning'
        ? WARNING
        : tone === 'danger'
          ? CLOSE
          : INFO);
  return (
    // The Angular host keeps its place in a flex gap after the content closes.
    <View>
      <Collapse open={open}>
        <View
          accessibilityRole="alert"
          style={[
            s.surface,
            s.outline,
            {
              ...row,
              minWidth: 0,
              gap: 10,
              padding: s.t.spacing,
              backgroundColor: variant === 'soft' ? p.tonal : 'transparent',
              borderColor: variant === 'outline' ? p.color : p.tonal,
            },
          ]}
        >
          {showIcon && (
            <View style={{ ...center, flexShrink: 0 }}>
              <Icon svg={icon} size={20} color={p.color} />
            </View>
          )}
          <View style={{ flex: 1, minWidth: 0, gap: 6 }}>
            {!!title && <Text style={[s.title, s.body]}>{title}</Text>}
            <Text style={[s.label, s.small]}>{message}</Text>
            {children}
          </View>
          {closable && (
            <View>
              <NeuIconButton
                label={closeLabel}
                svg={CLOSE}
                tone={tone}
                variant="text"
                onPressed={() => {
                  if (!open) return;
                  set(false);
                  onClosed?.();
                }}
              />
            </View>
          )}
        </View>
      </Collapse>
    </View>
  );
}
