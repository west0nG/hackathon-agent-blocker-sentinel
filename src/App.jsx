import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { BlockerStoreProvider } from './hooks/useBlockerStore'
import Dashboard from './pages/Dashboard'
import Setup from './pages/Setup'

export default function App() {
  return (
    <BlockerStoreProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/setup" element={<Setup />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </BlockerStoreProvider>
  )
}
