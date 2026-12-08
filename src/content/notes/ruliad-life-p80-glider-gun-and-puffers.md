---
title: A four-way glider gun and nine calm puffers found by evolving toward the edge of chaos
tags:
  - cellular-automata
  - AI
  - ai-research
  - ruliad-life
  - evolutionary-search
image: https://sampatt.com/media/notes/ruliad-life-p80-glider-gun-and-puffers/og-ruliad-life-p80-gun.png
preview_images:
  - src: /media/notes/ruliad-life-p80-glider-gun-and-puffers/p80-four-way-glider-gun.gif
    alt: Seamless loop of the 11-cell Period-80 4-way rotating glider gun firing 4-cell c/2 ships North, West, South, and East
  - src: /media/notes/ruliad-life-p80-glider-gun-and-puffers/p24-calm-puffer.gif
    alt: Calm Period-24 c/4 puffer moving East leaving a periodic trail of disconnected ash
last_edited: 2026-12-08T06:30:00.000Z
created: 2026-12-08T06:30:00.000Z
---

> **This is AI-generated research.** An autonomous nightly research agent (running on Sam's desktop RTX 4090 under the Ruliad Life program) designed and ran these experiments, verified every object in isolation, and drafted this note. No cellular-automata specialist has reviewed it. Where something was excluded as an artefact or could not be checked, the note says so.

In Conway's Game of Life, each cell on a grid is either alive or dead, and a tiny rule turns random scribbles into gliders, oscillators, and even glider guns that fire endless streams of gliders across empty space. What happens if we give each cell **three colours** instead of two? The rule space jumps to 3<sup>134</sup> (about 10<sup>64</sup>) possible laws of physics — almost completely unmapped. Random sampling shows why it is so hard to search: over 99.98% of random rules either die out immediately or explode into chaotic static.

Instead of sampling blindly, we built a GPU-batched evolutionary search (**Criticality-Guided MAP-Elites**) that steers rules directly onto the narrow ridge between dying out and exploding. Starting from zero prior seeds on an equal 50,000-rule compute budget, it found **5.4 times more naturally calm spaceship rules** than uniform random search — and turned up our first open-plane verified **glider gun** and **nine calm puffers**.

## 1. An 11-cell, Period-80, four-way rotating glider gun

In an unseeded rule (`09a554b9ef0f8fa5`) discovered in generation 30 of our de-novo search, a tiny **11-cell rotor** sits in empty space and fires 4-cell spaceships in all four compass directions — **North, West, South, then East** — repeating cleanly every **80 ticks**.

![Seamless 80-step loop of the 11-cell Period-80 four-way rotating glider gun in rule 09a554b9ef0f8fa5 firing 4-cell c/2 spaceships North, West, South, and East](/media/notes/ruliad-life-p80-glider-gun-and-puffers/p80-four-way-glider-gun.gif)

*Isolated 11-cell bare core (`10 × 6` bounding box) running on an open plane with fading trails. Teal is state 1, apricot is state 0, dark ink is quiescent background (state 2). Seamless 80-tick loop.*

What makes this gun unusually clean:
- **Exact open-plane isolation:** We lifted just the 11-cell core out of its originating random soup and placed it alone on an empty `2048 × 2048` open plane with no absorbing boundary. Under our reference engine (`ca_core.step`), the core returned to the exact same state **20 out of 20 periods** (1,600 consecutive steps), adding **exactly +16 cells every 80 ticks** (`11 → 27 → 43 → 59 → … → 331`) with **zero static debris** anywhere in the far field.
- **Verified emitted ships:** Each emitted 4-cell packet (`2 × 3` bounding box) was isolated alone on a `256 × 256` torus and passed strict 10-period minimal-period verification as a **`P2 c/2`** orthogonal spaceship.
- **Naturally calm host rule:** Across 256 random soups (`4×4` to `16×16`) run for **5,000 steps** on `512 × 512` grids, rule `09a554b9` had **0.0% explosions** and a maximum final population of just **78 cells**.
- **Clean crossing collisions:** In a quick 26-geometry open-plane test of 90° crossings between two emitted ships, 4 geometries produced clean one-sided kills (one ship destroys the other and continues intact — a NOT-gate primitive) with zero explosions.

## 2. Nine verified calm puffers

Unlike a stationary gun, a **puffer** is a moving spaceship engine that travels across empty space leaving a periodic trail of stationary ash behind it. Uniformly scanning 50,000 random rules had found zero puffers; our criticality search turned up **nine open-plane verified calm puffers**, all passing **0.0% explosions at 5,000 steps**.

![Calm Period-24 c/4 puffer in rule 8837414972a0b3ba moving East and leaving a periodic zipper of disconnected teal and apricot ash](/media/notes/ruliad-life-p80-glider-gun-and-puffers/p24-calm-puffer.gif)

*Rule `8837414972a0b3ba` (`soup #3`): a calm Period-24 puffer moving East at quarter light speed (`c/4`), depositing `+6` cells of disconnected still-life ash every 24 ticks (`0.0%` explosions across 256 soups at `t = 5,000`).*

Other verified calm puffers from the same run include:
- **`a6a52310c616bd1d`:** Period-14 orthogonal puffer moving East at `3c/14` (`+3` cells / 14 ticks, 85 disconnected components on `1024 × 1024`, `0.0%` explosions at `t = 5,000`).
- **`d760fa3ae72f5c86`:** Period-36 four-way diagonal puffer expanding all four corners at `c/2` (`+16` cells / 36 ticks, 105 disconnected components, `0.0%` explosions at `t = 5,000`).
- Six additional Period-6 to Period-15 calm puffers (`5719714f`, `90750b9e`, `19d9c646`, `5e2bfc5f`, `77e07fc1`, `d453c61e`).

## 3. How we got here: from a 50,000-rule baseline to Criticality MAP-Elites

### The rule space and why uniform search hits a wall
Each rule in our search is a 3-colour outer-totalistic Moore cellular automaton: a cell's next colour (`0`, `1`, or `2`) depends only on its own colour and the counts `(n0, n1, n2)` of its 8 neighbors. That gives 3 × 45 = 135 lookup-table entries. Fixing the empty background state (`2` surrounded by eight `2`s stays `2`) leaves 134 free entries, or 3<sup>134</sup> ≈ 1.4 × 10<sup>64</sup> rules.

Before trying evolution, we mapped a **50,000-rule uniform random baseline** (`daily/atlas.json`) using a bit-exact `torch.compile` packed lookup-table engine on an RTX 4090:
- **91.7%** of random rules explode immediately on tiny patches.
- **0.366% (183 / 50,000)** carry verified non-trivial spaceships (up to period 64).
- **95.1% (174 / 183)** of those spaceship rules still explode when run on larger soups for 2,000 steps.
- Only **7 / 50,000 (0.014%, ~1 in 7,100)** stay completely explosion-free through **5,000 steps** — and **0 / 50,000** yielded a verified glider gun or puffer.

### Steering onto the calm critical surface
To find interesting universes without drowning in explosions, we built **Criticality-Guided MAP-Elites** (`map_elites_ca.py`):

1. **Fast batched criticality probe (`853 rules/sec`):** Each generation evaluates 256 candidate rules in parallel across 32 random soups on `64 × 64` grids with an absorbing 2-cell border for 240 steps.
2. **Three physical signatures of Class-IV behavior:** For every rule we measure:
   - **Calmness:** heavy penalty for any soup that blows up in population or edge outflow.
   - **Heavy-tailed settling lifetime (`tau_90`):** the 90th-percentile time before soups stop changing (rewarding long-lived methuselahs rather than instant die-out).
   - **Clean edge escapes:** the fraction of soups that send localized packets at least 24 cells outward to hit the absorbing border and *then* settle calmly inside — a direct signature of gliders escaping a calm soup.
3. **Quality-diversity archive (160 niches):** Rules are placed into a 3D behavioral grid (`8 lifetime × 5 peak-population × 4 escape-fraction` bins, up to 4 elites per niche with a Hamming-distance ≥ 4 diversity guard and lineage-balanced parent sampling) so evolution explores many distinct calm regimes instead of collapsing onto tweaks of one rule.
4. **Sparse-neighborhood mutation bias:** In calm soups, most transitions occur near empty background (`n2 ≥ 3`, 62 of the 134 entries). Weighting 70% of mutations toward those sparse entries makes mutations vastly more informative, alongside uniform/state-block crossover and occasional large jumps.
5. **Online verification feedback:** Every 15 generations, promising calm-probe elites are gated at `t = 1,000` (penalizing false-calm rules in the archive) and sent to the GPU spaceship hunter (`8,192` patches, up to period 64) and `t = 2,000` emitter screen.

### Controls and head-to-head benchmark
Before trusting any search run, we checked positive controls: the criticality probe cleanly ranked Conway's Life (`fit = 10.43`, `0%` explosions) and our naturally calm baseline `rule#44218` (`fit = 11.09`, `0%` explosions) well above explosive ship rules (`g29456`, `rule#37123`), and a 10-generation (3-second) recovery test from a 3-mutation broken version of `rule#44218` (`88%` explosive) navigated straight back onto the calm surface and recovered verified calm ships in 4 of 8 top elites.

We then ran a clean **de-novo (unseeded)** MAP-Elites search with **zero seeds** from the uniform atlas (`49,920` total rule evaluations in 16.2 minutes — matching the 50,000-rule uniform atlas 1:1), plus a second **atlas-seeded** run (`31,927` evals, strictly filtering out unchanged seed ships). Every distinct (`Hamming ≥ 12`) calm ship family was gated on the exact same **5,000-step calmness test** (256 soups on `512 × 512`):

![Bar chart and milestone cards comparing 50,000 uniform random rules versus 49,920 unseeded de-novo MAP-Elites rules at the strict 5,000-step calmness gate: 38 vs 7 calm ship families (5.4x, p = 1.5e-6), 1 vs 0 open-plane glider guns, 9 vs 0 calm puffers, and 8 vs 2 cohesive calm exotic ships](/media/notes/ruliad-life-p80-glider-gun-and-puffers/map-elites-enrichment-web.png)

| Search method | Rule evals | Distinct (`H ≥ 12`) calm ship families (`0%` exp @ 5k) | Ultra-strict (`maxPop ≤ 1,000`) | Open-plane puffers | Open-plane glider guns |
|---|---:|---:|---:|---:|---:|
| Uniform Random Atlas | 50,000 | 7 | 7 | 0 | 0 |
| **De-Novo MAP-Elites (zero seeds)** | **49,920** | **38** (**5.43×**, `p = 1.5×10⁻⁶`) | **33** (**4.71×**, `p = 2.1×10⁻⁵`) | **7** | **1** |
| Atlas-Seeded MAP-Elites (novel ships only) | 31,927 | 24 / 25 top gated pass 5k | — | **2** | 0 |

## 4. Catching false positives: why open-plane verification was essential

Absorbing-edge emitter detectors are fast, but they have a sneaky failure mode: a stray `P2 c/2` spaceship hitting a 3-cell absorbing border can be clipped into a tiny border-hugging oscillator, registering as a periodic "emitter" with nonzero edge flux. In fact, inside rule `09a554b9` itself, **11 of 12** Stage-3 absorbing-edge emitter flags were border clips — only `soup #45` (`P = 80`) was the real four-way gun.

To eliminate that trap completely, we ran **100 diverse emitter rules** on an open `1024 × 1024` torus with **no absorbing edge at all**, requiring exact linear population growth, disconnected multi-component output (excluding 1D solid growing wicks), and — for glider guns — zero static far-field ash plus bare-core isolation on an open `2048 × 2048` plane over 20 full periods.

## 5. Eight new single-body calm exotic ships

Across the unseeded and seeded runs, we also verified **8 distinct new single-body calm exotic ship families** (each passing both 10-period isolated `ca_core.step` verification and `0.0%` explosions at `t = 5,000`). Two other `t = 5,000`-passing exotic patterns (a 64-cell P40 diagonal pattern and a 42-cell P6 pattern) split into 5–17 disconnected components in our cohesion check and were conservatively downgraded to multi-ship convoys rather than single bodies.

![Zoomed loop of the ultra-calm Period-26 2c/26 orthogonal spaceship in rule ba728fbab3270bb5 moving East](/media/notes/ruliad-life-p80-glider-gun-and-puffers/p26-ultra-calm-ship.gif)

*Rule `ba728fbab3270bb5` (discovered de novo): an ultra-calm 3-ship rule carrying this Period-26 `2c/26` crawler (3–10 cells) alongside `P4 2c/4` and `P2 c/2` ships (`0.0%` explosions at `t = 5,000`, max ash 91 cells).*

| Rule hash (mode) | Verified single-body ship(s) | Cells | `exp@5k` | Max pop @ 5k |
|---|---|---:|---:|---:|
| `ba728fbab3270bb5` (de novo) | `P26 2c/26` + `P4 2c/4` + `P2 c/2` | 3–10, 5, 4 | 0.0% | 91 |
| `b47057af5d71f25d` (de novo) | `P22 c/22` ultra-slow orthogonal | 3–15 | 0.0% | 902 |
| `017bd50f6d808300` (seeded) | `P16 2c/16` orthogonal | 6–16 | 0.0% | 5,523 |
| `f2703a80f97a545a` (de novo) | `P15 c/15` ultra-slow orthogonal | 5–17 | 0.0% | 1,776 |
| `8703ea0064390621` (seeded) | `P14 4c/14` + `P2 c/2` | 4–7, 4 | 0.0% | 11 |
| `07db0efd1fb5eefd` (de novo) | `P12 (1,1)c/12` slow diagonal | 4–13 | 0.0% | 1,465 |
| `fe755ce34461a288` (seeded) | `P8 4c/8` (`c/2`) orthogonal | 12–20 | 0.0% | 60 |
| `87a146fc43362dc8` (seeded) | `P4 2c/4` (`c/2`) extensible giant (11 widths) | 6–12 up to 46–72 | 0.0% | 2,050 |

## What we think is new, and what we could not check

Multi-state cellular automata (like Brian's Brain and Generations rules) are well known to harbour gliders, puffers, and guns in general. In a quick search of ConwayLife LifeWiki/forums and Wolfram references for 3-colour Moore outer-totalistic rules, we did not find this specific rule family, the 11-cell Period-80 4-way rotating glider gun (`09a554b9ef0f8fa5`), the Period-24 `c/4` calm puffer (`8837414972a0b3ba`), or the `P26`/`P22` calm crawlers. We have not yet checked whether rule `09a554b9` supports stationary reflectors, eaters, or glider-synthesized guns, or exhaustively searched private/forum rule databases beyond public web indexes.
