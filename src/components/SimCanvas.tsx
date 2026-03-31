import React, { useRef, useEffect, useCallback } from 'react'
import { useSimStore } from '../store/simulation'
import { CanvasRenderer } from '../renderer/canvas'
import { dominantTrait } from '../engine/bigfive'

export default function SimCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rendererRef = useRef(new CanvasRenderer())
  const rafRef = useRef<number>(0)
  const prevGridRef = useRef<Set<string>>(new Set())

  const { grid, theme, traitFilter, seedMode, toggleCell } = useSimStore()

  // Draw loop
  const draw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const size = grid.length
    const currentAlive = new Set<string>()
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (grid[y][x].alive) currentAlive.add(`${x},${y}`)
      }
    }

    const prev = prevGridRef.current
    const newBirths = new Set<string>()
    const newDeaths = new Set<string>()
    for (const key of currentAlive) {
      if (!prev.has(key)) newBirths.add(key)
    }
    for (const key of prev) {
      if (!currentAlive.has(key)) newDeaths.add(key)
    }
    prevGridRef.current = currentAlive

    rendererRef.current.draw(ctx, grid, theme, traitFilter, newBirths, newDeaths, performance.now())
  }, [grid, theme, traitFilter])

  useEffect(() => {
    rafRef.current = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(rafRef.current)
  }, [draw])

  // Resize canvas to fill container
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const setSize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      canvas.width = parent.clientWidth / 1.85
      canvas.height = parent.clientHeight
    }
    const resizeObserver = new ResizeObserver(setSize)
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement)
      setSize()
    }
    return () => resizeObserver.disconnect()
  }, [])

  // Reset renderer on grid size/mode change
  useEffect(() => {
    rendererRef.current.reset()
    prevGridRef.current = new Set()
  }, [grid.length])

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      if (seedMode !== 'draw') return
      const canvas = canvasRef.current
      if (!canvas) return
      const rect = canvas.getBoundingClientRect()
      const size = grid.length
      const cellSize = Math.min(canvas.width, canvas.height) / size
      const x = Math.floor((e.clientX - rect.left) / cellSize)
      const y = Math.floor((e.clientY - rect.top) / cellSize)
      if (x >= 0 && x < size && y >= 0 && y < size) {
        toggleCell(x, y)
      }
    },
    [seedMode, grid.length, toggleCell]
  )

  return (
    <canvas
      ref={canvasRef}
      className="flex-1 block w-full h-full"
      style={{ cursor: seedMode === 'draw' ? 'crosshair' : 'default' }}
      onClick={handleClick}
    />
  )
}
