import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { tick } from '../tick'
import { initGrid } from '../grid'
import type { Cell } from '../grid'

function makeDeadGrid(size: number): Cell[][] {
  const grid: Cell[][] = []
  for (let y = 0; y < size; y++) {
    const row: Cell[] = []
    for (let x = 0; x < size; x++) {
      row.push({ alive: false, traits: { O: 0.5, C: 0.5, E: 0.5, A: 0.5, N: 0.5 }, age: 0, ticksSinceConscBonus: 0 })
    }
    grid.push(row)
  }
  return grid
}

// 2x2 stable block (in a 6x6 grid, placed at 2,2)
function makeBlockGrid(): Cell[][] {
  const grid = makeDeadGrid(6)
  const t = { O: 0.1, C: 0.1, E: 0.1, A: 0.1, N: 0.1 }
  grid[2][2] = { alive: true, traits: t, age: 1, ticksSinceConscBonus: 0 }
  grid[2][3] = { alive: true, traits: t, age: 1, ticksSinceConscBonus: 0 }
  grid[3][2] = { alive: true, traits: t, age: 1, ticksSinceConscBonus: 0 }
  grid[3][3] = { alive: true, traits: t, age: 1, ticksSinceConscBonus: 0 }
  return grid
}

describe('tick', () => {
  beforeEach(() => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5)
    return undefined
  })
  afterEach(() => { vi.restoreAllMocks() })

  it('returns a new grid object (immutable)', () => {
    const grid = initGrid(10, 'random')
    const result = tick(grid)
    expect(result.grid).not.toBe(grid)
  })

  it('on all-dead grid returns all-dead grid', () => {
    const grid = makeDeadGrid(10)
    const result = tick(grid)
    for (const row of result.grid) {
      for (const cell of row) {
        expect(cell.alive).toBe(false)
      }
    }
  })

  it('on stable 2×2 block returns identical alive pattern', () => {
    const grid = makeBlockGrid()
    const result = tick(grid)
    // All 4 block cells should still be alive
    expect(result.grid[2][2].alive).toBe(true)
    expect(result.grid[2][3].alive).toBe(true)
    expect(result.grid[3][2].alive).toBe(true)
    expect(result.grid[3][3].alive).toBe(true)
  })

  it('births count matches actual new alive cells', () => {
    const grid = initGrid(20, 'random')
    const result = tick(grid)
    let actualBirths = 0
    for (let y = 0; y < 20; y++) {
      for (let x = 0; x < 20; x++) {
        if (result.grid[y][x].alive && !grid[y][x].alive) actualBirths++
      }
    }
    expect(result.births).toBe(actualBirths)
  })

  it('deaths count matches actual newly dead cells', () => {
    const grid = initGrid(20, 'random')
    const result = tick(grid)
    let actualDeaths = 0
    for (let y = 0; y < 20; y++) {
      for (let x = 0; x < 20; x++) {
        if (!result.grid[y][x].alive && grid[y][x].alive) actualDeaths++
      }
    }
    expect(result.deaths).toBe(actualDeaths)
  })

  it('increments age for surviving cells', () => {
    const grid = makeBlockGrid()
    const result = tick(grid)
    // Block cells survive — age should be 2 (was 1)
    expect(result.grid[2][2].age).toBe(2)
  })

  it('resets age to 0 for newborn cells', () => {
    const grid = initGrid(20, 'random')
    const result = tick(grid)
    for (let y = 0; y < 20; y++) {
      for (let x = 0; x < 20; x++) {
        if (result.grid[y][x].alive && !grid[y][x].alive) {
          expect(result.grid[y][x].age).toBe(0)
        }
      }
    }
  })

  it('newborn cell has inherited trait vector from parents', () => {
    const grid = initGrid(20, 'random')
    const result = tick(grid)
    for (let y = 0; y < 20; y++) {
      for (let x = 0; x < 20; x++) {
        if (result.grid[y][x].alive && !grid[y][x].alive) {
          const t = result.grid[y][x].traits
          for (const k of ['O','C','E','A','N'] as const) {
            expect(t[k]).toBeGreaterThanOrEqual(0)
            expect(t[k]).toBeLessThanOrEqual(1)
          }
        }
      }
    }
  })
})
