import React from 'react'
import { useSimStore, PresetName } from '../store/simulation'

const PRESETS: PresetName[] = [
  'Agreeable Utopia',
  'Neurotic Collapse',
  'Anxious City',
  'The Hermit Grid',
]

export default function PresetPicker() {
  const { applyPreset } = useSimStore()

  return (
    <div>
      <div className="text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--text-muted)' }}>
        Personality Preset
      </div>
      <div className="flex flex-col gap-1.5">
        {PRESETS.map(p => (
          <button
            key={p}
            onClick={() => applyPreset(p)}
            className="text-left px-3 py-1.5 rounded text-sm border transition-all duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  )
}
