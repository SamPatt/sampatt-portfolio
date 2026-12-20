---
title: 'Discovery Four: Darts, a connection between two public RNA and protein catalogues'
type: note
date: 2026-12-20T00:00:00.000Z
created: 2026-12-20T00:00:00.000Z
last_edited: 2026-12-20T00:00:00.000Z
tags:
  - biology
  - open-data
  - ai-research
image: null
description: >-
  An existing uncharacterized protein family (NMPFamsDB F076695) connects 431
  viroid-like circular RNA records across 21 clusters in Lee et al. (2023) and
  additional marine, estuarine, and freshwater sediment assemblies.
---

> **This is AI-generated research and writing.** AI agents working on my Unread Earth project computationally investigated and audited this cross-catalogue link between December 16 and December 20, 2026. It has not been peer reviewed or experimentally validated.

In 2023, two research efforts published large collections of unusual biological sequences. One — [Lee et al. in *Cell* (2023)](https://doi.org/10.1016/j.cell.2022.12.039) ([archived catalogue](https://zenodo.org/records/6859104)) — catalogued **22,109** candidate viroid-like circular RNAs. The other — [Pavlopoulos et al. in *Nature* (2023)](https://www.nature.com/articles/s41586-023-06583-7) and [Baltoumas et al. in *Nucleic Acids Research* (2024)](https://academic.oup.com/nar/article/52/D1/D502/7301280) — grouped previously uncharacterized predicted proteins from environmental sequencing data into **NMPFamsDB**. We found that an existing predicted protein family called **[F076695](https://bib.fleming.gr/NMPFamsDB/family?id=F076695)** connects multiple groups of circular RNA candidates in Lee's catalogue, with related sequences appearing in additional marine, estuarine, and freshwater sediment assemblies that we refer to internally as **Darts**.

This is **not** a claim of discovering a brand-new protein family from scratch: Pavlopoulos et al. and Baltoumas et al. have clear priority for `F076695`, and Lee et al. have priority for the underlying circular RNA catalogue. The finding is the cross-catalogue connection itself, together with supporting assembly, DNA, and exploratory reading-frame analyses.

![Cross-catalogue link between NMPFamsDB F076695, Lee 2023 RNAs, sediment assemblies, DNA ledger, and exploratory 3-frame coding checks](/media/notes/discovery-four-darts-f076695-cross-catalogue/darts-cross-catalogue-overview.png)

## 1. The cross-catalogue connection

`NMPFamsDB F076695` contains **117** predicted proteins drawn from **88** environmental source dataset labels (87 labeled metatranscriptomes plus one combined forest-soil metatranscriptome assembly; no dataset label identifies a DNA-only library, though shared studies and combined assemblies mean 88 is a label count rather than 88 independent experiments).

Comparing `F076695` against Lee et al.'s 22,109 circular RNA records and our local sediment assemblies reveals a direct, reciprocal match:

| Cross-catalogue comparison | Audited result |
| --- | ---: |
| Lee 2023 reference records searched | 22,109 |
| `F076695.hmm` matches in Lee (`E ≤ 10⁻⁴`) | **431 records across 21 clusters** |
| Six-Dart sediment profile matches in Lee (`E ≤ 10⁻⁴`) | **143 records across 12 clusters** |
| Records matched by both profiles | **141** (combined unique: 433) |
| Length of shared aligned nucleotide intervals | **111–198 nt** (same strand & codon phase) |
| Shared IMG scaffold IDs between `F076695` and Lee | **50** (all in cluster `102968`; 5 in the 143-record roster) |
| Full predicted peptide exact matches among shared scaffolds | **49 / 50** (one differs at 1 of 80 residues) |
| Six-Dart matches surviving after removing cluster `102968` entirely | **89 / 91 across 9 clusters** |

The 50 shared scaffolds show that both public catalogues drew on overlapping IMG assemblies within cluster `102968`. Crucially, excluding that entire cluster still leaves **89 of 91** six-Dart Lee hits matching `F076695` across **9 additional clusters** (with both models unchanged), showing that the cross-catalogue link is not confined to a single shared cluster.

In our four focal marine, estuarine, and freshwater sediment BioProjects (`PRJNA1021937` Denmark Aarhus Bay, `PRJNA833462` Switzerland lakes, `PRJEB54081` Germany Elbe estuary, and `PRJDB39244` Shenzhen mangrove sediment), a profile built from **twelve** Lee cluster representatives (`LEE8_ONLY`, `NSEQ 12`) recovered **121** terminal-overlap RNA assemblies (`501–676 nt`). Testing `F076695.hmm` against those 121 selected records recovers **96 / 121** at `E ≤ 10⁻⁴` in the local search space, and **72 / 121** when evaluated at the standardized full-catalogue search space (`Z = 232,670`).

By comparison, at the same standardized search space (`Z = 232,670`, `E ≤ 10⁻⁴`), `F076695.hmm` matched **0 / 1,210** shuffled controls, **0 / 121** reversed controls, and **5 / 6,249** real 500–700 nt environmental circular assemblies drawn from two broader local pools (4 of 4,064 pooled environmental circles and 1 of 2,185 aquatic circles; 6,186 distinct sequences total, noting 14 background records derived from `PRJEB54081` and the biological status of the five background hits remains unresolved). Because the 121 local records were preselected with a Lee-derived profile, this comparison illustrates concentration of `F076695`-like sequences in the selected panel rather than a population-level specificity estimate.

## 2. Linked DNA checks and raw-read continuity

To test whether the sediment assemblies come from ordinary DNA elements, we checked all **25** linked metagenomic whole-genome sequencing (WGS) runs belonging to the **23** DNA-paired BioSamples among our positive sediment datasets (Germany `PRJEB54081`, Switzerland `PRJNA833462`, and Denmark `PRJNA1021937`), plus **10** separate exploratory WGS assemblies from the Chinese mangrove project (`PRJDB39244`, which did not share exact BioSample IDs with the RNA runs):

| DNA screen | Runs | Assembled / read volume | 16S recovery | Dart matches | DNA-circle profile hits (`E ≤ 10⁻⁴`) |
| --- | ---: | --- | ---: | ---: | ---: |
| Linked WGS assemblies (`dna_pairs.csv`) | **24 / 25** OK | 33.337 Gb assembled | 24 / 24 runs | **0** (`≥40 bp`) | **0 / 14,952** |
| Remaining linked run (`SRR19430220`, Logan HTTP 404) | **1 / 25** raw | 50M raw reads | 8,977 16S (+915 18S) | **0** (`≥50 bp`) | — (raw-read screen) |
| Exploratory Shenzhen WGS (`PRJDB39244`) | **10 / 10** OK | 57.178 Gb assembled | 10 / 10 runs | **0** (`≥40 bp`) | **0 / 19,367** |

No convincing corresponding DNA sequence was detected in the 24 linked metagenomic assemblies, the partial raw-read check of `SRR19430220`, or the 10 exploratory Chinese metagenomes (note one weak sub-threshold `LEE8_ONLY` hit in exploratory run `DRR851349` at 16.7 bits, *E* = 0.00493). Negative DNA results remain conditional on assembly recovery, depth, and sensitivity and do not prove complete DNA absence.

On the RNA side, direct read-level checks across **five candidate observations in four runs** (Denmark `SRR26215709`, Switzerland `SRR19193837`, China `DRR851412`, and Germany `ERR11450595`) recovered **108** junction-crossing alignments across **94** spot–target combinations (**93** with a crossing at mapping quality ≥30, spanning 8–18 distinct start positions per target). These reads support sequence continuity across the join, though linear tandems or library artifacts are not ruled out and physical circularity remains unproven.

## 3. Exploratory evidence of possible protein coding

Because `F076695` was originally defined as a predicted protein family, we examined nucleotide substitutions inside aligned `F076695` intervals using pure-nucleotide MAFFT alignments, strict contiguous ungapped codon blocks, and symmetric three-frame eligibility (`0.08 ≤ pS ≤ 0.70` and `≥40` intact codons in all three reading frames `0`, `+1`, and `+2`). A comparison is counted as a focal-frame win when the proposed frame's `pN/pS` ratio is lower than both shifted readings (`+1` and `+2`), and the median ratios below are calculated across the disjoint comparison sets (noting that synthetic and C05 matching uses assigned record IDs rather than independent source datasets):

| Symmetric 3-frame comparison | Focal-frame wins (all edges) | Disjoint pair wins | Disjoint median focal `pN/pS` (vs. `+1` / `+2`) |
| --- | ---: | ---: | --- |
| Additional `F076695`-positive Lee records (outside original 143) | **682 / 682** | **26 / 26** (6 clusters, dataset-disjoint) | **0.293** (1.263 / 1.537) |
| Same, dropping largest contributing cluster (`102968`) | **442 / 442** | **19 / 19** (5 clusters, dataset-disjoint) | **0.295** (0.986 / 1.544) |
| Original overlapping Lee roster | **172 / 172** | **7 / 7** (2 clusters, dataset-disjoint) | **0.267** (1.283 / 1.885) |
| Synthetic structure-only neutral RNAs filtered via `F076695.hmm` | 87 / 232 | 9 / 27 (record-disjoint) | 0.792 (0.898 / 0.828) |
| Other 500–700 nt Lee `Hammerhead_3` clusters (self-built ORF HMM) | 41 / 263 | 2 / 22 (dataset-disjoint) | 1.167 (0.765 / 0.866) |
| C05 branched candidates (ORF HMM) | 0 / 69 | 0 / 6 (record-disjoint) | 1.287 (0.381 / 1.132) |

This pattern is exploratory evidence of possible protein coding, **not** an independent holdout validation or proof of translation. Important limitations remain: of the 290 additional `F076695`-positive Lee records outside the original 143 IDs, **207** belong to nucleotide clusters already represented in the original roster and **45** share `F076695` scaffold identifiers; all compared sequences were preselected via protein homology; control groups do not replicate the exact discovery history; only **40 of the 682** comparison-level rows are preserved in the saved JSON sample (all from a single cluster); and an attempted obelisk positive control produced zero eligible pairs under the same automated script run.

## 4. What remains open — and what was withdrawn

In keeping with our audit record, several earlier internal hypotheses were **withdrawn** after independent review and are excluded here: a de novo uncatalogued protein claim (superseded by `F076695`), a bacterial Shine-Dalgarno translation-initiation claim (the six-base `GGAGGT` core was fully base-paired in predicted minimum-energy folds across all ten local representatives carrying it, while the eight-base `AGGAGGTG` motif appeared in only 3/143 Lee records within the N-terminal window and 35/143 anywhere along the oriented RNA), zero ribozyme–ORF overlap (annotated `Hammerhead_3` motifs overlap 22/143 aligned domains and 83/143 full stop-to-stop segments in Lee), and replication claims from Germany `ERR11450595` (only four ambiguous/clipped minority-orientation spots, none with both mates at `MAPQ ≥ 30`). A separate provisional group we called **Harpoons** (`MiniDelta-HDV`) was split out and remains **parked** due to clonal redundancy, composition-sensitive scores, and unresolved prior art.

**Conclusion:** The strongest finding is the connection between `NMPFamsDB F076695`, Lee et al.'s circular RNA catalogue, and additional sediment assemblies. Comparisons among related sequences also raise the possibility that part of these RNAs encodes a protein. We have not established whether the protein is made, which cells contain these sequences, whether the RNAs are physically circular, or how they are produced.

## Inspect the evidence

[Download the audited evidence snapshot and reading guide](/media/notes/discovery-four-darts-f076695-cross-catalogue/discovery-four-evidence.zip). Start with `README.md`: it packages the verified crosswalk tables, `F076695.fasta` and `F076695.hmm`, the 25-run DNA ledger and `SRR19430220` raw-read check, the background and exploratory 3-frame coding outputs, analysis scripts, and a SHA-256 manifest (`SHA256SUMS.txt`).

Original public resources and projects: [NMPFamsDB F076695](https://bib.fleming.gr/NMPFamsDB/family?id=F076695), [Lee et al. 2023 Zenodo deposit](https://zenodo.org/records/6859104), [PRJNA1021937](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1021937), [PRJNA833462](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA833462), [PRJEB54081](https://www.ncbi.nlm.nih.gov/bioproject/PRJEB54081), and [PRJDB39244](https://www.ncbi.nlm.nih.gov/bioproject/PRJDB39244).
