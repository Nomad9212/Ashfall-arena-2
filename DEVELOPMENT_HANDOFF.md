# Ashfall Arena 2 — development handoff

Current baseline: AA-04.0, 2026-12-12. Main branch. Observer entry: hollow-playback.html?v=400. World module: 7b34f9b7356a6b1baae406c08bd07b6e166c2052; observer integration: c3e42f6562f0f39c72517f6ce3cbd2c94b9beea9. Latest mission presentation commit: 7c993213685a050baa13b33faa70ba37cc9b7245. Latest telemetry integration commit: 103902001a3088b7a5365d288066ec986e234bc1.

## Creator's goal
Nomad wants a visually engaging, autonomous fictional Ashfall game sandbox: choose formations and environment, press Play, observe independently animated characters. Door Kickers is the overhead presentation and interface reference, not a claim of equivalent tactical AI. Keep original rotatable 3D structures. The creator dislikes teleporting markers, disconnected prototypes, numerical dashboards masquerading as games, and losing old features during updates. No image generation unless explicitly authorized. Scenario outcomes and new lore are non-canon until approved.

## Source map
- js/world.js: reusable noncombat fixed-step world-motion foundation, persistent coordinates, independent decorative destinations, bounded speeds, arrivals, rest/inspection and event log. No collision, floor transitions, adversarial logic or combat simulation.
- index.html: launch menu; update cache-busting version when publishing.
- hollow-playback.html: current primary observer app, overhead Canvas and optional embedded WebGL diorama. Existing eight levels / 47 sectors, mixed rosters, 120 participants, individual game state, replay/export, miniature figures, decorative props, display positions, dialogue, rune effects.
- js/telemetry.js: AA-01.5 canonical code source for cosmetic equipment records, direction glyphs and activity cues. AA-03.2 embeds the existing module into the main observer app for standalone use. Keep the source synchronized or migrate to a shared runtime dependency with a tested fallback.
- js/personnel.js / personnel-foundry.html: reusable personnel record and pack validation. Not yet imported into primary observer.
- js/scenarios.js / scenario-foundry.html: existing scenario configurations and packs; not yet integrated into primary observer.
- js/environments.js / environment-foundry.html: environment library/configuration; not yet connected to main observer.
- js/arena3d.js: original shared renderer, embedded copy in primary observer has additional effects.
- data/force-profiles.json: existing 20 fictional unit profiles, currently embedded in primary observer.
- warden-interior.html: original Hollow Residence register and observer reporting.
- warden-sandbox.html: original equipment/transponder sandbox. Preserve as legacy reference.
- warden-ai-prototype.html / behavior-lab.html: independent civic NPC and deterministic test prototypes; not wired into main observer.
- README.md: original history and module documentation.

## Current truth and validation
AA-03.2 restores per-character selectable equipment before first round, default profile equipment, cosmetic token counters, independently toggleable direction glyphs and firing/reload rings in overhead and 3D. Selection is included in snapshots and export. The original telemetry is seed/round-derived, not actual weapon action, aiming, ammunition or perception. No physical navigation, room clearing, weapon simulation, real-world tactics, or medical/signal loss model is implemented in this main app. AA-03.1 eliminated random floor changes; characters remain on assigned floors with small decorative position changes. The underlying contest is a fictional rune-seal board game. Do not present it as actual autonomous building-clearing AI. 25 seeded missions and 11,872 telemetry observations tested in AA-03.2; game results unchanged by equipment choices; JS syntax and control ID references checked. Live browser, mobile rendering, and Pages deployment remain unverified.

## AA-03.3 mission presentation
Creator feedback: the current app's brief local movement and frequent round updates do not look like a full mission. The update now presents one continuous fictional seven-chapter game, ground level through roof, 12 internal beats per chapter (84 total), starting Side A on ground level, with staged animated transitions and one final result. Basement remains viewable but not an objective. Camera follows chapters by default and can be disabled. This is NOT physical traversal, room clearing, tactical cover/concealment, or gunfire response. The previous cosmetic equipment cues remain. Test batch: 100 default seeded missions, 8,400 beat states, all reached the full duration and completed all seven abstract objectives. This indicates poor outcome diversity for the default preset, not realistic performance. Browser rendering and deployment remain unverified.

## AA-04.0 engine refactor
Creator approved replacing the result-first animation approach with persistent world state. AA-04.0 adds the first foundation, default World motion mode with 60 simulated seconds and quarter-second fixed steps. Legacy mission playback remains selectable (choose engine then New mission). Original geometry, mixed rosters, selection, cosmetic equipment, both render modes, replay and export are retained. World mode is a noncombat movement/inspection exercise and does not generate weapon cues; legacy mode still has cosmetic cues. Characters remain on their initial floor, and decorative props do not yet have collision. Tests: 7,920 module steps, 12,742 landmark visits across 33 runs including deterministic replay and 120 actors; 480 integrated steps, 84 legacy beats, syntax and control references passed. Actual browser and deployment still unverified. Next technical priorities: reusable simulation time/state, noncombat geometry collision and visual transitions, profiling/render validation, personnel import. Do not claim that movement foundation implements combat or room clearing.

## AA-F01 — scratch-built arcade gameplay experiment
Creator referenced Logan's autonomous stick-fighter arena and asked what we could make from scratch. New standalone stickfighter.html (commit 4619bccb4fc1c756b9e4c4e07a30d9563f53bc60) provides a side-view two-character fantasy arcade duel. Fixed 60 Hz simulated updates, independent movement, abstract energy burst hitboxes, health, impact particles, hit reactions, recovery, a final winner, selectable styles, seeded repeatable outcomes, pause/reset/speed and JSON export. No firearm mechanics, tactical movement, real-world combat instruction or building integration. The current world-motion and legacy observers remain unchanged. Tests: 111 runs including 100 balanced match seeds, all nine style pairings and repeatability; 89,234 ticks and 1,958 recorded hits, balanced results A 44 / B 56, durations 10.98–15.30 s. Syntax/state invariants passed; live browser not tested. Launch: stickfighter.html?v=101. Next evaluate visual gameplay with creator, then refine fictional animation and arcade game balance before integrating any shared presentation or personnel data.

## Next work
1. Inspect latest main and this file before coding. Do not make another disconnected prototype or discard existing features.
2. Consolidate existing personnel and scenario packs into main observer; retain original data contracts, IDs and validation. Support imported reusable visual environments; avoid overwriting saved data.
3. Make the fictional game visually engaging through distinct character animation, expressive non-operational fantasy effects, environmental art, meaningful fictional game states, sound/atmosphere if available, and better observer interface. Do not claim real-world tactical fidelity or sensing.
4. Test actual browser UI, including iPhone, overhead/3D switching, pause/replay, equipment selection, roster presets, and export. Distinguish code tests from browser/deployment verification.
5. Maintain regression checks and this handoff after each meaningful release. Preserve past source files and user-approved lore. Record implemented versus proposed features, commit IDs, test evidence and blockers.

## Start a new chat
"Continue Ashfall Arena 2 from GitHub Nomad9212/Ashfall-arena-2. Read DEVELOPMENT_HANDOFF.md, README.md and the latest main branch first. Continue the existing primary observer application, preserve existing functionality, implement and test the next useful increment, commit it, update the handoff and provide the launch link. Do not restart the project or mistake cosmetic telemetry for actual simulation."
