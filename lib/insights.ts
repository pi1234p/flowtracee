import type { Activity } from './types'
import { CATEGORY_STYLES } from './mock'

const MINUTES_PER_DAY = 1440

export interface CategoryShare {
  category: string
  label: string
  percent: number
  minutes: number
  gradient: string
}

export interface PatternInsights {
  categoryShares: CategoryShare[]
  longestFocusBlock: number | null
  mostFragmentedHour: number | null
  mostFragmentedHourCount: number
}

export function computeInsights(activities: Activity[]): PatternInsights {
  const categoryMinutes: Record<string, number> = {}
  let longestFocus = 0
  const blocksPerHour: Record<number, number> = {}

  for (let h = 0; h < 24; h++) blocksPerHour[h] = 0

  for (const a of activities) {
    categoryMinutes[a.category] = (categoryMinutes[a.category] ?? 0) + a.durationMin
    if (a.category === 'focus' && a.durationMin > longestFocus) {
      longestFocus = a.durationMin
    }
    const endHour = Math.min(23, Math.floor((a.startMin + a.durationMin) / 60))
    const startHour = Math.floor(a.startMin / 60)
    for (let h = startHour; h <= endHour; h++) {
      blocksPerHour[h] = (blocksPerHour[h] ?? 0) + 1
    }
  }

  const totalMinutes = activities.reduce((s, a) => s + a.durationMin, 0)
  const categoryShares: CategoryShare[] = Object.entries(categoryMinutes).map(
    ([cat, minutes]) => ({
      category: cat,
      label: CATEGORY_STYLES[cat as keyof typeof CATEGORY_STYLES]?.label ?? cat,
      percent: totalMinutes > 0 ? (minutes / totalMinutes) * 100 : 0,
      minutes,
      gradient:
        CATEGORY_STYLES[cat as keyof typeof CATEGORY_STYLES]?.gradient ?? 'from-gray-400 to-gray-500',
    })
  )

  let mostFragmentedHour: number | null = null
  let mostFragmentedHourCount = 0
  for (let h = 0; h < 24; h++) {
    const c = blocksPerHour[h] ?? 0
    if (c > mostFragmentedHourCount) {
      mostFragmentedHourCount = c
      mostFragmentedHour = h
    }
  }

  return {
    categoryShares: categoryShares.sort((a, b) => b.minutes - a.minutes),
    longestFocusBlock: longestFocus > 0 ? longestFocus : null,
    mostFragmentedHour,
    mostFragmentedHourCount,
  }
}
