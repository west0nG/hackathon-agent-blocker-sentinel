import { useState } from 'react'

export default function SetupPanel({ onSave, initialValues }) {
  const [channels, setChannels] = useState(
    initialValues ? initialValues.channels.join(', ') : 'platform-eng, backend-team'
  )
  const [threshold, setThreshold] = useState(
    initialValues ? String(initialValues.threshold_hours) : '48'
  )
  const [slackUserId, setSlackUserId] = useState(
    initialValues ? initialValues.pm_slack_user_id : 'U0123ABCDE'
  )
  const [jiraKey, setJiraKey] = useState(
    initialValues ? initialValues.jira_project_key : 'PLAT'
  )

  const isValid = channels.trim() && threshold.trim() && slackUserId.trim() && jiraKey.trim()

  const handleSave = () => {
    if (!isValid) return
    onSave({
      channels: channels.split(',').map(s => s.trim().replace(/^#/, '')).filter(Boolean),
      threshold_hours: Number(threshold),
      pm_slack_user_id: slackUserId.trim(),
      jira_project_key: jiraKey.trim(),
    })
  }

  const fieldStyle = {
    backgroundColor: '#0F0F13',
    border: '1px solid #2E2E3E',
    color: '#F1F0FF',
    borderRadius: '8px',
    padding: '8px 12px',
    width: '100%',
    outline: 'none',
    fontSize: '14px',
    transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
  }

  const handleFocus = (e) => {
    e.target.style.borderColor = '#4F46E5'
    e.target.style.boxShadow = '0 0 0 3px rgba(79,70,229,0.15)'
  }
  const handleBlur = (e) => {
    e.target.style.borderColor = '#2E2E3E'
    e.target.style.boxShadow = 'none'
  }

  const labelStyle = {
    display: 'block',
    fontSize: '13px',
    fontWeight: 500,
    color: '#8B8A9B',
    marginBottom: '6px',
  }

  return (
    <div
      className="rounded-xl p-6"
      style={{ backgroundColor: '#1A1A23', border: '1px solid #2E2E3E', boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }}
    >
      <h2 className="text-lg font-semibold mb-6" style={{ color: '#F1F0FF' }}>Monitor Configuration</h2>
      <div className="space-y-4">
        <div>
          <label style={labelStyle}>Channels to monitor (comma-separated)</label>
          <input
            type="text"
            value={channels}
            onChange={e => setChannels(e.target.value)}
            placeholder="#platform-eng, #backend-team"
            style={fieldStyle}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
        </div>
        <div>
          <label style={labelStyle}>Alert threshold (hours)</label>
          <input
            type="number"
            value={threshold}
            onChange={e => setThreshold(e.target.value)}
            placeholder="48"
            min="1"
            style={fieldStyle}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
        </div>
        <div>
          <label style={labelStyle}>PM Slack user ID</label>
          <input
            type="text"
            value={slackUserId}
            onChange={e => setSlackUserId(e.target.value)}
            placeholder="U0123ABCDE"
            style={fieldStyle}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
        </div>
        <div>
          <label style={labelStyle}>Jira project key</label>
          <input
            type="text"
            value={jiraKey}
            onChange={e => setJiraKey(e.target.value)}
            placeholder="PLAT"
            style={fieldStyle}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
        </div>
        <button
          onClick={handleSave}
          disabled={!isValid}
          className="w-full py-2 rounded-lg font-semibold text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:brightness-110 active:scale-[0.98]"
          style={{ backgroundColor: isValid ? '#4F46E5' : '#4B4A5E', fontSize: '15px' }}
        >
          Save &amp; Start Monitoring
        </button>
      </div>
    </div>
  )
}
