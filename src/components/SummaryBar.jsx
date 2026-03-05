import { formatDistanceToNow } from 'date-fns'
import ChannelTag from './ChannelTag'

function StatBlock({ label, value, color }) {
  return (
    <div className="flex flex-col items-center px-6 py-4 transition-colors hover:bg-[#22222E]" style={{ borderRight: '1px solid #2E2E3E' }}>
      <span className="text-2xl font-bold tabular-nums" style={{ color: color || '#F1F0FF' }}>{value}</span>
      <span className="text-xs mt-0.5" style={{ color: '#8B8A9B' }}>{label}</span>
    </div>
  )
}

export default function SummaryBar({ stats, channels, lastProcessed }) {
  return (
    <div
      className="rounded-lg mb-6 flex flex-col"
      style={{ backgroundColor: '#1A1A23', border: '1px solid #2E2E3E' }}
    >
      <div className="flex">
        <StatBlock label="Active" value={stats.active} color="#DC2626" />
        <StatBlock label="Escalated" value={stats.escalated} color="#7C3AED" />
        <StatBlock label="Dismissed" value={stats.dismissed} color="#4B4A5E" />
        <StatBlock label="Resolved" value={stats.resolved} color="#059669" />
        <div className="flex-1 flex items-center px-6">
          <div>
            <div className="flex flex-wrap gap-1 mb-1">
              {channels.map(ch => <ChannelTag key={ch} name={ch} />)}
            </div>
            <p className="text-xs" style={{ color: '#4B4A5E' }}>
              {lastProcessed
                ? `Last message ${formatDistanceToNow(lastProcessed, { addSuffix: true })}`
                : 'Waiting for messages…'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
