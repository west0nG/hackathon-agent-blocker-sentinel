export default function ChannelTag({ name }) {
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded font-mono text-xs"
      style={{ backgroundColor: '#22222E', color: '#8B8A9B' }}
    >
      #{name}
    </span>
  )
}
