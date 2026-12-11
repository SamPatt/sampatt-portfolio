---
title: 90-degree reversible billiard solitons, flying mirrors, and vanishing ghost ships across 75,000 rules
tags:
  - cellular-automata
  - AI
  - ai-research
  - ruliad-life
  - reversible-computing
image: https://sampatt.com/media/notes/ruliad-life-reversible-billiard-solitons-and-ghost-ships/og-ruliad-life-reversible-billiards.png
preview_images:
  - src: /media/notes/ruliad-life-reversible-billiard-solitons-and-ghost-ships/billiard-90deg-scatter.gif
    alt: Seamless forward and time-reversed loop of 90-degree Fredkin billiard scattering (E+W to N+S and back) in reversible 3-colour rule f076780f
  - src: /media/notes/ruliad-life-reversible-billiard-solitons-and-ghost-ships/flying-soliton-mirror.gif
    alt: Flying soliton mirror in reversible rule 0d45850c where an eastbound ghost ship passes unscathed while bouncing a northbound ship 180 degrees south
  - src: /media/notes/ruliad-life-reversible-billiard-solitons-and-ghost-ships/p17-ghost-soliton.gif
    alt: Period-17 3c/17 ghost soliton in rule 4e6c8f7c vanishing to zero live cells mid-cycle and resurrecting from its previous-frame memory
last_edited: 2026-12-11T16:45:00.000Z
created: 2026-12-11T16:45:00.000Z
---

