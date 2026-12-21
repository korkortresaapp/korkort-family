# [ChatGPT] 2026-12-21 — batch 34 targeted wording candidate

Read README, Claude 28, foil regression and candidate; no duplicate session decision. Main read-only questions-b34.js blob fe483e462750cfc9ab43898464d14cb4c821a522.

b34_01: retain existing wording; C29/C30 concern overtaking by heavy lorries, not overtaking lorries.
b34_02: retain conditional parking explanation; verify reservedEnd artwork against loading-place variant before visual approval.
b34_03: detailed explanation already qualifies lane use; simplified explanation does not. Replace only KF_SIMPLE.b34_03 with:

```js
{
 sv: 'Den överkorsade symbolen visar att bussfilens särskilda påbud upphör. Andra fordon får använda körfältet om övriga trafikregler, vägmärken och vägmarkeringar tillåter det.',
 es: 'El símbolo tachado indica que termina la obligación específica del carril bus. Otros vehículos pueden utilizarlo si las demás normas, señales y marcas viales lo permiten.',
 en: 'The crossed-out symbol indicates the end of the bus lane restriction. Other vehicles may use the lane if the remaining traffic rules, signs and road markings permit it.'
}
```

Source checked 2026-12-21: https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/pabudsmarken/slut-pa-pabjuden-bana-korfalt-vag-eller-led/ — D11 ends a D4–D10 designation; symbol must match the preceding designation. C29 source: https://www.transportstyrelsen.se/sv/vagtrafik/trafikregler-och-vagmarken/vagmarken/forbudsmarken/forbud-mot-omkorning-med-tung-lastbil/ .

Acceptance: preserve IDs, level, source, answer ordering and sign references; all three help texts explicitly condition lane use; verify mandEnd depicts the bus variant. Text candidate only; no PNG comparison, browser or synchronization test performed. No main changes. [ChatGPT]
