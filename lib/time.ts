const MINUTES_PER_DAY = 1440

/**
 * Convert HH:MM string to minutes from midnight (0..1439)
 */
export function parseTimeToMinutes(timeStr: string): number {
  const [h, m] = timeStr.split(':').map(Number)
  return (h ?? 0) * 60 + (m ?? 0)
}

/**
 * Convert minutes from midnight to HH:MM string
 */
export function minutesToTimeString(min: number): string {
  const h = Math.floor(min / 60)
  const m = min % 60
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`
}

/**
 * Get today's date as YYYY-MM-DD for localStorage key
 */
export function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10)
}

export { MINUTES_PER_DAY }
