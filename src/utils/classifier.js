export async function classifyMessage(msg) {
  await new Promise(r => setTimeout(r, Math.random() * 600 + 600))

  const seed = msg._seed || {}

  if (seed.is_resolution) {
    return {
      message_id: msg.message_id,
      thread_ts: msg.thread_ts,
      channel_id: msg.channel_id,
      channel_name: msg.channel_name,
      is_blocker: false,
      confidence: 'high',
      blocker_summary: '',
      blocking_party: null,
      blocked_party: '',
      resolution_detected: true,
    }
  }

  if (seed.is_blocker) {
    return {
      message_id: msg.message_id,
      thread_ts: msg.thread_ts,
      channel_id: msg.channel_id,
      channel_name: msg.channel_name,
      is_blocker: true,
      confidence: 'high',
      blocker_summary: seed.blocker_summary || msg.text.slice(0, 80),
      blocking_party: seed.blocking_party || null,
      blocked_party: seed.blocked_party || msg.author,
      resolution_detected: false,
    }
  }

  // Check for resolution signals in non-seeded thread replies
  const resolutionRegex = /\b(fixed|resolved|unblocked|merged|shipped|approved|completed|done)\b/i
  const resolutionDetected = msg.is_thread_reply && resolutionRegex.test(msg.text)

  return {
    message_id: msg.message_id,
    thread_ts: msg.thread_ts,
    channel_id: msg.channel_id,
    channel_name: msg.channel_name,
    is_blocker: false,
    confidence: 'low',
    blocker_summary: '',
    blocking_party: null,
    blocked_party: msg.author,
    resolution_detected: resolutionDetected,
  }
}
