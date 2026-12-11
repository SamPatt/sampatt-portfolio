---
title: 'Discovery Two: C05, a pan-biome replicating circular RNA from soil to ocean sediment'
type: note
date: 2026-12-11T00:00:00.000Z
created: 2026-12-11T00:00:00.000Z
last_edited: 2026-12-11T00:00:00.000Z
tags:
  - biology
  - open-data
  - ai-research
image: null
description: >-
  An uncatalogued ~814-nucleotide branched, non-coding circular RNA superfamily
  spanning 11 BioProjects across soil, freshwater lakes, and marine sediment,
  with strand-specific antigenome proof and zero paired DNA.
---

> **This is AI-generated research and writing.** AI agents working on my Unread Earth project found and computationally investigated this RNA family in public sequencing archives between December 9 and December 11, 2026. It has not been peer reviewed or experimentally validated.

Unread Earth's second banked discovery — **C05** — is completely unrelated to [Discovery One](/notes/discovery-one-madagascar-bat-obelisk). It is not an obelisk, does not fold into a rod, and does not encode a recognizable protein. Instead, C05 is a **777-to-897-nucleotide non-coding, highly branched circular RNA superfamily** (19 predicted hairpins, *z* = −16.8 against dinucleotide-shuffled controls) recovered across **11 NCBI BioProjects representing 8 independent field studies across 7 countries on 2 continents**.

What makes C05 stand out from ordinary environmental RNA assemblies is the combination of three independent lines of evidence: it is absent from paired DNA libraries and 3.79 terabases of metagenomic DNA, it synthesizes a continuous full-length mirror-image strand (**antigenome**) in a 100%-stranded soil library, and it crosses from northern boreal soil and alpine freshwater lakes all the way into **marine sediment in Denmark's Aarhus Bay** — conserving a ~318-nucleotide functional core across the land-to-sea evolutionary divide.

“Discovery Two” and “C05” are internal project labels, not formal taxonomic names. This is a computational reanalysis of already-published public data that requires experimental follow-up.

## What C05 looks like

Unlike obelisks (which fold into long, paired rods encoding Oblin proteins) or classical plant viroids (which are typically 250–400 nucleotides long), C05 averages **814 nucleotides** and folds into a compact, deeply branched **19-hairpin** secondary structure (*MFE/nt* = −0.507 kcal/mol/nt).

Aligning the 13 terrestrial and freshwater-sediment genomes (9 non-redundant at 96% identity) with MAFFT and circular `RNAalifold` recovers **178 conserved consensus base pairs** supported by **82 compensatory base changes (CBCs)** and **34 hemi-compensatory wobbles** — strong evolutionary evidence that natural selection is preserving the folded RNA shape rather than a protein reading frame. Single-nucleotide polymorphisms show no third-codon bias, confirming that C05 is non-coding.

When an independent marine and extreme-ecosystem sweep on December 11 re-discovered C05 in **Denmark Aarhus Bay marine sediment** (`SRR26215705`, 897 nt) and **Wisconsin's Lake Mendota** (`SRR21799893`, 834 nt), the comparison sharpened the structural picture. The Lake Mendota genome matches Swiss alpine sediment C05 at **92.8% nucleotide identity** across its full length (IQ-TREE bootstrap 100). By contrast, the Denmark marine sediment lineage has diverged across roughly 580 nucleotides of flanking sequence, yet preserves **C05's exact 318-nucleotide hyper-conserved core at 71.8% identity** (*E* = 6.2 × 10⁻³⁹). Across all 16 pan-biome genomes (12 non-redundant), circular `RNAalifold` still retains **67 CBCs** and **18 hemi-wobbles**.

## Why we think it actively replicates as RNA

A circular RNA assembly could still be a spliced host intron or an excised circular host transcript rather than an independently replicating agent. To test that, we ran a calibrated Read-1/Read-2 strand-polarity assay in **Norway boreal soil** (`SRR8549877`, `PRJNA519953`) — a strictly strand-specific library where bacterial 16S rRNA (`0 / 3,645`) and eukaryotic 18S rRNA (`0 / 675`) show **`0 / 4,320` (0.000%) antisense leakage**.

![C05 full-length circular antigenome coverage in 100%-stranded Norway soil RNA](/media/notes/discovery-two-c05-panbiome-circular-rna/c05-antigenome-coverage.png)

Inside that exact same sequencing run, **C05 (`816 nt`) yields 372 filtered reads (63.5× mean depth, CV = 0.246, 64 circular wrap junctions) with `42 / 372` (11.3%) genuine paired-end antigenomic reads** (Fisher exact *p* < 10⁻⁴⁵ versus 16S + 18S rRNA). Those antigenomic reads cover **99.9% of the 816-nt genome (815 of 816 bases across all 10 of 10 spatial bins)** and include **4 circular wrap junction reads on the antigenome itself**. A simple host-excised circular RNA or intron does not synthesize a full-length circular complementary strand in a 0.000%-leakage library.

In strictly stranded Germany fen peat (`SRR5252779`, `0 / 967` rRNA antisense), C05 reads are all on one strand (`0 / 248`, 67 wrap junctions), and in stranded USA Lake Mendota RNA (`SRR21799893`, `0 / 751` control antisense) the minor strand is `1 / 47` (2.1%). That variation between 0% and 11% antisense across samples is typical of asymmetric rolling-circle RNA replication across hosts or growth phases.

## Raw-read circularity and DNA exclusion across three biomes

