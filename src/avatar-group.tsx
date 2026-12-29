import { webGroup } from './control';
import { View, Text } from 'react-native';
import { type NeuOption, type NeuTone, type NeuSize, neuTonePalette } from './foundation';
import { NeuAvatar } from './avatar';
import { finite } from './numbers';
import { useMobile, center, row } from './styles';
export interface NeuAvatarGroupProps {
  items?: readonly (NeuOption & { readonly uri?: string; readonly tone?: NeuTone })[];
  max?: number;
  moreLabel?: string;
  tone?: NeuTone;
  size?: NeuSize;
}
export function NeuAvatarGroup({
  items = [],
  max = 4,
  moreLabel = 'more people',
  tone = 'brand',
  size = 'md',
}: NeuAvatarGroupProps) {
  const { t } = useMobile(),
    p = neuTonePalette(t, tone),
    d = size === 'sm' ? 32 : size === 'lg' ? 48 : 40;
  const shown = items.slice(0, Math.max(1, Math.floor(finite(max, 4)))),
    remaining = items.length - shown.length;
  const entry = {
    width: d + 4,
    height: d + 4,
    borderWidth: 2,
    borderColor: t.surface,
    borderRadius: 9999,
    flexShrink: 0,
    ...center,
    overflow: 'hidden',
  } as const;
  return (
    <View style={{ ...row, alignSelf: 'flex-start', maxWidth: '100%' }}>
      {shown.map((item, i) => (
        <View key={item.id} style={[entry, i > 0 && { marginLeft: -12 }]}>
          <NeuAvatar label={item.label} uri={item.uri ?? ''} tone={item.tone ?? tone} size={size} />
        </View>
      ))}
      {remaining > 0 && (
        <View
          accessible
          {...webGroup}
          accessibilityLabel={remaining + ' ' + moreLabel}
          style={[entry, { marginLeft: -12, backgroundColor: p.tonal }]}
        >
          <Text style={{ fontSize: d / 4 + 4, fontWeight: '500', color: p.ink }}>+{remaining}</Text>
        </View>
      )}
    </View>
  );
}
