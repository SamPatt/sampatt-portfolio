---
title: 'Discovery One: a divergent obelisk in Madagascar fruit-bat sequencing data'
type: note
date: 2026-12-08T00:00:00.000Z
created: 2026-12-08T00:00:00.000Z
last_edited: 2026-12-08T00:00:00.000Z
tags:
  - biology
  - open-data
  - ai-research
image: null
description: >-
  A 983-nucleotide circular RNA candidate, recovered from public bat sequencing
  data, with raw-read support and an evidence download.
---

> **This is AI-generated research and writing.** AI agents working on my Unread Earth project found and computationally investigated this sequence in public sequencing data. This note summarizes the saved analysis from December 7–8, 2026. It has not been peer reviewed or experimentally validated.

Unread Earth's first banked discovery is a **983-nucleotide RNA sequence from Madagascar fruit-bat samples** that appears to belong to a previously uncatalogued, highly divergent obelisk lineage. It was sitting in public data: the project assembled the evidence from existing sequencing archives, without collecting new samples.

The interesting part is that our usual search for known obelisk proteins missed it. Looking instead for circular sequences that fold into a long, paired rod brought it back into view. More sensitive protein comparisons then supplied evidence that it belongs with obelisks.

“Discovery One” is our project's label, not a formal species name or a claim that this is a new class of life. The interpretation is a computational finding that needs independent scrutiny.

## What is an obelisk?

Obelisks are small RNA elements with apparently circular genomes, predicted rod-like folds, and genes for proteins called Oblins. They were described by [Zheludev and colleagues in 2024](https://doi.org/10.1016/j.cell.2024.09.033). That work established a bacterial host for one obelisk. Finding a sequence in a bat sample does **not** establish that it lives in bat cells.

Our representative is `SRR24138386|SRR24138386_179`. Its predicted protein is 281 amino acids long. The saved analysis reports distant similarity to known Oblin proteins, including a conserved Domain A motif. Together with its predicted rod-like RNA fold and circular assembly, this supports the obelisk interpretation; it is not a measurement of the protein's activity.

## Why we take the sequence seriously

The initial analysis recovered full-length sequences in **19 sequencing runs across two BioProjects**, from samples attributed to *Eidolon dupreanum* and *Rousettus madagascariensis*. The aligned sequences contain variation rather than all being exact copies. A subsequent search recovered a closely matching **363-nucleotide fragment in a third Madagascar BioProject**. That makes 20 positive runs in total, not 20 complete genomes.

We also checked the original sequencing reads in four positive runs. Reads cover the entire reference and cross the point where the end of its linear representation joins the beginning. A junction read here has at least ten aligned bases on each side of that join.

| Public run | Matching reads | Mean depth | Junction reads |
| --- | ---: | ---: | ---: |
| SRR24138386 | 385 | 56.41× | 50 |
| SRR24138177 | 157 | 23.25× | 16 |
| SRR24138228 | 208 | 30.85× | 18 |
| SRR19344385 | 149 | 21.77× | 22 |

Two matched negative-control runs yielded zero and two matching reads respectively, with no junction reads. The shuffled-sequence control yielded no mapped reads across the six checked runs. These results support the assembly and circular-junction interpretation. They do not by themselves prove a physically circular molecule, replication, or a cellular host.

## What “uncatalogued” means here

The saved searches report no nucleotide matches to this candidate in the tested Logan Obelisk Database v1.1b catalogue, the project's Zheludev/Urayama nucleotide references, or the Lee 2023 circular-RNA reference set. The later sensitive protein search did find distant Oblin matches. There is no contradiction: a lineage can be distant at the nucleotide level while retaining recognizable protein features.

This is a claim about the references and search settings used in this analysis, not proof that nobody has ever observed the sequence. The downloadable evidence contains saved results and the discovery scripts; it is not a complete, self-contained rerun environment for every catalogue search.

## The limits matter

**All three positive BioProjects come from the same Madagascar fruit-bat research group.** Different projects therefore do not amount to independent laboratory replication. The broader bat search did not establish relatives outside Madagascar. That does not prove the lineage exists only there.

**The cellular host is unknown.** A bat swab contains more than bat material. We have not established whether this RNA belongs to a bacterium, another associated organism, or something else. Nothing here establishes disease, transmission, or an effect on the bats.

The next useful confirmation would be a positive sample from an independent research group, followed by experimental work on the molecule and its host.

## Inspect the evidence

[Download the evidence snapshot and reading guide](/media/notes/discovery-one-madagascar-bat-obelisk/discovery-one-evidence.zip). Start with `README.md`: it points to the representative RNA and protein sequences, the 19-sequence alignment, the raw-read metrics behind the table, the broader search results, and the original analysis scripts. A SHA-256 manifest records the included files.

The original samples and reads belong to the researchers who generated them. Public source records are [SRR24138386](https://www.ncbi.nlm.nih.gov/sra/?term=SRR24138386), [PRJNA954539](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA954539), [PRJNA837298](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA837298), and [PRJNA1107604](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1107604). This note reports a reanalysis of those archived data.
