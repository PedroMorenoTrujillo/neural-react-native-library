import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useColorScheme, View } from 'react-native';
import { NEU_DARK_TOKENS, NEU_LIGHT_TOKENS, type NeuColorScheme, type NeuTokens } from './foundation';

const Theme = createContext<Readonly<NeuTokens> | null>(null);

export interface NeuThemeProps {
  scheme?: NeuColorScheme;
  tokens?: Partial<NeuTokens>;
  children?: ReactNode;
}

export function NeuTheme({ scheme = 'system', tokens, children }: NeuThemeProps) {
  const system = useColorScheme();
  const dark = (scheme === 'system' ? system : scheme) === 'dark';
  const value = useMemo(() => ({
    ...(dark ? NEU_DARK_TOKENS : NEU_LIGHT_TOKENS),
    ...tokens,
  }), [dark, tokens]);

  return (
    <Theme.Provider value={value}>
      <View style={{ flex: 1, backgroundColor: value.canvas }}>{children}</View>
    </Theme.Provider>
  );
}

// Angular's CSS var() fallbacks can differ from its injected light palette.
export function useNeuTheme() {
  return useContext(Theme);
}

/** Inherit the nearest palette and override a subtree without adding a host view. */
export function NeuThemeScope({ tokens, children }: Pick<NeuThemeProps, 'tokens' | 'children'>) {
  const parent = useNeuTheme();
  const value = useMemo(
    () => ({ ...(parent ?? NEU_LIGHT_TOKENS), ...tokens }),
    [parent, tokens],
  );
  return <Theme.Provider value={value}>{children}</Theme.Provider>;
}
