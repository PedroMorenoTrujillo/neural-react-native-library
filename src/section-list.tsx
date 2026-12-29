import { useMemo } from 'react';
import { View, Text, SectionList, RefreshControl, useWindowDimensions } from 'react-native';
import { NeuAlert } from './alert';
import { NeuButton } from './button';
import { NeuEmptyState } from './empty-state';
import { NeuSkeleton } from './skeleton';
import { Action } from './control';
import type { NeuOption } from './foundation';
import { useMobile } from './styles';
export interface NeuSectionListSection {
  readonly key: string;
  readonly title: string;
  readonly data: readonly NeuOption[];
}
export interface NeuSectionListSelection {
  readonly sectionKey: string;
  readonly itemId: string;
}
export interface NeuSectionListProps {
  sections?: readonly NeuSectionListSection[];
  height?: number;
  itemHeight?: number;
  headerHeight?: number;
  stickyHeaders?: boolean;
  loading?: boolean;
  error?: string;
  emptyLabel?: string;
  refreshEnabled?: boolean;
  refreshing?: boolean;
  refreshLabel?: string;
  onSelected?: (selection: NeuSectionListSelection) => void;
  onRefresh?: () => void;
}
const size = (n: number | undefined, f: number) =>
  n !== undefined && Number.isFinite(n) && n > 0 ? n : f;
export function NeuSectionList({
  sections = [],
  height = 400,
  itemHeight,
  headerHeight,
  stickyHeaders = true,
  loading = false,
  error = '',
  emptyLabel = 'No items',
  refreshEnabled = false,
  refreshing = false,
  refreshLabel = 'Refresh',
  onSelected,
  onRefresh,
}: NeuSectionListProps) {
  const s = useMobile(),
    scale = Math.max(1, useWindowDimensions().fontScale),
    rows = useMemo(() => sections.filter((x) => x.data.length), [sections]);
  const shared = {
    justifyContent: 'center',
    paddingHorizontal: 12,
    backgroundColor: s.t.surface,
    borderBottomWidth: 1,
    borderBottomColor: s.t.surfaceBorder ?? '#e1e6ed',
  } as const;
  function refresh() {
    if (refreshEnabled && !refreshing && !loading) onRefresh?.();
  }
  return (
    <View style={{ gap: 12 }}>
      {refreshEnabled && (
        <View style={{ alignItems: 'flex-end' }}>
          <NeuButton
            label={refreshLabel}
            variant="text"
            loading={refreshing}
            disabled={loading}
            onPressed={refresh}
          />
        </View>
      )}
      {loading ? (
        <NeuSkeleton />
      ) : error ? (
        <NeuAlert message={error} />
      ) : (
        <View style={{ height: size(height, 400) }}>
          <SectionList<NeuOption, NeuSectionListSection>
            style={{ flex: 1, minHeight: 0 }}
            sections={rows}
            keyExtractor={(item) => item.id}
            stickySectionHeadersEnabled={stickyHeaders}
            keyboardShouldPersistTaps="handled"
            refreshControl={
              refreshEnabled ? (
                <RefreshControl refreshing={refreshing} onRefresh={refresh} />
              ) : undefined
            }
            ListHeaderComponent={
              !rows.length ? (
                <View>
                  <NeuEmptyState title={emptyLabel} />
                </View>
              ) : undefined
            }
            renderSectionHeader={({ section }) => (
              <View style={{ ...shared, height: size(headerHeight, 12 + 24 * scale) }}>
                <Text style={s.label} accessibilityRole="header" numberOfLines={1}>
                  {section.title}
                </Text>
              </View>
            )}
            renderItem={({ section, item }) => (
              <Action
                style={{ ...shared, gap: 2, height: size(itemHeight, 24 + 44 * scale) }}
                accessibilityRole="button"
                accessibilityLabel={
                  item.description ? item.label + ', ' + item.description : item.label
                }
                disabled={!!item.disabled}
                onPress={() => {
                  if (!item.disabled) onSelected?.({ sectionKey: section.key, itemId: item.id });
                }}
              >
                <Text style={s.label} numberOfLines={1}>
                  {item.label}
                </Text>
                {!!item.description && (
                  <Text style={s.muted} numberOfLines={1}>
                    {item.description}
                  </Text>
                )}
              </Action>
            )}
          />
        </View>
      )}
    </View>
  );
}
