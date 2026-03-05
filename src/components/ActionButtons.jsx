import { ExternalLink, Clock, X } from 'lucide-react'

export default function ActionButtons({ blockerId, onEscalate, onSnooze, onDismiss, loading }) {
  return (
    <div className="flex items-center gap-1">
      <button
        onClick={() => onEscalate(blockerId)}
        disabled={loading}
        className="flex items-center gap-1 px-2 py-1 rounded text-xs font-medium text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:brightness-125 active:scale-95"
        style={{ backgroundColor: '#4F46E5' }}
        title="Escalate to Jira"
      >
        <ExternalLink size={12} />
        {loading ? '...' : 'Jira'}
      </button>
      <button
        onClick={() => onSnooze(blockerId)}
        disabled={loading}
        className="flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:brightness-125 active:scale-95"
        style={{ backgroundColor: '#22222E', color: '#8B8A9B', border: '1px solid #2E2E3E' }}
        title="Snooze 24h"
      >
        <Clock size={12} />
        24h
      </button>
      <button
        onClick={() => onDismiss(blockerId)}
        disabled={loading}
        className="flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:brightness-125 active:scale-95"
        style={{ backgroundColor: '#22222E', color: '#8B8A9B', border: '1px solid #2E2E3E' }}
        title="Dismiss"
      >
        <X size={12} />
      </button>
    </div>
  )
}
