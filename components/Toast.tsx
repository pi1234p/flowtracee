'use client'

import { useEffect } from 'react'

interface ToastProps {
  message: string
  onUndo?: () => void
  onDismiss: () => void
  duration?: number
}

export default function Toast({
  message,
  onUndo,
  onDismiss,
  duration = 4000,
}: ToastProps) {
  useEffect(() => {
    const t = setTimeout(onDismiss, duration)
    return () => clearTimeout(t)
  }, [duration, onDismiss])

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-3 px-4 py-3 rounded-xl bg-stone-800 text-white shadow-lg animate-slide-up"
      style={{ fontFamily: 'BlinkMacSystemFont', fontSize: '14px' }}
    >
      <span className="font-medium">{message}</span>
      {onUndo && (
        <button
          type="button"
          onClick={() => {
            onUndo()
            onDismiss()
          }}
          className="text-amber-300 hover:text-amber-200 font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
        >
          Undo
        </button>
      )}
    </div>
  )
}
