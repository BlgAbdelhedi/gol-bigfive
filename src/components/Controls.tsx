import React from 'react'
import { useSimStore } from '../store/simulation'

export default function Controls() {
  const { running, play, pause, step, reset } = useSimStore()

  const btnClass =
    'px-3 py-1.5 rounded text-sm font-medium transition-colors duration-150 border'

  return (
    <div>
      <div className="text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--text-muted)', fontFamily: "'DM Sans', sans-serif" }}>
        Simulation
      </div>
      <div className="flex gap-2 flex-wrap">
        <button
          className={btnClass}
          style={{
            backgroundColor: running ? 'transparent' : 'var(--accent)',
            borderColor: 'var(--accent)',
            color: running ? 'var(--text-muted)' : '#fff',
          }}
          onClick={play}
          disabled={running}
        >
          ▶ Play
        </button>
        <button
          className={btnClass}
          style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}
          onClick={pause}
          disabled={!running}
        >
          ⏸ Pause
        </button>
        <button
          className={btnClass}
          style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}
          onClick={step}
          disabled={running}
        >
          ⏭ Step
        </button>
        <button
          className={btnClass}
          style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
          onClick={reset}
        >
          ↺ Reset
        </button>
      </div>
    </div>
  )
}
