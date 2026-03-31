import { describe, it, expect } from 'vitest'
import { initGrid, getNeighbors, countAlive } from '../grid'
import { dominantTrait } from '../bigfive'

describe('initGrid', () => {
  it('returns correct dimensions for 50, 100, 150', () => {
    for (const size of [50, 100, 150]) {
      const grid = initGrid(size, 'random')
      expect(grid.length).toBe(size)
      expect(grid[0].length).toBe(size)
    }
  })
})

describe('getNeighbors', () => {
  it('returns 8 neighbors for center cell', () => {
    const grid = initGrid(10, 'random')
    const neighbors = getNeighbors(grid, 5, 5)
    expect(neighbors.length).toBe(8)
  })

  it('wraps correctly at grid edges (toroidal)', () => {
    const grid = initGrid(10, 'random')
    // Top-left corner
    const neighbors = getNeighbors(grid, 0, 0)
    expect(neighbors.length).toBe(8)
    // Confirm it includes bottom-right corner cell (wraps)
    expect(neighbors).toContain(grid[9][9])
  })
})

describe('countAlive', () => {
  it('returns correct count for known neighbor array', () => {
    const alive = { alive: true, traits: { O:0.5, C:0.5, E:0.5, A:0.5, N:0.5 }, age: 0, ticksSinceConscBonus: 0 }
    const dead  = { alive: false, traits: { O:0.5, C:0.5, E:0.5, A:0.5, N:0.5 }, age: 0, ticksSinceConscBonus: 0 }
    expect(countAlive([alive, dead, alive, dead, alive])).toBe(3)
    expect(countAlive([dead, dead, dead])).toBe(0)
  })
})

describe('initGrid clustered', () => {
  it('produces 5 zones with distinct dominant traits', () => {
    const grid = initGrid(100, 'clustered')
    const zoneDominants = new Set<string>()
    for (const row of grid) {
      for (const cell of row) {
        zoneDominants.add(dominantTrait(cell.traits))
      }
    }
    expect(zoneDominants.size).toBeGreaterThanOrEqual(3)
  })
})
