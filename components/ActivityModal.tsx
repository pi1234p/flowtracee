'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Activity, Category } from '@/lib/types'
import { CATEGORY_STYLES, CATEGORIES } from '@/lib/mock'
import { parseTimeToMinutes, minutesToTimeString } from '@/lib/time'

interface ActivityModalProps {
  mode: 'add' | 'edit'
  activity?: Activity | null
  onSave: (activity: Omit<Activity, 'id'> | Activity) => void
  onDelete?: (id: string) => void
  onClose: () => void
}

export default function ActivityModal({
  mode,
  activity,
  onSave,
  onDelete,
  onClose,
}: ActivityModalProps) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState<Category>('focus')
  const [startTime, setStartTime] = useState('09:00')
  const [duration, setDuration] = useState(30)
  const [titleHint, setTitleHint] = useState<string | null>(null)
  const [durationHint, setDurationHint] = useState<string | null>(null)

  useEffect(() => {
    if (activity) {
      setTitle(activity.title)
      setCategory(activity.category)
      setStartTime(minutesToTimeString(activity.startMin))
      setDuration(activity.durationMin)
    } else {
      setTitle('')
      setCategory('focus')
      setStartTime('09:00')
      setDuration(30)
    }
  }, [activity, mode])

  const validate = useCallback((): boolean => {
    let ok = true
    if (!title.trim()) {
      setTitleHint('A short title helps you remember.')
      ok = false
    } else {
      setTitleHint(null)
    }
    if (duration < 5) {
      setDurationHint('Activities of 5+ minutes work best.')
      ok = false
    } else {
      setDurationHint(null)
    }
    return ok
  }, [title, duration])

  const handleSave = () => {
    if (!validate()) return
    const startMin = parseTimeToMinutes(startTime)
    if (mode === 'edit' && activity) {
      onSave({
        ...activity,
        title: title.trim(),
        category,
        startMin,
        durationMin: duration,
      })
    } else {
      onSave({
        id: crypto.randomUUID(),
        title: title.trim(),
        category,
        startMin,
        durationMin: duration,
      })
    }
    onClose()
  }

  const handleDelete = () => {
    if (mode === 'edit' && activity && onDelete) {
      onDelete(activity.id)
      onClose()
    }
  }

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm animate-fade-in"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-stone-200 animate-slide-up"
        onClick={(e) => e.stopPropagation()}
        style={{ fontFamily: 'BlinkMacSystemFont' }}
      >
        <div className="p-6">
          <h2
            id="modal-title"
            className="font-bold text-stone-800 mb-6"
            style={{ fontSize: '16px' }}
          >
            {mode === 'add' ? 'Add activity' : 'Edit activity'}
          </h2>

          <div className="space-y-5">
            <div>
              <label htmlFor="title" className="block font-medium text-stone-700 mb-1.5" style={{ fontSize: '14px' }}>
                Title
              </label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Deep work session"
                className="w-full px-4 py-2.5 rounded-xl border border-stone-200 bg-white text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                style={{ fontSize: '14px' }}
              />
              {titleHint && (
                <p className="mt-1.5 text-amber-600" style={{ fontSize: '14px' }}>
                  {titleHint}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="category" className="block font-medium text-stone-700 mb-1.5" style={{ fontSize: '14px' }}>
                Category
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                className="w-full px-4 py-2.5 rounded-xl border border-stone-200 bg-white text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                style={{ fontSize: '14px' }}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {CATEGORY_STYLES[c].label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="startTime" className="block font-medium text-stone-700 mb-1.5" style={{ fontSize: '14px' }}>
                  Start time
                </label>
                <input
                  id="startTime"
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 bg-white text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                  style={{ fontSize: '14px' }}
                />
              </div>
              <div>
                <label htmlFor="duration" className="block font-medium text-stone-700 mb-1.5" style={{ fontSize: '14px' }}>
                  Duration (min)
                </label>
                <input
                  id="duration"
                  type="number"
                  min={5}
                  max={480}
                  value={duration}
                  onChange={(e) => setDuration(parseInt(e.target.value, 10) || 5)}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 bg-white text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                  style={{ fontSize: '14px' }}
                />
                {durationHint && (
                  <p className="mt-1.5 text-amber-600" style={{ fontSize: '14px' }}>
                    {durationHint}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="flex gap-3 mt-8">
            {mode === 'edit' && onDelete && (
              <button
                type="button"
                onClick={handleDelete}
                className="px-4 py-2.5 rounded-xl font-medium text-rose-600 hover:bg-rose-50 transition-smooth focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                style={{ fontSize: '14px' }}
              >
                Delete
              </button>
            )}
            <div className="flex-1" />
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl font-medium text-stone-600 hover:bg-stone-100 transition-smooth focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              style={{ fontSize: '14px' }}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-5 py-2.5 rounded-xl font-semibold bg-amber-100 text-amber-900 hover:bg-amber-200 transition-smooth hover-lift focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              style={{ fontSize: '14px' }}
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
