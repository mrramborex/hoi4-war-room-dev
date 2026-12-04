# Phase 24 — WWII Main Page Ambiance

Status: ACTIVE — Phase 24A audit and scope baseline
Opened: 2026-12-03
Target: HOI4 War Room V1.1 development; V2.0 remains Phase 26.

## Verified repository baseline (2026-12-03)
- Development: mrramborex/hoi4-war-room-dev, branch main.
- Production: mrramborex/hoi4-campaign-generator, branch main.
- Development homepage: index.html, standalone TOBS interface: radio.html.
- Both repositories contain audio-manifest.json and audio directories.
- Development index.html uses a dark olive military command-room palette, dossier elements, brass and typewriter treatments.
- Development radio.html contains compact wooden radio presentation, embedded page treatment, and mobile layout adjustments.
- Last inspected dev commit: a274e06305c1f243b92bf3d00d4f2bf5ac9a9c77 (Phase 23V.5B). Current deployment/browser verification is pending; no production changes in Phase 24A.

## Guiding principle
Evolve the existing military war-room aesthetics rather than replace them. Keep the completed TOBS radio intact; sound and visual effects must be optional and must never interfere with the campaign generator, achievement center, history, filters, or Steam sync.

## Proposed implementation sequence
### 24A — Audit and phase specification [this document]
- Inventory existing home-page effects, radio embed, layout breakpoints, reduced-motion rules, and asset dependencies.
- Freeze functionality-preservation checklist and design guardrails.

### 24B — Headquarters atmosphere (visual)
- Introduce subtle archival texture (paper, blueprint/grid/desk details, understated vignette) using lightweight CSS.
- Add restrained visual depth and a wartime operations-room mood; no large animated overlays obscuring content.
- Ensure typography, contrast, controls and content stay readable.

### 24C — Ambient sound controls
- Treat TOBS music separately from any short ambient effects; avoid simultaneous sound overload.
- Default ambient audio OFF; user must opt in because browsers restrict unprompted audio.
- Provide a clear accessible mute/volume control, persistent preference (where storage is available), and a stop/disable path.
- Consider only appropriately sourced/licensed sound files, never fabricated full historical recordings.

### 24D — Interaction polish
- Subtle tactile hover/focus effects and optional transition cues compatible with keyboard and touch.
- Respect prefers-reduced-motion, reduced-data and accessibility settings where practical.
- Mobile layout and radio floating control must remain usable; prevent clipped text and overlays.

### 24E — Quality assurance and controlled deployment
- Desktop, mobile and keyboard testing; radio open/close, sound off/on, visibility and persistence tests.
- Campaign generation, 65-country selection, ideology, achievements, difficulty filters, Steam sync, history/archive checks.
- Confirm audio does not play automatically and no failure breaks the page.
- Prefer consolidated commits. Stage in development first; production only after review and regression checks.

## Explicit preservation rules
- Preserve Phase 21/V1.1 and Phase 22 achievement functionality.
- Preserve the completed Phase 23 TOBS cabinet, standalone route and floating entry point.
- Do not reintroduce removed Special/Standing Orders or export/import mechanisms.
- No unrelated radio-library expansion or bulk audio uploads as part of Phase 24.
- No renaming as V2.0.

## Acceptance gates
1. User approves ambient direction or reviews development implementation.
2. Ambient effects are unobtrusive and entirely disableable.
3. Readable on narrow mobile layouts and with reduced motion.
4. No regression to mission assignment, achievements, Steam integration, or TOBS.
5. Development verification precedes any production rollout.
