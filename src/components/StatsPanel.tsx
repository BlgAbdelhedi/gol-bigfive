import React from 'react'
import { useSimStore } from '../store/simulation'
import type { TraitKey } from '../engine/bigfive'

const TRAIT_NAMES: Record<TraitKey, string> = {
  O: 'Openness', C: 'Conscientiousness', E: 'Extraversion', A: 'Agreeableness', N: 'Neuroticism',
}
const NIGHT_COLORS: Record<TraitKey, string> = {
  O: '#818cf8', C: '#fbbf24', E: '#fb7185', A: '#34d399', N: '#a78bfa',
}
const DAY_COLORS: Record<TraitKey, string> = {
  O: '#4338ca', C: '#b45309', E: '#be123c', A: '#047857', N: '#6d28d9',
}

function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between items-baseline">
      <span
        className="text-xs uppercase tracking-widest"
        style={{ color: 'var(--text-muted)', fontFamily: "'DM Sans', sans-serif" }}
      >
        {label}
      </span>
      <span
        className="text-base font-bold"
        style={{ color: 'var(--stat-value)', fontFamily: "'Space Mono', monospace" }}
      >
        {value}
      </span>
    </div>
  )
}

export default function StatsPanel() {
  const { stats, generation, theme } = useSimStore()
  const domColor = theme === 'dark'
    ? NIGHT_COLORS[stats.dominantTrait]
    : DAY_COLORS[stats.dominantTrait]

  return (
    <div>
      <div className="text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--text-muted)' }}>
        Live Stats
      </div>
      <div className="flex flex-col gap-2">
        <Stat label="Generation" value={generation} />
        <Stat label="Population" value={stats.population} />
        <Stat
          label="Dominant"
          value={
            <span
              className="text-xs px-2 py-0.5 rounded-full font-semibold"
              style={{ backgroundColor: domColor + '33', color: domColor, fontFamily: "'Space Mono', monospace" }}
            >
              {TRAIT_NAMES[stats.dominantTrait]}
            </span>
          }
        />
        <Stat label="Avg Age" value={stats.avgAge.toFixed(1)} />
        <Stat label="Births/tick" value={stats.birthRate} />
        <Stat label="Deaths/tick" value={stats.deathRate} />
      </div>
    </div>
  )
}
