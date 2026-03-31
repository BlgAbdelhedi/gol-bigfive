export type BigFive = { O: number; C: number; E: number; A: number; N: number }

export type TraitKey = keyof BigFive

export const TRAIT_KEYS: TraitKey[] = ['O', 'C', 'E', 'A', 'N']

export function randomBigFive(): BigFive {
  return {
    O: Math.random(),
    C: Math.random(),
    E: Math.random(),
    A: Math.random(),
    N: Math.random(),
  }
}

export function blendTraits(parents: BigFive[]): BigFive {
  if (parents.length === 0) return randomBigFive()
  const result = { O: 0, C: 0, E: 0, A: 0, N: 0 }
  for (const p of parents) {
    result.O += p.O
    result.C += p.C
    result.E += p.E
    result.A += p.A
    result.N += p.N
  }
  const n = parents.length
  return {
    O: Math.min(1, Math.max(0, result.O / n)),
    C: Math.min(1, Math.max(0, result.C / n)),
    E: Math.min(1, Math.max(0, result.E / n)),
    A: Math.min(1, Math.max(0, result.A / n)),
    N: Math.min(1, Math.max(0, result.N / n)),
  }
}

export function mutate(traits: BigFive): BigFive {
  const dom = dominantTrait(traits)
  const mutated: BigFive = { O: 0, C: 0, E: 0, A: 0, N: 0 }
  for (const key of TRAIT_KEYS) {
    mutated[key] = Math.min(1, Math.max(0, traits[key] + (Math.random() - 0.5) * 0.1))
  }
  // Amplify dominant trait
  mutated[dom] = Math.min(1, mutated[dom] * 1.05)
  return mutated
}

export function dominantTrait(traits: BigFive): TraitKey {
  let best: TraitKey = 'O'
  for (const key of TRAIT_KEYS) {
    if (traits[key] > traits[best]) best = key
  }
  return best
}
