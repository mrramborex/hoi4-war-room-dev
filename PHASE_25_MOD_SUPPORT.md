# Phase 25 — Curated Mod Support
Status: 25A architecture audit and proposed scope; no mod is yet certified.
Baseline: production 5f902ff556281261d3062c62b796d8b4e89167cc (V1.1 plus Phase 24).
Development baseline: 7ebe19fc33b2bf8d7ce8673b9629db8dd2a6c904. Reconcile production fixes before modifying runtime.
## Scope
Selected major mods only, no custom user profiles. Proposed first pilot: The Road to 56; candidates Kaiserreich, Millennium Dawn, Old World Blues, Equestria at War, subject to approval and source/version audit. No promise of compatibility with current game versions.
## Audit
Current index has inline countries, paths, achievements, flatAchievements(), setOperationMode(), changeCountryRoster(), resetGenerator(), showMission(), spin(), logCurrentCampaign(), renderCampaignHistory(), and a global hoi4CampaignLog storage key. Vanilla achievement target is 298. These are coupling points; do not mutate vanilla tables or Steam achievement identities to implement mods.
## Architecture
Versioned curated profile registry with stable profile ID, display name, workshop URL, supported mod/game versions, status, provenance and country/route/objective data. Default vanilla profile. Validate references, unique IDs, route eligibility and supported starts before enabling a profile. No fabricated achievements or routes. Mod objectives explicitly separate from Steam achievements. Mod history/progress keyed by profile; preserve existing vanilla storage and legacy records. No automatic Steam completion for custom objectives. Keep TOBS station mapping optional, no invented station for fictional tags. Switching profile must reset transient selections safely and never delete progress; prevent mid-spin switches. Preserve mobile layout and accessible controls.
## Roadmap
25A scope and audit (this document).
25B profile registry, schema and validation, vanilla compatibility gate.
25C profile selection UI and isolated generator integration.
25D pilot Road to 56 source audit and verified roster/routes/objectives.
25E pilot runtime QA, mobile, history and Steam isolation.
25F additional approved profiles in separate batches.
25G regression, selective production release and acceptance.
Phase 26 V2.0 is not implied by Phase 25 and requires explicit approval.
## Release rules
Development first; consolidated commits; no user-visible unsupported profiles; automated tests for vanilla invariants and per-profile isolation. Phase 24 military voice library remains deferred pending cleared sources. Production deployment and Phase 22B browser smoke workflows succeeded for 5f902ff; direct live browsing was unavailable in this session.
