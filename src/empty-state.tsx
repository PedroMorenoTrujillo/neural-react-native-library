import type { ReactNode } from 'react';
import { Text, View } from 'react-native';
import { useMobile } from './styles';
import { NeuButton } from './button';
export interface NeuEmptyStateProps {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  children?: ReactNode;
}
export function NeuEmptyState({
  title,
  description = '',
  actionLabel,
  onAction,
  children,
}: NeuEmptyStateProps) {
  const s = useMobile();
  return (
    <View style={s.surface}>
      <Text style={s.title}>{title}</Text>
      <Text style={s.muted}>{description}</Text>
      {children}
      {!!actionLabel && <NeuButton size="sm" label={actionLabel} onPressed={() => onAction?.()} />}
    </View>
  );
}
