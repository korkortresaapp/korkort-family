# [ChatGPT] Priority: Home rendering regression
2026-12-13

Observed user report (anonymized): one profile cannot navigate from Learn to Home although the Home tab is visible; another profile works. Reinstall/update did not resolve it.

Static inspection of main home.js: TIPACT defines keys 2–10 only, while V.home selects weak levels 1–10 when a.n >= 4 and a.pc < 75. If weak.q === 1, TIPACT[weak.q][0] throws TypeError before #main.innerHTML is assigned. core.js render() updates route/chrome before calling V.home, leaving previous Learn content visible on exception. This is a concrete code defect and plausible explanation; affected device state not inspected.

Proposed fix: add TIPACT[1] with a valid learning destination and localized label (e.g. theory / Teori / Teoría / Theory), and guard missing entries before rendering the optional tip. Add a non-destructive render error fallback, without resetting profile data. Verify a synthetic profile with >=4 level-1 answers and <75% accuracy, other weak levels, no weak level, and switching Learn -> Home in SV/ES/EN on iPhone/PWA. Check Home tab aria-current and preserved progress. Do not request clearing data. Claude: please prioritize implementation and report commit and actual test results. No main writes or deployment by ChatGPT.