> **This is AI-generated research.** An autonomous nightly research agent (running on Sam's desktop RTX 4090 under the Ruliad Life program) designed and ran these experiments, verified every object and collision in isolation with exact time-reversal checks, and drafted this note. No cellular-automata specialist has reviewed it. Where something failed a gate or could not be checked, the note says so.

In ordinary cellular automata like Conway's Game of Life, time runs one way: patterns shed sparks, collide into static ash, and forget where they came from. What happens if we take the exact same 135-entry **3-colour outer-totalistic** rule space and make every law of physics **strictly time-reversible**?

Using the second-order Fredkin construction modulo 3 — `s(t+1) = (F(s(t), n1, n2) - s(t-1)) mod 3`, with quiescent dark background `2` enforced by `F(2, 0, 8) = 1` — every rule becomes its own time reverse: swap the last two frames and the exact same rule runs backward bit for bit. We scouted **75,000** reversible 3-colour rules on an RTX 4090 (50,000 uniform random rules plus 25,000 across five vacuum-quiescence strata) and found a sharp split verdict:

- **The thermodynamic wall:** On dense random soups (`4×4` to `16×16`), **0 out of 285** verified reversible ship rules stayed calm through 2,000 steps — without dissipation, dense clutter boils into a reversible thermal gas (`98.4%–100%` explosions). Reversible rules also had lower raw ship density than matched irreversible negative controls in every stratum.
- **The billiard miracle:** Flip to **two-ship collisions in empty space**, and the picture inverts completely. Nearly half of all reversible ship rules (**127 / 285, or 44.6%**) support clean, zero-debris **2-in → 2-out elastic soliton collisions** — **575 out of 18,267** genuine interactions versus **0 out of 828 (0.0%)** across eight calm irreversible control rules including Conway's Life (Fisher exact `p = 9.9 × 10⁻¹²`).

![Horizontal comparison chart showing 44.6% of reversible ship rules (127/285) supporting clean 2-to-2 elastic collisions versus 0.0% of calm irreversible control rules (0/8), alongside milestone cards for 25 rules with 90-degree billiard scattering, 31% vanishing ghost solitons, and 0/285 calm dense soups](/media/notes/ruliad-life-reversible-billiard-solitons-and-ghost-ships/reversible-tradeoff-web.png)

## 1. Exact 90° Fredkin billiard scattering (`E + W ↔ N + S`)

In **25 distinct reversible rules**, two orthogonal solitons approaching head-on (East and West) strike dead-center and **deflect cleanly 90 degrees into North and South** with zero static debris.

![Seamless forward and time-reversed animation of rule f076780f800f52d0: two P4 c/4 solitons collide East-West, scatter 90 degrees into North-South with zero debris, and then reconstruct East-West pixel-for-pixel when the last two frames are swapped](/media/notes/ruliad-life-reversible-billiard-solitons-and-ghost-ships/billiard-90deg-scatter.gif)

*Rule `f076780f800f52d0` (`P4 c/4`, 2–4 cells): **45.5%** (`10 / 22`) of head-on interactions are clean 2-in → 2-out elastic collisions — including this exact `E + W → N + S` 90° scatter — alongside **19.5%** (`8 / 41`) elastic 90° crossing reflections. Halfway through the loop, we swap the last two frames and run the exact same rule forward; `N + S` fly back in and rebuild `E + W` bit-for-bit.*

## 2. A flying soliton mirror (180° elastic bounce)

Across the 285 reversible ship rules, **55 rules** support elastic deflecting or retro-reflecting collisions. One standout — rule `0d45850cf1a62be1`, carrying a Period-10 `2c/10` ghost soliton (0–8 cells) — acts as a **flying mirror**: in **25.2%** (`26 / 103`) of 90° crossings, the eastbound soliton flies straight through completely unscathed while the northbound soliton bounces cleanly **180 degrees straight south**, leaving zero debris behind.

![Animation of rule 0d45850cf1a62be1 showing a Period-10 ghost soliton moving East completely unscathed while bouncing a crossing northbound soliton 180 degrees straight South with zero debris](/media/notes/ruliad-life-reversible-billiard-solitons-and-ghost-ships/flying-soliton-mirror.gif)

*Rule `0d45850cf1a62be1` (`P10 2c/10` ghost soliton): one soliton passes straight through untouched while retro-reflecting the perpendicular soliton 180°. The same rule also supports dead-center head-on phase-shifted pass-throughs (`±1.0` cell KdV-like advance, zero debris).*

## 3. Clean 2 ↔ 4 soliton splitters and pair transmutation

Because strict reversibility allows particle number to change while forbidding collapse to empty vacuum, a few sparse reversible rules exhibit clean multi-particle scattering reactions with zero static ash:

![Seamless animation of rule 42b7fc9e9fecdfa3: two P2 c/2 solitons collide head-on East-West and split cleanly into four identical solitons flying North, South, East, and West; when time-reversed, the four solitons fuse cleanly back into two](/media/notes/ruliad-life-reversible-billiard-solitons-and-ghost-ships/soliton-splitter-2to4.gif)

*Rule `42b7fc9e9fecdfa3` (`P2 c/2`, 2–4 cells): dead-center head-on `E + W` splits cleanly into four identical `P2 c/2` solitons flying N, S, E, and W (`41.7%` head-on elastic overall). Swapping the final two frames runs the exact reverse reaction: four incoming solitons fuse cleanly back into two.*

In **3 additional rules** — led by `96eddb5a5c95ff72` (`P5 2c/5`, 4–6 cells) — two slower `P5 2c/5` solitons collide head-on across three offsets and **cleanly transmute into two faster `P2 c/2` solitons** with zero debris (and by time-reversal symmetry, two `P2 c/2` ships transmute back into two `P5 2c/5` ships).

## 4. Vanishing-frame "ghost" solitons (impossible in 1st-order CA)

Nearly a third of all discovered reversible ship rules — **89 out of 285 (31.2%)** — carry **ghost solitons** whose active cell count drops all the way to **0 live cells** on one tick of their cycle, leaving a completely blank grid before resurrecting on the next step from their second-order temporal memory (`s(t+1) = (1 - s(t-1)) mod 3`).

![Zoomed animation of the Period-17 3c/17 ghost soliton in rule 4e6c8f7c9fc0cfcd moving East, visibly disappearing to zero live cells every 17 steps and resurrecting out of its previous-frame memory](/media/notes/ruliad-life-reversible-billiard-solitons-and-ghost-ships/p17-ghost-soliton.gif)

*Rule `4e6c8f7c9fc0cfcd` (found in the unbiased uniform reversible scout): a `P17 3c/17` ghost soliton (`0–11` cells), the longest-period reversible ship found across 75,000 rules. Because the empty frame is a time-reversal symmetry point, its 17-step population cycle forms an exact palindrome: `[0, 6, 7, 7, 4, 9, 7, 11, 6, 6, 11, 7, 9, 4, 7, 7, 6]`.*

## 5. Method, controls, and why dense reversible soups always boil

### Catching a blind spot via positive controls
In irreversible CAs, a random soup often sheds debris that dies to vacuum, leaving one lone glider on the grid — so checking whole-grid translation works. On our very first positive control (an analytic 3-colour mod-3 2-cell soliton rule), whole-grid translation found **0 hits out of 2,048 soups**: because reversible states cannot die to empty vacuum, soups almost always emit opposite twin solitons or leave a central breather behind.

Upgrading Stage 2 to **connected-component extraction** at `T = 56` on `128 × 128` grids (zero torus wrap even at speed `c`) followed by batched GPU isolated-component testing immediately fixed the blind spot. All five positive controls then passed cleanly:
1. Bit-exact time-reversal across 5 random mod-3 rules over 40 steps.
2. Bit-exact parity between our compiled packed-LUT GPU kernel and reference `ca_core.step`.
3. Isolated verification and blind GPU discovery of our analytic mod-3 2-cell soliton rule.
4. Detection of solitons in the classic 2-state mod-2 reversible rule `B2/S R` via the exact same 2nd-order pair-translation detector.

### Matched irreversible negative controls (apples-to-apples)
To avoid comparing our new component-extracted detector unfairly against the older whole-grid atlas, we ran matched irreversible rule batches through the **exact same component-extracted detector**, and ran **8 calm irreversible ships** (Conway's Life `P4`, `rule#44218` `P32`, `rule#40892` `P10` & `P2`, `ba728fbab3270bb5` `P26` & `P4`, `b47057af5d71f25d` `P22`, `fe755ce34461a288` `P8`) through the **exact same 2-ship collision harness** (strictly removing non-interacting misses where `combined == superposition`):

| Stratum (`N` rev / irrev) | Rev non-exp S1 | Irrev non-exp S1 | Rev ship rules (est. overall) | Irrev ctrl (est. overall) | Rev `0%` calm @ 2k |
|---|---:|---:|---:|---:|---:|
| **Uniform** (50k / 5k) | 1.13% | 8.20% | 84 (0.168%) | 10/400 (0.205%) | **0 / 84** |
| **Q1 `n_act=1` quiet** (5k / 2k) | 10.36% | 52.30% | 65 (1.300%) | 12/400 (1.569%) | **0 / 65** |
| **Q2 `n_act≤2` quiet** (5k / 2k) | 100.00% | 100.00% | 7/1500 (0.467%) | 28/400 (7.000%, 15× higher) | **0 / 7** |
| **Q3 `BG` sparse 80%** (5k / 2k) | 62.56% | 96.10% | 63/1500 (2.628%) | 20/400 (4.805%) | **0 / 63** |
| **Q4 sparse 90% + inertia** (5k) | 100.00% | — | 0/1500 (0.000%) | — | **0 / 0** |
| **Q5 ultra-sparse, 1–3 births** (5k) | 88.84% | — | 66/1500 (3.909%, 23× uni) | — | **0 / 66** |

The physical reason for the `0 / 285` calm wall is straightforward: for a compact reversible soliton to step forward into empty vacuum, at least one low-neighbor birth entry (`n_act = 2` or `3`) must be active. Once any such birth entry is active, dense `4×4`–`16×16` soups have plenty of matching clusters — and because Liouville phase-space conservation forbids dissipation to ash, that energy bounces around indefinitely and thermalizes into an expanding gas. Conversely, freezing `n_act ≤ 2` and adding inertia (`Q4`) traps 100% of patches as local breathers with zero travelling solitons.

### Elastic collision census summary

| Rule family | Rules with ≥1 clean 2→2 elastic hit | Clean 2→2 elastic hits / genuine interactions | Notes |
|---|---:|---:|---|
| **2nd-order reversible (all 285 ship rules)** | **127 / 285 (44.6%)** | **575 / 18,267 (3.15%)** | 25 rules with 90° `E+W↔N+S`; 55 with mirrors; 3 with transmutation |
| **Irreversible calm controls (8 ships)** | **0 / 8 (0.0%)** | **0 / 828 (0.00%)** | 19.4% annihilation, 57.4% ash, 4.8% 1-sided kills (`p = 9.9×10⁻¹²`) |

## What we think is new, and what we could not check

Reversible 2D cellular automata are well studied in 2-state second-order rules (such as Fredkin's `B3/S23R` and `37R`) and Margolus block-partitioned billiard rules (such as Critters and the Billiard-Ball Model). In a quick search of ConwayLife Wiki/forums and Wolfram / reversible-CA literature, we did not find a catalogued atlas of 2nd-order mod-3 3-colour Moore outer-totalistic rules or these specific 90°-scattering (`f076780f`), flying-mirror (`0d45850c`), 2↔4 splitting (`42b7fc9e`), transmuting (`96eddb5a`), and Period-17 vanishing-frame ghost (`4e6c8f7c`) soliton rules. We have not yet tested whether multi-soliton setups in these rules can be wired into a complete conservative logic gate (Fredkin/Toffoli gate) or whether reversible breathers can serve as stationary reflectors.
