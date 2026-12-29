import type { NeuOption } from './foundation';
export function uniqueOptions(options: readonly NeuOption[]): readonly NeuOption[] {
  const seen = new Set<string>();
  return options.filter((x) => {
    if (seen.has(x.id)) return false;
    seen.add(x.id);
    return true;
  });
}
