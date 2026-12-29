import type { ReactNode } from 'react';
import { View, Text } from 'react-native';
import { type NeuTone, neuTonePalette } from './foundation';
import { Icon } from './icon';
import { useMobile, center, row, hidden } from './styles';
export interface NeuStatsCardProps {
  label: string;
  value: string | number;
  change?: string;
  description?: string;
  svg?: string;
  tone?: NeuTone;
  children?: ReactNode;
}
export function NeuStatsCard({
  label,
  value,
  change,
  description,
  svg,
  tone = 'brand',
  children,
}: NeuStatsCardProps) {
  const s = useMobile(),
    p = neuTonePalette(s.t, tone),
    em = s.t.fontSize;
  return (
    <View style={[s.surface, s.outline]}>
      <View style={{ ...row, gap: 12 }}>
        <View style={{ flex: 1, minWidth: 0, gap: 6 }}>
          <Text style={[s.muted, s.caption]}>{label}</Text>
          <Text
            style={{
              color: s.t.text,
              fontSize: s.t.metricSize ?? em * 2,
              lineHeight: s.t.metricLine ?? em * 2.375,
              fontWeight: '600',
              flexShrink: 1,
            }}
          >
            {value}
          </Text>
        </View>
        {!!svg && (
          <View
            {...hidden}
            style={{
              width: 32,
              height: 32,
              flexShrink: 0,
              ...center,
              borderRadius: 10,
              backgroundColor: p.tonal,
            }}
          >
            <Icon svg={svg} size={20} color={p.color} />
          </View>
        )}
      </View>
      {!!change && <Text style={[s.label, s.caption]}>{change}</Text>}
      {!!description && <Text style={[s.muted, s.caption]}>{description}</Text>}
      {children}
    </View>
  );
}
