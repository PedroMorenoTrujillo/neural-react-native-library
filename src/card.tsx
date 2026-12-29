import type { ReactNode } from 'react';
import { View, Text } from 'react-native';
import { useMobile } from './styles';
export interface NeuCardProps {
  title?: string;
  description?: string;
  variant?: 'surface' | 'tonal' | 'outlined';
  header?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
}
export function NeuCard({
  title,
  description,
  variant = 'surface',
  header,
  children,
  footer,
}: NeuCardProps) {
  const { t, surface, outline, tonal, small } = useMobile();
  return (
    <View
      style={[
        surface,
        { padding: t.spacing },
        variant === 'outlined' && outline,
        variant === 'tonal' && { backgroundColor: tonal },
      ]}
    >
      {header ?? (
        <>
          {!!title && (
            <Text
              accessibilityRole="header"
              style={{
                fontSize: t.fontSize * 1.125,
                lineHeight: t.fontSize * 1.5,
                fontWeight: '600',
                color: t.text,
              }}
            >
              {title}
            </Text>
          )}
          {!!description && <Text style={[small, { color: t.muted }]}>{description}</Text>}
        </>
      )}
      {children}
      {footer}
    </View>
  );
}
