'use client'

import { useMemo } from 'react'
import { computeInsights } from '@/lib/insights'
import type { Activity } from '@/lib/types'

interface PatternViewProps {
  activities: Activity[]
}

export default function PatternView({ activities }: PatternViewProps) {
  const insights = useMemo(() => computeInsights(activities), [activities])

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8" style={{ fontFamily: 'BlinkMacSystemFont', fontSize: '14px' }}>
      <h2 className="font-bold text-stone-800" style={{ fontFamily: 'BlinkMacSystemFont', fontWeight: 600, fontSize: '16px' }}>
        What today revealed
      </h2>

      {activities.length === 0 ? (
        <div className="bg-white/70 rounded-2xl p-8 text-center border border-amber-100/50">
          <p className="text-stone-500" style={{ fontFamily: 'BlinkMacSystemFont', fontSize: '14px' }}>
            Add activities in the Day view to see patterns here.
          </p>
          <p className="text-stone-400 mt-1" style={{ fontFamily: 'BlinkMacSystemFont', fontSize: '14px' }}>
            Every day tells a story.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Category breakdown */}
          <section
            className="bg-white/70 rounded-2xl p-6 border border-amber-100/50"
            aria-labelledby="category-heading"
          >
            <h3
              id="category-heading"
              className="font-semibold text-stone-800 mb-4"
              style={{ fontFamily: 'BlinkMacSystemFont', fontWeight: 600, fontSize: '16px' }}
            >
              Time by category
            </h3>
            <div className="space-y-4">
              {insights.categoryShares.map((s, i) => {
                const barColors = ['bg-stone-400', 'bg-stone-500', 'bg-stone-600', 'bg-stone-400', 'bg-stone-500', 'bg-stone-600'] as const
                const fillClass = barColors[i % barColors.length]
                return (
                <div key={s.category}>
                  <div className="flex justify-between mb-1.5" style={{ fontFamily: 'BlinkMacSystemFont', fontSize: '14px' }}>
                    <span className="font-medium text-stone-700">
                      {s.label}
                    </span>
                    <span className="text-stone-500">
                      {s.percent.toFixed(0)}% · {s.minutes} min
                    </span>
                  </div>
                  <div className="relative h-6 rounded-full bg-stone-200 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${fillClass} transition-all duration-500`}
                      style={{ width: `${s.percent}%` }}
                    />
                    <span
                      className="absolute top-1/2 -translate-y-1/2 text-xs font-medium text-stone-700"
                      style={{
                        fontFamily: 'BlinkMacSystemFont',
                        left: s.percent >= 20 ? `${s.percent - 4}%` : `${Math.min(s.percent, 12)}%`,
                      }}
                    >
                      {s.percent.toFixed(0)}%
                    </span>
                  </div>
                </div>
              );
              })}
            </div>
          </section>

          {/* Longest focus block */}
          {insights.longestFocusBlock !== null && (
            <section
              className="bg-white/70 rounded-2xl p-6 border border-amber-100/50"
              aria-labelledby="focus-heading"
            >
              <h3
                id="focus-heading"
                className="font-semibold text-stone-800 mb-2"
                style={{ fontFamily: 'BlinkMacSystemFont', fontWeight: 600, fontSize: '16px' }}
              >
                Longest uninterrupted focus
              </h3>
              <p className="text-amber-700 font-medium" style={{ fontFamily: 'BlinkMacSystemFont', fontSize: '14px' }}>
                {insights.longestFocusBlock} minutes
              </p>
              <p className="text-stone-500 mt-1" style={{ fontFamily: 'BlinkMacSystemFont', fontSize: '14px' }}>
                Nice deep work session.
              </p>
            </section>
          )}

          {/* Most fragmented hour */}
          {insights.mostFragmentedHour !== null &&
            insights.mostFragmentedHourCount > 1 && (
              <section
                className="bg-white/70 rounded-2xl p-6 border border-amber-100/50"
                aria-labelledby="fragmented-heading"
              >
                <h3
                  id="fragmented-heading"
                  className="font-semibold text-stone-800 mb-2"
                  style={{ fontFamily: 'BlinkMacSystemFont', fontWeight: 600, fontSize: '16px' }}
                >
                  Most varied hour
                </h3>
                <p className="text-stone-700 font-medium" style={{ fontFamily: 'BlinkMacSystemFont', fontSize: '14px' }}>
                  {insights.mostFragmentedHour === 0
                    ? '12am'
                    : insights.mostFragmentedHour === 12
                    ? '12pm'
                    : insights.mostFragmentedHour! > 12
                    ? `${insights.mostFragmentedHour! - 12}pm`
                    : `${insights.mostFragmentedHour}am`}{' '}
                  · {insights.mostFragmentedHourCount} different activities
                </p>
                <p className="text-stone-500 mt-1" style={{ fontFamily: 'BlinkMacSystemFont', fontSize: '14px' }}>
                  A busy hour with lots of variety.
                </p>
              </section>
            )}
        </div>
      )}
    </div>
  )
}
