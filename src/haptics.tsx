import { createContext, useContext, useMemo, type ReactNode } from 'react';
export type NeuHapticImpact = 'light' | 'medium' | 'heavy' | 'soft' | 'rigid';
export type NeuHapticFeedback =
  | 'press'
  | 'selection'
  | NeuHapticImpact
  | 'success'
  | 'warning'
  | 'error';
export interface NeuHapticsOptions {
  /** Explicitly enabling a provider opts the application into feedback. */
  enabled?: boolean;
  /** Coalesce rapid feedback, including continuous sliders. Defaults to 80 ms. */
  minimumIntervalMs?: number;
  pressStyle?: NeuHapticImpact;
}
export interface NeuHapticsDriver {
  available(): boolean;
  play(feedback: Exclude<NeuHapticFeedback, 'press'>): void | Promise<void>;
}

export interface NeuNativeHaptics {
  impactAsync(style: NeuHapticImpact): Promise<void>;
  notificationAsync(type: 'success' | 'warning' | 'error'): Promise<void>;
  selectionAsync(): Promise<void>;
}

export function nativeHapticsDriver(native: NeuNativeHaptics | null): NeuHapticsDriver {
  return {
    available: () => native != null,
    play: (feedback) => {
      if (feedback === 'selection') return native?.selectionAsync();
      if (feedback === 'success' || feedback === 'warning' || feedback === 'error')
        return native?.notificationAsync(feedback);
      return native?.impactAsync(feedback);
    },
  };
}
export class NeuHaptics {
  constructor(
    private readonly driver: NeuHapticsDriver | null = null,
    private readonly options: NeuHapticsOptions = {},
  ) {}
  get enabled() {
    return this.options.enabled ?? this.driver !== null;
  }
  private lastAt = -Infinity;

  get available(): boolean {
    try {
      return this.driver?.available() ?? false;
    } catch {
      return false;
    }
  }

  /** True means a request was dispatched, not that hardware physically vibrated. */
  play(feedback: NeuHapticFeedback | false = 'press'): boolean {
    if (!feedback || !this.enabled || !this.available || !this.driver) return false;
    const configured = this.options.minimumIntervalMs ?? 80;
    const interval = Number.isFinite(configured) ? Math.max(0, Math.min(1000, configured)) : 80;
    const now = Date.now();
    if (now >= this.lastAt && now - this.lastAt < interval) return false;
    try {
      const result = this.driver.play(
        feedback === 'press' ? (this.options.pressStyle ?? 'light') : feedback,
      );
      this.lastAt = now;
      // A consumer-supplied asynchronous driver must not leak rejected promises.
      if (result) void Promise.resolve(result).catch(() => undefined);
      return true;
    } catch {
      return false;
    }
  }
}
const Haptics = createContext(new NeuHaptics());
export function NeuHapticsProvider({
  children,
  driver,
  minimumIntervalMs,
  enabled = true,
  pressStyle,
}: NeuHapticsOptions & { children?: ReactNode; driver: NeuHapticsDriver | null }) {
  const value = useMemo(
    () => new NeuHaptics(driver, { minimumIntervalMs, enabled, pressStyle }),
    [driver, minimumIntervalMs, enabled, pressStyle],
  );
  return <Haptics.Provider value={value}>{children}</Haptics.Provider>;
}
export function useNeuHaptics() {
  return useContext(Haptics);
}
