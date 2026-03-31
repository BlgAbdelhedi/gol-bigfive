import React from 'react'
import Topbar from './components/Topbar'
import SimCanvas from './components/SimCanvas'
import RightPanel from './components/RightPanel'
import { useSimStore } from './store/simulation'

export default function App() {
  const { panelOpen } = useSimStore()

  return (
    <div className="flex flex-col h-screen" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <Topbar />
      <div className="flex flex-1 overflow-hidden relative">
        <div
          className="flex-1 overflow-hidden transition-all duration-200 ease-in-out"
          style={{ backgroundColor: 'var(--bg-canvas)' }}
        >
          <SimCanvas />
        </div>
        <RightPanel />
      </div>
    </div>
  )
}
