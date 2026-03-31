import React from 'react'
import { useSimStore } from '../store/simulation'
import type { TraitKey } from '../engine/bigfive'

const TRAIT_PROFILES: { key: TraitKey; label: string; traits: Record<string, number> }[] = [
  { key: 'O', label: 'Openness', traits: { O: 0.9, C: 0.3, E: 0.2, A: 0.3, N: 0.2 } },
  { key: 'C', label: 'Conscientious', traits: { O: 0.3, C: 0.9, E: 0.3, A: 0.4, N: 0.2 } },
  { key: 'E', label: 'Extravert', traits: { O: 0.4, C: 0.4, E: 0.9, A: 0.5, N: 0.3 } },
  { key: 'A', label: 'Agreeable', traits: { O: 0.4, C: 0.5, E: 0.5, A: 0.9, N: 0.1 } },
  { key: 'N', label: 'Neurotic', traits: { O: 0.3, C: 0.2, E: 0.4, A: 0.3, N: 0.9 } },
]

const NIGHT: Record<TraitKey, string> = {
  O: '#818cf8', C: '#fbbf24', E: '#fb7185', A: '#34d399', N: '#a78bfa',
}
const DAY: Record<TraitKey, string> = {
  O: '#4338ca', C: '#b45309', E: '#be123c', A: '#047857', N: '#6d28d9',
}

export default function DrawTool() {
  const { drawTrait, setDrawTrait, theme } = useSimStore()

  return (
    <div>
      <div className="text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--text-muted)' }}>
        Draw Tool
      </div>
      <div className="flex flex-col gap-1.5 mb-2">
        {TRAIT_PROFILES.map(p => {
          const color = theme === 'dark' ? NIGHT[p.key] : DAY[p.key]
          const active = drawTrait[p.key as keyof typeof drawTrait] > 0.7
          return (
            <button
              key={p.key}
              onClick={() => setDrawTrait(p.traits as any)}
              className="text-left px-3 py-1 rounded text-xs border transition-all"
              style={{
                borderColor: active ? color : 'var(--border)',
                color: active ? color : 'var(--text-muted)',
                backgroundColor: active ? color + '22' : 'transparent',
              }}
            >
              {p.label}
            </button>
          )
        })}
      </div>
      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
        Click canvas to place cells
      </p>
    </div>
  )
}
