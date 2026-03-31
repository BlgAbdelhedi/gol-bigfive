import React from 'react'
import { useSimStore } from '../store/simulation'

export default function Topbar() {
  const { theme, setTheme } = useSimStore()

  return (
    <div
      className="flex items-center justify-between px-4 h-12 shrink-0 border-b"
      style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border)' }}
    >
      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, color: 'var(--accent)' }}>
        GoL × Big Five
      </span>
      <button
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        className="text-lg transition-transform duration-300 hover:scale-110"
        style={{ transform: theme === 'dark' ? 'rotate(0deg)' : 'rotate(180deg)' }}
        title="Toggle theme"
      >
        {theme === 'dark' ? '🌙' : '☀️'}
      </button>
    </div>
  )
}
