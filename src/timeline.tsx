import { webGroup } from './control';
import { View, Text } from 'react-native';
import type { NeuOption } from './foundation';
import { useMobile } from './styles';
export interface NeuTimelineProps {
  label?: string;
  completedLabel?: string;
  pendingLabel?: string;
  items?: readonly (NeuOption & { readonly date?: string; readonly done?: boolean })[];
}
export function NeuTimeline({
  label = 'Timeline',
  completedLabel = 'Completed',
  pendingLabel = 'Pending',
  items = [],
}: NeuTimelineProps) {
  const s = useMobile();
  return (
    <View {...webGroup} accessibilityLabel={label}>
      {items.map((item, i) => {
        const last = i === items.length - 1,
          status = item.done === undefined ? '' : item.done ? completedLabel : pendingLabel;
        return (
          <View key={item.id} style={{ flexDirection: 'row', alignItems: 'stretch' }}>
            <View style={{ width: 24, alignItems: 'center', marginRight: 12, paddingTop: 2 }}>
              <View
                style={{
                  width: 16,
                  height: 16,
                  borderWidth: 2,
                  borderColor: s.accent,
                  borderRadius: 8,
                  backgroundColor: item.done ? s.accent : undefined,
                }}
              />
              {!last && (
                <View
                  style={{
                    flex: 1,
                    width: 2,
                    minHeight: 16,
                    marginVertical: 4,
                    backgroundColor: s.theme?.border ?? '#c6cede',
                  }}
                />
              )}
            </View>
            <View style={{ flex: 1, gap: 6, paddingBottom: last ? 0 : 28 }}>
              <Text
                style={s.title}
                {...webGroup}
                accessibilityLabel={status ? item.label + ', ' + status : item.label}
              >
                {item.label}
              </Text>
              {!!item.date && <Text style={s.muted}>{item.date}</Text>}
              {!!item.description && <Text style={s.label}>{item.description}</Text>}
            </View>
          </View>
        );
      })}
    </View>
  );
}