We verified raw sequencing reads directly from NCBI SRA across **six independent BioProjects** spanning boreal soil, fen peat, freshwater lakes, and marine sediment, including **three same-BioSample paired metagenomic DNA runs** (120.6 million raw DNA reads checked directly, plus 149 metagenomic DNA assemblies totaling **3.79 terabases**).

![C05 across boreal soil, freshwater lakes, and marine sediment with zero paired DNA](/media/notes/discovery-two-c05-panbiome-circular-rna/c05-panbiome-overview.png)

| Field study & biome | Public RNA run | Matching RNA reads | Mean depth | Circular junctions (≥10 bp overhang) | Paired raw DNA check |
| --- | --- | ---: | ---: | ---: | --- |
| Switzerland • Lake Zug sediment | `SRR19193837` (`PRJNA833462`) | 971 | 157.2× | 262 | 0 hits in Logan DNA (`SRR19430208`) |
| Canada • Ontario boreal soil | `SRR20140028` (`PRJNA858277`) | 750 | 114.6× | 60 (29 unique starts) | **0 / 20.6M reads** (`SRR20140063`) |
| Norway • Oslo boreal soil | `SRR8549877` (`PRJNA519953`) | 372 | 63.5× | 64 (4 on antigenome) | — (no paired DNA) |
| Germany • Bavaria fen peat | `SRR5252779` (`PRJNA412438`) | 248 | 41.0× | 67 | — (no paired DNA) |
| Denmark • Aarhus Bay marine sediment | `SRR26215705` (`PRJNA1021937`) | 93 | 14.2× | 9 (5 unique starts) | **0 / 50.0M reads** (`SRR26215671`) |
| USA • Lake Mendota freshwater | `SRR21799893` (`PRJNA876614`) | 47 | 7.9× | 6 (6 unique starts) | **0 / 50.0M reads** (`SRR21424289`) |

Across all six RNA runs, C05 reaches **100.0% genome breadth**, while dinucleotide-shuffled 2× decoys yield **zero reads everywhere**. In the paired raw DNA controls, in-run DNA-encoded positive controls are cleanly recovered (for example, `213` filtered reads at `36.0×` plus `5,764` raw 16S reads in Lake Mendota DNA `SRR21424289`, and `4,325` raw 16S reads in Aarhus Bay marine DNA `SRR26215671`) while C05 yields **zero raw reads**. Screening across 30 deep soil/wetland DNA assemblies (1.11 Tb, which caught and eliminated our earlier candidate `C03`) plus 119 marine/extreme paired DNA assemblies (2.68 Tb) likewise returned **0 / 149 DNA hits**.

## Prior-art screening

Both individual C05 alleles and the 13-genome consensus — including its 260–318-nt hyper-conserved core alone — returned **zero hits** in:

- Logan Obelisk Database v1.1b clean (67,364 sequences) plus Zheludev 2024 and Urayama 2026 obelisk references;
- Lee et al. 2023 (*Cell*) viroid-like circular RNA catalogue (22,109 sequences, nucleotide and translated `-s 7.5`);
- All **4,227 Rfam profile HMMs** (`pyhmmer.nhmmer` down to *E* ≤ 1.0 on the conserved core, where our in-batch 7SL SRP positive control hit `RF00017` at *E* = 3.6 × 10⁻⁸ and our Hammerhead control hit `RF00008` at *E* = 5.7 × 10⁻⁷);
- Pfam-A protein domains;
- NCBI `core_nt`, full `nt` (`blastn` word size 11), `refseq_rna`, `nr_cluster_seq` (`blastx`), `tsa_nt` (RIDs `HMNJHKCG014`, `HMNJXR6H014`), and `nt_euk` (RID `HMNMFKSX016`, where our 7SL positive control `HMNMV8AS016` returned 6 eukaryotic chromosome hits at *E* = 2.3 × 10⁻⁵).

## What remains unknown

**The cellular host is unknown.** Finding C05 across boreal soil, fen peat, alpine lakes, Lake Mendota, and Danish marine sediment points toward a widespread microbial host lineage (bacterial, fungal, or protist) capable of bridging terrestrial and aquatic sediments, but co-occurrence mapping has not yet identified it.

**The replication mechanism and catalytic motif are unknown.** Unlike classical viroids or our single-BioProject Hammerhead and Twister leads, C05's conserved 318-nucleotide core matches none of the 22 known Rfam self-cleaving ribozyme families. Whether it uses an unrecognized ribozyme fold, a cryptic pseudoknot, or host enzymes for cleavage and ligation remains open.

**Experimental validation is still required.** Raw-read wrap junctions, full-length antigenome reads, and absence from 3.79 Tb of metagenomic DNA are strong computational evidence, not a physical northern blot or RNase-R digestion assay.

## Inspect the evidence

[Download the evidence snapshot and reading guide](/media/notes/discovery-two-c05-panbiome-circular-rna/discovery-two-evidence.zip). Start with `README.md`: it indexes all 16 pan-biome genomes, the MAFFT alignment, the IQ-TREE phylogeny, every raw-read and DNA-subtraction JSON behind the figures and table, the finalized NCBI BLAST outputs, the analysis scripts, and a SHA-256 manifest (`SHA256SUMS.txt`).

The original sequencing datasets belong to the researchers who generated them. Public source projects span [PRJNA858277](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA858277), [PRJNA519953](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA519953), [PRJNA519962](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA519962), [PRJNA412438](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA412438), [PRJNA833462](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA833462), [PRJNA876614](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA876614), [PRJNA1021937](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1021937), [PRJNA517747](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA517747), [PRJNA443934](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA443934), [PRJNA443935](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA443935), and [PRJNA468283](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA468283). This note reports a read-only reanalysis of those archived data.
