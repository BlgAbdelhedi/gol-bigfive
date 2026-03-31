import React, { useState } from 'react'
import { useSimStore } from '../store/simulation'
import type { TraitKey } from '../engine/bigfive'

const TRAITS: { key: TraitKey; label: string; nightColor: string; dayColor: string; tooltip: string }[] = [
  {
    key: 'O', label: 'O', nightColor: '#818cf8', dayColor: '#4338ca',
    tooltip: 'Openness — Curiosity, imagination, tolerance for ambiguity. High-O cells are loners — they survive with fewer neighbors than standard rules allow. Sparse but resilient.',
  },
  {
    key: 'C', label: 'C', nightColor: '#fbbf24', dayColor: '#b45309',
    tooltip: 'Conscientiousness — Discipline, reliability, goal-directed behaviour. High-C cells gain stability with age. After 10 ticks, they periodically resist overpopulation death.',
  },
  {
    key: 'E', label: 'E', nightColor: '#fb7185', dayColor: '#be123c',
    tooltip: 'Extraversion — Sociability, positive affect, need for stimulation. High-E cells thrive in crowds — they survive with more neighbors than standard rules allow.',
  },
  {
    key: 'A', label: 'A', nightColor: '#34d399', dayColor: '#047857',
    tooltip: 'Agreeableness — Cooperation, empathy, prosocial orientation. High-A cells lower the birth threshold. New cells are born with 2 live neighbors instead of 3.',
  },
  {
    key: 'N', label: 'N', nightColor: '#a78bfa', dayColor: '#6d28d9',
    tooltip: 'Neuroticism — Emotional instability, stress reactivity, volatility. High-N cells have a random death chance each tick regardless of how good their neighborhood is.',
  },
]

export default function TraitFilter() {
  const { traitFilter, setTraitFilter, theme } = useSimStore()
  const [hoveredKey, setHoveredKey] = useState<TraitKey | null>(null)

  const hoveredTrait = TRAITS.find(t => t.key === hoveredKey)

  return (
    <div>
      <div className="text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--text-muted)' }}>
        Trait Filter
      </div>
      <div className="flex gap-2">
        {TRAITS.map(t => {
          const color = theme === 'dark' ? t.nightColor : t.dayColor
          const active = traitFilter === t.key
          return (
            <button
              key={t.key}
              onClick={() => setTraitFilter(active ? null : t.key)}
              onMouseEnter={() => setHoveredKey(t.key)}
              onMouseLeave={() => setHoveredKey(null)}
              className="flex-1 flex flex-col items-center gap-1 py-1.5 rounded border transition-all duration-150"
              style={{
                borderColor: active ? color : 'var(--border)',
                backgroundColor: active ? color + '22' : 'transparent',
              }}
            >
              <span
                className="w-2 h-2 rounded-full transition-transform duration-300"
                style={{
                  backgroundColor: color,
                  transform: active ? 'scale(1.4)' : 'scale(1)',
                }}
              />
              <span className="text-xs" style={{ color: active ? color : 'var(--text-muted)' }}>
                {t.label}
              </span>
            </button>
          )
        })}
      </div>
      {hoveredTrait && (
        <div
          className="mt-2 p-2 rounded text-xs leading-relaxed"
          style={{
            backgroundColor: 'var(--bg-primary)',
            border: '1px solid var(--border)',
            color: 'var(--text-muted)',
          }}
        >
          {hoveredTrait.tooltip}
        </div>
      )}
    </div>
  )
}
