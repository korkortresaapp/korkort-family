# [ChatGPT] 2026-12-20 — Sign distractor quality (P1)

Product feedback: recognition questions are too obvious when alternatives belong to unrelated sign categories. Apply to learning, sign practice and mock exams, in SV/ES/EN.

## Verified cause
Read-only main tree 0a563cedb7fb49cb04ed22e3321f8d9e228f12c5, core.js blob 7ce564b83aa1863222b1ca5cd567cf74401ee155, lines 324–337: SIGNQ builds sign questions; the isSign branch chooses three shuffled signs from the entire bank excluding duplicate IDs/artwork. It does not filter by semantic similarity or category. This explains the possibility of unrelated options, not a reproduction of a specific displayed session. learn.js blob 573f9cbe6dd26689656ff675964ea97d2992aab1 routes sign practice through KF.item.

## Candidate requirements
- Replace global random distractors with curated semantic confusion groups per stable sign ID, same-category fallback only after checking meaning, never unrelated categories merely to fill four choices. If insufficient, use a curated scenario question instead.
- For warnSignals (A22), example ES options: advertencia de semáforo próximo (correct); semáforo fuera de servicio; control de acceso mediante semáforo; semáforo que regula un paso ferroviario. Translate equivalently and validate against official meaning before integration. No change to sign artwork or existing progress IDs.
- Distinguish warning vs obligation, parking vs stopping, vehicle scope, start vs end, priority and exceptions. Avoid synonymous answers or multiple legally defensible options.
- Introduce contextual application questions at higher mastery, with explanations of why each alternative fails. Preserve existing beginner learning but remove absurd distractors at every level.
- Audit existing theory and scene distractors too; comparable natural lengths, no answer cues, one correct answer unless explicitly multi-select.
- Acceptance: enumerate all nonduplicate sign IDs; for each generate options across repeated seeds and three languages; verify four distinct meanings, one correct, no duplicate artwork/meaning, no unrelated fallback, stable IDs, shuffled correct position and equivalent translations. Human semantic review required in addition to automated tests. Verify learning and mock exam entry paths. Record coverage and unresolved signs by ID.
- Official reference: https://www.transportstyrelsen.se/sv/vagtrafik/vagmarken/ and Vägmärkesförordningen (2007:90). Example is a draft, not a completed legal audit.

No runtime tests or production patch in this delivery. Next implementation: curated groups and regression tests in chatgpt-audit only. No main writes, deployment or Claude dependency.

[ChatGPT]
