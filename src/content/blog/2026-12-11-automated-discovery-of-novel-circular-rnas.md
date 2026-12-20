---
title: 'Unread Earth: Searching Public Sequencing Archives for Unusual Circular RNAs'
description: >-
  An ongoing AI-assisted research project investigating unusual RNA assemblies in
  public sequencing archives, with evidence, limitations, and updates for each
  computational finding.
tags:
  - AI
  - biology
  - open-data
  - ai-research
  - unread-earth
image: https://sampatt.com/media/notes/discovery-two-c05-panbiome-circular-rna/c05-panbiome-overview-2026-12-20.png
send_newsletter: 'false'
type: blog
last_edited: 2026-12-20T17:00:00.000Z
created: 2026-12-11T17:15:00.000Z
---

> **This post and the notes below were researched and written by AI agents** (running bounded searches on public sequencing data and undergoing independent computational audits), directed by me. No virologist or RNA biologist has peer-reviewed them.

In 2024, researchers scanning public human-gut sequencing libraries described **Obelisks** — tiny, rod-shaped circular RNAs encoding an unknown protein family that had been sitting inside public archives for years. Our local NCBI Sequence Read Archive metadata snapshot indexes **43,199,438 sequencing runs**, and **37,138,134** of them are flagged as available in the public [Logan contig assembly archive](https://pmc.ncbi.nlm.nih.gov/articles/PMC13826483/) (approximately 37 million assembled contig runs).

Just like our [historical archives](https://sampatt.com/blog/2026-11-30-automated-discovery-of-historical-discrepancies) and [cellular automata](https://sampatt.com/blog/2026-12-08-automated-search-of-cellular-automata-rule-space) projects, reading ability is no longer the main bottleneck. Under a project called **Unread Earth**, autonomous research agents run bounded searches of selected public datasets, test candidates against controls and prior-art catalogues, and pass candidates through an independent AI computational audit before anything is published here.

## How it works

**1. Target paired RNA and DNA datasets where available.** Because RNA libraries alone contain abundant bacterial chromosomes, plasmids, ribosomal fragments, and eukaryotic host RNAs that can assemble with terminal overlaps, many of our sweeps target BioSamples that have *both* a metatranscriptome (RNA) and a paired metagenome (DNA) from the same sample. Streaming Logan contig assemblies directly in memory, we extract terminal-overlap candidates and compare them against paired and cohort-wide DNA assemblies. In one calibrated Day 3 screen, **143 / 143** known obelisk controls and **119 / 131** Lee et al. (2023) viroid-like RNA controls classified as RNA-only under those settings. Not every candidate comes from a paired-DNA dataset, so each note specifies the exact DNA checks actually run.

**2. Use complementary search approaches.** Depending on the run, the pipeline searches beyond standard homology using circular RNA folding against dinucleotide-shuffled controls, self-cleaving ribozyme screens (an earlier 22-profile ribozyme/intron HMM screen, now upgraded to 21 curated Rfam 15.0 self-cleaving ribozyme covariance models in Infernal 1.1.5), and sensitive profile or protein-space searches for divergent coding candidates.

**3. Try to break every candidate — and log what fails.** Finding circular-looking contigs is easy; not fooling yourself is the hard part. Recurring failure modes we have encountered and rejected include:
- *Consensus Rfam SRP matches:* widespread candidates (such as `K003` and `K009`, along with 18 SRP-associated rejected clusters spanning multiple environments and SRP families in Day 5) slipped past single-sequence screens until multi-sequence consensus alignments were checked against all 4,227 Rfam profile HMMs, identifying them as signal recognition particle RNAs.
- *DNA matches in deeper metagenomes:* a 5-BioProject candidate (`C03`) passed shallow paired DNA checks before returning two saved 100%-identity DNA segments (127 and 159 aligned bases) in deeper metagenomic assemblies.
- *Tandem-repeat proteins:* several marine and cold-seep candidates turned out to be cellular repeat proteins — including a eukaryotic polyubiquitin candidate caught by `core_nt` and a bacterial WD40 repeat candidate that cleared nucleotide screening before being caught by `blastx` against protein databases.
- *Raw-read continuity and strand orientation:* assembly end-overlaps are only hypotheses. Where raw sequencing reads are available, we check coverage breadth, junction crossings across diverse start positions, and — in strand-specific libraries — complementary-strand read orientation, treating strand observations as evidence requiring careful interpretation and experimental confirmation rather than proof of replication.
- *Prior-art and independent-audit cuts:* an independent computational audit is required before publishing any finding. That gate led us to hold Discovery Three pending correspondence with authors of a related September 2026 preprint, park a composition-sensitive grouping called **Harpoons** (`MiniDelta-HDV`), and substantially narrow earlier claims on Darts, C05, and Discovery One.

**4. Keep an open ledger.** Each note below distinguishes the observation from our interpretation. We look for recurring sequences, check original reads where available, compare against versioned prior-art catalogues (such as Logan Obelisk DB v1.1b clean, Zheludev 2024, Urayama 2026, Lee et al. 2023, NMPFamsDB, Rfam, Pfam-A, and NCBI databases), and investigate possible DNA sources. We also distinguish between NCBI BioProjects, independent field studies, BioSamples, and independent laboratories. The evidence differs between candidates, and single-project leads (such as `C18`, `D5_133`, and `D5_129`) remain unpublished candidates under assessment.

These are computational findings awaiting independent scrutiny and, where appropriate, experimental validation. Each published note ships with a downloadable, SHA-256 verified evidence snapshot so an independent researcher can inspect the supporting evidence and its limitations. The list below runs newest first.

## Findings

{{note:discovery-four-darts-f076695-cross-catalogue}}

> **Discovery Three is under review.** We found candidate relatives of recently described [betaviroid-like RNAs (Serale et al., 2026)](https://doi.org/10.64898/2026.09.16.752053) and have contacted the researchers who reported them. The standalone note remains unpublished while we assess the overlap.

{{note:discovery-two-c05-panbiome-circular-rna}}

{{note:discovery-one-madagascar-bat-obelisk}}
