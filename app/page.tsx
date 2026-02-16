'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Activity } from '@/lib/types'
import { loadActivities, saveActivities } from '@/lib/storage'
import TopTabs from '@/components/TopTabs'
import DayTimeline from '@/components/DayTimeline'
import ActivityModal from '@/components/ActivityModal'
import PatternView from '@/components/PatternView'
import Toast from '@/components/Toast'

type Tab = 'day' | 'patterns'

export default function Home() {
  const [activities, setActivities] = useState<Activity[]>([])
  const [activeTab, setActiveTab] = useState<Tab>('day')
  const [modalMode, setModalMode] = useState<'add' | 'edit' | null>(null)
  const [editingActivity, setEditingActivity] = useState<Activity | null>(null)
  const [toast, setToast] = useState<{ message: string; undo?: () => void } | null>(null)

  useEffect(() => {
    setActivities(loadActivities())
  }, [])

  const persist = useCallback((next: Activity[]) => {
    setActivities(next)
    saveActivities(next)
  }, [])

  const handleAdd = () => {
    setEditingActivity(null)
    setModalMode('add')
  }

  const handleEdit = (activity: Activity) => {
    setEditingActivity(activity)
    setModalMode('edit')
  }

  const handleSave = (activity: Activity | Omit<Activity, 'id'>) => {
    if ('id' in activity && modalMode === 'edit') {
      const next = activities.map((a) =>
        a.id === activity.id ? (activity as Activity) : a
      )
      persist(next)
    } else {
      const newActivity = {
        ...activity,
        id: 'id' in activity ? activity.id : crypto.randomUUID(),
      } as Activity
      persist([...activities, newActivity])
    }
    setModalMode(null)
    setEditingActivity(null)
  }

  const handleDelete = (id: string) => {
    const deleted = activities.find((a) => a.id === id)
    const next = activities.filter((a) => a.id !== id)
    persist(next)
    setToast({
      message: 'Activity removed.',
      undo: () => deleted && persist([...activities]),
    })
    setModalMode(null)
    setEditingActivity(null)
  }

  return (
    <main
      className="min-h-screen"
      style={{
        color: 'transparent',
        backgroundColor: 'rgba(48, 48, 48, 1)',
        backgroundImage: 'linear-gradient(90deg, rgba(0, 0, 0, 0.04) 100%, rgba(255, 255, 255, 1) 100%)',
        backgroundClip: 'text',
        WebkitBackgroundClip: 'text',
        lineHeight: '12px',
        letterSpacing: '3.2px',
        boxShadow: '0px 4px 12px 0px rgba(0, 0, 0, 0.15)',
        padding: '72px 0',
        fontFamily: 'BlinkMacSystemFont',
        fontWeight: 300,
        boxSizing: 'content-box',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '15px',
        margin: '0 -9px',
      }}
    >
      <div className="max-w-5xl mx-auto" style={{ height: '606px' }}>
        {/* Header */}
        <header className="mt-1 mb-[44px] text-center" style={{ boxSizing: 'content-box', color: 'rgba(255, 255, 255, 0.04)' }}>
          <h1
            className="text-stone-800 tracking-tight"
            style={{
              fontFamily: 'BlinkMacSystemFont',
              fontSize: '56px',
              width: '236px',
              lineHeight: '58px',
              letterSpacing: '-0.9px',
              padding: '38px 121px 38px 124px',
              borderRadius: '56px',
              color: 'transparent',
              fontWeight: 200,
              border: 'none',
              borderImage: 'none',
              display: 'grid',
              flexWrap: 'nowrap',
              gap: '6px',
              justifyContent: 'center',
              alignItems: 'center',
              margin: '-3px 235px',
              boxSizing: 'content-box',
              backgroundImage: 'linear-gradient(90deg, rgba(28, 100, 156, 1) 26%, rgba(141, 179, 195, 1) 94%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              textAlign: 'center',
              opacity: 0.77,
            }}
          >
            FlowTrace
          </h1>
          <p
            className="mt-2 text-stone-500"
            style={{
              fontFamily: 'BlinkMacSystemFont',
              fontSize: '17px',
              fontWeight: 200,
              color: 'rgba(27, 55, 101, 1)',
              letterSpacing: '1.2px',
              textAlign: 'center',
              borderWidth: '0px',
              borderStyle: 'solid',
              borderColor: 'rgba(199, 199, 199, 1)',
              background: 'radial-gradient(circle at 50% 50%, rgba(204, 217, 230, 1) 0%, rgba(136, 136, 136, 1) 50%, rgba(203, 241, 251, 1) 100%)',
              padding: '14px 272px',
              margin: '-25px -106px',
              lineHeight: 0,
              height: '15px',
              width: '638px',
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 0,
              boxSizing: 'content-box',
              opacity: 0.45,
            }}
          >
            A gentle way to trace how your day flows
          </p>
        </header>

        {/* Tab switcher */}
        <div className="flex justify-center mb-8" style={{ width: '958px', paddingTop: 0, paddingBottom: 0 }}>
          <TopTabs active={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Content */}
        <div
          id="panel-day"
          role="tabpanel"
          aria-labelledby="tab-day"
          hidden={activeTab !== 'day'}
        >
          <DayTimeline
            activities={activities}
            onBlockClick={handleEdit}
            onAddClick={handleAdd}
          />
        </div>

        <div
          id="panel-patterns"
          role="tabpanel"
          aria-labelledby="tab-patterns"
          hidden={activeTab !== 'patterns'}
        >
          <PatternView activities={activities} />
        </div>
      </div>

      {/* Add/Edit Modal */}
      {modalMode && (
        <ActivityModal
          mode={modalMode}
          activity={editingActivity}
          onSave={handleSave}
          onDelete={modalMode === 'edit' ? handleDelete : undefined}
          onClose={() => {
            setModalMode(null)
            setEditingActivity(null)
          }}
        />
      )}

      {/* Undo Toast */}
      {toast && (
        <Toast
          message={toast.message}
          onUndo={toast.undo}
          onDismiss={() => setToast(null)}
        />
      )}
    </main>
  )
}
