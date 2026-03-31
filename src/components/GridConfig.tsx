import React from 'react'
import { useSimStore } from '../store/simulation'
import type { SeedMode } from '../engine/grid'

const SIZES = [50, 100, 150] as const
const SEED_MODES: { value: SeedMode; label: string }[] = [
  { value: 'random', label: 'Random' },
  { value: 'clustered', label: 'Trait-clustered' },
  { value: 'draw', label: 'Draw' },
]

export default function GridConfig() {
  const { gridSize, setGridSize, seedMode, setSeedMode, speed, setSpeed } = useSimStore()

  return (
    <div className="flex flex-col gap-4">
      {/* Speed */}
      <div>
        <div className="text-xs uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)' }}>
          Speed
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Fast</span>
          <input
            type="range"
            min={50}
            max={1000}
            step={50}
            value={speed}
            onChange={e => setSpeed(Number(e.target.value))}
            className="flex-1 accent-[var(--accent)]"
          />
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Slow</span>
        </div>
        <div className="text-xs text-center mt-0.5" style={{ color: 'var(--text-muted)' }}>{speed}ms</div>
      </div>

      {/* Grid Size */}
      <div>
        <div className="text-xs uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)' }}>
          Grid Size
        </div>
        <div className="flex gap-2">
          {SIZES.map(s => (
            <button
              key={s}
              onClick={() => setGridSize(s)}
              className="flex-1 py-1 rounded text-xs border transition-colors"
              style={{
                borderColor: gridSize === s ? 'var(--accent)' : 'var(--border)',
                color: gridSize === s ? 'var(--accent)' : 'var(--text-muted)',
                backgroundColor: 'transparent',
              }}
            >
              {s}×{s}
            </button>
          ))}
        </div>
      </div>

      {/* Seed Mode */}
      <div>
        <div className="text-xs uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)' }}>
          Seed Mode
        </div>
        <select
          value={seedMode}
          onChange={e => setSeedMode(e.target.value as SeedMode)}
          className="w-full px-2 py-1.5 rounded text-sm border outline-none"
          style={{
            backgroundColor: 'var(--bg-primary)',
            borderColor: 'var(--border)',
            color: 'var(--text-primary)',
          }}
        >
          {SEED_MODES.map(m => (
            <option key={m.value} value={m.value}>{m.label}</option>
          ))}
        </select>
      </div>
    </div>
  )
}
