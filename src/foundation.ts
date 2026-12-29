export type NeuSize = 'sm' | 'md' | 'lg';
export type NeuVariant = 'solid' | 'tonal' | 'outline' | 'text';
export type NeuTone = 'neutral' | 'brand' | 'accent' | 'success' | 'info' | 'warning' | 'danger';
export type NeuColorScheme = 'system' | 'light' | 'dark';
export interface NeuTokens {
  accent: string;
  onAccent: string;
  surface: string;
  canvas: string;
  text: string;
  muted: string;
  border: string;
  tonal: string;
  danger: string;
  success: string;
  warning: string;
  warningText: string;
  onWarning: string;
  info: string;
  /** Optional semantic text inks; defaults are resolved against the theme surfaces. */
  accentText?: string;
  dangerText?: string;
  successText?: string;
  infoText?: string;
  radius: number;
  spacing: number;
  fontSize: number;
  /** Local overrides for --neu-metric-size and --neu-metric-line. */
  metricSize?: number;
  metricLine?: number;
  duration: number;
  /** Decorative surfaces; independent of the functional control border. */
  surfaceBorder?: string;
  divider?: string;
  surfaceSecondary?: string;
  /** Dedicated image canvas and readable control ink, independent of app scheme. */
  mediaCanvas?: string;
  mediaText?: string;
  mediaBarStyle?: 'light' | 'dark';
}
export const NEU_LIGHT_TOKENS: Readonly<NeuTokens> = Object.freeze({
  accent: '#006ee6',
  onAccent: '#ffffff',
  surface: '#ffffff',
  canvas: '#f4f5f7',
  text: '#172033',
  muted: '#596477',
  border: '#a5afbf',
  tonal: '#eff6ff',
  danger: '#dc2626',
  success: '#15803d',
  warning: '#f59e0b',
  warningText: '#92400e',
  onWarning: '#111827',
  info: '#0064d1',
  radius: 12,
  spacing: 16,
  fontSize: 16,
  duration: 120,
  surfaceBorder: '#e1e6ed',
  divider: '#e7ebf0',
  surfaceSecondary: '#eef1f5',
  mediaCanvas: '#111722',
  mediaText: '#edf1fa',
  mediaBarStyle: 'light',
});
export const NEU_DARK_TOKENS: Readonly<NeuTokens> = Object.freeze({
  ...NEU_LIGHT_TOKENS,
  accent: '#b5c4ff',
  onAccent: '#172955',
  surface: '#1b2230',
  canvas: '#111722',
  text: '#edf1fa',
  muted: '#b4bed0',
  border: '#6c7a92',
  tonal: '#293756',
  danger: '#ffb4ab',
  success: '#8fdeb1',
  warning: '#efd48f',
  warningText: '#efd48f',
  onWarning: '#111722',
  info: '#7dd3fc',
  surfaceBorder: '#354052',
  divider: '#303b4c',
  surfaceSecondary: '#222d3f',
});

/** Resolve semantic colors from the current theme, including runtime overrides. */
export function neuTonePalette(tokens: Readonly<NeuTokens>, tone: NeuTone) {
  const brand = tone === 'brand' || tone === 'accent';
  const color = brand ? tokens.accent : tone === 'neutral' ? tokens.text : tokens[tone];
  const tonal = brand
    ? tokens.tonal
    : tone === 'neutral'
      ? tokens.canvas
      : tint(color, tokens.surface);
  const text = brand
    ? tokens.accentText
    : tone === 'danger'
      ? tokens.dangerText
      : tone === 'success'
        ? tokens.successText
        : tone === 'info'
          ? tokens.infoText
          : undefined;
  return {
    color,
    onColor: brand ? tokens.onAccent : tone === 'warning' ? tokens.onWarning : tokens.surface,
    ink:
      text ??
      readableInk(tone === 'warning' ? tokens.warningText : color, [
        tonal,
        tokens.canvas,
        tokens.surface,
      ]),
    tonal,
  };
}

function rgb(value: string): number[] | undefined {
  const hex = value.replace(/^#/, '');
  const expanded = /^[\da-f]{3}$/i.test(hex)
    ? hex
        .split('')
        .map((value) => value + value)
        .join('')
    : hex;
  return /^[\da-f]{6}$/i.test(expanded)
    ? [0, 2, 4].map((index) => parseInt(expanded.slice(index, index + 2), 16))
    : undefined;
}

/** Relative luminance for opaque sRGB theme colors. Platform colors remain untouched. */
export function neuContrastRatio(foreground: string, background: string): number | undefined {
  const luminance = (color: string) =>
    rgb(color)
      ?.map((channel) => {
        const value = channel / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      })
      .reduce((sum, channel, index) => sum + channel * [0.2126, 0.7152, 0.0722][index]!, 0);
  const front = luminance(foreground),
    back = luminance(background);
  return front === undefined || back === undefined
    ? undefined
    : (Math.max(front, back) + 0.05) / (Math.min(front, back) + 0.05);
}

function readableInk(color: string, surfaces: readonly string[]): string {
  const channels = rgb(color);
  if (!channels || surfaces.some((surface) => !rgb(surface))) return color;
  const contrast = (candidate: string) =>
    Math.min(...surfaces.map((surface) => neuContrastRatio(candidate, surface)!));
  if (contrast(color) >= 4.5) return color;
  const target = contrast('#000000') > contrast('#ffffff') ? 0 : 255;
  // Keep semantic fills unchanged; only move text ink enough to clear the threshold.
  for (let amount = 0.01; amount <= 1; amount += 0.01) {
    const candidate =
      '#' +
      channels
        .map((channel) =>
          Math.round(channel + (target - channel) * amount)
            .toString(16)
            .padStart(2, '0'),
        )
        .join('');
    if (contrast(candidate) >= 4.6) return candidate;
  }
  return color;
}

function tint(color: string, surface: string): string {
  const front = rgb(color),
    back = rgb(surface);
  // Non-hex platform colors retain their semantic ink on the configured surface.
  if (!front || !back) return surface;
  return (
    '#' +
    front
      .map((channel, index) =>
        Math.round(channel * 0.12 + back[index]! * 0.88)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  );
}

export interface NeuOption {
  readonly id: string;
  readonly label: string;
  readonly description?: string;
  readonly disabled?: boolean;
}
export const NEU_CHECK_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4 10-10"/></svg>';
export const NEU_PLUS_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
