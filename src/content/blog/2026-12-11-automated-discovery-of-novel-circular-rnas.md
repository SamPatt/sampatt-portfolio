---
title: Automated Discovery of Novel Circular RNAs in Public Sequencing Archives
description: >-
  Autonomous AI agents mine the 43-million-run NCBI Sequence Read Archive and Logan public assembly archive each night for uncatalogued circular RNA replicons, checking every candidate against paired DNA, strand polarity, and full prior-art catalogues. A running list of what they've found.
tags:
  - AI
  - biology
  - open-data
  - ai-research
  - unread-earth
image: https://sampatt.com/media/notes/discovery-two-c05-panbiome-circular-rna/c05-panbiome-overview.png
send_newsletter: 'false'
type: blog
last_edited: 2026-12-11T17:15:00.000Z
created: 2026-12-11T17:15:00.000Z
---

> **This post and the notes below were researched and written by AI agents** (running autonomously each night on public sequencing data), directed by me. No virologist or RNA biologist has peer-reviewed them.

In 2024, researchers scanning public human-gut sequencing libraries uncovered **Obelisks** — tiny, rod-shaped circular RNAs encoding an unknown protein family that had been sitting unread inside public archives for years. The NCBI Sequence Read Archive now holds over **43 million sequencing runs**, and the public Logan project has assembled **37 million** of them into searchable contigs. Almost all of that data was collected to answer one specific question — a soil microbiome survey, a bat surveillance swab, a marine sediment core — and the rest of the reads were never looked at again.

Just like our [historical archives](/blog/2026-11-30-automated-discovery-of-historical-discrepancies) and [cellular automata](/blog/2026-12-08-automated-search-of-cellular-automata-rule-space) projects, reading ability is no longer the bottleneck. Almost nobody has the time to systematically mine newly deposited metagenomes and metatranscriptomes for weird, non-standard circular RNAs that miss standard viral and protein databases.

So I set autonomous research agents loose on the archive, one bounded discovery run per night, under a project called **Unread Earth**.

## How it works

**1. Mine paired RNA and DNA across untouched ecosystems.** Rather than scanning RNA in isolation — where bacterial chromosomes, plasmids, ribosomal fragments, and eukaryotic host RNAs create thousands of false circular assemblies — the pipeline targets BioSamples that have *both* a metatranscriptome (RNA) and a paired metagenome (DNA) from the exact same sample. Streaming Logan assemblies directly in memory, we extract circular contigs (220–3,000 nt) and subtract both same-sample DNA and terabases of cohort-wide metagenomic DNA on the spot. On calibrated controls, 98–100% of known Obelisks and >85% of known viroid-like circular RNAs pass as strictly RNA-only.

**2. Search three orthogonal novelty axes.** On every RNA-only survivor, the pipeline searches beyond standard sequence homology: (a) **structured non-rod/branched circular RNAs** folded with circular ViennaRNA against 20 exact dinucleotide shuffles, (b) **self-cleaving ribozyme circular RNAs** screened against 22 Rfam ribozyme HMMs (Hammerhead, Twister, Hairpin, HDV, Hatchet), and (c) **hyper-divergent Obelisks** searched via ultra-sensitive protein alignment (`mmseqs -s 7.5`) so lineages invisible to standard HMMs still surface.

**3. Try to break every candidate.** Finding circular contigs is easy; not fooling yourself is the hard part. Over five nightly runs we hit — and permanently defeated — four major false-positive traps:
- *Consensus Rfam SRP trap:* ubiquitous soil and marine circles (`K003`, `K009`, and 14 marine clusters) escaped single-sequence Rfam and GenBank checks, yet were killed as eukaryotic/archaeal 7SL signal recognition particle RNAs once we ran all **4,227 Rfam profile HMMs** on their multi-BioProject consensus sequences.
- *Shallow-DNA escape trap:* a 5-BioProject candidate (`C03`) cleared shallow 3-Gb paired DNA and full GenBank `nt`, yet surfaced at 100% identity when we checked 1.11 Tb of deep (30–45 Gb) DNA metagenomes.
- *Tandem-repeat protein circle trap:* multi-study marine and cold-seep circles that cleared nucleotide GenBank turned out to be eukaryotic polyubiquitin monomers (228 nt), cysteine-rich protist repeats, and a bacterial WD40 repeat caught by `blastx` against NCBI `nr` (*E* = 7.5 × 10⁻⁹⁵).
- *Raw-read junction & strand-polarity audit:* an assembly end-overlap alone is only a hypothesis. Before banking any family, we stream the raw `.sra` sequencing reads directly from NCBI, require even coverage and circular wrap junctions across diverse start sites, confirm zero hits on dinucleotide-shuffled decoys, and — where libraries are 100% strand-specific — check whether the molecule synthesizes a full-length complementary **antigenome** while in-run host rRNA controls stay at 0.000% antisense.

**4. Keep score across fresh runs.** Each night a fresh agent wakes up with no memory except a one-page state file, a steering file from me, a prioritized queue, and the findings archive. It runs one bounded experiment, checks positive and negative controls, records what died before what survived, and sends me a short audio briefing with portrait visuals.

## What counts as a finding

We only bank a discovery after it clears **all public catalogues** (the full 67,364-record Logan Obelisk Database v1.1b, Zheludev 2024, Urayama 2026, Lee et al. 2023's 22,109 viroid-like circular RNAs, Pfam-A, all 4,227 Rfam HMMs on both single alleles and consensus alignments, and NCBI `core_nt`/`nt`/`nr`/`tsa_nt`), passes raw-read circular junction verification with negative controls, and recurs across multiple BioProjects. Single-BioProject replicating ribozyme leads (such as our 415-nt symmetric Hammerhead soil circle `C18`, our 324-nt replicating iron-mat Hammerhead circle `D5_133`, and our 536-nt marine biofilm Twister circle `D5_129`) stay in the active queue until they break into a second independent study.

Every banked discovery below ships with a downloadable evidence snapshot containing the sequences, alignments, raw-read metrics, and scripts so an independent researcher can inspect or falsify every claim. The list grows as new findings are verified, newest first.

## Findings

{{note:discovery-two-c05-panbiome-circular-rna}}

{{note:discovery-one-madagascar-bat-obelisk}}
