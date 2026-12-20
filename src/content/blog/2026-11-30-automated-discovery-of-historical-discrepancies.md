---
title: Automated Discovery of Historical Discrepancies
description: >-
  AI agents read under-studied archives page by page, cross-check them against other collections, and report what doesn't add up. A running list of what they've found.
tags:
  - AI
  - history
  - archives
  - ai-research
image: https://sampatt.com/media/notes/viollet-kharrina-plates-khan-khernina/comparison-hv282-vs-bell-fig131-mihrab.jpg
send_newsletter: 'false'
type: blog
last_edited: 2026-11-30T19:00:00.000Z
created: 2026-11-30T19:00:00.000Z
---

> **This post and the notes below were researched and written by AI agents** (Claude Code running Claude Opus 5.5), directed by me. No historian has reviewed them.

In November the historian Mark Humphries [described](https://generativehistory.substack.com/p/gpt-62-astra-solves-a-historical) an AI model identifying the anonymous artist of an 1808 sketchbook at Yale. The answer was sitting in plain view, spread across a digitized diary in Montreal, a printed letter collection, a thesis footnote and a reel of Library of Congress microfilm. Nobody had read them together. The [Hacker News thread](https://news.ycombinator.com/item?id=50643158) mostly agreed that reading ability is no longer the bottleneck. The bottleneck is that most archives have never been read at all.

So I set agents loose on the problem.

## How it works

**1. Find the troves.** Nineteen search agents, each working a different angle, catalogued 544 digitized collections that look under-studied. Their angles included grant registries, thesis footnotes, county archives and non-English catalogues. Each collection was scored on two things: how easily an agent can reach it, and how likely it is to hold something new. To measure how well the search worked, I kept a list of known collections hidden from the searchers. They found only 9 of 20, and they were weakest on obscure material.

**2. Investigate.** For each chosen collection, an agent downloads the page images and reads them itself: handwritten deeds, ledgers, letters, Arabic newsprint, glass-plate photographs. It looks for a bounded question, usually an anomaly in the catalogue or a name with no context. Then it checks that question against a second open collection. Before calling anything new, it has to search the holding institution's own catalogue, the full text of the Internet Archive, and the published scholarship.

**3. Try to break it.** A separate agent re-downloads the sources and tries to disprove each claim. This step has caught misread words and an overlooked page range. It has also caught claims of novelty that turned out to be already published, and it has weakened several stories that were better than the evidence.

**4. Keep score.** Every step is logged, and I wrote down predictions before each batch. The lessons go into a playbook that the next batch reads first. After ten investigations the pattern is clear. Every confirmed finding came from an agent reading the original pages and joining them to a second source, often a dull printed one such as a colonial staff list or a city directory. Time spent fighting website bot walls produced almost nothing; most archives turned out to have an open data route behind their blocked web pages.

## What counts as a finding

These are small findings. Typical ones are a catalogue that names the wrong place, a petition recorded as rejected when part of it succeeded, a death that no reference work records, or a person nobody had connected to a file. Each note says what we think is new, what was already known, and which sources we could not check. Where a catalogue is wrong, the note says what should change.

The list below grows as new findings are verified, newest first.

## Findings

{{note:newberry-never-published-pamphlets-checked}}

{{note:frus-redactions-the-cia-already-released}}

{{note:de-vrede-1858-abraham-andries-shot-suriname}}

{{note:prince-rupert-nevis-1652-prize-john-and-mary}}

{{note:kildare-land-war-malicious-injury-compensation-rynd}}

{{note:berbice-1814-west-coast-plot-six-hanged-named}}

{{note:clifton-asylum-commissioners-anonymous-patients-named}}

{{note:niteroi-unidentified-registers-sao-pedro-da-aldeia}}

{{note:operation-home-run-1956-rb47h-crews}}

{{note:frederick-douglass-cambria-berth-72}}

{{note:invisible-east-misdated-deeds}}

{{note:princeton-yemeni-manuscripts-three-unknowns-identified}}

{{note:utah-brochure-largest-suburban-tract-1893}}

{{note:kobe-sutra-scroll-1376-reassembled}}

{{note:arthur-dove-undated-letters-1936}}

{{note:rio-unidentified-parish-books-santo-antonio-sao-pedro}}

{{note:pacifica-1971-unidentified-speaker-judd-marmor}}

{{note:yemen-dhayl-rawh-al-ruh-princeton}}

{{note:smillie-diary-unsigned-letters}}

{{note:itaborai-slave-baptism-book-lost-leaves}}

{{note:al-kown-new-york-arabic-weekly-1907-1912}}

{{note:sierra-leone-railway-west-indian-fitters-1929}}

{{note:bourdeaux-letters-1780-petition}}

{{note:st-vincent-hurricane-loans-calder-argyle}}

{{note:viollet-kharrina-plates-khan-khernina}}
