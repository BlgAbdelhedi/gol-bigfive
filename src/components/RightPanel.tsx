import React from 'react'
import { useSimStore } from '../store/simulation'
import Controls from './Controls'
import GridConfig from './GridConfig'
import PresetPicker from './PresetPicker'
import TraitFilter from './TraitFilter'
import DrawTool from './DrawTool'
import StatsPanel from './StatsPanel'

export default function RightPanel() {
  const { panelOpen, seedMode, setTheme, theme } = useSimStore()

  return (
    <div
      className="relative flex shrink-0 transition-all duration-200 ease-in-out"
      style={{ width: panelOpen ? 260 : 0 }}
    >
      <div
        className="flex flex-col overflow-y-auto border-l transition-transform duration-200 ease-in-out"
        style={{
          width: 260,
          backgroundColor: 'var(--bg-panel)',
          borderColor: 'var(--border)',
          transform: panelOpen ? 'translateX(0)' : 'translateX(100%)',
          height: '100%',
        }}
      >
        <div className="flex flex-col gap-5 p-4 flex-1">
          <Controls />
          <div className="border-t" style={{ borderColor: 'var(--border)' }} />
          <GridConfig />
          <div className="border-t" style={{ borderColor: 'var(--border)' }} />
          <PresetPicker />
          <div className="border-t" style={{ borderColor: 'var(--border)' }} />
          <TraitFilter />
          {seedMode === 'draw' && (
            <>
              <div className="border-t" style={{ borderColor: 'var(--border)' }} />
              <DrawTool />
            </>
          )}
          <div className="border-t" style={{ borderColor: 'var(--border)' }} />
          <StatsPanel />
        </div>

        {/* Theme toggle at bottom */}
        <div className="p-4 border-t shrink-0" style={{ borderColor: 'var(--border)' }}>
          <div className="text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--text-muted)' }}>
            Theme
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setTheme('light')}
              className="flex-1 py-1.5 rounded text-sm border transition-colors"
              style={{
                borderColor: theme === 'light' ? 'var(--accent)' : 'var(--border)',
                color: theme === 'light' ? 'var(--accent)' : 'var(--text-muted)',
              }}
            >
              ☀️ Day
            </button>
            <button
              onClick={() => setTheme('dark')}
              className="flex-1 py-1.5 rounded text-sm border transition-colors"
              style={{
                borderColor: theme === 'dark' ? 'var(--accent)' : 'var(--border)',
                color: theme === 'dark' ? 'var(--accent)' : 'var(--text-muted)',
              }}
            >
              🌙 Night
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
