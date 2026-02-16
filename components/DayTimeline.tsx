'use client'

import type { Activity } from '@/lib/types'
import TimelineBlock from './TimelineBlock'

const HOURS = Array.from({ length: 25 }, (_, i) => i)

interface DayTimelineProps {
  activities: Activity[]
  onBlockClick: (activity: Activity) => void
  onAddClick: () => void
}

export default function DayTimeline({
  activities,
  onBlockClick,
  onAddClick,
}: DayTimelineProps) {
  const isEmpty = activities.length === 0

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2
          className="text-stone-800"
          style={{ fontFamily: 'BlinkMacSystemFont', fontWeight: 600, fontSize: '16px' }}
        >
          Your day
        </h2>
        <button
          type="button"
          onClick={onAddClick}
            className="
            px-5 py-2.5 rounded-xl
            hover:bg-amber-200
            transition-smooth hover-lift
            focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2
          "
            style={{
            boxSizing: 'content-box',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgb(230, 230, 230)',
            color: 'rgb(41, 37, 36)',
            fontFamily: 'BlinkMacSystemFont',
            fontWeight: 300,
            fontSize: '14px',
            textAlign: 'left',
          }}
        >
          + Add
        </button>
      </div>

      <div className="relative bg-white/70 rounded-2xl shadow-sm border border-amber-100/50 overflow-hidden">
        {/* Timeline ticks */}
        <div className="flex border-b border-stone-200/80">
          {HOURS.map((h) => (
            <div
              key={h}
              className="flex-shrink-0 w-[60px] min-w-[60px] px-2 py-3 text-stone-500 font-medium"
              style={{ fontFamily: 'BlinkMacSystemFont', fontSize: '14px' }}
            >
              {h === 0 ? '12a' : h === 12 ? '12p' : h > 12 ? `${h - 12}p` : `${h}a`}
            </div>
          ))}
        </div>

        {/* Scrollable timeline area */}
        <div className="overflow-x-auto overflow-y-visible pb-4">
          <div
            className="relative min-w-[1440px] h-20"
            style={{ width: '1440px' }}
          >
            {/* Hour grid lines */}
            {HOURS.slice(0, -1).map((h) => (
              <div
                key={h}
                className="absolute top-0 bottom-0 w-[60px]"
                style={{
                  left: `${(h / 24) * 100}%`,
                  borderRight: 'none',
                  borderRightColor: 'transparent',
                }}
              />
            ))}

            {isEmpty ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
                <p className="text-stone-500 font-medium" style={{ fontFamily: 'BlinkMacSystemFont', fontSize: '14px' }}>
                  Every day starts somewhere.
                </p>
                <p className="text-stone-400 mt-1" style={{ fontFamily: 'BlinkMacSystemFont', fontSize: '14px' }}>
                  Tap + Add to trace your first activity.
                </p>
                <button
                  type="button"
                  onClick={onAddClick}
                  className="mt-4 px-4 py-2 rounded-xl bg-amber-100/80 text-amber-800 font-medium hover:bg-amber-200/80 transition-smooth hover-lift"
                  style={{ fontFamily: 'BlinkMacSystemFont', fontSize: '14px' }}
                >
                  + Add your first activity
                </button>
              </div>
            ) : (
              activities.map((activity) => (
                <TimelineBlock
                  key={activity.id}
                  activity={activity}
                  onClick={() => onBlockClick(activity)}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
