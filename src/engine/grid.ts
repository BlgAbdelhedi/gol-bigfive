import { BigFive, randomBigFive, TRAIT_KEYS, TraitKey } from './bigfive'

export type SeedMode = 'random' | 'clustered' | 'draw'

export type Cell = {
  alive: boolean
  traits: BigFive
  age: number
  ticksSinceConscBonus: number
}

function deadCell(): Cell {
  return { alive: false, traits: randomBigFive(), age: 0, ticksSinceConscBonus: 0 }
}

// Returns a trait vector with one dominant trait
function traitProfile(dominant: TraitKey): BigFive {
  const base: BigFive = { O: 0.2, C: 0.2, E: 0.2, A: 0.2, N: 0.2 }
  base[dominant] = 0.8 + Math.random() * 0.2
  // low noise on others
  for (const k of TRAIT_KEYS) {
    if (k !== dominant) base[k] = 0.1 + Math.random() * 0.25
  }
  return base
}

export function initGrid(size: number, mode: SeedMode): Cell[][] {
  const grid: Cell[][] = []

  for (let y = 0; y < size; y++) {
    const row: Cell[] = []
    for (let x = 0; x < size; x++) {
      if (mode === 'random') {
        row.push({
          alive: Math.random() < 0.35,
          traits: randomBigFive(),
          age: 0,
          ticksSinceConscBonus: 0,
        })
      } else if (mode === 'clustered') {
        // Divide into 5 zones based on position
        const zones: TraitKey[] = ['O', 'C', 'E', 'A', 'N']
        // Diagonal zones: split by angle from center
        const cx = size / 2
        const cy = size / 2
        const dx = x - cx
        const dy = y - cy
        const angle = (Math.atan2(dy, dx) + Math.PI) / (2 * Math.PI) // 0..1
        const zoneIdx = Math.floor(angle * 5) % 5
        row.push({
          alive: Math.random() < 0.35,
          traits: traitProfile(zones[zoneIdx]),
          age: 0,
          ticksSinceConscBonus: 0,
        })
      } else {
        // draw mode — start empty
        row.push(deadCell())
      }
    }
    grid.push(row)
  }

  return grid
}

export function getNeighbors(grid: Cell[][], x: number, y: number): Cell[] {
  const size = grid.length
  const neighbors: Cell[] = []
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      if (dx === 0 && dy === 0) continue
      const nx = ((x + dx) + size) % size
      const ny = ((y + dy) + size) % size
      neighbors.push(grid[ny][nx])
    }
  }
  return neighbors
}

export function countAlive(neighbors: Cell[]): number {
  return neighbors.filter(n => n.alive).length
}
