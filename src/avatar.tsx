import { useState } from 'react';
import { View, Image, Text } from 'react-native';
import { type NeuTone, type NeuSize, neuTonePalette } from './foundation';
import { useMobile, center } from './styles';
export interface NeuAvatarProps {
  label: string;
  uri?: string;
  tone?: NeuTone;
  size?: NeuSize;
}
export function NeuAvatar(props: NeuAvatarProps) {
  // Changing the source resets the error even when returning to an earlier URI.
  return <AvatarSource key={props.uri} {...props} />;
}
function AvatarSource({ label, uri, tone = 'brand', size = 'lg' }: NeuAvatarProps) {
  const [failed, setFailed] = useState(false),
    s = useMobile(),
    p = neuTonePalette(s.t, tone);
  const d = size === 'sm' ? 32 : size === 'md' ? 40 : 48;
  const initials = label
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((x) => Array.from(x)[0] ?? '')
    .join('')
    .toLocaleUpperCase();
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={label}
      style={{
        ...center,
        width: d,
        height: d,
        borderRadius: d / 2,
        overflow: 'hidden',
        backgroundColor: p.tonal,
      }}
    >
      {uri && !failed ? (
        <Image
          source={{ uri }}
          resizeMode="cover"
          style={{ width: d, height: d }}
          alt={label}
          onError={() => setFailed(true)}
        />
      ) : (
        <Text style={[s.title, { color: p.ink, fontSize: d / 4 + 4 }]}>{initials}</Text>
      )}
    </View>
  );
}
