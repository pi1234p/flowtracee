import type { Activity } from './types'
import { getTodayKey } from './time'
import { SEED_ACTIVITIES } from './mock'

const STORAGE_KEY_PREFIX = 'flowtrace-activities-'

function getStorageKey(): string {
  return `${STORAGE_KEY_PREFIX}${getTodayKey()}`
}

/**
 * Load activities for today from localStorage.
 * Seeds with mock data on first run (no data for today).
 */
export function loadActivities(): Activity[] {
  if (typeof window === 'undefined') return []
  try {
    const key = getStorageKey()
    const raw = localStorage.getItem(key)
    if (!raw) {
      saveActivities(SEED_ACTIVITIES)
      return SEED_ACTIVITIES
    }
    const parsed = JSON.parse(raw) as Activity[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

/**
 * Save activities for today to localStorage.
 */
export function saveActivities(activities: Activity[]): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(getStorageKey(), JSON.stringify(activities))
  } catch {
    // ignore
  }
}
