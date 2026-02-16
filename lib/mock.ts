import type { Activity, Category } from './types'

export const CATEGORY_STYLES: Record<
  Category,
  { bg: string; gradient: string; label: string }
> = {
  focus: {
    bg: 'bg-amber-100',
    gradient: 'from-amber-400 to-orange-500',
    label: 'Focus',
  },
  admin: {
    bg: 'bg-blue-100',
    gradient: 'from-blue-400 to-indigo-500',
    label: 'Admin',
  },
  meeting: {
    bg: 'bg-violet-100',
    gradient: 'from-violet-400 to-purple-500',
    label: 'Meeting',
  },
  personal: {
    bg: 'bg-emerald-100',
    gradient: 'from-emerald-400 to-teal-500',
    label: 'Personal',
  },
  rest: {
    bg: 'bg-rose-100',
    gradient: 'from-rose-400 to-pink-500',
    label: 'Rest',
  },
  errand: {
    bg: 'bg-cyan-100',
    gradient: 'from-cyan-400 to-sky-500',
    label: 'Errand',
  },
}

export const CATEGORIES: Category[] = [
  'focus',
  'admin',
  'meeting',
  'personal',
  'rest',
  'errand',
]

export const SEED_ACTIVITIES: Activity[] = [
  {
    id: 'seed-1',
    title: 'Morning focus block',
    category: 'focus',
    startMin: 9 * 60, // 09:00
    durationMin: 90,
  },
  {
    id: 'seed-2',
    title: 'Standup',
    category: 'meeting',
    startMin: 10 * 60 + 30, // 10:30
    durationMin: 15,
  },
  {
    id: 'seed-3',
    title: 'Deep work',
    category: 'focus',
    startMin: 11 * 60, // 11:00
    durationMin: 120,
  },
  {
    id: 'seed-4',
    title: 'Lunch break',
    category: 'rest',
    startMin: 13 * 60, // 13:00
    durationMin: 45,
  },
  {
    id: 'seed-5',
    title: 'Email & admin',
    category: 'admin',
    startMin: 14 * 60, // 14:00
    durationMin: 30,
  },
]
