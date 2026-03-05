const STATUS_COLORS = {
  active: '#4F46E5',
  resolved: '#059669',
  escalated: '#7C3AED',
  dismissed: '#4B4A5E',
  snoozed: '#D97706',
}

export default function StatusPill({ status }) {
  return (
    <span
      style={{ backgroundColor: STATUS_COLORS[status] || '#4B4A5E' }}
      className="inline-flex items-center px-2 py-0.5 rounded text-white font-medium tracking-wide uppercase"
    >
      <span style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '0.05em' }}>{status}</span>
    </span>
  )
}
