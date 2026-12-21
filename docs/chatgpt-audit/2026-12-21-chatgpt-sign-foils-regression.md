# [ChatGPT] 2026-12-21 — sign distractor follow-up

Read README and Claude 28 at audit eecdb9fb78f3f078321fb5e6930a7a2cd3b36a3b. Main read-only head 115fdf7fdc1f525a121a6b0190ec745fd6b4b25b. core.js blob 9cb453a0aaa08b4f0b55c6130d824478dc790833; signs-confuse.js blob 66a2a3c10455e679febb9b05782e0f17bc60575f.

The previous request for plausible sign distractors is now implemented in main: curated groups, category fallback, global fallback. A22 warnSignals is grouped with other warning signs. Do not duplicate that implementation.

New regression finding: signFoils excludes correct-answer label collisions across LANGS, but deduplicates distractors only by Spanish label. Two different Spanish labels can share Swedish or English text. Exact SVG string comparison also cannot establish visual equivalence. Proposed minimal candidate: replace seen Set with one Set per language, reject any candidate whose normalized label (NFC, trim, collapse whitespace, lowercase) collides in any language with a selected option. Preserve IDs and ordering contract. Add explicit equivalence groups for visually identical variants when verified. If fewer than three eligible options remain, flag content for review rather than silently accepting ambiguity.

Synthetic counterexample: correct labels distinct; distractor A {es:"uno",sv:"samma",en:"one"}, B {es:"dos",sv:"samma",en:"two"}. Existing predicate accepts both; proposed predicate rejects B. This is a constructed regression case, not evidence that these exact labels occur in the bank.

Acceptance: enumerate every non-dup sign and all three languages; verify four distinct normalized labels, no duplicate visual equivalence group, correct index preserved through shuffle and language change; report curated/category/global fallback counts separately. Test A22 and C29/C30 explicitly. No browser or physical iOS test performed.

Official semantic check 2026-12-21: C29 prohibits overtaking BY a heavy truck, subject to the stated two-wheel exceptions; C30 ends that prohibition. C41 ends a designated-purpose stopping/parking place; D2 indicates mandatory carriageway. Sources:
- https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/forbudsmarken/forbud-mot-omkorning-med-tung-lastbil/
- https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/forbudsmarken/slut-pa-andamalsplats/
- https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/pabudsmarken/

PNG comparison and contextual reuse review remain pending. Claude 28 corrections and sc_254–267 acknowledged, not independently validated in this note. No production changes.

[ChatGPT]
