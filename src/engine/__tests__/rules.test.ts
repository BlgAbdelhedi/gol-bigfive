import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { survives, born } from '../rules'
import type { Cell } from '../grid'

function makeCell(overrides: Partial<Cell> = {}): Cell {
  return {
    alive: true,
    traits: { O: 0.1, C: 0.1, E: 0.1, A: 0.1, N: 0.1 },
    age: 0,
    ticksSinceConscBonus: 0,
    ...overrides,
  }
}

describe('survives', () => {
  beforeEach(() => {
    // Disable Neuroticism randomness
    vi.spyOn(Math, 'random').mockReturnValue(0.5)
    return undefined
  })
  afterEach(() => { vi.restoreAllMocks() })

  it('standard cell survives with 2 neighbors', () => {
    expect(survives(makeCell(), 2)).toBe(true)
  })

  it('standard cell survives with 3 neighbors', () => {
    expect(survives(makeCell(), 3)).toBe(true)
  })

  it('standard cell dies with 1 neighbor', () => {
    expect(survives(makeCell(), 1)).toBe(false)
  })

  it('standard cell dies with 4 neighbors', () => {
    expect(survives(makeCell(), 4)).toBe(false)
  })

  it('high-O cell (O=0.8) survives with 1 neighbor', () => {
    const cell = makeCell({ traits: { O: 0.8, C: 0.1, E: 0.1, A: 0.1, N: 0.1 } })
    expect(survives(cell, 1)).toBe(true)
  })

  it('high-E cell (E=0.8) survives with 4 neighbors', () => {
    const cell = makeCell({ traits: { O: 0.1, C: 0.1, E: 0.8, A: 0.1, N: 0.1 } })
    expect(survives(cell, 4)).toBe(true)
  })

  it('high-N cell (N=0.7) has nonzero death probability in ideal conditions', () => {
    vi.restoreAllMocks()
    let deaths = 0
    const cell = makeCell({ traits: { O: 0.1, C: 0.1, E: 0.1, A: 0.1, N: 0.7 } })
    for (let i = 0; i < 1000; i++) {
      if (!survives(cell, 2)) deaths++
    }
    expect(deaths).toBeGreaterThan(0)
    expect(deaths).toBeLessThan(1000)
  })
})

describe('born', () => {
  it('high-A dead cell born with 2 alive neighbors', () => {
    const aTraits = [{ O: 0.1, C: 0.1, E: 0.1, A: 0.9, N: 0.1 }, { O: 0.1, C: 0.1, E: 0.1, A: 0.9, N: 0.1 }]
    expect(born(2, aTraits)).toBe(true)
  })

  it('standard dead cell NOT born with 2 alive neighbors', () => {
    const lowTraits = [{ O: 0.1, C: 0.1, E: 0.1, A: 0.1, N: 0.1 }, { O: 0.1, C: 0.1, E: 0.1, A: 0.1, N: 0.1 }]
    expect(born(2, lowTraits)).toBe(false)
  })

  it('born() returns false with 0 alive neighbors regardless of traits', () => {
    expect(born(0, [])).toBe(false)
  })

  it('standard cell born with exactly 3 neighbors', () => {
    const t = [{ O: 0.1, C: 0.1, E: 0.1, A: 0.1, N: 0.1 }]
    expect(born(3, t)).toBe(true)
  })
})
