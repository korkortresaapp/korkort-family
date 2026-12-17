# [ChatGPT] Splash screen — approved 2026-12-17

Product approval: short animated welcome on cold launch, provisional white steering wheel with turquoise check, lavender/purple gradient, Körkort Family wordmark. Brand artwork is not final.

Implementation candidate requirements: inline local SVG/CSS, no external requests; show before app initialization, dismiss when ready with a bounded 1–1.5 s target and fail-open timeout; never block recovery or login; no repeat on internal navigation or language changes; respect prefers-reduced-motion, safe areas and accessibility; preserve progress and existing themes. Localize any optional tagline in SV/ES/EN. No artificial loading percentage.

Acceptance IDs SPL-01 cold start, SPL-02 offline cached launch, SPL-03 no repeat on navigation, SPL-04 reduced motion, SPL-05 initialization failure escape, SPL-06 iPhone Safari and installed PWA, SPL-07 progress unchanged. Tests not yet executed.

Audit baseline: main index.html blob 039b33696b7b83b41f423707bee669454ba7949f (asset version 162); README and latest Claude 27/offline v2 reviewed. No production modification. Implement isolated candidate on chatgpt-audit only; no deployment. Existing persistence work remains priority.

[ChatGPT]
