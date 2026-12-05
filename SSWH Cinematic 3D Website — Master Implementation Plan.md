# SSWH Cinematic 3D Website — Master Implementation Plan

Dec 3, 2026 · @sidharth

This plan swaps out only the public landing route (`/`) of the existing SSWH React + TypeScript + Vite app. It becomes a scroll-driven 3D journey that follows water through the building. Every other route (login, role dashboards, telemetry pages) stays as it is.

## How to use this plan (for the coding agent)

**Status: revision 2, updated with the owner's answers.** Phase 2 still needs the owner's explicit approval of this plan. The owner has decided 3 things: (1) all existing website text stays word for word; (2) there is no Blender team, so the coding agent builds every 3D model itself in code; (3) all work happens inside the existing SSWH codebase, not a new project.

- **Repository:** work only in the existing codebase, [Sandeep-padhan-code/SSWH](https://github.com/Sandeep-padhan-code/SSWH) (branch `main`, 7 commits, latest `b4c3638`). Live site: [sswh.vercel.app](https://sswh.vercel.app). Do not scaffold a new app or change the build tool. Keep React 19, TypeScript, Vite 8, Tailwind 4, React Router, Oxlint and the `@` alias.
- **Branching:** do all work on a new branch, `feat/cinematic-landing`. Never commit straight to `main`. Open one PR per milestone (section J).
- **Scope boundary:** you may change `src/pages/LandingPage.tsx`, `src/components/landing/*`, `src/App.tsx` (only to make routes lazy-loaded) and `index.html` meta and fonts. You may add new folders under `src/experience/`, `src/content/`, `public/models/` and `tools/`. Do not touch `src/auth/*`, other `src/pages/*` files, `src/services/*`, `src/data/*` or `src/components/layout/*`.
- **Text rule (owner decision):** every piece of existing website text is kept **word for word**: hero tagline and description, architecture and capability cards, mentor and team text, business, impact, final call to action and footer. Copy it into `src/content/` exactly as it appears; do not edit, shorten or "improve" it. New words are allowed only where no existing text covers a stage. They come from the labels in the owner's two diagrams and are marked `isNew: true` so the owner can review them (see the text map in section D).
- **3D modelling rule (owner decision):** there is no human 3D modeller. You, the coding agent, build every model as procedural, parametric TypeScript code (section F). The only outside assets allowed are CC0 models and textures that you download and record in `public/models/CREDITS.md`. Never leave a step that needs a person to open Blender.
- **Truth rules:** use only facts that are in the repo or in this plan. Every number shown in the 3D scene or the dashboard is labelled **Simulated demo data**. Treated wastewater is never described as drinkable.
- **Stop conditions:** stop and ask the owner if an engineering detail is marked *Needs confirmation* and blocks your work, if a dependency would add more than 150 KB gzipped to the initial bundle, or if a milestone's acceptance test cannot be met.
- **Definition of done for each milestone:** `npm run build` and `npm run lint` pass, the milestone's testing criteria are met, a Vercel preview URL is posted in the PR, and Lighthouse numbers are recorded in the PR description.

## A. Existing website audit

The site is the public front of a larger simulated SCADA web app. Its landing page (`/`) has 9 stacked sections over a static hero photo. Behind it are about 25 auth-protected dashboard routes that run on mock data.

**Audit method and limits.** I audited the public GitHub source at commit `b4c3638`. My web tools could not render sswh.vercel.app directly, so this assumes Vercel deploys `main`. The coding agent must check this in Milestone 0 by comparing the live site with a local `npm run dev`.

### Identity and brand

| Item | What exists | Source |
| --- | --- | --- |
| Name | SSWH — Smart Sustainable Water Harvesting | `index.html`, nav, footer |
| Tagline | "Save Water Today, Live Life Tomorrow." | `HeroSection.tsx` |
| Logo | `SSWH-LOGO.jpg` (148 KB JPG, no SVG version) | `src/Logo/`, `public/` |
| Colours | Primary #5494DA, secondary #73B9EE, light #86CEFA, text #0E1B2A / #4A637D, border #D1E2F5, background #F4F8FB; status green #18A878, amber #D99024, red #C94B5B | `src/utils/theme.ts`, `src/index.css` |
| Fonts | `index.html` loads Cormorant Garamond, Plus Jakarta Sans and JetBrains Mono. `index.css` then forces serif and sans to **Times New Roman**, so two of the three fonts download for nothing | `index.html`, `index.css` lines 4–16 |
| Theme | Light and dark modes kept in `localStorage` key `sswh-theme`. The landing page is mostly forced light by CSS overrides | `index.html`, `index.css` |
| Footer | © 2026 SSWH-Smart Sustainable Water Harvesting. Label "Building Alpha-1 SCADA facility" | `LandingFooter.tsx` |

### Landing page content inventory (`/`)

| # | Section (component) | Content | Plan for it |
| --- | --- | --- | --- |
| 01 | Hero (`HeroSection`) | Tagline. Description: "A smart monitoring HUB and intelligent water-management system measuring water usage, water quality, rainwater harvesting, underground extraction, and municipal supply in real time." Get Started and Explore buttons. Status bar: Node SSWH-PROTOTYPE-01, Mode System Simulation | **Keep the words**, replace the photo with the 3D scene |
| 02 | Telemetry ribbon (`LiveTelemetryRibbon`) | 4 KPI tiles from mock `dashboardService`: total harvested, reservoir buffer, recirculated, rain catchment | **Move** into the IoT scene, labelled simulated |
| 03 | Platform architecture (`PlatformArchitecture`) | 5 cards: sensor matrix (MODBUS RTU / MQTT), reservoirs, multi-barrier purification, aquifer recharge, AI anomaly detection | **Keep the text word for word; reuse each card's text in its matching stage panel and in Technolog**y |
| 04 | Capabilities (`SystemCapabilities`) | 3 water sources plus 6 capabilities, each with an honest status badge (Prototype simulated, Planned, Under development, Future roadmap) | **Keep the badges**. They become the Technology section |
| 05 | Mentors (`MentorsSection`, `mentorData.ts`) | Ranjit Patnaik (Director), Raghavendra Kumar (Mentor) with photos | **Keep as is** |
| 06 | Team (`TeamSection`, `teamData.ts`) | 12 members with photos, roles and contribution text | **Keep** word for word (owner decision) |
| 07 | Business opportunity | Sectors: residential, institutional, industrial and public. Service model (hardware, cloud SCADA, SaaS analytics, maintenance, dashboards, compliance) | **Keep**, simplify the layout |
| 08 | Future impact | 3 milestones (software prototype, then IoT hardware, then autonomous AI) plus 4 impact pillars | **Keep** as the Sustainability and Roadmap section |
| 09 | Final CTA | "Empowering facilities with intelligent water sovereignty." Get Started button | **Keep** |
| — | Footer | Links into app routes, copyright | **Keep**, add a Contact column |

### Rest of the app (do not change)

- **Auth:** `/login`, `/register`, `/forgot-password`, `/reset-password`. Accounts and sessions are seeded and stored in browser `localStorage` (`AuthContext.tsx`). This is a client-only demo, not real security.
- **Role dashboards:** `/scada/dashboard`, `/facilities/dashboard`, `/tenant/dashboard`, gated by `ProtectedRoute`.
- **Telemetry pages:** live operations, process flow, monitoring, water quality, consumption, collection, wastewater, tanks, devices, leak detection, drinking water, AI insights, alerts, reports, recharge, users, settings. All run on `src/data/mock/*` through `src/services/*`. `.env.example` sets `VITE_ENABLE_SIMULATED_TELEMETRY="true"` and an API base URL. No backend exists in the repo.
- **Reusable pieces:** `DemoBadge` ("SIMULATED DATA"), `StatusPill`, `TankCard`, `SensorCard`, `WaterFlowDiagram`. The new IoT scene should reuse `DemoBadge` and `telemetryService` value shapes.

### Technical architecture

React 19.2, TypeScript 6.0, Vite 8.3, Tailwind CSS 4.3 (through `@tailwindcss/vite`), React Router 7.18, Recharts 3.10, lucide-react, clsx and tailwind-merge. Linting is Oxlint. Alias `@` points to `src`. Deployed on Vercel with an SPA rewrite in `vercel.json`. There are no tests, no 3D or animation libraries, and no code splitting: `App.tsx` imports every page eagerly.

### Strengths and weaknesses

| Strengths to keep | Weaknesses to fix |
| --- | --- |
| Honest status badges and "simulated" labels already exist | Hero image `sswh-light-hero.png` is 2.5 MB, larger than the whole planned 3D payload |
| Clear brand palette in one place (`theme.ts`) | Font loading conflicts with the CSS (Times New Roman everywhere) |
| Real team and mentor content with photos | No contact information anywhere on the site |
| Modern, current toolchain (React 19, Vite 8, TS) | Copy is jargon-heavy ("hydrological capacitance", "water sovereignty") and some claims are aspirational. The owner has decided to keep it word for word, so each claim keeps its existing status badge |
| Working app routes behind Get Started | Page explains the system with text cards, not the water journey |
|  | No lazy loading. Landing visitors download all dashboard code |
|  | Navigation mixes app links and in-page anchors under jargon labels |

### Missing information

Contact email, phone and address; the organisation's legal or institutional affiliation; social links; and whether aquifer recharge and AI features belong in the new story. All are listed in the open questions at the end.

## Engineering workflow

The 3D journey follows Figure 2 (the apartment cross-section), which is the more detailed diagram. Figure 1 fills in its sensors and logic. The two diagrams disagree in six places. The agent must build the canonical order below and must not settle any disagreement without the owner's answer.

&#91;embedded content: SSWH water lifecycle · 9 physical stages + IoT layer\]

Water enters at stage 1 and leaves at stage 9 as irrigation. Stages 5a and 5b split at the rooftop tank and both feed the apartments. The IoT layer spans every stage; it is not a step in the pipe.

### Where the two diagrams disagree (needs confirmation)

| # | Topic | Figure 1 says | Figure 2 says | Default used in this plan |
| --- | --- | --- | --- | --- |
| 1 | Green roof / pre-filter | Raw tank, then multilayer green roof pre-filter | Not shown | Leave it out of the main path. Show as an optional rooftop layer in Scene 1, labelled "concept" |
| 2 | Filter order | First filtration unit: gravel + sand + activated carbon | Sand, then charcoal, then gravel | Show Figure 2's order with a *Needs confirmation* note. Conventional practice is gravel first, then sand, then carbon |
| 3 | Pump numbering | Pump 1 = transfer to overhead tank; Pump 2 = reuse | Pump 1 = borewell; Pump 2 = to rooftop; Pump 3 = reuse | Use Figure 2's numbering throughout |
| 4 | Wastewater treatment | Sedimentation + biofilter | 1st filter sand + charcoal; 2nd filter fine filter / UF; pH check | Show sedimentation as the settling chamber, then Figure 2's two filters, then pH. Label the biofilter as "proposed" |
| 5 | Overflow path | Decision "Water for building supply?" with No / Overflow sent to wastewater | No such decision | Leave it out of the main story. Mention overflow handling in the Stage 4 technical note only |
| 6 | Main tank position | "Raw water storage tank" (position not shown) | T1 at ground level; the brief says "underground" | Ground level, partly below grade, as in Figure 2 |

**Not in either diagram, but on the current site:** aquifer recharge and AI anomaly detection or prediction. The plan keeps them out of the 3D journey and lists them under Technology with their existing "planned" and "future" badges, until the owner confirms otherwise.

**Hard rules for all copy:** treated wastewater is described as "suitable for non-potable reuse such as gardening and car washing", never as drinkable. The daily-use line is described as "filtered but not further treated". Figure 2's dashboard values (85% tank, 2.5 bar, pH 7.1, TDS 150 ppm, 23.5 °C, 12.1 LPM) may be reused only as simulated example values.

## B. Proposed sitemap

The new landing page is one long scroll page with 7 anchored sections. The 3D journey sits inside "Our System". All app routes stay unchanged and are reached through the existing "Get Started" button.

| Nav label | Anchor / route | Contents | Content source |
| --- | --- | --- | --- |
| Home | `/#home` | 3D hero: building, rain, headline, scroll cue | Hero copy (kept), new headline |
| Our System | `/#system` (sub-anchors `#stage-1` … `#stage-9`) | Pinned 3D journey through the 9 physical stages | Section D storyboard; existing architecture and capability text, word for word |
| IoT Monitoring | `/#iot` | Stage 10: sensor network, ESP32, cloud, simulated dashboard | `telemetryService` shapes, `DemoBadge` |
| Technology | `/#technology` | Capabilities grid with honest status badges; sensors and hardware list | `SystemCapabilities`, `FutureImpact` milestones |
| Sustainability | `/#sustainability` | Impact pillars; who it is for (sectors and service model) | `FutureImpact` pillars, `BusinessOpportunity` |
| About | `/#about` | Mission, mentors, team | `MentorsSection`, `TeamSection` (kept) |
| Contact | `/#contact` | Contact details and a mailto link; no form unless the owner asks | **Owner must supply** |
| Get Started (button, existing label) | `/login`, then the role dashboard | Existing app | Unchanged |

The hash links are deep-linkable: loading `/#stage-5` scrolls straight to stage 5 with the camera already in place (see section E). The mobile nav is a full-screen sheet holding the same 7 links and a stage list.

## C. User experience flow

A visitor sees one continuous building from the first frame to the last. The camera never cuts away; it only moves.

1. **0 s, loading.** A light poster image of the building (WebP under 150 KB) and the headline appear at once. The 3D canvas fades in over the poster once the models are ready, usually in under 2.5 s on 4G. If WebGL is not available, the poster stays and the story runs as illustrated cards.
2. **Hero.** Dusk light. Rain falls on a 5-storey apartment block with a rooftop garden and visible downpipes. The existing headline stays word for word: "Save Water Today, Live Life Tomorrow." Below it is the existing description: "A smart monitoring HUB and intelligent water-management system measuring water usage, water quality, rainwater harvesting, underground extraction, and municipal supply in real time." The 2 existing buttons keep their labels: "Get Started" (goes to /login) and "Explore Platform" (now scrolls into the journey). The existing "Discover Architecture" scroll cue pulses.
3. **Scroll begins.** The headline fades. The 3D view pins to the viewport. A slim progress rail appears on the left (right on mobile) with 10 dots, one per stage.
4. **Stages 1–9.** For each stage the camera glides to a new viewpoint. The relevant parts highlight (all other geometry dims to 35%). Water particles run along the active pipe. A text panel slides in on the side the camera is not facing. It shows the stage number, title, a 2-sentence explanation, a component list and an expandable "Technical details" area.
5. **Pull-back.** After stage 9 the camera rises and orbits to show the whole loop at once. All pipe networks light up in their colours, and the existing line "Collection → Treatment → Storage → Consumption → Wastewater → Reclamation → Reuse" types across the bottom.
6. **IoT.** Small sensor pins appear on each component. Data pulses travel up to an ESP32 box in the utility room and from there to a cloud icon. A 2D dashboard panel (normal DOM, not 3D) slides in with 7 tiles. Each tile carries a "Simulated demo data" badge.
7. **Unpin.** The 3D view releases and normal page sections follow: Technology, Sustainability, About (mentors and team), Contact and footer. A small, static view of the building stays as a background accent in the first unpinned section, then fades out.
8. **Anywhere.** Clicking a progress-rail dot or a nav link jumps to that stage. The camera eases there in at most 1.2 s, never replaying every stage in between. With reduced motion turned on, jumps are instant crossfades.

## D. Scene-by-scene 3D storyboard

There are 12 scenes in one persistent 3D world. Each scene is a data record in `src/content/stages.ts` (camera keyframe, highlight IDs, active flow paths, copy), so copy and timing can change without touching 3D code.

**Text map (owner decision: existing text stays word for word).** Each stage panel shows the existing text listed below, copied exactly. A panel gets new words only where the column says "none". Those words come from the diagram labels, are kept to one or two plain sentences, and are flagged `isNew: true` for owner review.

| Stage | Existing text reused exactly (component → item) | New text needed? |
| --- | --- | --- |
| 0 Hero | `HeroSection` → tagline, description, buttons, status bar | No |
| 1 Sources | `SystemCapabilities` → Rainwater Capture, Underground Aquifer, Municipal Supply (with their status badges) | No |
| 2 Raw-water storage | `PlatformArchitecture` → Reservoirs & Catchment Manifolds | No |
| 3 Filtration | `PlatformArchitecture` → Closed-Loop Treatment & Potability (sediment and activated-carbon parts) | Labels only: sand, charcoal, gravel, turbidity sensor |
| 4 Pumping | `SystemCapabilities` → Smart Flow & Pressure Management | Labels only: Pump 2, rooftop tank T2 |
| 5 Purification and distribution | `PlatformArchitecture` → Closed-Loop Treatment & Potability (UV part); `SystemCapabilities` → Water Quality Telemetry | Labels only: drinking line, daily-use line |
| 6 Household use | None | Yes: 1–2 sentences from Figure 2 labels |
| 7 Wastewater collection | None | Yes: 1–2 sentences from Figure 1 and 2 labels |
| 8 Secondary treatment | None | Yes: 1–2 sentences, plus the required "non-potable reuse only" safety line |
| 9 Reuse | `LiveTelemetryRibbon` → "Greywater offset to non-potable grid"; `FutureImpact` → Zero-Waste Cycle Efficiency | Labels only: gardening, car wash |
| 10 Complete loop | `WaterFlowDiagram` → "Collection → Treatment → Storage → Consumption → Wastewater → Reclamation → Reuse" | No (replaces the brief's "Collect → Store → …" line) |
| 11 IoT | `PlatformArchitecture` → Sensor Matrix & Telemetry; `SystemCapabilities` → Real-Time Operational Telemetry, Centralized Visibility Hub | No |

Where the scene descriptions below mention a panel's copy, read them as "the mapped existing text". All other sections (mentors, team, business, impact, final CTA, footer) are moved in unchanged.

**Pipe colour code (used everywhere, including the legend):**

| Network | Colour | Extra cue so colour is not the only signal |
| --- | --- | --- |
| Raw water (rain, borewell, municipal → T1) | Light blue #86CEFA | Thin pipe, small round particles |
| Filtered water (T1 → filters → T2, daily-use line) | Brand blue #5494DA | Medium pipe, steady flow |
| Drinking line | Deep blue #1F5FA6 with a white core | Smaller pipe, "Drinking" tag icon on the pipe |
| Wastewater | Brown-amber #9A6A3A | Thicker, matte pipe; slower, irregular particles |
| Treated reuse water | Green #3E9B5F | Medium pipe, leaf icon tag |
| Sensor data | White dashed pulses | Only from Scene 12, travels along thin cables |

### Scene 0 — Hero: rain on the building

- **Stage:** introduction. **Objects:** building shell, rooftop with gutters and downpipes, site landscaping, sky, rain particles, ground tank T1 partly visible.
- **Camera:** three-quarter view from street level, 35 mm equivalent, slow idle drift of ±2° (stops under reduced motion).
- **Water:** about 2,000 rain streaks on desktop and 600 on mobile. Faint water sheen on the roof.
- **UI:** brand mark, existing headline, existing description, the 2 existing buttons and the existing "Discover Architecture" scroll cue, all word for word. Bottom strip keeps "Node SSWH-PROTOTYPE-01 · Mode: System simulation" from the current hero.
- **Trigger:** page load. **Transition:** as scroll starts, the headline fades and the camera rises towards the roof.

### Scene 1 — Stage 1: Water sources and collection

- **Objects:** roof catchment surface, gutters, first-flush diverter (*needs confirmation*: not in the diagrams), downpipe, borewell head with Pump 1, municipal inlet with valve (tagged "optional"), rain-level sensor on the roof (Figure 1).
- **Camera:** arcs from above the roof edge down along the downpipe to ground level, then pans across the borewell and municipal inlet.
- **Water:** rain hits the roof and gathers into gutter flow particles. Particles run down the downpipe. Short pulses from the borewell and municipal inlet join them.
- **UI:** "01 · Water sources". Copy: rooftop rain is the primary source, borewell groundwater is a backup and municipal supply is optional. Components: roof catchment, downpipe, borewell + Pump 1, municipal inlet, rain-level sensor.
- **Trigger:** 6–15% of the journey. **Transition:** camera follows the merged flow into T1.

### Scene 2 — Stage 2: Raw-water storage

- **Objects:** main tank T1 shown as a cutaway (front quarter removed), inlet pipe, water-level sensor, level gauge annotation.
- **Camera:** close three-quarter view of T1 at the height of the tank's middle.
- **Water:** the water surface rises from 30% to 75% as scroll moves through the scene (bound to scroll, so it reverses on scroll up). A gentle surface ripple shader plays at the inlet.
- **UI:** "02 · Raw-water storage". A 3D-anchored label reads "Level sensor → tank level", with a small gauge driven by the same scroll value and marked *simulated*.
- **Trigger:** 15–21%. **Transition:** camera tracks the outlet pipe towards the filter bank.

### Scene 3 — Stage 3: Preliminary filtration

- **Objects:** 3 filter vessels in cutaway (sand, charcoal, gravel in Figure 2's order), each with visible media layers; treated holding tank; turbidity sensor. Optional green-roof layer callout (*concept*).
- **Camera:** slow dolly along the filter bank, slightly above it, pausing at each vessel.
- **Water:** particles enter the top of each vessel and slow down as they pass through the media. Particle tint shifts step by step from slightly murky (#9DB7C4) to clear blue over the 3 vessels; there is no instant change. Small dark specks are caught in the upper layers.
- **UI:** "03 · Filtration", one line per media type on what it removes. Technical details: physical filtration removes suspended solids; activated carbon reduces odour, colour and some organics. Turbidity sensor callout. A note flags the filter order as *pending confirmation*.
- **Trigger:** 21–30%. **Transition:** camera turns to Pump 2.

### Scene 4 — Stage 4: Pumping and overhead storage

- **Objects:** Pump 2 (impeller housing with a spinning shaft), riser pipe up the building façade or service shaft, pressure gauge, rooftop tank T2 with level sensor.
- **Camera:** starts at the pump, then tilts and cranes up the riser to the roof. This is the biggest move in the film, eased over the whole scene.
- **Water:** the pump shaft spins. Particles climb the riser, then T2's level rises.
- **UI:** "04 · Pumping and overhead storage". Pressure indicator ("2.5 bar, simulated") and T2 level. The technical note mentions the overflow path from Figure 1 (*needs confirmation*).
- **Trigger:** 30–38%. **Transition:** the building's front wall begins to fade to a cutaway.

### Scene 5 — Stage 5: Purification and distribution

- **Objects:** rooftop drinking-water line (UV chamber with a soft violet glow, carbon / fine filter, pH + TDS sensor), daily-use manifold, two vertical risers down the building, floor branches to each apartment. The building front is in cutaway.
- **Camera:** starts at roof level on the treatment line, then pulls back and down to frame the full cutaway section of floors 1–4.
- **Water:** T2 splits into 2 streams. The drinking stream passes through UV and the filter, then runs down its own riser. The daily-use stream runs down a separate riser with no extra treatment. Each stream branches into every floor.
- **UI:** "05 · Purification and distribution". A two-column panel compares the drinking line (UV + carbon / fine filter + pH / TDS check) with the daily-use line (bathing, washing, flushing, filtered only). Simulated readings: pH 7.1, TDS 150 ppm.
- **Trigger:** 38–49%. **Transition:** camera pushes into one apartment.

### Scene 6 — Stage 6: Household use

- **Objects:** one detailed apartment cutaway (kitchen sink, bathroom basin, shower, WC, washing machine). Other apartments stay simplified.
- **Camera:** eye-level dolly through the apartment section.
- **Water:** the drinking line feeds the kitchen tap only. The daily-use line feeds the shower, basin, WC and washing machine. After each fixture is used, its outflow turns brown-amber and drops into drain pipes.
- **UI:** "06 · Household use". Key message: "Water does not disappear after use. Every drain is the start of the next stage."
- **Trigger:** 49–58%. **Transition:** camera follows a drain downwards.

### Scene 7 — Stage 7: Wastewater collection

- **Objects:** wastewater stacks from all floors (thicker brown-amber pipes, away from the clean risers), collection tank at ground level.
- **Camera:** descends alongside the wastewater stack to the collection tank.
- **Water:** slow, irregular brown-amber particles. Clean pipes dim to 20% so the two networks cannot be confused.
- **UI:** "07 · Wastewater collection". Notes that kitchen and bathroom wastewater are collected in separate pipes.
- **Trigger:** 58–65%. **Transition:** camera slides along to the treatment unit.

### Scene 8 — Stage 8: Secondary treatment

- **Objects:** settling (sedimentation) chamber, 1st filter (sand + charcoal), 2nd filter (fine / UF), proposed biofilter tag, pH sensor.
- **Camera:** side cutaway dolly through the chambers.
- **Water:** solids settle as a layer in the first chamber. Colour steps from brown-amber, to grey, to pale green over 3 chambers. A pH check pulse plays at the outlet.
- **UI:** "08 · Secondary treatment". Fixed disclaimer line: "Treated for non-potable reuse only. Not drinking water."
- **Trigger:** 65–74%. **Transition:** camera follows the green outflow to the reuse tank.

### Scene 9 — Stage 9: Reuse

- **Objects:** reuse tank, Pump 3, flow sensor, irrigation lines, garden beds, trees, car-wash bay (*needs confirmation*: Figure 2 shows it).
- **Camera:** low pass across the garden, ending on drip emitters.
- **Water:** green particles run to sprinklers; small droplets fall on the plants; the grass shader brightens slightly.
- **UI:** "09 · Reuse". Applications: gardening, landscaping, car washing.
- **Trigger:** 74–82%. **Transition:** camera rises into an orbit.

### Scene 10 — The complete loop

- **Objects:** everything, with the front cutaway on and all networks lit.
- **Camera:** rising orbit to a high three-quarter view framing the whole site.
- **Water:** all flows run at once, at reduced particle count.
- **UI:** the existing lifecycle line "Collection → Treatment → Storage → Consumption → Wastewater → Reclamation → Reuse" plus the pipe legend.
- **Trigger:** 82–88%. **Transition:** water flows dim and sensor pins appear.

### Scene 11 — Stage 10: IoT monitoring

- **Objects:** sensor pins on T1, filters, Pump 2, T2, drinking line, wastewater tank, pH point and reuse tank; ESP32 control box in the utility room; Wi-Fi rings; cloud icon floating above the roof.
- **Camera:** holds the overview, then pushes slightly towards the control box.
- **Water:** paused at 30%. Data pulses travel along the cables from the sensors to the ESP32 and then up to the cloud.
- **UI:** a DOM dashboard panel with tiles for tank level, flow, pressure, pH, turbidity, TDS and system status. Values come from a deterministic generator seeded by time of day. Every tile shows the `DemoBadge`, and a header line reads "Simulated demonstration data — no live hardware connected." A link leads to the full SCADA demo (`/login`).
- **Trigger:** 88–100%. **Transition:** the pin releases and the canvas fades to a static image behind the Technology section.

## E. Scroll and animation timeline

The pinned section is about 1,650 viewport-heights long on desktop and 1,320 on mobile (0.8×). Stages with more to explain get more scroll. Within every scene the first 25% is camera travel, the middle 55% holds the view while water animates and the panel is readable, and the last 20% is the hand-off.

| Progress | Scene | Desktop length (vh) |
| --- | --- | --- |
| 0–6% | 0 Hero | 100 |
| 6–15% | 1 Sources and collection | 150 |
| 15–21% | 2 Raw-water storage | 100 |
| 21–30% | 3 Filtration | 150 |
| 30–38% | 4 Pumping and overhead tank | 120 |
| 38–49% | 5 Purification and distribution | 180 |
| 49–58% | 6 Household use | 150 |
| 58–65% | 7 Wastewater collection | 120 |
| 65–74% | 8 Secondary treatment | 150 |
| 74–82% | 9 Reuse | 130 |
| 82–88% | 10 Complete loop | 100 |
| 88–100% | 11 IoT monitoring | 200 |

**How the timeline works:**

1. One GSAP `ScrollTrigger` pins the section with `scrub: 0.6` and writes a single number, `progress` (0–1), into a mutable store (`src/experience/state/progressStore.ts`). It is a plain object, not React state.
2. The R3F scene reads `progress` inside `useFrame` and passes it to pure functions: `cameraAt(progress)` interpolates between scene keyframes with Catmull-Rom position and slerp look-at; `flowAt(progress)` returns the active paths and speeds; `highlightAt(progress)` returns the emphasised object IDs.
3. The React UI subscribes only to `activeStage` (an integer). It changes 12 times in the whole scroll, so React re-renders 12 times rather than every frame.
4. Jumps (nav or rail click) call `ScrollTrigger`'s scroll-to with the target scene's start offset. Because everything is a pure function of `progress`, any jump lands in the correct state without replaying.
5. Lenis is optional (Milestone 6). Add it only if native scroll feels steppy on Windows wheel mice; it must drive `ScrollTrigger.update` from its own frame loop.

## F. Technical stack recommendation

Keep the existing React 19 + TypeScript + Vite + Tailwind stack and add 4 runtime libraries. All 3D and animation code loads in a separate lazy chunk, so the dashboards and the first paint never pay for it. Bundle sizes below are approximate gzipped figures; the agent should measure real numbers with `rollup-plugin-visualizer` in Milestone 1.

| Library | Why and where | Essential? | Performance note |
| --- | --- | --- | --- |
| `three` | WebGL renderer, geometry, materials, shaders for the whole scene | Essential | About 150 KB; lazy chunk only |
| `@react-three/fiber` **v9** | Declarative scene graph in React; `useFrame` loop. v9 is the line that supports React 19 | Essential | About 45 KB. Never set React state inside `useFrame` |
| `@react-three/drei` | `useGLTF` (Draco / Meshopt), `useKTX2`, `AdaptiveDpr`, `PerformanceMonitor`, `Html` labels, `Environment`, `Preload`, `Bvh` | Essential | Import named helpers only so tree-shaking works |
| `gsap` + `ScrollTrigger` | One master scroll timeline, pinning, scrub, scroll-to for nav jumps; also UI panel tweens | Essential | About 45 KB. One ScrollTrigger instance, not one per section |
| `lenis` | Smooth scrolling | Optional (Milestone 6) | Only if wheel scroll feels steppy; must be wired into ScrollTrigger |
| `@react-three/postprocessing` | Subtle bloom on UV glow and data pulses, SMAA | Optional, desktop-high tier only | Costs 1–3 ms per frame; off on mobile |
| `@gltf-transform/cli` (dev only) | Compress GLBs: Draco or Meshopt, KTX2 textures, prune, dedupe | Essential at build time | Zero runtime cost |
| `rollup-plugin-visualizer` (dev only) | Bundle size check in CI | Recommended | Zero runtime cost |
| `@playwright/test` (dev only) | Screenshot and scroll smoke tests | Recommended | Zero runtime cost |
| Framer Motion | **Not added.** CSS transitions and GSAP already cover the panel fades | — | Saves about 40 KB |
| Backend | **Not added.** Site stays static on Vercel. Contact uses `mailto:` unless the owner wants a form (then Formspree or a Vercel function, Milestone 7) | — | — |

**3D approach: a procedural model kit that the coding agent builds (revised: no human modeller).**

1. **Parametric TypeScript models.** Every model is a function with parameters, for example `createBuilding({ floors: 5, baysPerFloor: 4, floorHeight: 3.1 })` or `createTank({ radius, height, cutaway })`. They live in `src/experience/models/` and are built from three.js primitives: drei `RoundedBox` and beveled boxes for walls and slabs, `ExtrudeGeometry` from 2D shapes for window frames, facade fins and railings, `LatheGeometry` for tanks, filter vessels, pump housings and the UV chamber, and `TubeGeometry` for pipes. Static parts are merged per material with `BufferGeometryUtils.mergeGeometries` to keep draw calls low. Repeated parts use `InstancedMesh`.
2. **Realism without a modeller.** PBR materials (`MeshStandardMaterial`) use CC0 texture sets at 1K (concrete, timber, brushed steel, plastic, sand, gravel, charcoal, grass) from Poly Haven or ambientCG, converted to KTX2. Shader tweaks through `onBeforeCompile` add dirt at the base of walls and edge wear. Lighting comes from a CC0 1K HDRI plus one sun light. Ambient occlusion is baked into vertex colours at build time (`tools/bake-vertex-ao.ts`, ray-cast with `three-mesh-bvh`); the high tier adds N8AO screen-space AO on top.
3. **Build-time export.** `tools/build-models.ts` runs the same model functions in Node, exports GLB files with three's `GLTFExporter`, and compresses them with gltf-transform (Meshopt + KTX2). Production loads the GLBs, so phones spend no CPU building geometry. Dev mode generates models live for fast iteration. If Node export proves unreliable in M2, the fallback is runtime generation inside a Web Worker, cached in IndexedDB.
4. **Self-check by the agent.** Because no person reviews the models while they are made, the agent renders each model on a turntable page (`tools/model-preview.html`), takes Playwright screenshots from 4 angles, and compares them with the owner's reference diagrams before marking the model done. The screenshots are attached to the PR.
5. **Outside assets.** Fixtures and vegetation may come from CC0 packs (Kenney, Quaternius, Poly Haven), each logged in `public/models/CREDITS.md`. If the agent's environment cannot download files, it builds them procedurally as well: lathe trunks with icosphere canopies for trees, and simple primitive fixtures.
6. **Blender is optional, never required.** If a Blender command-line install happens to exist in the agent's environment, the agent may write headless `bpy` scripts to bake light maps. Nothing in the plan depends on it.

The target look is a clean, slightly stylised architectural visualisation, not photorealism. A good procedural kit with real PBR textures and baked AO reaches that level reliably; photoreal interiors would need a human artist.

**Extra libraries for agent-built models** (dev or build only unless noted): `three-mesh-bvh` (AO baking, also speeds up raycasts at runtime), `n8ao` (optional runtime AO, high tier only), `tsx` (runs the TypeScript build scripts in Node).

**Water rendering techniques:**

| Effect | Technique |
| --- | --- |
| Flow in pipes | `InstancedMesh` of small spheres or capsules; the vertex shader places each instance at `curve.getPointAt((offset + time × speed) mod 1)`, with curve points baked into a data texture. 150–400 instances per active path |
| Pipe "filled" look | Pipe material with a scrolling normal map and a fresnel tint in the network's colour |
| Tank water | Cut cylinder with a `level` uniform; top surface uses a small animated normal map; transmission is skipped on mobile |
| Rain | Single `InstancedMesh` of stretched quads reset in the shader; splash sprites on the roof |
| Filtration change | Particle colour attribute interpolated by depth inside each vessel |
| Cutaway | Facade mesh split into its own node; front wall uses a `clippingPlane` plus an opacity fade between Scenes 4 and 5 |

## G. 3D asset inventory

| Asset | Method (all built by the coding agent) | Notes / budget |
| --- | --- | --- |
| Apartment building (5 floors, rooftop) | Create procedurally: `createBuilding()` | Slabs, columns, facade panels, windows, balconies, railings, parapet; front facade as a separate node for the cutaway; about 60k triangles; GLB under 1.2 MB |
| Single detailed apartment interior (kitchen, bath, WC, washing area) | Create procedurally: `createApartment()` | Walls, counters, cabinets; loaded lazily at Scene 5; under 600 KB |
| Simplified other apartments | Simple geometry | Boxes with a baked interior-glow texture |
| Rooftop gutters, downpipes | Procedural | Tubes from config curves |
| Rooftop green layer (concept) | Simple geometry | Optional, toggled by config |
| Main tank T1, rooftop tank T2, wastewater tank, reuse tank | Create procedurally: `createTank()` (one function, 4 uses) | Lathe profile with ribs, lid, hatch, ladder; cutaway variant |
| Filter vessels (sand, charcoal, gravel; wastewater filters) | Create procedurally: `createFilterVessel()` + media layers | Media layers are stacked cylinders with 3 CC0 tiling textures |
| Pumps 1, 2, 3 | Create procedurally: `createPump()` | Motor body, impeller housing, flanges; spinning shaft as a separate node |
| UV chamber, carbon / fine filter | Simple geometry | Emissive violet inner tube for UV |
| All pipe networks | Procedural | Curves in `src/content/pipes.ts`, one colour per network; elbows and flanges added at curve joints |
| Household fixtures (sink, shower, WC, washing machine) | CC0 asset library, or procedural if downloads are unavailable | Kenney / Quaternius / Poly Haven; licence logged per item |
| Sedimentation and treatment chambers | Simple geometry | Open boxes with cutaway; sludge layer plane |
| Trees, shrubs, grass, garden beds | CC0 asset library, or procedural fallback | Instanced; under 400 KB total |
| Car-wash bay | Simple geometry | Pending confirmation that it stays in |
| Borewell head, municipal inlet, valves | Simple geometry |  |
| ESP32 control box, sensor pins, Wi-Fi rings, cloud icon | Simple geometry | Small enclosure box with LED; pins are sprites |
| Monitoring dashboard | **DOM, not 3D** | React component reusing `DemoBadge` and `telemetryService` shapes |
| Surface textures | CC0 texture sets (Poly Haven, ambientCG) | 1K KTX2, about 10 sets, under 1.5 MB total |
| Sky / lighting | Self-hosted CC0 1K HDRI, or three's built-in `RoomEnvironment` if downloads are unavailable | Under 600 KB; do not use drei presets that fetch from a CDN at runtime |
| Poster / fallback images | Rendered by the agent from the final scene with Playwright | WebP: 1 hero poster plus 9 stage stills, under 120 KB each |

**Total 3D payload budget:** initial (hero) at most 2.0 MB; whole journey at most 4.5 MB, loaded in 3 waves (hero; stages 1–4; stages 5–11).

## H. Proposed project structure

Everything is added inside the existing SSWH codebase. New code lives in 3 new folders under `src`. Existing folders stay as they are, except `components/landing/`, which is reorganised.

```
SSWH/  (existing repo — same Vite, TS, Tailwind, Oxlint setup)
src/
  App.tsx                          ← only change: routes become React.lazy
  pages/LandingPage.tsx            ← rewritten: layout + lazy <Experience/>
  experience/                      ← NEW: everything 3D + scroll
    Experience.tsx                 (Canvas, Suspense, quality tier, error boundary)
    ExperienceFallback.tsx         (poster + stage cards when no WebGL)
    models/                        ← agent-built parametric model kit
      createBuilding.ts  createApartment.ts  createTank.ts
      createFilterVessel.ts  createPump.ts  createUVChamber.ts
      createControlBox.ts  createVegetation.ts  (procedural fallback)
      materials.ts                 (PBR materials, shader tweaks)
      primitives.ts                (beveled box, profiles, flanges, elbows)
    scene/
      World.tsx                    (composes the scene, loads GLBs)
      Building.tsx  Site.tsx  Apartment.tsx
      equipment/  Tank.tsx  Pump.tsx  FilterVessel.tsx  UVChamber.tsx  ControlBox.tsx
      water/  PipeNetwork.tsx  FlowParticles.tsx  TankWater.tsx  Rain.tsx
      iot/  SensorPin.tsx  DataPulse.tsx
      Lighting.tsx
    controllers/
      ScrollController.tsx         (single GSAP ScrollTrigger → progressStore)
      CameraRig.tsx                (reads progress → cameraAt())
      HighlightController.tsx
    state/
      progressStore.ts             (mutable progress + activeStage subscribe)
      qualityStore.ts              (tier: high / medium / low / static)
    lib/
      timeline.ts                  (cameraAt, flowAt, highlightAt: pure, unit-tested)
      curves.ts  shaders/  disposal.ts  detectCapabilities.ts
  content/                         ← NEW: existing text copied word for word + config
    existingCopy.ts                (all current landing text, verbatim)
    stages.ts                      (12 scenes: keyframes, ranges, highlight ids, text refs)
    pipes.ts                       (network curves + colours)
    site.ts                        (nav, contact: owner-supplied)
    simulatedTelemetry.ts          (deterministic demo generator)
  components/landing/
    LandingNav.tsx                 (rewritten: anchors + existing Get Started)
    StagePanel.tsx  ProgressRail.tsx  PipeLegend.tsx  IoTDashboard.tsx
    TechnologySection.tsx  SustainabilitySection.tsx  AboutSection.tsx  ContactSection.tsx
    MentorsSection.tsx  TeamSection.tsx  LandingFooter.tsx   (kept, text unchanged)
  styles/tokens.css                ← NEW: colour, type, spacing tokens (from theme.ts)
public/
  models/  building.glb  apartment.glb  equipment.glb  vegetation.glb  CREDITS.md
  textures/  env-1k.hdr  *.ktx2
  posters/  hero.webp  stage-01.webp … stage-09.webp
  draco/  basis/                   (decoders, self-hosted)
tools/
  build-models.ts                  (runs model kit in Node → GLB)
  bake-vertex-ao.ts                (AO into vertex colours)
  compress-models.sh               (gltf-transform: Meshopt + KTX2)
  model-preview.html               (turntable for agent screenshots)
  render-posters.ts                (Playwright → WebP stills)
tests/
  timeline.test.ts  existingCopy.test.ts  landing.spec.ts (Playwright)
```

**Rules:** components under `scene/` never import from `components/landing/`, and the reverse is also true. They talk only through `state/`. Every component that creates geometry, materials or textures outside of `useGLTF` disposes of them on unmount through `lib/disposal.ts`. The old `HeroSection`, `LiveTelemetryRibbon`, `PlatformArchitecture` and `SystemCapabilities` files are deleted only in Milestone 7, after their content has been moved into `content/`.

## I. Performance strategy

The page must show meaningful content in under 2.5 s on a mid-range phone on 4G, before any 3D code has loaded. The 3D scene then adapts its quality to the device instead of running one desktop-quality scene everywhere.

**Budgets (checked in every PR):**

| Metric | Target |
| --- | --- |
| LCP (poster + headline) | under 2.5 s, Moto G Power class, 4G throttling |
| Initial JS on `/`, excluding the lazy 3D chunk | under 200 KB gzipped |
| CLS | under 0.05 |
| INP | under 200 ms |
| Frame rate | 60 fps desktop (high tier), at least 30 fps sustained on mobile |
| Draw calls | under 150 desktop, under 80 mobile |
| Triangles on screen | under 300k desktop, under 120k mobile |
| 3D payload | hero wave at most 2.0 MB; all waves at most 4.5 MB |

**Quality tiers** (chosen at start from `detectCapabilities()` and adjusted live by drei `PerformanceMonitor`):

| Tier | Who | DPR cap | Particles | Post-processing | Interior detail |
| --- | --- | --- | --- | --- | --- |
| High | Desktop with a discrete or strong GPU | 2.0 | 100% | Bloom + SMAA | Full |
| Medium | Laptops, recent phones | 1.5 | 50% | None | Full, smaller textures |
| Low | Older phones, `deviceMemory` of 4 GB or less | 1.0 | 25% | None | Simplified apartment |
| Static | No WebGL, a context lost twice, or the user chooses "Lite mode" | — | — | — | Poster stills crossfade per stage |

**Techniques:**

- Load `<Experience/>` with `React.lazy` after the poster paints. Turn all `App.tsx` routes into lazy routes, so landing visitors do not download the dashboard code.
- Delete the 2.5 MB hero PNG from the landing path. Load one font family set instead of three conflicting ones.
- Load in 3 asset waves: hero; stages 1–4 (fetched once the hero is idle); stages 5–11 (fetched when progress passes 20%). drei `useGLTF.preload` handles each wave.
- Use only baked lighting and AO; no real-time shadows. One directional light plus the environment map.
- Merge static meshes by material in the model kit. Instance repeated items (tanks, pumps, trees, fixtures, particles).
- Pause the render loop (`frameloop="never"`) when the canvas is offscreen or the tab is hidden, and use `frameloop="demand"` in the static IoT hold.
- Handle `webglcontextlost`: show the static tier and offer a retry. Dispose geometries, materials and textures on unmount.
- Self-host the Draco and Basis decoders under `/public` so no third-party CDN is in the critical path.

## J. Development roadmap

There are 8 milestones, each one PR, about 29–36 developer-days of coding-agent work in total, including 6–8 days for the agent-built 3D model kit (M4); no human modelling time is needed. The owner reviews at two gates: after M2 (camera animatic) and before M7 merges to `main`.

1. **M0 — Baseline and safety net (1 day).**
   - Tasks: create the branch; check the live site matches `main`; record Lighthouse and screenshots of the current `/`; add a Playwright smoke test that visits every existing route; make `App.tsx` routes lazy.
   - Depends on: plan approval.
   - Outcome: a measured baseline, and proof that no dashboard route breaks later.
   - Testing: all routes render after login with the seeded demo accounts; build and lint pass.
2. **M1 — Foundations and content (2 days).**
   - Tasks: add the libraries from section F; create `styles/tokens.css`; copy all existing landing text word for word into content/existingCopy.ts, and add stage config to `content/stages.ts` and `content/site.ts`; build `progressStore`, `ScrollController`, `StagePanel`, `ProgressRail` and the new `LandingNav`; capability detection plus the static fallback.
   - Depends on: M0.
   - Outcome: the full scroll story works with text panels over an empty canvas, and the fallback works with WebGL off.
   - Testing: deep links `/#stage-1` to `/#iot` land on the correct panel; `activeStage` changes exactly 12 times on a full scroll; no React re-render per frame (React Profiler); existingCopy.test.ts passes, proving every existing string is unchanged.
3. **M2 — Grey-box world and camera animatic (3 days). Owner gate.**
   - Tasks: block out the building, tanks, filters, pumps and garden in simple geometry at true positions; write the pipe curves; write the camera keyframes for all 12 scenes; add the highlight and dimming controller.
   - Depends on: M1.
   - Outcome: a complete, untextured camera film synced to scroll, recorded as a 60-second screen capture for the owner.
   - Testing: scrubbing forward and back is smooth with no camera jumps; a jump to any stage settles in at most 1.2 s; text panels never cover the highlighted object at 1440×900, 1024×768 or 390×844.
4. **M3 — Water systems (4 days).**
   - Tasks: `PipeNetwork` with the colour code; `FlowParticles` on curves; `TankWater` levels bound to progress; `Rain`; filtration colour steps; wastewater and treatment visuals; facade cutaway.
   - Depends on: M2.
   - Outcome: the water journey reads correctly with grey-box models.
   - Testing: a viewer can name each network from colour plus cue (check the legend with a colour-blindness simulator); treated water never touches the drinking line; 60 fps on the high tier and at least 30 fps on a mid-range phone.
5. **M4 — Agent-built 3D model kit (6–8 days, starts after M2, can overlap M3).**
   - Tasks: write the parametric model functions in src/experience/models/ (building, apartment, tank, filter vessel, pump, UV chamber, control box); apply CC0 PBR textures; bake vertex AO with tools/bake-vertex-ao.ts; export GLBs with tools/build-models.ts; download CC0 fixtures and vegetation or build procedural fallbacks; run `tools/compress-models.sh`; swap grey-box nodes for GLB nodes with the same names.
   - Depends on: M2's object names and positions.
   - Outcome: every grey-box object replaced by a detailed, textured, agent-built model at budgeted file sizes, with no human modelling step.
   - Testing: GLB sizes within section G budgets; no missing textures; turntable screenshots of every model from 4 angles attached to the PR and checked against the reference diagrams; licence record kept in `public/models/CREDITS.md`.
6. **M5 — IoT scene and page sections (3 days).**
   - Tasks: sensor pins, data pulses, ESP32 box, cloud; `IoTDashboard` with `simulatedTelemetry.ts` and `DemoBadge`; Technology, Sustainability, About (mentors and team kept) and Contact sections; restyled footer.
   - Depends on: M3; contact details from the owner.
   - Outcome: the full landing page is complete.
   - Testing: every number on screen carries a simulated label; all existing team and mentor content is present and unchanged; the existing Get Started buttons still reach `/login`.
7. **M6 — Performance, mobile and accessibility (3 days).**
   - Tasks: quality tiers, `PerformanceMonitor`, asset waves, offscreen pause, context-loss handling, reduced motion, keyboard rail, screen-reader text; decide on Lenis.
   - Depends on: M4, M5.
   - Outcome: all budgets in section I met.
   - Testing: Lighthouse mobile performance at least 85 and accessibility at least 95; real-device check on one iPhone, one mid Android and Safari on macOS; no memory growth over 3 full scroll passes (Chrome heap snapshot).
8. **M7 — Polish, clean-up and launch (2 days). Owner gate.**
   - Tasks: delete superseded landing components; update `index.html` with an Open Graph image (its title and description text stay unchanged); render poster stills; cross-browser pass (Chrome, Safari, Firefox, Edge); owner review of the few new stage sentences marked isNew.
   - Depends on: M6 and owner sign-off on the new stage sentences.
   - Outcome: merge to `main` and production deploy on Vercel.
   - Testing: all acceptance criteria in section L are ticked.

## K. Risks and technical challenges

| Risk | Why it is hard | Mitigation |
| --- | --- | --- |
| Scroll sync drift | React state, GSAP and R3F each have their own clock | One source of truth (`progress`); everything else is a pure function of it; unit-test `timeline.ts` |
| Camera transitions feel jerky or cause motion sickness | 12 viewpoints, large vertical move in Scene 4 | Catmull-Rom path through keyframes; limit angular speed; owner reviews the M2 animatic before any art is made |
| Water looks fake or reads as a flowchart | Particles on lines can look like dots | Particle stretching by velocity, pipe flow normal maps, tank surface shader; keep particles inside visible pipes |
| Cutaway rendering | Clipping planes interact badly with transparency and shadows | Facade as a separate node; baked lighting means no shadow artefacts; fade instead of clip on the low tier |
| Mobile performance | 3D plus scroll pinning on low-end GPUs | Quality tiers; static tier as a real, designed experience; budgets enforced in CI |
| Model loading time | Realistic buildings are heavy | Baked textures, KTX2, Draco or Meshopt; 3 loading waves; poster first |
| Pinning on iOS Safari | Address-bar resizing changes the viewport height and can break pinned sections | Use `svh` units, `ScrollTrigger.normalizeScroll` only if needed, and test on a real device in M1 |
| Accessibility | Scroll-driven 3D tends to hide content | All copy lives in the DOM in reading order; canvas is decorative (`aria-hidden`); reduced motion gives crossfades; native scroll, no scroll-jacking |
| Engineering accuracy | Two diagrams disagree; some claims are aspirational | Six flagged items with defaults; nothing presented as fact until confirmed; honest status badges kept |
| Breaking the dashboard app | Shared CSS overrides in `index.css` target `.landing-shell` | New styles scoped under `.sswh-experience`; M0 route smoke test runs on every PR |
| Model quality without a human artist | The owner has no modeller, so the agent builds every model in code, and procedural models can look boxy | Parametric kit with bevels, real PBR textures and baked AO; agent checks turntable screenshots against the diagrams; target is stylised-realistic, not photoreal; CC0 assets for organic shapes such as trees and fixtures |

## L. Acceptance criteria

The site is accepted when every box below is ticked on the production preview.

- [ ] Opening `/` shows the building, rain and headline within 2.5 s on throttled 4G mobile, with a visible scroll cue.
- [ ] Scrolling plays all 12 scenes in order as one continuous camera move, with no cuts and no blank frames, forwards and backwards.
- [ ] Each stage shows its number, title, short explanation, components, technical details and in-scene highlight at the right moment.
- [ ] The 5 pipe networks are visually distinct by colour and by a second cue, and a legend is available.
- [ ] Copy never says or implies that treated wastewater is drinkable; the daily-use line is described as filtered only.
- [ ] Every sensor value and dashboard tile is labelled "Simulated demo data".
- [ ] Nav links and progress-rail dots jump to the matching scene, with the camera correct after the jump; `/#stage-N` deep links work on reload.
- [ ] With JavaScript-driven 3D unavailable (WebGL off), the full story is readable through poster stills and cards.
- [ ] With `prefers-reduced-motion`, no continuous camera motion or particle streaming runs; content is fully readable.
- [ ] Lighthouse mobile: performance at least 85, accessibility at least 95, best practices at least 95, SEO at least 95.
- [ ] At least 30 fps on a mid-range Android and 60 fps on a desktop with a discrete GPU, measured over a full scroll.
- [ ] All existing routes (login, register, 3 role dashboards, all telemetry pages) work exactly as before.
- [ ] All existing website text (hero, architecture, capabilities, mentors, team, business, impact, final call to action, footer, page title) appears word for word, and existingCopy.test.ts passes.
- [ ] Only owner-confirmed facts appear in the copy; items still marked *needs confirmation* are labelled as concept or proposed.
- [ ] Every 3D model is either generated by code in the repo or a CC0 asset logged in CREDITS.md, and the model build script recreates all GLBs with no manual step. No console errors; no WebGL warnings; no memory growth after 3 full scroll passes.

## Final summary and decisions needed

1. **Technology stack:** existing React 19 + TypeScript + Vite + Tailwind, plus `three`, `@react-three/fiber` v9, `@react-three/drei` and `gsap` with ScrollTrigger. Optional: `lenis` and `@react-three/postprocessing`. No backend and no Framer Motion.
2. **Visual approach:** fully code-built 3D: a parametric model kit written by the coding agent and exported to compressed GLB, plus procedural pipes, particles, tank water, rain and sensors. All existing website text stays word for word. The look is an architectural visualisation at dusk to early evening: warm interior light, cool water, off-white concrete and timber facade, deep navy UI (#0E1B2A) on off-white (#F4F8FB), brand blue #5494DA for water, green #3E9B5F only for reuse. UI panels are flat, with thin borders and no glassmorphism. Type: a serif for headlines (Cormorant Garamond, which is already loaded), Plus Jakarta Sans for body text and JetBrains Mono for data, replacing the accidental Times New Roman.
3. **Website architecture:** one landing route with 7 anchored sections and a pinned 12-scene journey; the existing app stays behind the existing Get Started button, all inside the current codebase (sections B and H).
4. **Storyboard:** section D, with timing in section E.
5. **Milestones:** M0–M7 in section J, with owner gates after M2 and before M7.
6. **Complexity:** high overall; about 29–36 developer-days of coding-agent work, with no human modelling. The hardest parts are camera choreography, model quality without an artist, water believability and mobile performance (section K).

### Questions for the owner

The agent can start M0 and M1 with the defaults below. M2 needs the filter-order, wastewater, green-roof and scope answers, and M5 needs the contact details.

- [x] **Existing text:** stays word for word everywhere, including the headline, team bios and section copy. *Answered by the owner on 3 Dec 2026.*
- [x] **3D modelling capacity:** no Blender team; the coding agent builds every model in code. *Answered by the owner on 3 Dec 2026.*
- [x] **Codebase:** all work happens in the existing SSWH repository. *Answered by the owner on 3 Dec 2026.*
- [x] **Filter order (stage 3):** Figure 2 shows sand, then charcoal, then gravel; Figure 1 says gravel + sand + carbon. Which order is correct? *Default: Figure 2's order with a "pending" note.*
- [x] **Wastewater treatment (stage 8):** sedimentation + biofilter (Figure 1), or sand + charcoal, then fine filter / UF, then pH (Figure 2), or both? *Default: settling chamber, Figure 2's filters, biofilter labelled "proposed".*
- [x] **Green roof pre-filter and first-flush diverter:** part of the design, or leave them out? *Default: green roof shown as an optional concept; diverter left out.*
- [ ] **Scope of the story:** should aquifer recharge, AI predictions and car washing appear in the 3D journey, or only in the Technology section? *Default: car wash in the journey (Figure 2 shows it); recharge and AI only in Technology, with their existing text.*
- [x] **New stage sentences:** stages 6, 7 and 8 have no existing text. Is it acceptable to add 1–2 plain sentences each from the diagram labels, plus the required "non-potable reuse only" safety line? *Default: yes, flagged for your review in M7.*
- [x] **Contact details:** email, phone, address, institution or affiliation, and social links. Should Contact be a `mailto:` link or a form? *Default: `mailto:` only; Contact section hidden until details arrive.*
- [x] **Theme:** the journey is designed light-first. Should it also support the existing dark mode? *Default: light only for the landing page; dashboards keep their theme toggle.*

### Sources

- [Sandeep-padhan-code/SSWH on GitHub](https://github.com/Sandeep-padhan-code/SSWH): source audited at commit `b4c3638`
- [sswh.vercel.app](https://sswh.vercel.app): live site (not rendered directly; assumed to match `main`)
- Owner's reference diagrams: Figure 1 (system flow) and Figure 2 (apartment cross-section), supplied in the brief
