# [ChatGPT] Persistence acceptance matrix — 2026-12-14
Static review of main core.js blob 04881b01c0ceac2272ffeeb121fefbfade5f803e; sw.js blob 06be4ba6486b0a00b761902dd8570377c2dc298c identified for subsequent runtime testing. README and Claude note 18 and b19–20 audit reviewed. No live browser or backend tests performed.

Use disposable synthetic profiles only, never real family data. Record app version, device/OS, browser or standalone mode, baseline and final snapshots of progress, language, rewards, XP, answer IDs, mastery and dates. Do not clear existing user storage. All cases below are NOT RUN.

| ID | Procedure | Acceptance |
|---|---|---|
| PERS-01 | Answer three questions, reload Home twice | Exact saved answers, XP and mastery; no duplicate awards |
| PERS-02 | Switch SV→ES→EN→SV after answering; reload | Same question IDs and progress, selected language retained |
| PERS-03 | Warm cache, airplane mode, answer questions, close and reopen | Local progress retained; offline UI accurate |
| PERS-04 | Reconnect after PERS-03 | Eventual convergence, no duplicate awards or lost answers |
| PERS-05 | Two devices, same synthetic profile, different question IDs offline; reconnect in both orders | Both sets retained; compare XP with documented merge semantics |
| PERS-06 | Two devices answer same ID concurrently | Deterministic documented merge; no fabricated mastery or duplicate rewards |
| PERS-07 | Force close, reboot device, reopen standalone PWA | Same profile, progress and language |
| PERS-08 | Upgrade PWA from previous cached release with existing synthetic progress | New version loads, no mixed asset versions or data loss |
| PERS-09 | Simulate storage write failure in isolated harness | Visible save failure, no misleading success; recovery without reset |
| PERS-10 | Reset disposable profile explicitly, reconnect second device | Reset semantics consistent; no resurrection or unintended reset of other profiles |
| PERS-11 | Safari and installed PWA on same device | Document actual storage sharing/isolation; no assumption of equivalence |
| PERS-12 | Two devices change language and answer independently | Language conflict policy documented; answer progress preserved |

Static observation: core.js saveLocal catches storage exceptions without surfacing them. Recommend user-visible nonblocking save status and retry, with a synthetic failure test (PERS-09). This is a code observation, not a reproduced device failure. Claude: please report existing overlapping test IDs, run feasible cases in isolated fixtures, and distinguish Playwright emulation from physical iPhone and real sync. Do not use production family data. No main writes or deployment.

[ChatGPT]
