import { Cell } from '../engine/grid'
import { dominantTrait, TraitKey } from '../engine/bigfive'

const TRAIT_COLORS_NIGHT: Record<TraitKey, string> = {
  O: '#818cf8',
  C: '#fbbf24',
  E: '#fb7185',
  A: '#34d399',
  N: '#a78bfa',
}

const TRAIT_COLORS_DAY: Record<TraitKey, string> = {
  O: '#4338ca',
  C: '#b45309',
  E: '#be123c',
  A: '#047857',
  N: '#6d28d9',
}

export function traitColor(cell: Cell, theme: 'dark' | 'light'): string {
  const key = dominantTrait(cell.traits)
  return theme === 'dark' ? TRAIT_COLORS_NIGHT[key] : TRAIT_COLORS_DAY[key]
}

export function traitColorByKey(key: TraitKey, theme: 'dark' | 'light'): string {
  return theme === 'dark' ? TRAIT_COLORS_NIGHT[key] : TRAIT_COLORS_DAY[key]
}

type GhostEntry = { x: number; y: number; color: string; tick: number }
type PulseEntry = { x: number; y: number; color: string; born: number }

export class CanvasRenderer {
  private ghosts: GhostEntry[] = []
  private pulses: PulseEntry[] = []
  private currentTick = 0

  draw(
    ctx: CanvasRenderingContext2D,
    grid: Cell[][],
    theme: 'dark' | 'light',
    traitFilter: TraitKey | null,
    newBirths: Set<string>,
    newDeaths: Set<string>,
    now: number
  ) {
    const size = grid.length
    const w = ctx.canvas.width
    const h = ctx.canvas.height
    const cellSize = Math.min(w, h) / size

    // Background
    if (theme === 'dark') {
      const grad = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) / 1.5)
      grad.addColorStop(0, '#060612')
      grad.addColorStop(1, '#020208')
      ctx.fillStyle = grad
    } else {
      ctx.fillStyle = '#e8edf8'
    }
    ctx.fillRect(0, 0, w, h)

    // Scanlines (night only)
    if (theme === 'dark') {
      ctx.save()
      ctx.globalAlpha = 0.03
      ctx.fillStyle = '#ffffff'
      for (let sy = 0; sy < h; sy += 2) {
        ctx.fillRect(0, sy, w, 1)
      }
      ctx.restore()
    }

    // Track new ghosts from this tick
    for (const key of newDeaths) {
      const [xStr, yStr] = key.split(',')
      const x = parseInt(xStr)
      const y = parseInt(yStr)
      const cell = grid[y]?.[x]
      if (cell) {
        this.ghosts.push({
          x, y,
          color: traitColor(cell, theme),
          tick: this.currentTick,
        })
      }
    }

    // Track new pulses
    for (const key of newBirths) {
      const [xStr, yStr] = key.split(',')
      const x = parseInt(xStr)
      const y = parseInt(yStr)
      const cell = grid[y]?.[x]
      if (cell) {
        this.pulses.push({
          x, y,
          color: traitColor(cell, theme),
          born: now,
        })
      }
    }

    // Render ghost trails (3 ticks, opacity 0.3 → 0.1 → 0.03)
    const ghostOpacities = [0.3, 0.1, 0.03]
    ctx.save()
    for (const ghost of this.ghosts) {
      const age = this.currentTick - ghost.tick
      if (age >= 3) continue
      const opacity = ghostOpacities[age]
      const cx = (ghost.x + 0.5) * cellSize
      const cy = (ghost.y + 0.5) * cellSize
      const r = cellSize * 0.4
      ctx.globalAlpha = opacity
      ctx.fillStyle = ghost.color
      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.restore()
    // Prune old ghosts
    this.ghosts = this.ghosts.filter(g => this.currentTick - g.tick < 3)

    // Batch cells by trait color for shadow performance
    const batches = new Map<string, { cell: Cell; x: number; y: number }[]>()

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const cell = grid[y][x]
        if (!cell.alive) continue

        // Trait filter: skip cells that don't match
        if (traitFilter !== null && dominantTrait(cell.traits) !== traitFilter) continue

        const color = traitColor(cell, theme)
        if (!batches.has(color)) batches.set(color, [])
        batches.get(color)!.push({ cell, x, y })
      }
    }

    for (const [color, cells] of batches) {
      ctx.save()
      ctx.shadowBlur = theme === 'dark' ? 10 : 6
      ctx.shadowColor = color + (theme === 'dark' ? 'aa' : '88')
      ctx.fillStyle = color

      for (const { cell, x, y } of cells) {
        const cx = (x + 0.5) * cellSize
        const cy = (y + 0.5) * cellSize
        const alpha = 0.5 + Math.min(cell.age / 20, 1) * 0.5
        ctx.globalAlpha = alpha

        // Birth pulse
        const pulse = this.pulses.find(p => p.x === x && p.y === y)
        let r = cellSize * 0.42
        if (pulse) {
          const elapsed = now - pulse.born
          if (elapsed < 200) {
            const t = elapsed / 200
            r = cellSize * (1.3 - 0.88 * t) * 0.42
          }
        }

        ctx.beginPath()
        ctx.arc(cx, cy, r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.restore()
    }

    // Prune old pulses
    this.pulses = this.pulses.filter(p => now - p.born < 200)

    this.currentTick++
  }

  reset() {
    this.ghosts = []
    this.pulses = []
    this.currentTick = 0
  }
}
