# GoL × Big Five

> *What if Conway's cells had personalities? A simulation where survival depends not just on neighbors, but on who you are.*

Conway's Game of Life where every cell carries a **Big Five personality vector** that modifies how it lives, dies, and reproduces. The result is emergent, personality-driven ecosystems — culture clashes at trait borders, neurotic colonies collapsing unpredictably, agreeable clusters spreading like wildfire.

Part simulation. Part art piece. Part psychology toy.

---

## Live Demo

[Demo](https://blgabdelhedi.github.io/gol-bigfive/)


---

## What Makes This Different

Standard GoL gives every cell identical rules. This simulation assigns each cell a personality profile across five dimensions — **O**penness, **C**onscientiousness, **E**xtraversion, **A**greeableness, **N**euroticism — and lets those traits bend the rules of survival.

Loners thrive in isolation. Extraverts need the crowd. Agreeable cells spread faster. Neurotic cells can collapse even in ideal conditions. Cells pass traits to their children, with mutation — so colonies evolve over generations, not just spatially but personality-wise.

---

## The Big Five Personality Model

The Big Five (OCEAN) is the most empirically validated framework in personality psychology. It emerged from factor analysis of thousands of personality descriptors across cultures and languages — five dimensions that consistently account for the broadest variance in human behaviour. Each dimension is a continuous spectrum, not a category.

---

### O — Openness to Experience
*The dimension of curiosity, imagination, and tolerance for ambiguity.*

High Openness correlates with intellectual curiosity, aesthetic sensitivity, willingness to entertain unconventional ideas, and comfort with ambiguity. High-O individuals seek novelty, think in abstractions, and often thrive in environments others find too unstructured or isolating.

Low Openness correlates with preference for routine, concrete thinking, conventional values, and comfort in familiar environments. Not a deficit — low-O individuals are often highly reliable and well-adapted to stable, well-defined contexts.

**In the simulation:** High-O cells survive with fewer neighbors than standard rules require. They are the isolates — thriving at the edges of colonies where other trait profiles would die off. In trait-clustered mode, Openness zones tend to form sparse, resilient networks that persist long after denser colonies have collapsed.

*Effect activates at O > 0.7. Color: Electric Indigo `#818cf8`*

---

### C — Conscientiousness
*The dimension of discipline, organisation, and goal-directed behaviour.*

High Conscientiousness correlates with self-regulation, reliability, long-term planning, persistence under pressure, and resistance to impulsive behaviour. High-C individuals tend to build durable structures and maintain them over time.

Low Conscientiousness correlates with spontaneity, flexibility, and susceptibility to distraction. Associated with creative divergence in some contexts, and with instability in others.

**In the simulation:** High-C cells gain a stability bonus as they age. After surviving ten ticks, they develop periodic immunity to overpopulation — once every five ticks, a high-C cell that should die from crowding survives instead. Conscientious zones age visibly — their cells are among the brightest on the canvas.

*Effect activates at C > 0.7 + age > 10. Color: Bioluminescent Amber `#fbbf24`*

---

### E — Extraversion
*The dimension of sociability, positive affect, and sensitivity to reward.*

High Extraversion correlates with deriving energy from social interaction, assertiveness, positive emotional baseline, and preference for stimulating environments. Extraverts are energised by density — they perform better in active, connected, high-input conditions.

Low Extraversion (Introversion) correlates with deriving energy from solitude, preference for depth over breadth, and lower baseline stimulation needs. Not shyness — introversion is about energy, not anxiety.

**In the simulation:** High-E cells survive in denser neighbourhoods than standard rules permit. Extraversion zones form the densest, most active regions of the grid — bright, crowded, visually alive. They are also the most vulnerable to underpopulation; when the crowd thins, extraverted cells are the first to go.

*Effect activates at E > 0.7. Color: Coral Pulse `#fb7185`*

---

### A — Agreeableness
*The dimension of cooperation, empathy, and prosocial orientation.*

High Agreeableness correlates with trust, altruism, conflict avoidance, responsiveness to others' needs, and cooperative behaviour. High-A individuals lower barriers to connection — they make it easier for others to join, stay, and contribute.

Low Agreeableness correlates with competitiveness, scepticism, and willingness to prioritise individual goals over group harmony.

**In the simulation:** High-A cells lower the birth threshold. A dead cell normally requires three live neighbours to be born; with high-A neighbours, two suffice. Agreeable zones spread faster than any other trait profile — they are the most socially generative cells in the system.

*Effect activates at A > 0.7 on neighbouring cells. Color: Deep Sea Green `#34d399`*

---

### N — Neuroticism
*The dimension of emotional instability, negative affect, and stress reactivity.*

High Neuroticism correlates with tendency toward anxiety, mood volatility, sensitivity to perceived threats, and difficulty regulating negative emotions under pressure. High-N individuals experience more frequent and intense negative emotional states — not as a character flaw, but as a trait with genuine survival-relevant roots.

Low Neuroticism (Emotional Stability) correlates with resilience under stress, consistent mood, and lower reactivity to environmental perturbation.

**In the simulation:** High-N cells have a random death probability each tick regardless of neighbourhood conditions. Even in ideal circumstances — surrounded by exactly the right number of neighbours — a neurotic cell may collapse. Neurotic colonies are visually distinctive: constant flicker of random die-offs gives them a beauty inseparable from their instability.

*Effect activates at N > 0.6 (10% death chance) and N > 0.8 (20% death chance). Color: UV Violet `#a78bfa`*

---

### A Note on the Model

The Big Five is descriptive, not prescriptive. No trait combination is optimal — each profile carries advantages and vulnerabilities depending on context. The simulation reflects this: there is no winning trait. Agreeable colonies spread fast but lack the resilience of conscientious ones. Neurotic zones are volatile but generate the most visually interesting dynamics. High-O hermit grids outlast everything.

The model is continuous and multidimensional. Each cell occupies a specific point in a five-dimensional space — not a neat category. Trait combinations interact in ways single-trait descriptions cannot predict.

---

## The Rules

### Base GoL (standard)
- A living cell with 2 or 3 neighbors → survives
- A living cell with fewer than 2 neighbors → dies (underpopulation)
- A living cell with more than 3 neighbors → dies (overpopulation)
- A dead cell with exactly 3 neighbors → is born

### Trait Modifications

**Openness — loner tolerance**
- `O > 0.7` → survives with just 1 neighbor
- Represents: unconventional thinkers who thrive in isolation

**Conscientiousness — stability bonus**
- `C > 0.7` + `age > 10` → immune to overpopulation death once per 5 ticks
- Represents: disciplined cells that endure through structure and routine

**Extraversion — crowd lover**
- `E > 0.7` → survives with up to 4 neighbors
- Represents: cells that draw energy from density and connection

**Agreeableness — easy spreader**
- `A > 0.7` → dead cell born with only 2 neighbors instead of 3
- Represents: cooperative cells that lower the barrier to new life

**Neuroticism — volatility**
- `N > 0.6` → 10% random death chance per tick regardless of neighbors
- `N > 0.8` → 20% random death chance per tick
- Represents: unstable cells that can collapse even in ideal conditions

### Trait Inheritance on Birth
Newborn cells inherit a **blended trait vector** from their live neighbor parents, with ±0.05 random mutation per trait. Dominant traits amplify slightly. Colonies evolve across generations.

### Cell Aging
- Age increments each tick the cell survives
- Brightness scales with age: 0.5 opacity at birth → 1.0 at age 20+
- Age contributes to the Conscientiousness stability bonus

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Vite + React + TypeScript |
| State | Zustand |
| Renderer | Canvas API (not DOM — performance) |
| Styling | Tailwind CSS |
| Tests | Vitest |
| Typography | Space Mono + DM Sans |

---

## Features

- Trait-modified Game of Life with full Big Five rule system
- Bioluminescent canvas rendering — glow, ghost trails, birth pulses
- Day / Night UI cycle — dark space mode and cool academic light mode
- Collapsible right sidebar with all controls and live stat readouts
- Three seed modes: Random, Trait-clustered, Draw
- Personality presets: Agreeable Utopia, Neurotic Collapse, Anxious City, The Hermit Grid
- Trait filter — highlight cells by dominant personality
- Live stats: generation, population, dominant trait, birth rate, death rate, avg age

---

## Seed Modes

**Random** — cells spawned with fully randomized traits and alive/dead state.

**Trait-clustered** — grid divided into five zones, each seeded with one dominant trait. Border regions produce visible culture clash dynamics.

**Draw** — click to place cells on the canvas. Select a trait profile before drawing.

---

## Personality Presets

| Preset | Profile | Expected Behavior |
|---|---|---|
| Agreeable Utopia | High A across board | Rapid spread, stable, collaborative |
| Neurotic Collapse | High N across board | Beautiful chaos, unpredictable die-offs |
| Anxious City | High E + High N | Dense but volatile, dramatic oscillations |
| The Hermit Grid | High O across board | Sparse, isolated clusters, surprisingly resilient |

---

## Visual Design

**Night mode** — near-black background `#060612`, cells glow like deep-sea bioluminescence with canvas `shadowBlur`. Older cells shine brighter. Dead cells leave a 3-tick ghost trail before clearing.

**Day mode** — warm white background `#f0f4ff`, cells shift to deep saturated versions of trait colors. Glow replaced by sharp colored shadows. Same organisms, different light — like switching from UV to daylight.

### Trait Color Palette

| Trait | Night | Day |
|---|---|---|
| Openness | `#818cf8` Electric Indigo | `#4338ca` Deep Indigo |
| Conscientiousness | `#fbbf24` Bioluminescent Amber | `#b45309` Burnt Amber |
| Extraversion | `#fb7185` Coral Pulse | `#be123c` Deep Rose |
| Agreeableness | `#34d399` Deep Sea Green | `#047857` Forest Green |
| Neuroticism | `#a78bfa` UV Violet | `#6d28d9` Deep Violet |

---

## Running Locally

```bash
git clone https://github.com/yourusername/gol-bigfive
cd gol-bigfive
npm install
npm run dev
```

## Running Tests

```bash
npm run test
```

Test coverage: engine rules, grid logic, trait blending, tick step, trait inheritance.

---

## Project Structure

```
src/
├── engine/
│   ├── bigfive.ts          # BigFive type, generators, blend, mutate
│   ├── grid.ts             # Cell type, grid init, neighbor lookup
│   ├── rules.ts            # survives(), born(), trait modifiers
│   ├── tick.ts             # Full grid step function
│   └── __tests__/
│       ├── bigfive.test.ts
│       ├── grid.test.ts
│       ├── rules.test.ts
│       └── tick.test.ts
├── store/
│   └── simulation.ts       # Zustand store
├── renderer/
│   └── canvas.ts           # Canvas draw loop
├── components/
│   ├── SimCanvas.tsx        # Canvas mount + resize
│   ├── RightPanel.tsx       # Collapsible right sidebar
│   ├── Controls.tsx         # Sim controls section
│   ├── GridConfig.tsx       # Size + seed mode
│   ├── TraitFilter.tsx      # Trait toggle buttons
│   ├── StatsPanel.tsx       # Live stat readouts
│   ├── PresetPicker.tsx     # Personality preset selector
│   ├── DrawTool.tsx         # Draw mode trait selector
│   └── Topbar.tsx           # Day/night + title
└── App.tsx                  # Layout shell
```

---

## Why

Because Conway's original rules treat every cell as identical, and nothing in nature actually works that way.

---