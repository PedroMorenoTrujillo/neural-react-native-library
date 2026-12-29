import { StyleSheet, View } from 'react-native';
import { useNeuTheme } from './theme';

export interface NeuDividerProps {
  orientation?: 'horizontal' | 'vertical';
}

export function NeuDivider({ orientation = 'horizontal' }: NeuDividerProps) {
  const theme = useNeuTheme();
  return <View accessible={false} style={[styles[orientation], { backgroundColor: theme?.border ?? '#a5afbf' }]} />;
}

const styles = StyleSheet.create({
  horizontal: { height: 1, width: '100%' },
  vertical: { width: 1, minHeight: 24, height: '100%' },
});
