import { Platform } from 'react-native';
import { NEU_LIGHT_TOKENS, neuTonePalette } from './foundation';
import { useNeuTheme } from './theme';

export const center = { alignItems: 'center', justifyContent: 'center' } as const;
export const row = { flexDirection: 'row', alignItems: 'center' } as const;
// RN Web does not translate accessibilityElementsHidden or importantForAccessibility.
export function webHidden(hide: boolean) {
  return Platform.OS === 'web' && hide ? { 'aria-hidden': true, inert: true } : {};
}
export const hidden = {
  ...(Platform.OS === 'web' && { 'aria-hidden': true }),
  accessible: false,
  accessibilityElementsHidden: true,
  importantForAccessibility: 'no-hide-descendants',
} as const;
export const scroll = { flexGrow: 0, flexShrink: 1, maxWidth: '100%' } as const;

// Shared rules from foundation/mobile.css. Some CSS fallbacks intentionally differ from light tokens.
export function useMobile() {
  const theme = useNeuTheme(),
    t = theme ?? NEU_LIGHT_TOKENS,
    em = t.fontSize;
  const accent = theme?.accent ?? '#3155d9',
    tonal = theme?.tonal ?? '#e9edfc';
  return {
    t,
    theme,
    accent,
    tonal,
    dangerInk: theme ? neuTonePalette(t, 'danger').ink : '#b3261e',
    surface: { padding: 16, backgroundColor: t.surface, borderRadius: (t.radius * 4) / 3, gap: 12 },
    outline: { borderWidth: 1, borderColor: t.surfaceBorder ?? '#e1e6ed' },
    label: { color: t.text, fontSize: 16, flexShrink: 1 },
    muted: { color: t.muted, fontSize: em * 0.875, lineHeight: 20, flexShrink: 1 },
    title: {
      color: t.text,
      fontSize: em * 1.125,
      lineHeight: 24,
      fontWeight: '600',
      flexShrink: 1,
    },
    caption: { fontSize: em * 0.8125, lineHeight: em * 1.125 },
    small: { fontSize: em * 0.875, lineHeight: em * 1.25 },
    body: { fontSize: em * 0.9375, lineHeight: em * 1.3125, color: t.text, flexShrink: 1 },
    action: {
      minHeight: 48,
      minWidth: 48,
      padding: 12,
      ...center,
      borderRadius: 12,
      backgroundColor: tonal,
    },
  } as const;
}
