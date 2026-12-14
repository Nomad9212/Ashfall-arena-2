# Ashfall Arena 2

Standalone browser-based Ashfall simulation workspace, migrated from the public Ashfall-codex RT-09.6 baseline.

## Current test build

Open the [current Crucible simulator](https://nomad9212.github.io/Ashfall-arena-2/?v=physical01). Former modules are hidden behind redirects and their source is archived in the branch `archive/pre-crucible-cleanup-20261214`.

## Run

Serve the repository root using a static HTTP server, or enable GitHub Pages from main / (root). Open index.html. No build step or API token required.

## Modules

- index.html — independent launch menu.
- warden-sandbox.html — existing 20-profile abstract contest sandbox and rotatable projected 3D transponder display.
- warden-interior.html — Hollow Residence observer scenario with 12 personnel and 47 abstract sectors.
- warden-cartography.html — existing regional simulation, observer scenarios, geography, incident reporting, response register and readiness.
- data/force-profiles.json — extracted reference copy of the approved simulation stats (11 friendly, 9 hostile). Current HTML engines still embed the same values; the JSON is a reference, not a runtime dependency.

## Provenance

Source: public Nomad9212/Ashfall-codex files only.

- warden-sandbox.html: 3aefbef322516384340c9981b8f01aac22f8a703
- warden-interior.html: a3b86e37b1343d6f65a18c9fd1eb70c6df72d09c
- warden-cartography.html: 0b4583a2b12a52dd76d40e541330b1a25ff899c2

Migration changes: new landing page, navigation links, isolated localStorage keys, exported profile reference, and this README. No new combat behavior or physical navigation model. Existing source repository and private Master Archive remain untouched. Old browser save data is not copied; export existing reports from the old pages if needed. All scenario outputs remain non-canon; simulation ratings are fictional game values.

## Current limitations

The sandbox uses a Canvas-projected abstract status display, not a physical 3D battlefield. Hollow Residence uses abstract sector tiles. Separate runtime modules, a shared data loader and a new 3D renderer are future development tasks. Mobile behavior and Pages deployment require verification.

## AA-01.1 refinement

Hollow Residence now includes a rotatable exploded/compact eight-level Canvas projection driven only by the observer report view (47 register sectors and 12 individual personnel). The displayed tiles are abstract status locations, not floor plans or traversable geometry. The sandbox adds active-only display, better selected-member information and input feedback. No change to encounter resolution or new tactical movement. All existing local save keys remain unchanged.

## AA-01.2 renderer

`js/arena3d.js` is a dependency-free shared native WebGL renderer with perspective projection, depth-tested triangle meshes, an interactive telemetry overlay, orbit and zoom. Both Hollow Residence and the Faction Sandbox use it when available. The previous Canvas rendering remains a fallback. Geometry displays abstract status sectors and markers, not navigable rooms or tactical movement. No changes to existing game rules or save schemas. Mathematical projection and cube geometry checks passed; actual GPU rendering and mobile interactions require browser validation.

## AA-01.3 Environment Foundry

`environment-foundry.html` uses `js/environments.js` and the shared renderer to edit five built-in exterior templates. The standalone local library supports 50 configurations, validated JSON import/export, deterministic visual seeds, decorative facade materials and condition, and an abstract level register. The fallback is a static Canvas elevation preview. Existing scenarios and save keys remain unchanged. Environment configurations do not yet drive encounter simulations; exterior facade marks are nonfunctional decorative features. No room layouts, navigation geometry, or tactical placements are included.

## AA-01.4 Scenario Foundry

`scenario-foundry.html` combines built-in or locally saved environment snapshots with custom groups drawn from the existing 20 simulation profiles. `js/scenarios.js` validates packs and runs the unchanged abstract contest rules in an isolated local session. Supports up to 120 participants and 50 saved scenario configurations, full observations, fixed-round observations and first-withdrawal review. Scenario packs embed their environment snapshots and roster, so a shared pack does not depend on the recipient's local environment library. Replay reconstructs the deterministic session from the seed and round index. The environment is visual context only; it does not affect match results or provide navigable geometry. Existing simulator storage and behavior are unchanged. The new editor uses WebGL when available; otherwise it shows a textual environment summary. Syntax, pack validation and deterministic replay tests passed. Browser deployment and mobile interactions remain unverified.

## AA-01.5 activity telemetry

The faction sandbox has individual selectable fictional equipment records, abstract display-token counters, directional glyphs and animated firing/reload cue rings. `js/telemetry.js` derives these cosmetic cues from the identifier, seed and round, without modifying the contest RNG or result. The optional marker decorations work in the shared WebGL renderer and Canvas fallback. These cues are not actual firing, reloading, ammunition consumption, field-of-view sensing, aiming or line-of-sight simulation. Equipment choices are editable before the first round and saved with the existing match; older saves derive defaults. The existing Scenario Foundry and Hollow Residence simulation engines are unchanged. Browser/mobile rendering has not been verified.

## AA-01.6 Personnel Foundry

`personnel-foundry.html` and `js/personnel.js` provide a local register of up to 200 non-canon personnel records with name, callsign, formation, fictional equipment, descriptive specialty and notes. Scenario Foundry supports adding individual snapshots alongside anonymous groups, rejects duplicate identities and includes identity/equipment snapshots in exported reports and deterministic replay. Cosmetic activity cues, resource tokens and selectable member details are now present in Scenario Foundry. No changes to contest resolution, condition progression, or physical simulation. Service notes are editable records; automatic experience, persistent injury and service-history progression are not implemented. Existing scenario packs with anonymous groups retain compatibility. Local storage is not synchronized between devices. Browser interaction remains unverified.

## AA-01.7 Observation Console

Scenario Foundry now has a shared WebGL personnel status board, selectable markers, active-only filtering, activity cue toggles, overhead/orbit controls, aggregate energy and resolve, three playback speeds, and a non-destructive round review slider. `js/observation.js` reconstructs prior rounds from the original scenario seed without mutating the current session or revealing future log entries. The live report and viewed-round report export separately. Marker slots are static abstract display positions, not navigable environments; cosmetic cues do not represent real sensor or weapon events. The existing simulation rules and session storage remain unchanged. The status cards provide a fallback if WebGL fails. Syntax, control IDs, 120-marker bounds, and review isolation were tested programmatically; live browser/mobile rendering remains unverified.

## AA-C01 — Crucible collaboration baseline (2026-12-14)
Creator supplied Logan's Crucible fight simulator HTML and approved using it as the reference for the shared project. Keep Crucible as the individual arena game's reference and keep Ashfall Arena's existing personnel/environment/scenario modules. Do not publish Logan's original source or character database to this public repository without his permission; the uploaded original is unchanged. The inspected file supports manually pasted ten-stat blocks (Might, Agility, Endurance, Intellect, Awareness, Presence, Precision, Will, Mana, Fortune; editor range 0–60), character-sheet/roster imports, pose-blended visuals, browser-local career records and batch game simulations. No inference of canon approval from included character data.
First integration increment: existing Personnel Foundry now stores an optional crucibleStats array, validates and formats it for Crucible's existing Add a fighter form, and includes it in its v1 personnel pack export/import. Old records still work unchanged. Name, class and equipment require manual selection in Crucible; no invented stats or conversions from faction ratings. Other consumers of personnel packs have not been updated or tested for the new optional field. Commits f6e4259bb818842e3bd28ba719b6f3c7ffdcb369 (schema), d6c26f30b3cafa5a6b693eab4a9fff3810915f8b (UI). Legacy and new pack round trips, format validation, six rejection cases, inline JS syntax and control IDs checked. Browser and Pages deployment unverified.
No combat engine merger, new tactical logic, or change to Logan's game in AA-C01. Next coordinate with Logan on approved source sharing, a common character exchange contract, modular presentation and non-operational game design. Avoid further unrelated arcade prototypes unless requested.

## AA-C02 — Crucible Articulation 01 test deployment (2026-12-14)
At Nomad's explicit request, the public Ashfall-arena-2 repository's default index.html now serves the exact uploaded Crucible - Articulation 01.html build (commit 003d8b6db6ba18109e3d70f528851feb17e8e067). The previous launcher is archived at arena-legacy.html (commit 210e47d904c6d2ffd7a04f7f4b8355f996541942); all previous modules and storage keys remain. Logan requested improved fighter articulation; the Enhanced animation checkbox permits original/enhanced comparison. Original combat engine script is unchanged relative to the uploaded original. No new gameplay or tactical behavior was added in this deployment. Attachment integrity verified against uploaded file and remote index (207603 UTF-16 units without final newline, FNV-1a 2f15e30b); both inline scripts parse. GitHub Pages deployment and actual browser rendering have not been verified. Source is now public in the requested repository; use only creator-authorized material for later releases. Treat the Crucible test track separately from the planned operator project. Launch root with ?v=articulation01; legacy menu at arena-legacy.html.

## AA-C02.1 — single visible test build (2026-12-14)
Creator requested that only the newest arena iteration remain visible. The current Crucible Articulation 01 remains at index.html; header now identifies the current build. All 13 former launcher/module entry pages have been replaced on main with redirects to the current index, including legacy menu, squad arcade, stickfighter, Hollow Residence and foundries. Full pre-cleanup working sources are preserved in branch archive/pre-crucible-cleanup-20261214 (head 70ffb0ddb236b13e5b70bc9f95612ff2c78603dd); no prior work or local save keys erased. Restore legacy pages from that branch if explicitly requested. Both simulator scripts are unchanged; syntax verified. GitHub Pages deployment remains to be confirmed. Public repository sources/history remain accessible, so this is UI hiding, not access control. Use the current root as the sole user-facing testing URL in subsequent revisions.

## AA-C03 — Articulation 02: locomotion and weight (2026-12-14)
Creator confirmed Articulation 01 worked on his device and approved the locomotion iteration. Current index.html (commit e03ad98dae2caef65aa941c1048320e0389e63f4) has distance-driven humanoid gait, world-space foot anchors with reach-limit fallback, swing arcs, visually damped movement response, weight shift and shoulder counter-motion, and a compressed silhouette transition on facing reversal. These are 2D visual approximations; no physical root movement, collisions, weapon timing, combat AI, rules, RNG, roster, learning or creature animation changes. Original engine script is byte-identical and original animation toggle remains. Pre-change branch archive/articulation-01-working preserves user-confirmed build. Tested 9,450 pose samples across 3 body sizes, 3 velocities and 3 sample rates; 11,826 limb constraints (max error 2.14e-14), 4,240 unchanged support-anchor observations and 297 turning samples. No fighter-state mutation; both scripts parse. Anchor positions are approximate: reach clamp, turn, combat pose, start/stop blending and abrupt position changes may cause residual sliding. Browser and Pages visual verification pending. Only root remains active; prior redirect URLs still resolve current index. Launch https://nomad9212.github.io/Ashfall-arena-2/?v=articulation02.

## AA-C04 — Tournament 01 (2026-12-14)
Creator requested a real gameplay addition rather than another visual-only iteration. Current index.html (commit 4d3711be142edeb57e8a35a0442ed53a50c3fd38) adds an expandable single-elimination tournament panel with four or eight distinct existing roster entries, manually seeded pairs, live one-versus-one bouts, advancing winners, round-by-round bracket, champion, and draw rematches. Fresh health/stamina/mana per bout. Uses the current arena settings and each entrant's default class; setup controls are locked while active. Tournament bouts do not update the learning career. Close tournament restores previous free-match selections/classes/count; bracket state is session-only. A run-token prevents stale animation loops on restart. Existing engine script byte-identical, Articulation 02 retained. Tests: 128 synthetic brackets, 640 decisive results, 128 draw/rematch results, four rejected invalid entry lists; synthetic UI create/lock/start/draw/replay/semifinal/final/duplicate result/close/restore passed. Both scripts parse. Actual browser/Pages deployment not yet confirmed; tests are state-machine and UI harness checks, not 640 live engine bouts. Full previous build archived at archive/articulation-02. Use only the root testing URL https://nomad9212.github.io/Ashfall-arena-2/?v=tournament01. No other arena entry points reintroduced.

## AA-C05 — Physical Damage 01 (2026-12-14)
Creator approved a physical damage and disarm update and explicitly requested removal of tournament mode for now. Active index.html is based on Articulation 02; tournament panel and state machine removed, complete AA-C04 preserved at archive/tournament-01. New commit 6527fddaef270ac2c71ac3ada8cdfabf4c405af1. Default-on optional Physical damage & disarm checkbox; toggle resets the current match. Fictional random condition zones: head/torso/lead and rear arms/legs, 0–3 severity, abstract movement/energy/tempo modifiers, injury poses and joint color marks with enhanced animation, live condition report. Existing critical multiplier unchanged; 55% of surviving critical hits advance one randomly selected nonmaximal zone, 40% disarm chance on named successful disarm skills or 12% on other critical hits. Disarm is for eligible held melee weapon configurations only; persistent dropped items, alternate configured weapon or fists, owner-only nearby recovery after cooldown. No targeted anatomical or medical simulation, no severing limbs, no independent armor breakage, no new ranged weapon behavior; non-humanoid creatures and beast entries retain original rules. Per-bout conditions reset; no persistent injury records. Both scripts parse. 20 seeded original-mode matches matched original engine step-by-step for HP/position/held weapon/outcome; 20 enabled bouts, 16,375 ticks, 60 critical hits recorded, 29 disarms, 70 condition callouts; forced alternate-weapon, unarmed fallback and recovery cases passed. Live browser presentation and deployment unverified. No new arena entry pages. Launch https://nomad9212.github.io/Ashfall-arena-2/?v=physical01.
