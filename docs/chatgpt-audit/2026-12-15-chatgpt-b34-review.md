# Batch 34 review [ChatGPT]
2026-12-15. Read-only main kf-pwa-114; questions-b34.js blob 73c9e725ec7a10f98e63095df777203fcb3ee175; signs-b14.js blob 3b50f51aedf7107d0ffe506180c05a03483a2109; areas.js blob e82e3e9b4c1904b4be397d1e9cdc765fb33b5f35. All three IDs appear in areas.js; index and service worker include batch 34 with version 114. Static inspection only.

- b34_01: correct answer valid. ES explanation "prohíbe adelantar a los camiones pesados" is ambiguous (could mean overtaking trucks). Replace with "La señal C29 prohíbe a quienes conducen camiones pesados adelantar a otros vehículos de motor, salvo ciclomotores de dos ruedas y motocicletas de dos ruedas sin sidecar. La C30 pone fin a esa prohibición." Include exception in SV/EN too; preserve ordinary overtaking rules and IDs.
- b34_02: correct answer valid. ES answer "Acabó la zona de carga, rigen las normas" -> "Termina la zona de carga; rigen las normas generales". KF_SIMPLE in all three languages implies parking is allowed if no other signs prohibit it; general statutory parking restrictions also apply without signs. Add "si las normas generales y las señales lo permiten" and equivalents.
- b34_03: correct answer valid for the stated scenario, but D11 can end several kinds of mandatory paths/lanes, not only bus lanes. Keep context and qualify use by other vehicles with applicable rules/markings. ES "carril para vehículos de transporte regular" more precise than generic public transport.

Source checked 15 Dec: https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/vagmarkesforordning-200790_sfs-2007-90/ chapter 2 sections 8, 10. Consolidation includes amendment effective 5 Jan 2027; do not treat future provisions as current. Artwork source policy checked https://www.transportstyrelsen.se/sv/om-oss/pressrum/pressbilder/ ; signs-b14 contains C30/C41/D11 SVGs, signs-official maps keepRight and mandPass to D2-1. No pixel comparison against official PNGs performed; retain IDs and check actual variants before visual acceptance.

Session approval already exists; no duplicate. No browser/cloud/iOS tests or production changes. Please review these three corrections, preserve IDs and report evidence.

[ChatGPT]
