import { useMemo, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { Settings, Shield, Activity } from 'lucide-react'
import { addHours } from 'date-fns'
import { useBlockerStore } from '../hooks/useBlockerStore'
import { useSimulation } from '../hooks/useSimulation'
import { MOCK_MESSAGES } from '../data/mockMessages'
import { createJiraTicket } from '../utils/jiraUtils'
import SummaryBar from '../components/SummaryBar'
import BlockerTable from '../components/BlockerTable'
import SetupPanel from '../components/SetupPanel'
import ActionButtons from '../components/ActionButtons'

function DmAlertToast({ alert, onEscalate, onSnooze, onDismiss, onClose }) {
  const [loading, setLoading] = useState(false)

  const handleEscalate = async (id) => {
    setLoading(true)
    try { await onEscalate(id) } finally { setLoading(false) }
  }

  return (
    <div
      className="rounded-xl p-4 mb-3 w-80 animate-toast-in"
      style={{
        backgroundColor: '#1A1A23',
        border: '1px solid #2E2E3E',
        boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
      }}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#DC2626' }} />
          <span className="text-xs font-semibold" style={{ color: '#F1F0FF' }}>
            Blocker Alert — #{alert.blocker.channel_name}
          </span>
        </div>
        <button onClick={onClose} className="text-xs transition-colors hover:text-[#8B8A9B]" style={{ color: '#4B4A5E' }}>✕</button>
      </div>
      <p className="text-sm mb-1" style={{ color: '#F1F0FF' }}>
        {alert.blocker.blocker_summary}
      </p>
      <p className="text-xs mb-3" style={{ color: '#8B8A9B' }}>
        Unresolved for {Math.floor(alert.blocker.age_hours)}h
      </p>
      <ActionButtons
        blockerId={alert.blocker.blocker_id}
        onEscalate={handleEscalate}
        onSnooze={onSnooze}
        onDismiss={onDismiss}
        loading={loading}
      />
    </div>
  )
}

function SimulationProgress({ processed, total, isRunning }) {
  if (!isRunning && processed === 0) return null
  const pct = total > 0 ? Math.round((processed / total) * 100) : 0
  return (
    <div className="flex items-center gap-2 text-xs" style={{ color: '#4B4A5E' }}>
      {isRunning && <Activity size={12} style={{ color: '#4F46E5' }} />}
      <span>{isRunning ? `Replaying fixture: ${processed}/${total} messages` : `Simulation complete — ${processed} messages processed`}</span>
      <div className="w-24 h-1 rounded-full overflow-hidden" style={{ backgroundColor: '#22222E' }}>
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${pct}%`, backgroundColor: '#4F46E5' }}
        />
      </div>
    </div>
  )
}

export default function Dashboard() {
  const store = useBlockerStore()
  const [showSetup, setShowSetup] = useState(false)

  useSimulation(MOCK_MESSAGES, store.config, store)

  if (!store.config) return <Navigate to="/setup" replace />

  const stats = useMemo(() => ({
    active: store.blockers.filter(b => b.status === 'active').length,
    escalated: store.blockers.filter(b => b.status === 'escalated').length,
    dismissed: store.blockers.filter(b => b.status === 'dismissed').length,
    resolved: store.blockers.filter(b => b.status === 'resolved').length,
  }), [store.blockers])

  const handleEscalate = async (blockerId) => {
    const blocker = store.blockers.find(b => b.blocker_id === blockerId)
    if (!blocker) return
    const jiraTicket = await createJiraTicket(
      blocker.blocker_summary,
      store.config.jira_project_key,
      blocker.channel_name,
      blocker.age_hours
    )
    store.escalateBlocker(blockerId, jiraTicket)
  }

  const handleSnooze = (blockerId) => {
    store.snoozeBlocker(blockerId, addHours(new Date(), 24))
  }

  const handleDismiss = (blockerId) => {
    store.dismissBlocker(blockerId)
  }

  const handleSaveConfig = (config) => {
    store.saveConfig(config)
    setShowSetup(false)
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0F0F13' }}>
      {/* Header */}
      <header
        className="sticky top-0 z-10 flex items-center justify-between px-6 py-4"
        style={{ backgroundColor: '#0F0F13', borderBottom: '1px solid #2E2E3E' }}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex items-center justify-center w-8 h-8 rounded-lg"
            style={{ backgroundColor: '#4F46E5' }}
          >
            <Shield size={16} className="text-white" />
          </div>
          <h1 className="text-lg font-bold" style={{ color: '#F1F0FF' }}>Blocker Sentinel</h1>
        </div>
        <div className="flex items-center gap-4">
          <SimulationProgress
            processed={store.messagesProcessed}
            total={MOCK_MESSAGES.length}
            isRunning={store.isSimulationRunning}
          />
          <button
            onClick={() => setShowSetup(s => !s)}
            className="p-2 rounded-lg transition-all hover:bg-[#22222E] hover:text-[#F1F0FF] active:scale-95"
            style={{ color: '#8B8A9B', backgroundColor: showSetup ? '#22222E' : 'transparent' }}
            title="Settings"
          >
            <Settings size={18} />
          </button>
        </div>
      </header>

      <main className="px-6 py-6 max-w-7xl mx-auto animate-fade-in">
        <SummaryBar
          stats={stats}
          channels={store.config.channels}
          lastProcessed={store.lastProcessedAt}
        />
        <BlockerTable
          blockers={store.blockers}
          onEscalate={handleEscalate}
          onSnooze={handleSnooze}
          onDismiss={handleDismiss}
        />
      </main>

      {/* Settings drawer */}
      {showSetup && (
        <div
          className="fixed inset-0 z-20"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
          onClick={() => setShowSetup(false)}
        >
          <div
            className="absolute right-0 top-0 h-full w-96 p-6 overflow-y-auto animate-slide-in-right"
            style={{ backgroundColor: '#0F0F13', borderLeft: '1px solid #2E2E3E' }}
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold" style={{ color: '#F1F0FF' }}>Settings</h2>
              <button onClick={() => setShowSetup(false)} className="transition-colors hover:text-[#F1F0FF] w-7 h-7 flex items-center justify-center rounded hover:bg-[#22222E]" style={{ color: '#8B8A9B' }}>✕</button>
            </div>
            <SetupPanel onSave={handleSaveConfig} initialValues={store.config} />
          </div>
        </div>
      )}

      {/* DM Alert Toasts */}
      {store.dmAlerts.length > 0 && (
        <div className="fixed bottom-6 right-6 z-30 flex flex-col-reverse">
          {store.dmAlerts.slice(0, 3).map(alert => (
            <DmAlertToast
              key={alert.id}
              alert={alert}
              onEscalate={handleEscalate}
              onSnooze={handleSnooze}
              onDismiss={handleDismiss}
              onClose={() => store.dismissDmAlert(alert.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
