'use client'

type Tab = 'day' | 'patterns'

interface TopTabsProps {
  active: Tab
  onTabChange: (tab: Tab) => void
}

export default function TopTabs({ active, onTabChange }: TopTabsProps) {
  const tabs: { id: Tab; label: string }[] = [
    { id: 'day', label: 'Day' },
    { id: 'patterns', label: 'Patterns' },
  ]

  return (
    <nav
      className="flex gap-1 p-2 bg-white/60 rounded-2xl shadow-sm border border-amber-100/50 backdrop-blur-sm"
      role="tablist"
      aria-label="View switcher"
      style={{
        width: '236px',
        gap: 0,
        height: '57px',
        justifyContent: 'center',
        alignItems: 'center',
        margin: '37px 0',
        boxSizing: 'content-box',
        padding: '0 12px',
        fontFamily: 'BlinkMacSystemFont',
      }}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={active === tab.id}
          aria-controls={`panel-${tab.id}`}
          id={`tab-${tab.id}`}
          onClick={() => onTabChange(tab.id)}
          className={`
            flex-1 px-5 py-2.5 rounded-xl
            transition-smooth hover:bg-amber-50/80
            focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2
            ${active === tab.id ? '' : 'text-stone-600'}
          `}
          style={{
            fontFamily: 'BlinkMacSystemFont',
            fontWeight: 100,
            fontSize: '14px',
            ...(active === tab.id
              ? {
                  backgroundColor: 'rgba(12, 69, 105, 0.8)',
                  color: '#fef3c7',
                  boxShadow:
                    '-128.1px 5.6px 0px 151.3px rgba(0, 0, 0, 0), 77.6px 56.6px 65px 42.3px rgba(0, 0, 0, 0), 41.2px 1px 2px 0px rgba(0, 0, 0, 0.05)',
                }
              : {}),
          }}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  )
}
