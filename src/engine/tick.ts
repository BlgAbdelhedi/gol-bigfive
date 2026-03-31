import { Cell, getNeighbors, countAlive } from './grid'
import { survives, born, inheritTraits } from './rules'

export type TickResult = {
  grid: Cell[][]
  births: number
  deaths: number
}

export function tick(grid: Cell[][]): TickResult {
  const size = grid.length
  const next: Cell[][] = []
  let births = 0
  let deaths = 0

  for (let y = 0; y < size; y++) {
    const row: Cell[] = []
    for (let x = 0; x < size; x++) {
      const cell = grid[y][x]
      const neighbors = getNeighbors(grid, x, y)
      const aliveCount = countAlive(neighbors)

      if (cell.alive) {
        const surviveResult = survives(cell, aliveCount)
        // Check if C immunity was used
        const { C } = cell.traits
        const usedCBonus =
          C > 0.7 &&
          cell.age > 10 &&
          cell.ticksSinceConscBonus >= 5 &&
          aliveCount > (cell.traits.E > 0.7 ? 4 : 3)

        if (surviveResult) {
          row.push({
            ...cell,
            age: cell.age + 1,
            ticksSinceConscBonus: usedCBonus ? 0 : cell.ticksSinceConscBonus + 1,
          })
        } else {
          deaths++
          row.push({ alive: false, traits: cell.traits, age: 0, ticksSinceConscBonus: 0 })
        }
      } else {
        const neighborTraits = neighbors.map(n => n.traits)
        if (born(aliveCount, neighborTraits)) {
          births++
          row.push({
            alive: true,
            traits: inheritTraits(neighbors),
            age: 0,
            ticksSinceConscBonus: 0,
          })
        } else {
          row.push({ ...cell })
        }
      }
    }
    next.push(row)
  }

  return { grid: next, births, deaths }
}
