import { useState } from 'react'
import { formatDistanceToNow } from 'date-fns'
import AgeBadge from './AgeBadge'
import ActionButtons from './ActionButtons'
import StatusPill from './StatusPill'
import JiraBadge from './JiraBadge'
import ChannelTag from './ChannelTag'

export default function BlockerRow({ blocker, onEscalate, onSnooze, onDismiss }) {
  const [loading, setLoading] = useState(false)
  const summary = blocker.blocker_summary.length > 80
    ? blocker.blocker_summary.slice(0, 80) + '…'
    : blocker.blocker_summary

  const handleEscalate = async (id) => {
    setLoading(true)
    try {
      await onEscalate(id)
    } finally {
      setLoading(false)
    }
  }

  return (
    <tr
      className="border-b transition-colors duration-150 hover:bg-[#22222E]"
      style={{ borderColor: '#2E2E3E' }}
    >
      <td className="px-4 py-3">
        <ChannelTag name={blocker.channel_name} />
      </td>
      <td className="px-4 py-3">
        <span className="text-sm" style={{ color: '#F1F0FF' }} title={blocker.blocker_summary}>
          {summary}
        </span>
        {blocker.blocking_party && (
          <span className="block text-xs mt-0.5" style={{ color: '#8B8A9B' }}>
            blocking: {blocker.blocking_party}
          </span>
        )}
        <span className="block text-xs" style={{ color: '#8B8A9B' }}>
          blocked: {blocker.blocked_party}
        </span>
      </td>
      <td className="px-4 py-3">
        <AgeBadge ageHours={blocker.age_hours} />
      </td>
      <td className="px-4 py-3">
        <StatusPill status={blocker.status} />
      </td>
      <td className="px-4 py-3">
        {blocker.jira_ticket_id && (
          <JiraBadge ticketId={blocker.jira_ticket_id} ticketUrl={blocker.jira_ticket_url} />
        )}
      </td>
      <td className="px-4 py-3">
        {blocker.status === 'active' && (
          <ActionButtons
            blockerId={blocker.blocker_id}
            onEscalate={handleEscalate}
            onSnooze={onSnooze}
            onDismiss={onDismiss}
            loading={loading}
          />
        )}
      </td>
      <td className="px-4 py-3 text-xs" style={{ color: '#4B4A5E' }}>
        {formatDistanceToNow(new Date(blocker.detected_at), { addSuffix: true })}
      </td>
    </tr>
  )
}
