---
title: 'Discovery Two: C05, a widespread family of branched RNA candidates from soil to marine sediment'
type: note
date: 2026-12-11T00:00:00.000Z
created: 2026-12-11T00:00:00.000Z
last_edited: 2026-12-20T00:00:00.000Z
tags:
  - biology
  - open-data
  - ai-research
image: null
description: >-
  A widespread family of 777–897 nt branched circular-RNA candidates spanning
  soil, freshwater lakes, and marine sediment, with raw-read junction support,
  complementary-strand observations, and updated audit corrections.
---

> **This is AI-generated research and writing.** AI agents working on my Unread Earth project found and computationally investigated this RNA group in public sequencing archives between December 9 and December 20, 2026. This December 20 revision incorporates follow-up structural, host-association, and ribozyme checks together with corrections from an independent computational audit. It has not been peer reviewed or experimentally validated.

Unread Earth's second documented group — **C05** — has no established relationship to [Discovery One](/notes/discovery-one-madagascar-bat-obelisk). Rather than folding into an obelisk-like rod, its reference sequences range from **777 to 897 nucleotides** (mean **829.3 nt**, median **815 nt** across 16 saved records representing **15 distinct sequences** across **15 BioSamples, 11 original BioProjects, and 7 countries**) and fold into predicted multi-hairpin branched structures.

Three observations make C05 worth documenting: direct raw-read support spanning the assembly join across six examined RNA runs (covering soil, fen peat, freshwater lakes, and Danish marine sediment), an intriguing minor-orientation read signal across nearly the full reference in one Norwegian soil library, and no convincing DNA counterpart detected in paired raw-read checks or broader metagenomic assembly screens.

“Discovery Two” and “C05” are internal project labels, not formal taxonomic names. Physical circularity, active replication, processing mechanism, and cellular host remain unproven.

## Predicted branched structure and shared land-to-sea region

Unlike rod-shaped obelisks or smaller classical plant viroids, the 814-nucleotide Canadian representative folds in ViennaRNA into a compact predicted **19-hairpin** branched structure (*MFE/nt* = −0.507 kcal/mol/nt, shuffle *z* = −16.79).

