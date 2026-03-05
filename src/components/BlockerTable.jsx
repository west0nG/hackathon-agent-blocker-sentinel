import BlockerRow from './BlockerRow'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

function Section({ title, blockers, onEscalate, onSnooze, onDismiss, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="mb-6">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-2 mb-2 w-full text-left rounded px-1 py-0.5 transition-colors hover:bg-[#22222E]"
      >
        <span className="text-sm font-semibold" style={{ color: '#F1F0FF' }}>{title}</span>
        <span
          className="inline-flex items-center justify-center w-5 h-5 rounded-full text-xs font-medium"
          style={{ backgroundColor: '#22222E', color: '#8B8A9B' }}
        >
          {blockers.length}
        </span>
        <ChevronDown
          size={14}
          style={{ color: '#4B4A5E', transform: open ? 'rotate(0deg)' : 'rotate(-90deg)', transition: 'transform 0.15s' }}
        />
      </button>
      {open && (
        <div className="rounded-lg overflow-hidden animate-fade-in" style={{ border: '1px solid #2E2E3E' }}>
          {blockers.length === 0 ? (
            <div className="px-4 py-6 text-sm text-center" style={{ color: '#4B4A5E' }}>
              No {title.toLowerCase()}
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr style={{ backgroundColor: '#1A1A23', borderBottom: '1px solid #2E2E3E' }}>
                  <th className="px-4 py-2 text-left text-xs font-medium" style={{ color: '#8B8A9B' }}>Channel</th>
                  <th className="px-4 py-2 text-left text-xs font-medium" style={{ color: '#8B8A9B' }}>Summary</th>
                  <th className="px-4 py-2 text-left text-xs font-medium" style={{ color: '#8B8A9B' }}>Age</th>
                  <th className="px-4 py-2 text-left text-xs font-medium" style={{ color: '#8B8A9B' }}>Status</th>
                  <th className="px-4 py-2 text-left text-xs font-medium" style={{ color: '#8B8A9B' }}>Jira</th>
                  <th className="px-4 py-2 text-left text-xs font-medium" style={{ color: '#8B8A9B' }}>Actions</th>
                  <th className="px-4 py-2 text-left text-xs font-medium" style={{ color: '#8B8A9B' }}>Detected</th>
                </tr>
              </thead>
              <tbody style={{ backgroundColor: '#1A1A23' }}>
                {blockers.map(b => (
                  <BlockerRow
                    key={b.blocker_id}
                    blocker={b}
                    onEscalate={onEscalate}
                    onSnooze={onSnooze}
                    onDismiss={onDismiss}
                  />
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  )
}

export default function BlockerTable({ blockers, onEscalate, onSnooze, onDismiss }) {
  const now = new Date()
  const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 3_600_000)

  const active = [...blockers.filter(b => b.status === 'active')].sort((a, b) => b.age_hours - a.age_hours)
  const snoozed = blockers.filter(b => b.status === 'snoozed')
  const resolved = blockers.filter(b =>
    (b.status === 'resolved' || b.status === 'dismissed' || b.status === 'escalated') &&
    new Date(b.detected_at) >= oneWeekAgo
  )

  return (
    <div>
      <Section title="Active Blockers" blockers={active} onEscalate={onEscalate} onSnooze={onSnooze} onDismiss={onDismiss} defaultOpen={true} />
      <Section title="Snoozed" blockers={snoozed} onEscalate={onEscalate} onSnooze={onSnooze} onDismiss={onDismiss} defaultOpen={true} />
      <Section title="Resolved / Dismissed this week" blockers={resolved} onEscalate={onEscalate} onSnooze={onSnooze} onDismiss={onDismiss} defaultOpen={false} />
    </div>
  )
}
