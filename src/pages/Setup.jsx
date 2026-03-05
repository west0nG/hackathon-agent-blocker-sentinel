import { useNavigate } from 'react-router-dom'
import { useBlockerStore } from '../hooks/useBlockerStore'
import SetupPanel from '../components/SetupPanel'
import { Shield } from 'lucide-react'

export default function Setup() {
  const navigate = useNavigate()
  const store = useBlockerStore()

  const handleSave = (config) => {
    store.saveConfig(config)
    navigate('/')
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4"
      style={{ backgroundColor: '#0F0F13' }}
    >
      <div className="w-full max-w-md animate-fade-in">
        <div className="flex items-center justify-center gap-3 mb-3">
          <div
            className="flex items-center justify-center w-10 h-10 rounded-xl"
            style={{ backgroundColor: '#4F46E5' }}
          >
            <Shield size={20} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold" style={{ color: '#F1F0FF' }}>
            Blocker Sentinel
          </h1>
        </div>
        <p className="text-center mb-8" style={{ color: '#8B8A9B', fontSize: '15px' }}>
          Start monitoring your sprint channels
        </p>
        <SetupPanel onSave={handleSave} initialValues={null} />
        <p className="text-center mt-6 text-xs" style={{ color: '#4B4A5E' }}>
          Made by Hackathon Agents
        </p>
      </div>
    </div>
  )
}
