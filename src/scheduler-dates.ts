/** Wall-clock times in the same local calendar as date. Use YYYY-MM-DD and HH:mm. */
export interface NeuSchedulerEvent {
  readonly id: string;
  readonly title: string;
  readonly date: string;
  readonly start: string;
  readonly end: string;
  readonly detail?: string;
}

export function offset(date: Date, days: number): string {
  const d = new Date(date);
  d.setUTCDate(d.getUTCDate() + days);
  return d.getUTCFullYear() < 1 || d.getUTCFullYear() > 9999 ? '' : d.toISOString().slice(0, 10);
}
export const timePattern = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
