import { create } from 'zustand'
import { BigFive, TraitKey, dominantTrait } from '../engine/bigfive'
import { Cell, SeedMode, initGrid } from '../engine/grid'
import { tick } from '../engine/tick'

type Theme = 'dark' | 'light'
type GridSize = 50 | 100 | 150

export type PresetName = 'Agreeable Utopia' | 'Neurotic Collapse' | 'Anxious City' | 'The Hermit Grid'

const PRESETS: Record<PresetName, BigFive> = {
  'Agreeable Utopia':  { O: 0.4, C: 0.5, E: 0.5, A: 0.9, N: 0.1 },
  'Neurotic Collapse': { O: 0.4, C: 0.3, E: 0.4, A: 0.3, N: 0.9 },
  'Anxious City':      { O: 0.4, C: 0.4, E: 0.85, A: 0.4, N: 0.8 },
  'The Hermit Grid':   { O: 0.9, C: 0.6, E: 0.1, A: 0.3, N: 0.3 },
}

interface SimStats {
  population: number
  dominantTrait: TraitKey
  avgAge: number
  birthRate: number
  deathRate: number
}

interface SimState {
  grid: Cell[][]
  gridSize: GridSize
  running: boolean
  speed: number
  generation: number
  theme: Theme
  panelOpen: boolean
  seedMode: SeedMode
  traitFilter: TraitKey | null
  drawTrait: BigFive
  stats: SimStats

  play: () => void
  pause: () => void
  step: () => void
  reset: () => void
  setSpeed: (ms: number) => void
  setGridSize: (size: GridSize) => void
  setSeedMode: (mode: SeedMode) => void
  setTheme: (theme: Theme) => void
  setTraitFilter: (trait: TraitKey | null) => void
  setDrawTrait: (trait: BigFive) => void
  applyPreset: (preset: PresetName) => void
  toggleCell: (x: number, y: number) => void
}

function computeStats(grid: Cell[][], births: number, deaths: number): SimStats {
  let population = 0
  let totalAge = 0
  const traitSums: Record<TraitKey, number> = { O: 0, C: 0, E: 0, A: 0, N: 0 }

  for (const row of grid) {
    for (const cell of row) {
      if (cell.alive) {
        population++
        totalAge += cell.age
        traitSums.O += cell.traits.O
        traitSums.C += cell.traits.C
        traitSums.E += cell.traits.E
        traitSums.A += cell.traits.A
        traitSums.N += cell.traits.N
      }
    }
  }

  const dom: TraitKey =
    population === 0
      ? 'O'
      : dominantTrait({
          O: traitSums.O / population,
          C: traitSums.C / population,
          E: traitSums.E / population,
          A: traitSums.A / population,
          N: traitSums.N / population,
        })

  return {
    population,
    dominantTrait: dom,
    avgAge: population === 0 ? 0 : totalAge / population,
    birthRate: births,
    deathRate: deaths,
  }
}

// Apply preset: use preset as dominant trait with ±0.1 variance per cell
function applyPresetToGrid(grid: Cell[][], preset: BigFive): Cell[][] {
  return grid.map(row =>
    row.map(cell => ({
      ...cell,
      traits: {
        O: Math.min(1, Math.max(0, preset.O + (Math.random() - 0.5) * 0.2)),
        C: Math.min(1, Math.max(0, preset.C + (Math.random() - 0.5) * 0.2)),
        E: Math.min(1, Math.max(0, preset.E + (Math.random() - 0.5) * 0.2)),
        A: Math.min(1, Math.max(0, preset.A + (Math.random() - 0.5) * 0.2)),
        N: Math.min(1, Math.max(0, preset.N + (Math.random() - 0.5) * 0.2)),
      },
    }))
  )
}

let intervalId: ReturnType<typeof setInterval> | null = null

export const useSimStore = create<SimState>((set, get) => ({
  grid: initGrid(100, 'random'),
  gridSize: 100,
  running: false,
  speed: 150,
  generation: 0,
  theme: 'dark',
  panelOpen: true,
  seedMode: 'random',
  traitFilter: null,
  drawTrait: { O: 0.5, C: 0.5, E: 0.5, A: 0.5, N: 0.5 },
  stats: { population: 0, dominantTrait: 'O', avgAge: 0, birthRate: 0, deathRate: 0 },

  play: () => {
    if (get().running) return
    set({ running: true })
    const run = () => {
      const { grid, generation } = get()
      const result = tick(grid)
      set({
        grid: result.grid,
        generation: generation + 1,
        stats: computeStats(result.grid, result.births, result.deaths),
      })
    }
    intervalId = setInterval(run, get().speed)
  },

  pause: () => {
    if (intervalId) { clearInterval(intervalId); intervalId = null }
    set({ running: false })
  },

  step: () => {
    const { grid, generation } = get()
    const result = tick(grid)
    set({
      grid: result.grid,
      generation: generation + 1,
      stats: computeStats(result.grid, result.births, result.deaths),
    })
  },

  reset: () => {
    if (intervalId) { clearInterval(intervalId); intervalId = null }
    const { gridSize, seedMode } = get()
    const grid = initGrid(gridSize, seedMode)
    set({ grid, generation: 0, running: false, stats: computeStats(grid, 0, 0) })
  },

  setSpeed: (ms) => {
    set({ speed: ms })
    if (get().running) {
      if (intervalId) clearInterval(intervalId)
      const run = () => {
        const { grid, generation } = get()
        const result = tick(grid)
        set({
          grid: result.grid,
          generation: generation + 1,
          stats: computeStats(result.grid, result.births, result.deaths),
        })
      }
      intervalId = setInterval(run, ms)
    }
  },

  setGridSize: (size) => {
    if (intervalId) { clearInterval(intervalId); intervalId = null }
    const { seedMode } = get()
    const grid = initGrid(size, seedMode)
    set({ gridSize: size, grid, generation: 0, running: false, stats: computeStats(grid, 0, 0) })
  },

  setSeedMode: (mode) => {
    set({ seedMode: mode })
  },

  setTheme: (theme) => {
    document.documentElement.setAttribute('data-theme', theme)
    set({ theme })
  },

  setTraitFilter: (trait) => set({ traitFilter: trait }),

  setDrawTrait: (trait) => set({ drawTrait: trait }),

  applyPreset: (preset) => {
    if (intervalId) { clearInterval(intervalId); intervalId = null }
    const { gridSize } = get()
    const baseGrid = initGrid(gridSize, 'random')
    const grid = applyPresetToGrid(baseGrid, PRESETS[preset])
    set({ grid, generation: 0, running: false, stats: computeStats(grid, 0, 0) })
  },

  toggleCell: (x, y) => {
    const { grid, drawTrait } = get()
    const next = grid.map((row, ry) =>
      row.map((cell, rx) => {
        if (rx === x && ry === y) {
          return { ...cell, alive: !cell.alive, traits: drawTrait, age: 0 }
        }
        return cell
      })
    )
    set({ grid: next })
  },
}))
