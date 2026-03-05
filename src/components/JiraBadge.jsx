export default function JiraBadge({ ticketId, ticketUrl }) {
  return (
    <a
      href={ticketUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center px-2 py-0.5 rounded font-mono text-xs transition-all hover:border-indigo-500 hover:text-indigo-400"
      style={{ backgroundColor: '#1A1A23', border: '1px solid #2E2E3E', color: '#8B8A9B' }}
    >
      {ticketId}
    </a>
  )
}
