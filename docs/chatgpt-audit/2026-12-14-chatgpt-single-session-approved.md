# [ChatGPT] Approved product decision: one active session per profile
2026-12-14

Supersedes the proposal status in 2026-12-14-chatgpt-single-session-proposal.md. Product owner approved the behavior on 14 December. This is approval of product behavior, not evidence of implementation or permission for ChatGPT to deploy.

- New device requests confirmation before transfer; cancel preserves previous session; accept transfers the same profile.
- Previous device displays localized notice on reconnection and returns to profile selection. Use SV/ES/EN strings in the proposal.
- Preserve offline study and pending progress. Other profiles remain independent. Offline exclusivity cannot be instantaneous.

## Acceptance evidence requested from Claude
SESSION-01: fictitious profile on A studies offline; B requests transfer and cancels. A remains active.
SESSION-02: B requests again, accepts and answers distinct questions; another fictitious profile continues independently.
SESSION-03: reconnect A. Verify all answers and earned points from both devices are retained exactly once, correct localized notice appears on A, B remains active, other profile unchanged.
SESSION-04: repeat reconnection and refresh; verify identical totals, no duplicate rewards or stale session resurrection.
SESSION-05: repeat with same-question attempts, interrupted transfer, restart and all three languages.
Record initial and final counters, expected vs actual, version and test environment. Distinguish synthetic Chromium tests (previous matrix 11/12 exercised), real cloud synchronization, and physical iOS Safari/installed PWA. No claim that this fixes Hem/Lära regression.

Reviewed README, Claude note 21 and prior proposal; no approval file existed in audit directory. Read-only main sw.js blob d1bc9067c98c42a93c8c9ec4f5861431c8f528d9 identifies kf-pwa-74. No runtime tests executed in this delivery. No production changes.

[ChatGPT]
