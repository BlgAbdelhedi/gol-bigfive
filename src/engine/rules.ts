import { BigFive } from './bigfive'
import { Cell } from './grid'
import { blendTraits, mutate } from './bigfive'

export function survives(cell: Cell, aliveNeighbors: number): boolean {
  const { O, C, E, N } = cell.traits

  // Neuroticism random death
  if (N > 0.8 && Math.random() < 0.20) return false
  if (N > 0.6 && Math.random() < 0.10) return false

  const minNeighbors = O > 0.7 ? 1 : 2
  const maxNeighbors = E > 0.7 ? 4 : 3

  // Conscientiousness overpopulation immunity
  if (aliveNeighbors > maxNeighbors) {
    if (C > 0.7 && cell.age > 10 && cell.ticksSinceConscBonus >= 5) {
      return true // immune this tick (caller must update ticksSinceConscBonus)
    }
    return false
  }

  return aliveNeighbors >= minNeighbors
}

export function born(aliveNeighbors: number, neighborTraits: BigFive[]): boolean {
  const aliveTraits = neighborTraits.slice(0, aliveNeighbors)
  const minBirth = aliveTraits.some(t => t.A > 0.7) ? 2 : 3
  return aliveNeighbors === minBirth || aliveNeighbors === 3
}

export function inheritTraits(parents: Cell[]): BigFive {
  const alive = parents.filter(p => p.alive)
  if (alive.length === 0) return mutate({ O: 0.5, C: 0.5, E: 0.5, A: 0.5, N: 0.5 })
  return mutate(blendTraits(alive.map(p => p.traits)))
}