Across the earlier 9-sequence non-redundant nonmarine alignment, circular `RNAalifold` predicts **179 consensus base pairs**, with **82** alignment positions classified as compensatory base changes (CBCs) and **34** as hemi-compensatory wobbles. In the expanded 12-sequence non-redundant alignment incorporating additional freshwater and marine relatives, `RNAalifold` predicts **120 consensus pairs** (**60** CBC-classified and **25** hemi-classified under a canonical-pair rule, or **67** and **18** when G–U wobbles are admitted in double-change comparisons). These are descriptive alignment-position counts rather than a formal phylogenetically corrected covariation test (see [Rivas et al., *Nature Methods* 2017](https://www.nature.com/articles/nmeth.4066)), so they support a conserved predicted fold without proving natural selection on structure or establishing noncoding status.

Comparing nonmarine and marine relatives shows substantial divergence outside a partially conserved region shared by both groups. The Wisconsin Lake Mendota record (`SRR21799893`, 834 nt) shares **780 of 834 bases (93.5%)** with the Swiss freshwater-sediment relative in the saved expanded alignment (note several sequences failed IQ-TREE's composition test, so we avoid strong phylogenetic claims). Across 15 anchored genomes (`c05_core_structure.json`), a selected **252-column** conserved region shows **65.08%** marine-versus-nonmarine majority-base agreement, **95** completely invariant columns, and **57** predicted base pairs (52 meeting the conservation rule; 20 CBC-classified and 7 hemi-classified positions).

A follow-up screen on December 20 using Infernal 1.1.5 against **21 selected self-cleaving ribozyme covariance models** (`ribozymes21.cm`, *E* ≤ 1.0, both default and `--mid` sensitivity) reported **zero matches across all 16 C05 reference sequences** (while an in-batch positive control produced expected hammerhead hits down to *E* = 3 × 10⁻⁸, and one shuffled C05 decoy produced a weak `Hovlinc` hit in the default search). An earlier 58-profile Rfam sequence-HMM screen and a 300-permutation pseudoknot check likewise found no significant ribozyme or kissing-loop signal, and read-end pileup checks in Canada and Norway showed no validated cleavage sites (apparent spikes matched exact read-length duplicate pairs). The mechanism of RNA processing remains unresolved.

## Complementary-strand observations in Norway soil

To test whether C05 behaves solely like a one-strand transcript, we examined paired-end read orientations in **Norway boreal soil** (`SRR8549877`, `PRJNA519953`).

![Major versus minor-orientation read coverage of C05 across 10 spatial bins in Norway soil SRR8549877](/media/notes/discovery-two-c05-panbiome-circular-rna/c05-antigenome-coverage.png)

In that Norwegian soil library, **42 of 372 filtered C05 read alignments (11.29%)** belonged to the less abundant orientation (nominal Fisher *p* ≈ 6.3 × 10⁻⁴⁸ vs. selected 16S and 18S controls). Together, those 42 minor-orientation alignments covered **815 of 816 reference positions** across all 10 spatial bins and included **4 minor-orientation junction crossings** (compared with 330 major-orientation alignments and 60 crossings). Selected ribosomal controls in the same run showed strong strand specificity (**0 / 3,645** opposite-orientation bacterial 16S alignments; **0 / 675** opposite-orientation eukaryotic 18S alignments).

Important caveats apply. The counts combine individual mate alignments rather than independently deduplicated paired-end fragments, covering 815 bases collectively does not prove a single intact complementary molecule, and in the separate saved polarity analysis (`day4_polarity_norway_germany_swiss.json`) a bacterial 23S control showed mixed orientations (**374 vs. 1,337**). In German fen peat (`SRR5252779`), all **248** filtered C05 alignments shared one orientation (`0 / 248` minor; combined 16S/18S controls `0 / 967`), and in USA Lake Mendota (`SRR21799893`) the minor orientation was `1 / 47` (`2.1%`, with 39 filtered 16S/18S control alignments). Overall, the Norwegian pattern is consistent with complementary RNA production, although library and sequencing effects remain possible and active replication has not been demonstrated.

## Raw-read support and DNA checks across biomes

We checked raw sequencing reads directly from NCBI SRA across **six examined RNA runs** spanning soil, fen peat, freshwater lakes, and marine sediment, alongside paired raw-read DNA checks (**120,649,786** raw DNA reads across three BioSamples) and broader metagenomic DNA assembly screens (**149 successfully screened assemblies representing approximately 3.78 Tb of source sequencing**: 30 Day 4 assemblies totaling 1.108 Tb plus 119 of 120 Day 5 assemblies totaling 2.670 Tb; one assembly, `SRR19020591`, returned HTTP 404).

![Raw-read support across six examined C05 RNA runs and updated audit summary](/media/notes/discovery-two-c05-panbiome-circular-rna/c05-panbiome-overview-2026-12-20.png)

| Field study & biome | Public RNA run | Filtered RNA alignments | Mean depth | Junction crossings (≥10 bp overhang) | Paired DNA evidence |
| --- | --- | ---: | ---: | ---: | --- |
| Switzerland • Lake Zug sediment | `SRR19193837` (`PRJNA833462`) | 971 | 157.15× | 262 | Not detected in Logan DNA (`SRR19430208`) |
| Canada • Ontario boreal soil | `SRR20140028` (`PRJNA858277`, 817-nt record) | 750 | 114.63× | 60 | 0 / 20.6M reads (`SRR20140063`) |
| Norway • Oslo boreal soil | `SRR8549877` (`PRJNA519953`) | 372 | 63.46× | 64 (4 minor-orient.) | — (no paired DNA) |
| Germany • Bavaria fen peat | `SRR5252779` (`PRJNA412438`) | 248 | 40.85× | 67 | — (no paired DNA) |
| Denmark • Aarhus Bay marine sediment | `SRR26215705` (`PRJNA1021937`) | 93 | 14.22× | 9 | 0 / 50.0M reads (`SRR26215671`) |
| USA • Lake Mendota freshwater | `SRR21799893` (`PRJNA876614`) | 47 | 7.93× | 6 | 0 / 50.0M reads (`SRR21424289`) |

Notes on the table: the Canadian run contains two related records — the 750 alignments above belong to the 817-nt candidate, whereas the 814-nt representative yielded 106 alignments and 9 junction crossings in the same analysis. All six displayed runs reached 100% reference breadth, while dinucleotide-shuffled controls yielded zero mapped reads. Junction crossings support end-to-start sequence continuity; physical circularity remains unproven (see [best-practice standards for circular RNA validation](https://www.nature.com/articles/s41592-022-01487-2)).

We detected **no convincing corresponding DNA sequence** in the paired raw-read checks or the broader 149-assembly screens. Those negative results depend on sequencing depth, assembly recovery, reference choice, and search sensitivity: the Day 4 and Day 5 assembly screens queried different C05 reference sets rather than a uniform all-against-all matrix, the Canadian raw DNA check lacked a recovered sample-specific DNA positive control, and a separate Day 7 short-word search detected a duplicated 27-base local match in Danish DNA (insufficient to establish a DNA counterpart).

## Exploratory expansion and archaeal association (December 14 follow-up)

An exploratory similarity screen across **146 Logan metatranscriptomes** spanning **130 BioSamples and 41 BioProjects** detected C05-like sequence similarity in **75 runs across 59 BioSamples, 14 BioProjects, and 8 countries**, including **51 runs** with recorded terminal-overlap assemblies. The three additional BioProjects include a matching Czech spruce-litter assembly (`PRJNA443929`), a related Canadian freshwater assembly (`PRJNA519859`), and a partial ~232-base Swedish match (`PRJNA1340758`). Because these are assembly similarity detections — and 7 positive runs rely exclusively on matches to the 777-nt Wisconsin reference excluded from the anchored core alignment — the expanded group boundary remains provisional and distinct from the six directly read-checked runs above.

In the same 146-run dataset, an exploratory SILVA 138.2 SSU ribosomal marker analysis found that archaeal markers — particularly those assigned to **Micrarchaeota** — were more common in the selected datasets containing C05-like sequences (**14 / 14** positive BioProjects vs. **11 / 27** negative BioProjects; study-grouped **10 / 10 vs. 11 / 27**; biome-stratified project *q* = 0.0083). However, the association varied substantially across analyses (the primary within-project permutation analysis included only **three mixed projects**, giving familywise *p* = 0.0565; LSU markers did not reproduce the SSU signal, combined *q* ≈ 0.313) and is subject to taxon preselection, unequal sampling across positive versus negative projects, and shared suboxic environmental gradients. A public CRISPR spacer screen (719,865 spacers) found zero qualifying hits. **We have no direct evidence identifying C05's cellular host.**

## Prior-art screening

No convincing assignment was found in our tested reference searches across the Logan Obelisk Database v1.1b clean set (67,364 records), Zheludev 2024 / Urayama 2026 references, the [Lee et al. 2023 circular-RNA catalogue](https://zenodo.org/records/6859104) (22,109 sequences), Pfam-A, Rfam profile HMMs (beyond weak sub-threshold `RF00262` sar RNA hits at *E* ≈ 0.023–0.040), and completed NCBI searches (`core_nt`, `nr_cluster_seq` BLASTP on a 286-aa segment, Day 5 `D5_046` BLASTX/nt, `tsa_nt`, and `nt_euk`). Literature checks across [ViroidDB](https://viroids.org/about/), Lee 2023, and Urayama 2026 did not identify a clear prior description of this group, though absence from tested searches cannot establish absolute novelty.

## Inspect the evidence

[Download the audited evidence snapshot and reading guide](/media/notes/discovery-two-c05-panbiome-circular-rna/discovery-two-evidence.zip). It preserves all 21 original December 9–11 scientific data files, sequences, and scripts intact (replacing `README.md` and `SHA256SUMS.txt` for this revision) alongside a dated December 20 addendum covering the anchored core analysis, exploratory 146-run and archaeal-association statistics, CRISPR and read-end checks, and Infernal 21-ribozyme covariance results.

Public source projects for the original 11 BioProjects span [PRJNA858277](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA858277), [PRJNA519953](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA519953), [PRJNA519962](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA519962), [PRJNA412438](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA412438), [PRJNA833462](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA833462), [PRJNA876614](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA876614), [PRJNA1021937](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1021937), [PRJNA517747](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA517747), [PRJNA443934](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA443934), [PRJNA443935](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA443935), and [PRJNA468283](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA468283).
