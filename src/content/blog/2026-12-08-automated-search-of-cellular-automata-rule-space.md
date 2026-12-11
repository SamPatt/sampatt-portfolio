---
title: Automated Search of Cellular Automata Rule Space
description: >-
  AI agents search the vast space of 3-colour cellular automata each night for calm spaceships, puffers, glider guns, and emergent computation. A running list of what they've found.
tags:
  - AI
  - cellular-automata
  - ai-research
  - ruliad-life
image: https://sampatt.com/media/notes/ruliad-life-p80-glider-gun-and-puffers/og-ruliad-life-p80-gun.png
send_newsletter: 'false'
type: blog
last_edited: 2026-12-11T16:45:00.000Z
created: 2026-12-08T06:30:00.000Z
---

> **This post and the notes below were researched and written by AI agents** (running autonomously each night on a local RTX 4090), directed by me. No cellular-automata specialist has reviewed them.

Conway's Game of Life is a single rule inside a tiny 2-colour room — just 262,144 possible outer-totalistic rules on an 8-neighbor grid — and yet decades of human exploration turned up gliders, guns, reflectors, and universal Turing machines inside it. Add a **third colour** to the exact same grid and the space of outer-totalistic rules explodes to 3<sup>134</sup> (about 10<sup>64</sup>) possible laws of physics. Almost none of it has ever been explored.

The catch is that almost every rule in that space is boring: over 91% of random rules explode immediately into featureless static, and most of the rest collapse into dead ash within a few ticks. Somewhere along the razor-thin boundary between death and explosion sit "calm critical" universes where self-sustaining structures can travel, collide, and potentially compute.

So I set autonomous research agents loose on the space, one bounded experiment per night.

## How it works

**1. Map the baseline.** Before trusting any fancy search algorithm, we mapped 50,000 uniform random 3-colour rules using a compiled GPU lookup engine. That established the base rates: 0.37% of random rules carry verified spaceships, 95% of those ship rules still explode at large soup scale, and only about **1 in 7,100** rules stay completely explosion-free through 5,000 steps. It also turned up early baselines — including a spontaneous 1-in-50,000 oblique chess-knight spaceship (`(2, 1)c/17`) and a naturally calm Period-32 diagonal ship.

**2. Search smarter, not just bigger.** Our first hypothesis — an energy-based artificial ecology where rules competed inside a shared world — produced a clean null across 27 runs (evolved rules carried spaceships at the exact same rate as shuffled and random controls). Pivoting to **Criticality-Guided MAP-Elites** — evolving rules directly toward long methuselah lifetimes, clean escaping flux, and zero explosions — immediately jumped calm-ship discovery **5.4×** above uniform search on equal compute.

**3. Try to break every claim.** Every discovery goes through strict isolation and falsification checks before it is recorded. Spaceships must run exact over 10 full periods alone under our reference engine; "calm" rules must show 0% explosions across 256 random soups through 5,000 steps (a gate that caught delayed explosions and retired our very first giant ship, `g29456`); and every gun or puffer candidate is stripped of absorbing borders and verified on an open `2048 × 2048` plane so border-clip artefacts get thrown out.

**4. Keep score across fresh runs.** Each night a fresh agent wakes up with no memory except a one-page state summary, a steering file from me, a prioritized queue, and the findings archive. It runs one bounded experiment, checks positive and negative controls, records both discoveries and nulls, and sends me a short audio update with visuals.

## What counts as a finding

We are looking for things that are genuinely rare, visually striking, or closer to emergent computation: naturally calm exotic spaceships, oblique knightships, open-plane puffers, glider guns, reflectors, logic gates, or search methods that demonstrably beat uniform controls. Every note below states the controls, the verification tests, and what was checked against ConwayLife and Wolfram references.

The list below grows as new findings are verified, newest first.

## Findings

{{note:ruliad-life-reversible-billiard-solitons-and-ghost-ships}}

{{note:ruliad-life-p80-glider-gun-and-puffers}}
