'use client'

import type { Activity } from '@/lib/types'
import { CATEGORY_STYLES } from '@/lib/mock'
import { minutesToTimeString } from '@/lib/time'

const MINUTES_PER_DAY = 1440
const PIXELS_PER_MINUTE = 2 // 1440 * 2 = 2880px for full day

interface TimelineBlockProps {
  activity: Activity
  onClick: () => void
}

export default function TimelineBlock({ activity, onClick }: TimelineBlockProps) {
  const style = CATEGORY_STYLES[activity.category]
  const leftPercent = (activity.startMin / MINUTES_PER_DAY) * 100
  const widthPercent = (activity.durationMin / MINUTES_PER_DAY) * 100
  const startStr = minutesToTimeString(activity.startMin)
  const endStr = minutesToTimeString(activity.startMin + activity.durationMin)

  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        absolute top-2 h-12 rounded-full
        bg-gradient-to-r ${style.gradient} text-white
        hover-lift transition-smooth
        flex items-center justify-center gap-2
        text-sm shadow-md
        focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2
        group
      `}
      style={{
        left: `${leftPercent}%`,
        width: `${Math.max(widthPercent, 1)}%`,
        minWidth: '48px',
        fontFamily: 'BlinkMacSystemFont',
        fontSize: '14px',
        fontWeight: 200,
        color: 'rgb(136, 136, 135)',
        paddingTop: 0,
        paddingBottom: 0,
        paddingLeft: 11,
        paddingRight: 11,
      }}
      aria-label={`${activity.title}, ${activity.category}, ${startStr} to ${endStr}. Click to edit`}
    >
      <span
        className="truncate px-3 max-w-full"
        style={{
          fontFamily: 'BlinkMacSystemFont',
          color: 'rgb(26, 26, 26)',
          fontWeight: 200,
          marginLeft: -9,
          marginRight: -9,
          paddingLeft: 4,
          paddingRight: 4,
        }}
      >
        {activity.title}
      </span>
      {/* Sparkle dot on hover */}
      <span className="opacity-0 group-hover:opacity-100 transition-opacity w-1.5 h-1.5 rounded-full bg-white/80 shrink-0" aria-hidden />
    </button>
  )
}
