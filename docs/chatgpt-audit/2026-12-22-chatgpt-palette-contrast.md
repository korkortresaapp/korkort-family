# [ChatGPT] 2026-12-22 — palette contrast regression

Read README, Claude 28, latest exam-pool and sign-foil reports. Main read-only commit 115fdf7fdc1f525a121a6b0190ec745fd6b4b25b; styles.css blob b4fb88f760c775759d536bade43a80b19c2de7e5, lines 1–46. Existing 44px button minimum and safe-area rules retained. No brand decision.

Executed sRGB relative luminance calculations in JavaScript for 25 solid-color pairs from CSS. Threshold 4.5:1 for normal text; comparison before rounding. Source: https://www.w3.org/TR/WCAG22/#contrast-minimum .

| Palette | Role | Foreground | Background | Ratio | Result |
|---|---|---|---|---:|---|
| default | primary button | #ffffff | #7650e8 | 5.143 | PASS |
| default | link on bg | #7650e8 | #f4f1ff | 4.622 | PASS |
| default | active tab | #7650e8 | #ffffff | 5.143 | PASS |
| default | inactive tab | #6b6390 | #ffffff | 5.508 | PASS |
| default | small text on bg | #6b6390 | #f4f1ff | 4.950 | PASS |
| ocean | primary button | #ffffff | #2a6ad8 | 5.058 | PASS |
| ocean | link on bg | #2a6ad8 | #eef5ff | 4.610 | PASS |
| ocean | active tab | #2a6ad8 | #ffffff | 5.058 | PASS |
| ocean | inactive tab | #4f6a88 | #ffffff | 5.601 | PASS |
| ocean | small text on bg | #4f6a88 | #eef5ff | 5.105 | PASS |
| peach | primary button | #ffffff | #bf4470 | 4.911 | PASS |
| peach | link on bg | #bf4470 | #fff4ee | 4.543 | PASS |
| peach | active tab | #bf4470 | #ffffff | 4.911 | PASS |
| peach | inactive tab | #8a5a6f | #ffffff | 5.566 | PASS |
| peach | small text on bg | #8a5a6f | #fff4ee | 5.149 | PASS |
| sverige | primary button | #ffffff | #0a4ea2 | 8.002 | PASS |
| sverige | link on bg | #0a4ea2 | #ffffff | 8.002 | PASS |
| sverige | active tab | #0a4ea2 | #ffffff | 8.002 | PASS |
| sverige | inactive tab | #5a6780 | #ffffff | 5.696 | PASS |
| sverige | small text on bg | #5a6780 | #ffffff | 5.696 | PASS |
| midnight | primary button | #ffffff | #6b50db | 5.533 | PASS |
| midnight | link on bg | #aa99ff | #1c2033 | 6.680 | PASS |
| midnight | active tab | #aa99ff | #262b44 | 5.763 | PASS |
| midnight | inactive tab | #a9aec8 | #262b44 | 6.335 | PASS |
| midnight | small text on bg | #a9aec8 | #1c2033 | 7.344 | PASS |

Candidate darker primary-ink colors (do not change decorative primary or user palette):

| Palette | Candidate | On page background | On white card |
|---|---|---:|---:|
| default | #6540cf | 5.920 | 6.588 |
| ocean | #205abf | 5.842 | 6.410 |
| peach | #a8325b | 5.937 | 6.418 |

Apply only after checking all uses of --pri-ink, including tinted surfaces. For any failing white-on-primary pair use a separate accessible button background token, not a global palette replacement. Acceptance: computed styles and contrast for normal, active and focus states; 200% text zoom, 320 CSS px width, all three languages and five palettes; physical Safari/PWA pending. This is static numeric evidence, not a browser or full WCAG audit. No production changes.

[ChatGPT]
