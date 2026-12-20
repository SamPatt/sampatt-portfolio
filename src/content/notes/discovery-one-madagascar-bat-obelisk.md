---
title: 'Discovery One: a possible divergent obelisk in Madagascar fruit-bat sequencing data'
type: note
date: 2026-12-08T00:00:00.000Z
created: 2026-12-08T00:00:00.000Z
last_edited: 2026-12-20T00:00:00.000Z
tags:
  - biology
  - open-data
  - ai-research
image: null
description: >-
  A recurrent 983-nucleotide structured RNA candidate from public Madagascar
  fruit-bat sequencing data, with raw-read junction support and tentative
  similarity to obelisks.
---

> **This is AI-generated research and writing.** AI agents working on my Unread Earth project found and computationally investigated this sequence in public sequencing data (initial analysis December 7–8, 2026; audited and revised December 20, 2026). It has not been peer reviewed or experimentally validated.

A **983-nucleotide RNA sequence repeatedly recovered from Madagascar fruit-bat samples** has a predicted rod-like fold and a long possible protein-coding region. Distant protein similarities and a conserved-looking motif suggest a possible relationship to obelisks, although the available comparisons do not establish that classification.

“Discovery One” is an internal project label, not a formal species name or a claim of a new class of life. This note reports a computational reanalysis of already-published public sequencing data that needs independent scrutiny.

## Why an obelisk link is provisional

Obelisks are small RNA elements with apparently circular genomes, predicted rod-like folds, and genes for proteins called Oblins, described by [Zheludev and colleagues in *Cell* (2024)](https://doi.org/10.1016/j.cell.2024.09.033) and substantially expanded by [Urayama and colleagues in *Nature Communications* (2026)](https://www.nature.com/articles/s41467-026-71096-6). Finding a sequence in a bat sample does **not** establish that it lives in bat cells.

Our representative is `SRR24138386|SRR24138386_179`. Its predicted secondary structure forms two predicted hairpins with 76.1% paired positions (predicted MFE −366.4 kcal/mol, shuffle *z* = −20.16), and its longest open reading frame spans 281 amino acids. However, the homology evidence linking it to known obelisks is weak and provisional:

- Searching the 281-aa sequence against all 42 curated Oblin-1 profile HMMs (`oblin1.hmm`, *E* ≤ 10) returned **no reported match**.
- Sensitive sequence comparisons against the 112,292-entry combined Logan Oblin protein reference (`oblin_prot.fa`) returned only marginal hits: the best match had ***E* = 0.1292**, and the longer 210-aa alignment showed **25.2% amino-acid identity at *E* = 0.2272**.
- Although the predicted protein contains a Domain A–like motif, that resemblance alone does not establish obelisk membership. Conversely, because Oblin proteins are highly diverse, negative profile results do not rule out a distant relationship either.
- A follow-up screen on December 20 with Infernal 1.1.5 against 21 self-cleaving ribozyme covariance models (`ribozymes21.cm`) returned only a single weak, below-threshold `Hammerhead_3` match (15.6 bits, *E* = 0.058, inclusion marker `?`, well below the model's 48.5-bit gathering threshold; duplicated once across the doubled circular reference). That weak hit establishes neither a functional ribozyme nor obelisk identity.

## Why the sequence itself is worth documenting

Across public assemblies from two Madagascar bat BioProjects (`PRJNA954539` and `PRJNA837298`), the analysis recovered **19 full-length 983-nucleotide records** across **19 distinct BioSamples** (18 attributed to *Eidolon dupreanum* and 1 to *Rousettus madagascariensis*). Those 19 records collapse to **8 distinct stored sequences** differing across **14 variable alignment positions**, rather than a single clonal copy. A subsequent search recovered a closely matching **363-nucleotide fragment** in a third Madagascar BioProject (`SRR28887707`, `PRJNA1107604`), bringing totals to **20 positive runs** (19 full-length records plus 1 fragment).

We checked the original sequencing reads in four positive runs. Reads cover 100% of the reference and cross the end-to-start boundary (requiring at least 10 aligned bases on each side of the join) from multiple independent start positions:

| Public run | Matching alignments | Mean depth | Junction crossings | Distinct junction starts |
| --- | ---: | ---: | ---: | ---: |
| `SRR24138386` | 385 | 56.41× | 50 | 22 |
| `SRR24138177` | 157 | 23.25× | 16 | 12 |
| `SRR24138228` | 208 | 30.85× | 18 | 16 |
| `SRR19344385` | 149 | 21.77× | 22 | 11 |

Two matched negative-control runs yielded 0 and 2 matching reads respectively, with zero junction crossings. A dinucleotide-shuffled control yielded zero mapped reads across all six checked runs. These results support sequence continuity across the assembly join; they do not by themselves establish physical covalent circularity, protein expression, purifying selection, replication, or a cellular host.

## Prior-art checks

The saved nucleotide searches found no matches in the tested Logan Obelisk Database v1.1b clean set (67,364 entries; note the [Logan preprint](https://www.biorxiv.org/content/10.1101/2024.07.30.605881v2.full) describes a separate 67,454-entry release), the project's Zheludev/Urayama nucleotide reference set, or the Lee et al. 2023 circular-RNA catalogue. Literature searches of the associated Madagascar fruit-bat studies ([Angavokely virus, *J. Virol.* 2022](https://doi.org/10.1128/jvi.00921-22); [Malagasy fruit-bat picornaviruses and sapoviruses, *Sci. Rep.* 2026](https://www.nature.com/articles/s41598-025-34969-2)) turned up no explicit prior description of this candidate. Absence from searched references does not prove absolute priority.

## Limits that matter

- **Single research group:** All three positive BioProjects originate from the same Madagascar fruit-bat research group, so they do not represent independent laboratory replication. A broader search of bat assemblies outside Madagascar did not recover relatives, which does not prove geographic restriction.
- **Unknown host and biology:** Bat fecal and urine swabs contain microbial, dietary, and environmental material alongside host RNA. Nothing here establishes the cellular host, disease, transmission, or any effect on bats.
- **Computational evidence only:** Physical circularity, protein production, and replication remain untested.

## Inspect the evidence

[Download the original December 8 evidence snapshot and reading guide](/media/notes/discovery-one-madagascar-bat-obelisk/discovery-one-evidence.zip). Start with `README.md`: it indexes the representative RNA and predicted protein sequences, the 19-sequence alignment, raw-read metrics, broader search outputs, analysis scripts, and a SHA-256 manifest. Note that the embedded December 8 `note.md` and `README.md` reflect the initial interpretation (asserting divergent obelisk membership and omitting MFE) and are superseded by this December 20 revision.

The original samples and reads belong to the researchers who generated them. Public source records are [SRR24138386](https://www.ncbi.nlm.nih.gov/sra/?term=SRR24138386), [PRJNA954539](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA954539), [PRJNA837298](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA837298), and [PRJNA1107604](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1107604).
