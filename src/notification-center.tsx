import { View, Text } from 'react-native';
import { Action, useModel } from './control';
import { type NeuOption, neuTonePalette } from './foundation';
import { NeuButton } from './button';
import { Icon } from './icon';
import { NEU_CHEVRON_RIGHT } from './tree-icons';
import { row, useMobile } from './styles';
export interface NeuNotificationCenterProps {
  label?: string;
  items?: readonly NeuOption[];
  readIds?: readonly string[];
  defaultReadIds?: readonly string[];
  onReadIdsChange?: (v: readonly string[]) => void;
  disabled?: boolean;
  markAllLabel?: string;
  unreadLabel?: string;
  emptyLabel?: string;
  onActivated?: (id: string) => void;
}
export function NeuNotificationCenter({
  label = 'Notifications',
  items = [],
  readIds,
  defaultReadIds = [],
  onReadIdsChange,
  disabled = false,
  markAllLabel = 'Mark all read',
  unreadLabel = 'Unread',
  emptyLabel = 'No notifications',
  onActivated,
}: NeuNotificationCenterProps) {
  const s = useMobile(),
    [ids, set] = useModel(readIds, defaultReadIds, onReadIdsChange);
  const seen = new Set(ids),
    unread = items.filter((x) => !seen.has(x.id)).length;
  const ink = s.theme ? neuTonePalette(s.t, 'brand').ink : s.accent;
  return (
    <View style={{ gap: 12 }}>
      <View style={{ ...row, gap: 10 }}>
        <Text style={[s.title, { flex: 1 }]}>{label}</Text>
        <View
          style={{
            paddingVertical: 4,
            paddingHorizontal: 8,
            borderRadius: 12,
            backgroundColor: s.theme?.tonal,
          }}
        >
          <Text style={{ color: ink, fontSize: 12, fontWeight: '600' }}>
            {unread} {unreadLabel}
          </Text>
        </View>
      </View>
      <View style={{ ...row, gap: 10 }}>
        <NeuButton
          label={markAllLabel}
          variant="text"
          disabled={disabled || !unread}
          onPressed={() => {
            if (!disabled) set(items.map((x) => x.id));
          }}
        />
      </View>
      {items.length ? (
        items.map((item) => {
          const fresh = !seen.has(item.id),
            off = disabled || !!item.disabled;
          return (
            <Action
              key={item.id}
              style={{
                ...row,
                gap: 12,
                paddingVertical: 16,
                paddingHorizontal: 12,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: s.theme?.border,
                backgroundColor: fresh ? s.theme?.tonal : s.theme?.surface,
                opacity: off ? 0.45 : 1,
              }}
              accessibilityRole="button"
              accessibilityLabel={item.label + (fresh ? ' · ' + unreadLabel : '')}
              disabled={off}
              onPress={() => {
                if (off) return;
                if (fresh) set([...ids, item.id]);
                onActivated?.(item.id);
              }}
            >
              <View
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: fresh ? s.theme?.accent : 'transparent',
                }}
              />
              <View style={{ flex: 1, minWidth: 0, gap: 6 }}>
                <Text style={{ color: s.theme?.text, fontSize: 16, fontWeight: '600' }}>
                  {item.label}
                </Text>
                {!!item.description && <Text style={s.muted}>{item.description}</Text>}
              </View>
              <Icon svg={NEU_CHEVRON_RIGHT} size={18} color={s.t.muted} />
            </Action>
          );
        })
      ) : (
        <Text style={s.muted}>{emptyLabel}</Text>
      )}
    </View>
  );
}
