import { describe, it, expect, vi } from 'vitest'
import { randomBigFive, blendTraits, mutate, dominantTrait, TRAIT_KEYS } from '../bigfive'

describe('randomBigFive', () => {
  it('returns values between 0 and 1 for all traits', () => {
    const bf = randomBigFive()
    for (const k of TRAIT_KEYS) {
      expect(bf[k]).toBeGreaterThanOrEqual(0)
      expect(bf[k]).toBeLessThanOrEqual(1)
    }
  })

  it('returns different values on successive calls', () => {
    const a = randomBigFive()
    const b = randomBigFive()
    const same = TRAIT_KEYS.every(k => a[k] === b[k])
    expect(same).toBe(false)
  })
})

describe('blendTraits', () => {
  it('returns average of two identical trait vectors', () => {
    const t = { O: 0.6, C: 0.4, E: 0.7, A: 0.3, N: 0.5 }
    const result = blendTraits([t, t])
    for (const k of TRAIT_KEYS) {
      expect(result[k]).toBeCloseTo(t[k])
    }
  })

  it('clamps output to 0–1', () => {
    const a = { O: 1, C: 1, E: 1, A: 1, N: 1 }
    const b = { O: 0, C: 0, E: 0, A: 0, N: 0 }
    const result = blendTraits([a, b])
    for (const k of TRAIT_KEYS) {
      expect(result[k]).toBeGreaterThanOrEqual(0)
      expect(result[k]).toBeLessThanOrEqual(1)
    }
  })
})

describe('mutate', () => {
  it('shifts values by no more than 0.1 per trait', () => {
    const t = { O: 0.5, C: 0.5, E: 0.5, A: 0.5, N: 0.5 }
    for (let i = 0; i < 100; i++) {
      const m = mutate(t)
      for (const k of TRAIT_KEYS) {
        expect(Math.abs(m[k] - t[k])).toBeLessThanOrEqual(0.1 + 0.001) // +epsilon for amplify
      }
    }
  })

  it('clamps output to 0–1', () => {
    const extreme = { O: 0.99, C: 0.01, E: 0.99, A: 0.01, N: 0.99 }
    for (let i = 0; i < 100; i++) {
      const m = mutate(extreme)
      for (const k of TRAIT_KEYS) {
        expect(m[k]).toBeGreaterThanOrEqual(0)
        expect(m[k]).toBeLessThanOrEqual(1)
      }
    }
  })
})

describe('dominantTrait', () => {
  it('returns correct key for known vector', () => {
    expect(dominantTrait({ O: 0.1, C: 0.2, E: 0.9, A: 0.3, N: 0.4 })).toBe('E')
    expect(dominantTrait({ O: 0.1, C: 0.2, E: 0.3, A: 0.95, N: 0.4 })).toBe('A')
    expect(dominantTrait({ O: 0.8, C: 0.2, E: 0.3, A: 0.4, N: 0.4 })).toBe('O')
  })
})
