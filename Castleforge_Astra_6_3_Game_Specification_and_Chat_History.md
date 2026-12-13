# CASTLEFORGE — ASTRA 6.3 HANDOFF

**Purpose:** transfer the Castleforge browser-game project to Astra 6.3 with a consolidated game specification, development-history summary, current HTML build, and visual-reference archive.

**Package date:** 13 December 2026  
**Project:** Castleforge / *The Living Frontier · Seas & Kingdoms*  
**Current game file:** [Castleforge_Astra_6_3_Game.html](Castleforge_Astra_6_3_Game.html)  
**Current file size:** 373,616 bytes  
**SHA-256:** `ed0169f30a8f9656c34f7554eea3f9e8bf043a26b6d5d7d806fabd0277eee36c`

---

## Start here for Kira's next design pass

Read [Castleforge — Kira's game design and playtest guide](Castleforge_Design_Guide.md) for the proposed first playable milestone, campaign changes, art direction, audio cues and acceptance tests. These are proposals. Sections 1–13 preserve the earlier handoff and decisions. [Appendix C](#appendix-c--local-source-notes) records findings from inspecting this copy.

The local folder contains the game linked above, this handoff and a [four-view artwork contact sheet](Castleforge_Artwork_Contact_Sheet.jpg), plus the new guide. The HTML matches the original hash despite its different filename. The archives and individual PNGs listed below were not present in this folder on 13 December 2026.

## Original package contents

1. **This Markdown file** — game specification, decisions, history summary, current implementation snapshot, known gaps and handoff instructions.
2. **`Castleforge_All_Artwork.zip`** — distinct PNG preview/reference images available in the current workspace, with an image manifest.
3. **`Castleforge_Realms_Ocean_Interactive_Map_Update.html`** — exact copy of the latest game build delivered in the conversation.

A fourth convenience file, **`Castleforge_Astra_6.3_Handoff_Package.zip`**, bundles the three requested deliverables.

## 1. Executive summary

Castleforge is a single-file, browser-based medieval kingdom-building and warfare game. Its central idea is to combine three experiences in one persistent campaign:

- **Living kingdom / strategy layer:** diplomacy, alliances, wars, rival factions, a shared treasury, settlements, trade routes, research, commanders, seasonal events, territory damage and repairs.
- **War simulation layer:** castle construction and siege defense, field command, caravan escort, naval battles and faction boss fights.
- **Building sandbox layer:** structural construction, material choice, mechanical machines, siege engines, stress testing and scenario creation.

The current game build is a self-contained HTML application with inline CSS and JavaScript, Canvas and SVG rendering, browser-local save data, and Web Audio-generated music and sound effects. It is intended to run directly in a modern browser without a server. It does **not** currently provide online accounts, cloud saves, multiplayer servers or server-hosted scenario sharing.

The user's strongest current product priority is the **living kingdom and diplomacy layer**, while preserving the building sandbox and tactical warfare as equally recognizable pillars. The game should feel like a connected medieval world rather than a collection of unrelated mini-games.

## 2. Product vision and design pillars

### 2.1 Product identity

- Project name: **Castleforge**.
- Current in-game title/branding: **The Living Frontier · Seas & Kingdoms**.
- Genre: medieval construction, physics-inspired siege defense, tactics, management, strategy and sandbox.
- Reference point: the physical construction / machine experimentation feel of *Besiege*, combined with kingdom management and a campaign structure. Castleforge should retain its own mechanics, art direction and identity.
- Platform: browser-based HTML game, desktop first with responsive/mobile layout support.

### 2.2 Three pillars

**A. Living kingdom (highest strategic emphasis)**  
The player's kingdom persists across missions. Resource balances, relations, treaties, commanders, research, seasons, damage, settlements, achievements and chronicle entries should make campaign choices matter later.

**B. War simulator**  
The player should be asked to build defenses, command units, protect convoys, maneuver ships, manage battlefield conditions and fight difficult faction leaders. Battles should not be auto-winnable or purely decorative.

**C. Building sandbox**  
Castle parts and machine components should be placeable, rotatable, removable, testable and meaningfully different in weight, durability, strength and function. A sandbox / Scenario Forge should support experimentation without corrupting campaign completion or campaign rewards.

### 2.3 Design principles carried through the conversation

- One integrated 50-mission campaign, not disconnected game modes.
- Persistent consequences: defeats and costly battles should matter; repair should be an explicit kingdom decision.
- Clear player goals and understandable victory conditions in every mode.
- Progression and mission restrictions should matter. Build materials and piece limits should be visible; advanced items can unlock over time.
- Use a shared kingdom treasury for strategic resources.
- Wars may be initiated by the player or by AI rivals (hybrid model).
- A full world-map redesign was requested, with multiple kingdoms rather than a map dominated by only the Iron Dominion.
- Make map markers actionable: clicking them should open useful information and actions, not be decorative only.
- Use distinct visual identities for stone, timber, iron, terrain, sea and factions.
- Make controls and tutorials understandable to new players, with a skip option for returning players.

## 3. Current build snapshot — source-inspected

The supplied HTML is the latest build from the conversation, not an older QA release. Important source-inspected properties:

| Area | Current build snapshot |
|---|---|
| Campaign | 50 missions in 10 campaign regions |
| Mission chapters | Castle defense, field command, mechanical workshop, town management, caravan escort, naval command and boss campaign |
| Rival profiles | Six faction profiles: five military factions plus the Free Merchants commercial faction |
| Kingdom economy | Shared gold, food, timber, stone and iron treasury; separate supplies and knowledge values |
| Atlas | Large two-continent / outer-island SVG atlas with region ownership, faction colours, settlement/site markers, routes and filters |
| Atlas filters | Political, Military, Trade and Resources |
| Map interactions | Territory, settlement, resource-site and trade-route markers have click/keyboard handlers and open detail/action panels |
| Castle weapons | Crossbows, archer posts, ballistas, cannons and catapults are described as available from the opening mission |
| Main menu | Resume Game, New Game, Start New Game; campaign backup before replacing existing local progress |
| Exit | Escape returns to the main page; Kingdom Atlas → Controls includes Exit Game · Main Page |
| Audio | Web Audio API-generated music and effects; audio unlock/resume occurs after user interaction; Settings includes test buttons and separate volume controls |
| Persistence | Browser `localStorage`; current save schema marker is version 6; JSON save export/import and backup logic are present |
| Custom scenarios | Scenario Forge for siege, field and naval scenarios; custom results are separated from campaign rewards/completion |
| Rendering | Inline Canvas/SVG/CSS and procedural drawing; no standalone runtime sprite folder is referenced by this build |

### 3.1 Current starting kingdom state

Defaults in the current code include approximately:

- Population: 120
- Gold: 420
- Food: 260
- Timber: 220
- Stone: 170
- Iron: 75
- Supplies: 80
- Knowledge: 3
- Trust: 65
- Initial starting region: Greenwood

These are starting defaults, not guaranteed values for every saved or imported campaign.

## 4. Campaign specification — 50 missions

The campaign is organized into seven chapters and ten regions. Mission indices are zero-based internally; player-facing mission numbers are 1–50.

| Missions | Region | Mode | Purpose |
|---|---|---|---|
| 1–5 | Greenwood | Castle defense / siege | Establish the kingdom and defend the first plains settlements |
| 6–10 | Riverlands | Castle defense / siege | Defend river crossings against the rival armies |
| 11–14 | Highland villages | Castle defense / siege | Defend the northern highlands and villages |
| 15–20 | Border Marches | Field command | Command squads, capture flags and break through enemy defenses |
| 21–24 | Forge District | Mechanical workshop | Build and test siege / mechanical vehicles |
| 25–29 | Crownlands | Town management | Establish and grow settlements, services, production and defenses |
| 30–34 | Trade Road | Caravan escort | Protect wagons and complete difficult routes |
| 35–40 | Pirate Coast | Naval command | Fight pirate patrols and fleets in coastal waters |
| 41–44 | Outer Islands | Naval command | Escalate to outer-island and blockade battles |
| 45–50 | Crown Citadel | Boss campaign | Fight faction champions and combined armies |

### 4.1 Chapter I — Castle defense, missions 1–14

The first fourteen missions are castle-building / siege-defense missions. The tutorial's opening enemy sequence is:

| Mission | Battlefield | Opposing army shown in tutorial |
|---:|---|---|
| 1 | Greenwood Plains | Crimson Legion |
| 2 | Greenwood Plains | Greywolf Raiders |
| 3 | Greenwood Plains | Iron Dominion |
| 4 | Greenwood Plains | Raven Confederacy |
| 5 | Greenwood Plains | Obsidian Host |
| 6 | River Crossing | Crimson Legion |
| 7 | River Crossing | Greywolf Raiders |
| 8 | River Crossing | Iron Dominion |
| 9 | River Crossing | Raven Confederacy |
| 10 | River Crossing | Obsidian Host |
| 11 | Highland Ridge | Crimson Legion |
| 12 | Highland Ridge | Greywolf Raiders |
| 13 | Highland Ridge | Iron Dominion |
| 14 | Highland Ridge | Raven Confederacy |

Construction principles and feature requirements:

- Build connected walls, towers, platforms and keeps; unsupported overhangs should fail or be unstable.
- Use Stress Test to identify unstable / overloaded parts before a siege.
- Material and weapon hover descriptions should communicate quality, durability, weight, load capacity, damage, range and reload information.
- Mission-specific construction inventories and piece caps apply; locked, forbidden or out-of-stock items cannot be placed.
- The current tutorial states the opening mission has ten basic construction materials: limestone, oak, brick, wrought iron, timber truss, granite, sandstone, slate, pine and packed earth.
- All five defensive weapons are available from the opening mission: crossbows, archer posts, ballistas, cannons and catapults. Their relative roles should remain distinct: crossbows fire quickly at lighter targets, ballistas hit hard targets, cannons deal heavy damage, catapults arc stones into groups, and archer posts fire rapidly.
- Advanced materials and specialty shapes continue unlocking later: steel and copper plates, round towers, curved walls, arches, ramps and domes. Sandbox mode exposes the full palette.
- Requested construction controls include drag-to-build groups, part rotation, removal, undo, camera rotation / pan / tilt and zoom.

### 4.2 Chapter II — Field command, missions 15–20

| Mission | Name | Objective summary |
|---:|---|---|
| 15 | The Narrow Gate | Command squads through enemy defenses and capture the fortress flag. |
| 16 | The Highland Ambush | Same field-command objective against a stronger defense. |
| 17 | The Twin Banners | Fight a larger defending force and break through the wall. |
| 18 | The Iron Vanguard | Allied units appear among defenders; protect your own castle while breaking the enemy line. |
| 19 | The Allied Garrison | Coordinate six squads against a larger mixed defense. |
| 20 | The Last Citadel | Defeat defenders, breach the wall and hold the flag for twelve seconds. |

Controls: select one or more squads (or Select All), click the battlefield to set destinations, and use Move, Charge and Hold. Start/Pause controls the battle; Speed changes the pace; Restart resets the fight. Friendly pathing around defensive walls is a known regression-test area from the user's earlier feedback.

### 4.3 Chapter III — Mechanical workshop, missions 21–24

| Mission | Name | Objective summary |
|---:|---|---|
| 21 | Rolling Ram | Build a powered machine with a ram head and break through the gate. |
| 22 | Steering Trial | Build a vehicle with a steering hinge and pass two checkpoints. |
| 23 | Siege Workshop | Build a launcher and destroy all three training targets. |
| 24 | Mountain Engine | Use enough suspension to cross a rough course and reach the flag. |

Machine rules from the tutorial: components should remain connected to a central frame; balance wheels on both sides; powered wheels drive the vehicle; excess mass overloads the frame; specific missions require the ram, steering hinge, launcher or at least two suspension parts. The workshop should remain a 3D / perspective building experience with a functional test button, keyboard controls and usable camera zoom.

### 4.4 Chapter IV — Town management, missions 25–29

| Mission | Name | Main tasks |
|---:|---|---|
| 25 | Found a Borough | Build at least five houses and three farms, keep a well operating and settle two village petitions. |
| 26 | Bread for the People | Operate four farms, build a granary and mill or bakery, and open a relief kitchen. |
| 27 | Trade and Timber | Operate a market, two foresters and a quarry; complete two food-for-material trades. |
| 28 | The Winter Granary | Build a granary and infirmary, maintain two guard posts, survive a winter month and resolve three petitions. |
| 29 | The Great City | Build a school, tavern, fountain, two markets, two guard posts and two infirmaries; hold a festival and resolve three petitions. |

Town goals from the current code range from population targets of 150, 220, 290, 360 and 430 respectively. Town missions have local wood, stone and food stocks separate from the kingdom-wide supplies and knowledge pools. Towns should have functioning production, food/water, housing, public services, markets, guard posts, petitions, festivals and seasonal hazards. The tutorial describes advancing months until chapter goals are met for three consecutive stable months.

### 4.5 Chapter V — Caravan escort, missions 30–34

| Mission | Name | Objective summary |
|---:|---|---|
| 30 | The Forest Road | Escort wagons through the first raider attacks. |
| 31 | Mountain Convoy | Protect the caravan on a more dangerous route. |
| 32 | River Crossing | Hold off raiders as wagons travel through a crossing. |
| 33 | The Long Trade Route | Survive more waves and keep the wagons moving. |
| 34 | Royal Caravan | Complete the toughest escort; later escort missions require all three wagons to arrive. |

The user specifically flagged mission 33 as too easy / winnable without meaningful action. Preserve meaningful threats, escort positioning, wagon health and delivery conditions. The tutorial advises not sending every escort far away, using individual guards/riders to intercept raiders, regrouping with Follow Caravan and halting wagons during ambushes.

### 4.6 Chapter VI — Naval command, missions 35–44

| Mission | Name | Objective summary |
|---:|---|---|
| 35 | Pirate Cove | Sink pirate ships and preserve at least one friendly warship. |
| 36 | The Smugglers | Defeat a larger pirate patrol. |
| 37 | Reef Passage | Fight while steering clear of marked reefs. |
| 38 | The Black Sails | Defeat the pirate fleet as pressure increases. |
| 39 | Merchant Rescue | Clear the waters and protect remaining ships. |
| 40 | The Storm Fleet | Fight with changing wind and rougher conditions. |
| 41 | The Corsair Captain | Face a stronger pirate force. |
| 42 | Twin Pirate Ships | Survive a heavier two-sided naval engagement. |
| 43 | The Blockade | Break the blockade and sink every hostile ship. |
| 44 | The Pirate King | Defeat the late-campaign pirate fleet. |

Naval design goals and current direction:

- The sea should read visually as an ocean, not a flat blue/green field. Use water depth, wave patterns, foam, currents, shoals, reef markings and distinct coastlines.
- Islands should have visibly raised land, sandy beaches, rocky edges, forests and terrain variation.
- Ship types and scale should be visibly distinct; the current preview depicts a frigate and a smaller brig.
- Wind should influence ship movement and maneuvering. Weather can change the battle conditions.
- Broadside firing should not be a trivial auto-win. Auto-fire / auto-aim should require tactical positioning and should not remove the need for player decisions.
- Reefs and land should function as navigational obstacles, not simply decorative shapes.
- The user asked for the pirate-level environment to be more realistic and to clearly distinguish ocean from land. The current canvas is an improved stylized sea/island scene, but it remains procedural/illustrative rather than realistic 3D ocean simulation (see open issues).

### 4.7 Chapter VII — Boss campaign, missions 45–50

| Mission | Name | Main opponent / force |
|---:|---|---|
| 45 | The Crimson Warlord | Crimson champion and combined invasion force from all five combat armies. |
| 46 | The Greywolf Chieftain | Greywolf chieftain and mixed forces from all five factions. |
| 47 | The Iron Overlord | Iron Overlord, armored ranks and allied supporting armies. |
| 48 | The Raven Matriarch | Raven Matriarch and a coalition drawn from every faction. |
| 49 | The Obsidian High King | Obsidian High King leading all five faction armies. |
| 50 | The Five Banners | Final battle: all five warlord champions and their combined armies attack together. |

The current code defines distinct boss health/damage values and troop counts per stage, with a final multi-boss fight. This chapter should remain the culmination of the whole campaign rather than a disconnected bonus level.

## 5. Castle construction, materials and weapons

### 5.1 Construction interface

- Main 3D/perspective castle view uses Canvas rendering.
- Build grid shown in the current UI: **25 × 25 × 18**.
- Core actions: Build, Remove, Undo, Rotate Part, Starter Fort, Clear, Stress Test, Launch Siege, Rebuild, Next Mission.
- Dragging can paint a line/group of parts; camera drag mode must remain distinct from construction drag.
- Middle mouse drag is requested for camera tilt; mouse wheel / plus-minus controls zoom; pan/tilt/reset controls should be available.
- Maintain selected material, remaining inventory and mission-specific allowed parts.

### 5.2 Materials

Opening set (10):

1. Limestone
2. Oak
3. Brick
4. Wrought iron
5. Timber truss
6. Granite
7. Sandstone
8. Slate
9. Pine
10. Packed earth

Later unlocks mentioned in the tutorial: steel plates, copper plates, round towers, curved walls, arches, ramps and domes. The long-term request is for recognizable surface/texture and mechanical differences among timber, stone, iron and other materials; use realistic relative scales and engineering trade-offs.

### 5.3 Defensive weapons

All five should be available in Mission 1, following the user's correction that the opening inventory previously exposed only two weapons:

- Crossbow
- Archer post
- Ballista
- Cannon
- Catapult

Keep sizes and function distinct. In particular, a crossbow should not appear as large as a ballista. Preserve the hover-stat requirement and the distinct damage/range/reload roles.

## 6. Persistent kingdom and strategy systems

### 6.1 Shared treasury and kingdom metrics

Shared kingdom resources:

- Gold
- Food
- Timber
- Stone
- Iron

Additional strategic pools / measures in code:

- Supplies
- Knowledge
- Population
- Trust / loyalty
- Renown, years and seasons
- Territory ownership, threats and battle damage
- Settlement condition / damage

Town-local inventories are separate from the shared treasury. Town production contributes a portion of local output to kingdom resources, and mission rewards contribute supplies/knowledge/resources. Preserve this separation so that local building and kingdom logistics remain meaningful.

### 6.2 Rival factions

There are six faction profiles. Five are military powers used as combat factions; the Free Merchants are primarily commercial and are not a selectable combat army in Scenario Forge.

| Faction | Ruler | Capital | Personality / role |
|---|---|---|---|
| Crimson Legion | Emperor Roderic V | Redhaven | Expansionist and opportunistic; disciplined imperial army |
| Greywolf Clans | High Chieftain Sigrun | Frostholm | Proud and retaliatory; independent northern clans |
| Iron Dominion | Archduke Marius | Anvilkeep | Fortress-minded; engineers and heavy fortifications |
| Raven League | First Speaker Maelin | Veycross | Cautious and calculating; ports and city-states |
| Obsidian Empire | High King Vaelor | Blackglass | Militaristic and treacherous; elite troops and hard demands |
| Free Merchants | First Factor Tamsin Vale | Goldharbor | Pragmatic and commercial; trade, contracts and credit |

The older battlefield/tutorial presentation sometimes uses variant labels such as Greywolf Raiders, Raven Confederacy and Obsidian Host. Keep the profile names and battlefield labels aligned or document any intentional aliases to avoid apparent duplicate factions.

### 6.3 Diplomacy, alliances and wars

- Relations range from −100 to +100.
- Player actions include gifts, trade agreements, alliances, peace, war declarations, requesting allied aid and breaking agreements.
- Hybrid war model: the player can initiate war; rival AI can also declare war based on strategic conditions and personality.
- Personalities affect rival behaviour and betrayal risk.
- Alliance memory / alliance age is tracked. The earlier Crowns & Alliances update implemented deterministic betrayal checks tied to personality risk and time allied; preserve this behaviour but regression-test it before further modification.
- Trade pacts can yield recurring resources. Alliances can provide military support and strategic benefits.
- Diplomacy must remain a meaningful strategic system, not simply a set of one-click labels.

### 6.4 Commanders

Current default commanders:

- Marshal Elara — defensive tactician / field commander.
- Sir Rowan — cavalry commander / flanking expert.
- Engineer Aldric — siege engineer / fortification expert.
- Admiral Cassian — fleet commander / weather reader.

The extended commander system also includes trade and governance specialists (for example Quartermaster Tamsin and Governor Chantel). Commanders earn XP from play and events; level/specialty bonuses should have connected effects in field, naval, governance, trade and engineering modes. The user requested meaningful commander mechanics across the whole game, not just decorative portraits.

### 6.5 Research

The current technology definitions are:

| Technology | Cost in knowledge | Effect |
|---|---:|---|
| Master masonry | 2 | Fortress walls take 18% less damage. |
| Supply network | 2 | Three extra pieces per allowed material; towns start with more wood and food. |
| Veteran training | 3 | Field squads and caravan escorts gain 20% health. |
| Precision gearing | 3 | Workshop machines lose less condition and drive more efficiently. |
| Crop rotation | 3 | Town harvests increase by 25%. |
| Shipwright guild | 4 | Warships gain 25% health and 20 extra cannonballs. |
| Improved artillery | 4 | Defensive weapons and naval guns deal 18% more damage. |

Research also has resource costs in gold and/or materials. Do not remove those constraints when modifying research.

### 6.6 World map, territories, settlements and trade

The current map presents ten campaign regions across a large stylized maritime atlas:

1. Greenwood
2. Riverlands
3. Highland villages
4. Border marches
5. Forge district
6. Crownlands
7. Trade road
8. Pirate coast
9. Outer islands
10. Crown Citadel

The Atlas supports Political, Military, Trade and Resources filters, panning and zooming. Region markers open region details and mission buttons. The current source includes relief contours, mountains, forests, rivers/coastlines, sea routes, faction-coloured territorial outlines, site markers and a scale/compass design. This is SVG generated in the HTML.

Twelve named settlement/resource sites in the current source:

- Ashford (Town)
- Westmere Farms (Village)
- Stonewatch (Keep)
- Rivergate Port (Port)
- Highpass Quarry (Quarry)
- Ironholt Mine (Mine)
- Ravenmoor Market (Market)
- Stormwatch Harbor (Harbor)
- Blackfen Timber Camp (Camp)
- Sunken Abbey (Ruins)
- Northwatch (Watchfort)
- Eastmere (Village)

Nine named routes in the current source:

- Western Royal Road
- Westmere Farm Road
- High Pass Track
- Rivergate Sea Lane
- Iron and Grain Road
- Merchant Sea Lane
- Corsair Coast Route
- Outer Harbour Run
- Abbey Passage

**Map marker actions in the current build:**

- Clicking a trade route opens route details and offers **Fund convoy · 25 gold**. A funded convoy delivers 12 supplies and 10 food and adds 1 trust. Each route can be funded once per strategic turn.
- Clicking a town/market/port/harbor/village opens site details and local market actions, including selling 20 food for 18 gold, buying 24 food for 16 gold, buying 14 timber for 20 gold or buying 12 stone for 22 gold. A site is limited to one special action per strategic turn.
- Clicking a mine/quarry/timber camp opens a paid work-crew action. The crew costs 18 gold and returns part of the site's stated yield, with a minimum quantity of four; one action per site per turn.
- Clicking the abbey ruins opens a study action costing 6 supplies.
- Clicking a keep/watchfort opens a patrol/garrison action costing 18 gold and 8 food and is intended to reduce local invasion pressure.
- A settlement outside the player's access can offer a shortcut to open diplomacy with its owner.
- Territory/site/route markers have keyboard focus and Enter/Space activation as well as click handlers.

The user specifically complained that earlier map icons were inert. This build's map logic includes these action handlers. Do not regress the click targets into decorative-only SVG.

### 6.7 Persistent battle consequences and repair

The Crowns & Alliances feature set introduced persistent regional consequences:

- Defeat can damage regional fortifications and a local settlement.
- Siege victories with low keep health can leave damage.
- Damaged territory / settlements reduce local production/tax or defensive condition.
- Damage remains until the player spends resources on repair; normal victory/capture should not silently erase it.
- The user expects a meaningful repair economy and visible damaged-state feedback (for example castle cracks / damaged settlement markers).

### 6.8 Seasonal events and Council

Council events are queued and reviewed manually under Kingdom Atlas → Council. The Council must not auto-open when a new mission begins. The system includes seasonal/civic events such as:

- Harvest festival / harvest threat
- Winter stores / famine warning
- Royal wedding
- Plague precautions
- Bandit raid on the trade road
- Royal tournament
- Shipwreck discovery, border rebellion, foreign envoy, storm warning and merchant expedition

Choices should carry resource, trust, population, renown and/or commander-XP consequences. Preserve clear event choices and do not launch the Council automatically.

### 6.9 Kingdom identity

The player can set:

- Kingdom name
- Motto
- Banner colour
- Heraldic emblem (stag, lion, eagle, tower, ship or oak)

Identity is intended to appear on royal castles, allied/field units, guard posts and royal ships.

### 6.10 Achievements and optional challenges

Current achievements include first victory, town founder, diplomat, trade master, wartime victory, engineer, sea lord, five banners, master architect (100 building pieces), scenario maker and chronicler (20 campaign victories). Historical fixes scoped achievements to appropriate modes and required real achievements rather than merely entering a mission. Optional challenges should not block the main campaign.

## 7. Main menu, tutorial, navigation and controls

### 7.1 Main menu

The user's requested menu flow is present in the current HTML:

- Main page is the game's entry page.
- **Resume Game** appears when a saved/current campaign exists.
- **New Game** opens a separate page.
- That page has **Start New Game**.
- Starting a new campaign asks for confirmation if an existing campaign is present and attempts to back up the old save in browser storage before replacing it.
- Escape returns to the main page.
- Kingdom Atlas → Controls includes **Exit Game · Main Page**.

### 7.2 Tutorial

- A first-launch tutorial/manual explains the game modes, campaign chapters, mechanics, controls, Atlas, Council, resources and other systems.
- Returning players can skip the tutorial.
- Tutorial can be reopened from the in-game UI.

### 7.3 Control highlights

**Castle building / siege:** left-click or tap places parts; click-drag / touch-drag paints lines or groups; drag mode can switch between build and camera; middle mouse drag tilts camera; wheel and +/- zoom; rotate view; pan; build/remove/undo/turn part; starter fort; stress test; launch/pause; battle speed; rebuild; next mission.

**Field command:** select units, multi-select or Select All; click destination; Move / Charge / Hold; Start/Pause, Speed and Restart.

**Workshop:** select parts, assemble connected machines, use powered wheels, steering hinges, ram heads, launchers and suspension; test and refine.

**Caravan:** select individual escorts, intercept raiders, follow caravan and halt/restart wagons when tactical conditions require.

**Naval:** select a friendly ship, click the sea to set a destination; keyboard controls include W/A/S/D and related actions; fire broadside and repair; wind influences ship movement. The exact full key map should be kept synchronized with the in-game manual.

**World map:** drag to pan; wheel / buttons zoom; click or keyboard-activate territory, settlement, resource and route markers.

## 8. Visual direction, ocean/land art and audio

### 8.1 Current visual implementation

- Castle building, field battles and naval scenes use inline Canvas rendering.
- The Atlas is generated as SVG, including coastlines / islands, contours, terrain symbols, routes, region boundaries, markers and text.
- CSS contributes UI, card, material, weather and layout treatment.
- Current visuals are procedural / stylized. They are not separate imported sprite sheets or a photorealistic terrain asset library.

### 8.2 Requested visual improvements

User feedback asked for:

- Pirate levels to look like an actual ocean and land, rather than two flat green/blue fields.
- Clearly visible land masses, shorelines, beaches, hills, vegetation, rocks, sea depth and wave effects.
- Larger maps with more believable geography and more realistic terrain.
- Several rival kingdoms visible on the world map, not only the Iron Dominion.
- Every icon to open an action / information panel.

The current latest preview shows the two-continent atlas with outer islands and six faction colours. It also includes a naval battlefield preview with ocean, islands, shoals/reefs and ships. **Important:** these remain stylized previews. A more realistic atlas and a stronger naval terrain/sea rendering pass remain sensible next steps; do not tell the user these are photorealistic or 3D terrain.

### 8.3 Audio

- Audio is synthesized by Web Audio API nodes rather than loaded from a separate soundtrack / SFX directory.
- The game has music and sound toggles; Settings includes Test sound effects and Play music preview, and separate music/effects volume controls.
- Browser autoplay restrictions mean audio must be unlocked from a user interaction; the game attempts to resume AudioContext after pointer/keyboard interaction and when starting/resuming play.
- Generated sound types include build/remove, cannon, engine, collapse, sinking, death, arrow/archer/woosh and other UI/action sounds.
- Current music is generated from synthesized note/chord sequences. It is not an imported orchestral music track.

The user previously reported total silence despite the toggles being on. If continuing audio work, test on a real browser/tab with speakers and headphones, not only static code inspection. Ensure a blocked or suspended AudioContext produces a visible diagnostic rather than a misleading “on” state.

## 9. Technical architecture and data contract

### 9.1 File architecture

- One self-contained HTML file; inline CSS and four inline `<script>` blocks in the latest build.
- No standalone runtime images/audio files are required by the current HTML. The game renders many visuals procedurally.
- Standard browser capabilities: DOM, Canvas, SVG, Web Audio API and `localStorage`.
- No server/backend required for current local play.

### 9.2 Save / persistence

- Current save key: `castleforge_everlasting_v1`.
- Current save schema marker in defaults: version 6.
- Save storage is local to the browser origin/profile. Changing from local file to a hosted domain, or changing domains, can make the old localStorage data unavailable from the new origin.
- Chronicle & Saves / Settings provides JSON export and import. New Game includes a browser-side backup attempt before resetting the current campaign.
- Before migrating to another model or host, export a save JSON as a precaution. The HTML code does not bundle the user's live browser save; this handoff includes the game, not a private campaign save export.

### 9.3 Integration hooks

The current HTML exposes a `window.Kingdom` API consumed by mission engines, including mission entry/recording, weather, sound/effects, ally checks, combat bonuses, supply / town yield bonuses, resource snapshots, active commander details and faction data. Preserve that interface when refactoring the file into modules.

Custom scenarios use a `window.CastleforgeScenario` object and a Scenario Forge UI. Keep scenario outcomes isolated from campaign completion and campaign rewards.

### 9.4 No current online asset loader

The user asked whether externally hosted files (such as images, sound files, maps) could be loaded through online URLs and whether the game could be changed to do that. That request was not completed in the shared build. The current file does not provide a general asset URL manager / user-editable online file loader. It uses procedural graphics and generated Web Audio instead. If Astra implements URL-loaded assets, add validation, fallbacks, CORS handling, load errors, local/offline fallback and an explicit editable asset manifest.

## 10. Chat history summary and decisions

This section summarizes the work and user feedback from the conversation; it is not a verbatim transcript.

### 10.1 Original game direction

- User is building a browser-based medieval game called **Castleforge**, hopes to sell it and wants an integrated, substantial game rather than a small prototype.
- User chose a blend of a living kingdom, war simulator and building sandbox, with kingdom management/diplomacy as the leading priority.
- User wanted a 50-level campaign with castle defense, field command, workshop, towns, caravan escort, naval battles and boss fights integrated into one progression.
- User requested persistent world-map territories, alliances, research, Council, diplomacy, Chronicle and kingdom-wide progression.

### 10.2 Major gameplay requirements and corrections

- Castle defense: realistic materials, identifiable textures, curved components and a larger build grid; drag-build groups; weapons with meaningful differences and realistic scale.
- At an earlier point the user noticed only two weapons were available. The requested correction was to unlock all five defensive weapons from Mission 1: crossbows, archer posts, ballistas, cannons and catapults. The current HTML tutorial confirms this.
- Persistent build/kingdom state between missions was requested.
- Build inventory / material caps and progressive unlocking should make mission restrictions meaningful.
- Difficulty should be substantially higher; enemies and rival alliances should create real pressure.
- Mission 17: friendly soldiers should path around friendly walls.
- Mission 21: workshop should fit widescreen better, machine-test view should zoom, and keyboard controls should work.
- Mission 27: roads should function when not connected to the road network; guard posts should have a purpose; walls should not require road connections; stable-month victory should work correctly.
- Mission 33: user reported it could be won without meaningful action; raise the challenge.
- Mission 35: auto-fire toggle must visibly change; add keyboard controls; broadside auto-aim should not be too easy; wind should affect ship movement.
- Tutorial requested at campaign start, with a Skip button for returning players and explanations of levels, controls, maps, Council and other systems.

### 10.3 Kingdom systems decisions

- Wars: hybrid — both player and AI may initiate them.
- Resources: one shared kingdom treasury.
- World map: full redesign, larger map.
- Rival kingdoms should have distinct personalities, relationships and memory, with meaningful diplomacy and possible AI betrayal after long alliances.
- Persistent battle outcomes should damage regions / settlements until repaired.
- Named commanders should have specialty effects in more than one game mode.
- Seasonal events should be presented through the Council, but Council must remain manual-only and should not open automatically on mission entry.
- Kingdom identity should include name, motto, banner colour and emblem.
- Achievements and optional challenges should record actual milestones.

### 10.4 Scenario / save / update history

- Crowns & Alliances update introduced / consolidated rival diplomacy, AI wars and betrayal logic, persistent territory/settlement damage, commanders, seasonal events, kingdom customization, achievements, Scenario Forge and save migration/export/import.
- The user requested Scenario Forge for siege, field and naval custom scenarios with options for enemy strength, battlefield, faction, weather and victory conditions. Offline JSON export/import was used for sharing; online multiplayer/server sharing was not implemented.
- Save schema was upgraded to v6 in the later build; legacy saves are migrated where possible and backup data is kept in browser storage.
- User was given a major update with 41/41 reported built-in checks plus broad browser smoke tests on missions, Atlas tabs, Scenario Forge, save migration, AI betrayal, damage/repair, seasonal Council behavior and mobile overflow. This was a prior report for the Crowns & Alliances milestone, not a claim that the current latest file has been human-playtested end-to-end.

### 10.5 Menu and map feedback

- User requested Exit Game under Kingdom Atlas → Controls; Exit or Escape should return to the main page.
- Main page should offer Resume Game when a campaign exists and New Game → Start New Game on a separate page.
- Previous map updates were called out by the user as not visibly changing the map; do not treat a preview image alone as a completed in-game map change.
- User later said the pirate levels were flat green/blue, wanted ocean and land, more realistic and larger maps, more kingdoms than only Iron Dominion, and clickable trade/resource/other icons.
- The current file includes a larger multi-faction Atlas and marker action logic. The current map remains illustrated/procedural, so visual realism can still be improved.

### 10.6 Audio feedback

- User reported that music and sound effects were silent even when enabled.
- The current latest game has Web Audio generated music/SFX, explicit audio-resume logic on interaction and Settings preview buttons. The sound is procedural, not a library of external audio files.
- Actual device/browser speaker testing remains important because browser autoplay policies and mute state can differ from a sandboxed browser test.

### 10.7 Online files / external assets

- User asked whether online files could be loaded into the game (e.g. online hosted images/sounds/maps) and whether the game could be changed to support that.
- This feature remains **not implemented** in the latest handoff HTML. Treat it as an open feature request, not as an existing capability.

## 11. Known gaps, cautions and open work

### 11.1 Must preserve

- All 50 missions and their current chapter order.
- All six rival profiles (five military factions plus Free Merchants).
- Five defensive weapons at the opening mission.
- Main-menu Resume / New Game / Start New Game and Escape-to-menu behavior.
- Atlas route/site/territory click behaviour and resource transactions.
- Manual-only Council behavior.
- Shared treasury, diplomacy, war, commander, research, seasonal, damage/repair and Chronicle systems.
- Save compatibility and current storage key.
- Scenario Forge isolation from campaign completion/rewards.

### 11.2 Needs more work / testing

1. **Map realism and scale:** Current Atlas is much larger and displays the six faction identities, but the visual language remains stylized SVG. The user has asked for more realistic and big maps. Consider more convincing coastlines, elevation, terrain layers, biome variation, scale-aware details, labels and improved zoom detail. Retain readable markers and responsive layout.
2. **Naval land/ocean distinction:** Current naval scene is procedural, with ocean, islands, shoals/reefs, ships and weather marks. Improve water depth, wave animation, foam, surf, sandy beaches, rocks, vegetation and elevation. Make geography affect navigation and combat.
3. **Icon interaction regressions:** Re-test every map marker on both desktop and mobile. Check route details and convoy funding, settlement actions, work crews, ruins, garrisons and diplomacy links. Confirm disabled states are sensible and resources update correctly.
4. **Audio on real devices:** Test with actual browser speakers/headphones. Distinguish the “enabled” preference from actual AudioContext state. Browser autoplay requires a gesture. Current procedural music is not the final high-quality soundtrack.
5. **Full campaign difficulty:** Human-playtest all 50 missions. Focus particularly on mission 17 pathfinding, mission 21 workshop usability, mission 27 town goal / road/guard logic, mission 33 caravan challenge, mission 35 naval controls/auto-fire/wind, and boss difficulty ramp.
6. **Online asset loading:** Design and implement URL-based online assets only if desired. Provide CORS handling, broken-URL fallback, loading indicators, offline fallbacks, user-controlled manifest and clear licensing / attribution fields.
7. **Online services:** Cloud saves, user accounts, multiplayer and server-based Scenario Forge sharing remain unimplemented. Current Scenario Forge sharing is offline JSON export/import.
8. **Save migration across origins:** Test export/import when moving to a hosted domain. Browser localStorage is origin-bound; the HTML handoff does not include the user's live campaign save.
9. **Map icon / visual language consistency:** Keep faction aliases consistent across Atlas, diplomacy, tutorial and battlefield. The tutorial may call Greywolf Clans “Greywolf Raiders”, Raven League “Raven Confederacy”, and Obsidian Empire “Obsidian Host”.

### 11.3 Not yet demonstrated

- A complete 50-mission human playthrough in one sitting.
- Testing on a range of physical mobile devices.
- Real hosted-origin save persistence and migration.
- Multi-user / networked game behavior.
- Full commercial / production readiness or zero bugs.

## 12. Verification performed for this handoff

This packaging pass verified:

- The exact latest HTML file exists and was copied without editing.
- Four inline JavaScript blocks were extracted and each passed `node --check`.
- Static source checks confirmed the campaign chapter anchors, six faction profiles, menu-flow functions, audio engine functions and Scenario Forge references are present.
- The current file hash is recorded at the top of this document and in the package manifest.

This packaging pass did **not** claim a fresh human playthrough, real speaker test or full production-host test. Prior chat messages reported 16/16 targeted checks for the recent map/audio milestone and 41/41 structural checks for the earlier Crowns & Alliances milestone; those are historical reports and were not fully rerun in this handoff session.

## 13. Guidance for Astra 6.3

Treat the supplied HTML as the current source of truth and this Markdown as the product / design handoff. Before editing:

1. Read the entire spec and inspect the HTML structure; do not discard working game modes to simplify the code.
2. Make a working copy and preserve the supplied original unchanged.
3. Preserve the `castleforge_everlasting_v1` localStorage key and version-6 save migration compatibility unless an explicit migration plan is delivered.
4. Preserve the `window.Kingdom` API and `window.CastleforgeScenario` integration contract while refactoring.
5. Re-run JavaScript syntax checks after every update; then run browser checks for all mission groups, menu transitions, Atlas tabs, map-marker actions, Scenario Forge, save import/export and audio unlocking.
6. Test with an old save and a new save. Export a backup before storage-schema changes.
7. Do not claim a map or audio improvement based only on a generated preview; verify that the actual in-game renderer uses the improvement.
8. Separate **implemented**, **partially implemented**, **requested but not implemented**, and **not yet tested** items in progress reports.
9. Preserve procedural runtime visuals unless replacing them deliberately with documented, licensed, accessible assets. The artwork ZIP contains reference PNGs, not the original source layers for the Canvas/SVG art.

## Appendix A — Visual-reference inventory

The original handoff lists ten historical references. The local contact sheet shows 10 and 06 in the top row, then 02 and 05 below. The game draws the scenes inside the HTML. Treat the images as composition references and verify counts, controls and rules against the game.

| File in artwork ZIP | Dimensions | Description |
|---|---:|---|
| `01_Atlas_Overview_Earlier.png` | 1120 × 960 | Earlier kingdom atlas preview; historical development reference. |
| `02_Castle_Building_View.png` | 1440 × 1056 | Castle construction screen preview. |
| `03_World_Map_Overview.png` | 1440 × 1056 | Full world-map/atlas preview from the map redesign iterations. |
| `04_World_Map_Illustration.png` | 1084 × 660 | Wide standalone map preview/reference. |
| `05_Naval_Level_Screen.png` | 1440 × 1056 | Full naval mission screen preview. |
| `06_Naval_Battlefield_Canvas.png` | 1086 × 675 | Naval battlefield canvas preview with ocean, islands and ships. |
| `07_Atlas_Mobile_Viewport.png` | 390 × 978 | Mobile-sized Atlas screenshot. |
| `08_Castleforge_Current_Build_Screen.png` | 1400 × 1056 | In-game construction screen capture from the current development workspace. |
| `09_Naval_Canvas_Alternate_Capture.png` | 1086 × 675 | Alternate naval canvas capture at a different image size. |
| `10_Atlas_Desktop_Viewport.png` | 1440 × 1056 | Desktop-sized Atlas screenshot; most useful visual reference for the larger six-faction map. |


## Appendix B — File integrity

- HTML bytes: `373616`
- HTML SHA-256: `ed0169f30a8f9656c34f7554eea3f9e8bf043a26b6d5d7d806fabd0277eee36c`
- Original artwork inventory: `10` unique files. Local artwork: one contact sheet.
- Save key: `castleforge_everlasting_v1`
- Save schema marker: `6`

## Appendix C — Local source notes

Read-only inspection on 13 December 2026. References use the HTML hash in Appendix B. Mission numbers here start at 1. Internal indices start at 0. Several functions have multiple declarations, so trace the definition used by each caller before changing a rule. These observations describe code paths. Device and playtest results remain open.

| Area | What the local source says | What to verify in play |
|---|---|---|
| Turn accounting | The later `record` at line 1227 calls `processWorldTurn` on campaign wins, losses and replay wins. Only the first clear grants the completion bundle. Scenarios return early after history and scenario bookkeeping. | Compare the turn, treasury, XP, damage and history before and after each case. Replay income can come from the world turn. |
| Keep condition | A siege win below 70% adds one regional damage step and attempts to damage an eligible settlement. At 90% or higher the Unbroken Keep flag is set. The result rounds health up, while rules compare the raw value. | Test 69.9%, 70%, 89.9% and 90%. A rounded display can hide why damage occurred. |
| Results | Both campaign finish handlers (1510 and 1553) schedule the next eligible mission after four seconds. The second sets `ended=ok`. | Check an open Atlas, Escape, retry and a failed mission followed by Start. Watch for stale timers or a second outcome on the same attempt. |
| Town | `roadNear` includes diagonal neighbors and checks no continuous network. `townStats` exempts roads, walls, guards and watchtowers. `townMonth` requires three consecutive qualifying checks. | Confirm the counter resets after a failed month. Check the reason shown for each inactive building. |
| Caravan | In mission 33 the third wagon starts at x=34 and finishes at 950 at 19 units/s. Without stops that takes about 48.2 seconds. Raider 18 is scheduled no earlier than 2 + 17 × 3.72 = 65.24 seconds. Arrival checks surviving wagons, independent of pending spawns. | Record how many threats actually reach the convoy. Simply raising the scheduled count can leave difficulty unchanged. |
| Pirate Cove | `initVoyage` sets tier 1 and 3 + tier enemies in campaign mission 35. Contact sheet panel 05 shows three. Scenario Forge can override the count. | Compare briefing, live counter and victory against four campaign enemies. |
| Sea hazards | `voyageTick` checks two fixed damage circles from tier 2 onward. `drawNavalCoast` draws variant-dependent shoals elsewhere. `navalLandAt` checks land polygons. | Overlay the three geometries in a future test build. Check every navigable edge for invisible damage. |
| Ship feedback | `navalFire` checks the nearest enemy before testing the angle. The manual message uses a side score above .55 while the full volley requires above .72 and sufficient ammunition. | At .60 with ample ammunition, check the actual count and message. Also try a second, eligible target while the closest is outside the automatic arc. |
| Audio | The later `sound` at line 1328 throttles all effects together for 42 ms. `ensureAudio` can return false and `playMusicBeat` cycles through 16 steps. | Test a result cue immediately after another effect. Check preferences, context state and audible output separately. |

