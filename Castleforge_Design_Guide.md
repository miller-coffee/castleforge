# Castleforge | Kira’s game design and playtest guide

**Design draft · 13 December 2026**  
[Current rules and history](Castleforge_Astra_6_3_Game_Specification_and_Chat_History.md) · [Source findings](Castleforge_Astra_6_3_Game_Specification_and_Chat_History.md#appendix-c--local-source-notes) · [Art references](Castleforge_Artwork_Contact_Sheet.jpg)

**What should Kira remember after closing the game?** “We barely saved Greenwood. I spent our last stone fixing the walls, so I had to make a deal with the Merchants. Now their flags are in my harbor.”

Build toward moments like that. Give the player a decision, show it happening, then let them find the consequences in a place they recognize. Everything below is proposed design unless identified as an existing rule. Timing and balance numbers are starting points for playtests.

## 1. First playable milestone — The bells of Greenwood

Take one complete journey from the title screen through Mission 1 to the next briefing. Get the art, controls, audio and kingdom consequences working together here before expanding across all 50 missions.

| Moment | What the player does | What the game shows and sounds like |
|---|---|---|
| Arrive | Resume or start a kingdom. Skip or open the existing manual. | The chosen banner unfurls above the keep. A four-note phrase plays on the first permitted interaction if music is enabled. |
| Read the land | Locate the keep and the first approach. | Frame both in the opening camera. Grass bends along a worn track. A distant pennant marks the approach. The objective reads “Survive 3 waves. Keep at least 25% health.” |
| Make a mark | Drag a wall, undo it, or choose Starter Fort. | Show the footprint, valid piece count and remaining inventory before release. One drag makes one undo step. Give each material its own impact sound. |
| Experiment | Run Stress Test, inspect one weak point and change the design. | Highlight the unstable piece and its supporting neighbor. Give a reason and a remedy. “This span has no support. Add a post below it.” Keep the original layout available after testing. |
| Commit | Start the siege and decide when to pause or change speed. | Use the actual wave schedule for an edge marker and a short horn. Between waves, briefly outline where the previous breach occurred. Keep the next approach visible while paused. |
| Understand the outcome | Inspect the result, try again or continue. | A bell rings over the surviving keep. For defeat, let the dust settle around the first breach. Show one measured cause, one useful change and the kingdom impact. |
| Return to the world | Choose **View Greenwood** or **Next mission**. | Follow the same banner to Greenwood on the Atlas. Mark the affected site, if any. Council stays closed. On return, restore the result and its choices. |

**Pacing proposal.** Keep the existing four-second advance for ordinary wins. Pause it on result interaction, keyboard focus, an open overlay or a hidden tab. Hold the first result with persistent damage until acknowledged. Offer **Wait for me** in Settings. Cancel pending transitions on retry or exit. Opening a result twice must never settle the battle twice.

**First test.** Give a new player the mouse or touch screen without coaching. Within 60 seconds of entering build mode, can they point to the objective, place something deliberately and undo it? After the battle, ask “What would you change?” Record their answer before offering help.

## 2. Make the kingdom remember

### A worked result

Use a test campaign with an owned Greenwood, undamaged fortifications, an eligible undamaged settlement and no other changes during the turn. Win Mission 1 with 64% keep health. These figures use the current rules.

> **Greenwood held · 64% keep health**  
> You needed 25% to win. Finishing below 70% damaged the fortifications.  
> **First victory** +25 gold · +18 supplies · +2 knowledge · +10 renown · +3 trust before caps  
> **Greenwood defenses** 0 → 1 damage · Repair for 55 gold and 23 stone  
> **Local settlement** 0 → 1 damage · Rebuild for 40 gold, 24 timber and 18 stone

Replace “Local settlement” with the actual affected name. Omit that row when no settlement changed. Show commander XP, population and world-turn income/upkeep in an expandable ledger that reconciles to the final treasury. Show one decimal near a threshold when rounding would imply a different result.

* **Repair now** previews the balance after spending and restores one step. Return to the same map position. Show the recovered yield on the settlement card.
* **Wait** leaves scaffolding, a split shield and the repair price on the map. If short on stone, show the exact shortage and link to an accessible source. If the territory belongs to someone else, explain ownership.
* **Replay** distinguishes repeatable turn effects from one-time rewards. Scenario Forge results use their own summary and never offer campaign repairs.

### Diplomacy the player can read

Give every ruler a goal, a recent memory with its turn number and an available action with its price and duration. Use the existing relationship, treaty and war state. Explain the reason for refusal. Show a warning when an old alliance becomes vulnerable, without promising a betrayal. Keep both player and rival war declarations.

| Faction and map symbol | Example request or reaction to prototype | Musical signature |
|---|---|---|
| Crimson Legion · stepped crown | Offers a short truce if its border claim is recognized. Highlight the disputed region before acceptance. | Two clipped brass notes |
| Greywolf Clans · wolf track | Recalls whether the player answered a call for aid when asked to renew an alliance. | Low drum and rising whistle |
| Iron Dominion · squared arch | Offers discounted stone in exchange for a fixed timber delivery. Show the net cost. | Ringing metal over low strings |
| Raven League · split feather | Wants a port kept open. Show which lane a new war would interrupt. | Two answering reed phrases |
| Obsidian Empire · faceted peak | Demands tribute with a visible deadline. Show the threatened holding. | Low bowed fifth |
| Free Merchants · striped sail | Offers a convoy contract. A funded route gains a moving merchant sail until turnover. | Three plucked notes |

**First contract to prototype.** Reuse the existing 25-gold convoy transaction. Display +12 supplies, +10 food and +1 trust subject to caps. On success, stamp the route with the current turn, play the Merchant phrase and add a dated receipt. A second activation that turn opens the receipt without charging. Keep the sail cosmetic so it never pays out twice. Defer new treaty rules until this flow works.

## 3. Give each chapter a signature decision

Keep the [50-mission order and named objectives](Castleforge_Astra_6_3_Game_Specification_and_Chat_History.md#4-campaign-specification--50-missions). Teach one idea in a forgiving setting, combine it with a second constraint, then ask the player to demonstrate mastery.

| Chapter | Decision to emphasize | What to show on a retry |
|---|---|---|
| 1–14 · Castles | Spend scarce pieces protecting a broad area or reinforce the most exposed section. Keep all five opening defenses available. | First failure location, missing support or depleted stock, and a reusable blueprint preview with invalid pieces marked. |
| 15–20 · Field | Commit squads to the flag or keep some near home. | Last reachable point, route around friendly walls and any interruption to capture progress. |
| 21–24 · Workshop | Trade weight for stability. Test one change at a time. | Preserve the assembly and camera. Mark disconnected parts, uneven support or the first missed checkpoint. |
| 25–29 · Town | Spend food on trade now or protect the stable-month streak. | Show the failed month and exact deficit. Separate local stores from the royal treasury. |
| 30–34 · Caravan | Halt to regroup or push through with escorts spread out. | A route strip marks each wagon’s health at the last bend and where protection broke down. |
| 35–44 · Sea | Choose a safe course or take a shorter passage against the wind. | Draw the last course with reef contact, wind direction and the point a ship was lost. |
| 45–50 · Five Banners | Recognize each champion’s signal and decide which objective needs attention first. | Name the missed signal and replay its icon and sound on demand. |

### Three encounters to tune before increasing difficulty

**27 · Trade and Timber.** Preview the effect of each 40-food trade on the reserve. At population 290, the existing end-of-month food check needs 203. With 230 food, a trade leaves 190 before monthly changes. Show “13 below today’s reserve” and allow the choice. List population, housing, water, food, 75 happiness, market, two foresters, quarry and two trades beside the 0/3 streak. Highlight the first unmet condition. A single adjacent road, including a diagonal, counts. Show guard protection separately from road access.

**33 · The Long Trade Route.** Replace the fixed spawn timer in this encounter with three one-time events at 15%, 45% and 72% of the lead wagon’s trip. Start with groups of 2, 3 and 3 drawn from the current raiders. The first approaches from ahead, the second threatens the rear, the third splits. Show dust and a direction marker three seconds before each arrival. Halting holds progress, while an announced encounter continues. Never spawn on a wagon. Keep all three wagons required and end on delivery. Tune time to intercept before adding enemies.

Run ten hands-off and ten actively commanded attempts from identical starting saves. Aim for at most one hands-off win and at least seven informed wins. If the simulation repeats exactly, treat identical runs as one result and vary commander or campaign strength in matched pairs. Keep an achievable path for a campaign without upgrades.

**35–37 · Pirate Cove to Reef Passage.** Teach sailing and selection in calm water first. Let the player plot a course while paused. Show the selected ship’s heading, wind arrow, destination and a dotted path. In 36 introduce a clearly marked hazard with a safe bypass. In 37 offer two visible channels with different travel times. Use one geometry definition for the danger boundary, course preview, contact cue and damage check. Keep harmless shallows visibly distinct. Never place a hazard inside land.

Use a single eligibility calculation for automatic actions, manual feedback and the highlighted target. Check every candidate before choosing the nearest eligible one. State why an action is unavailable. Keep auto-fire visible on the playfield and synchronize the button, keyboard toggle and manual. At zero ammunition with enemies remaining, offer a clear way to restart.

### Finale

Give 45–49 one distinctive, repeatable event each. Crimson contests a second objective, Greywolf changes approach, Iron closes a passage temporarily, Raven swaps the active banner and Obsidian threatens the home objective on a countdown. Preview the event on the map before it takes effect. Give each a visible end condition. In 50 keep all five champions present, with at most two special events active at once. Finish with a skippable illuminated Chronicle page drawn from real campaign records, including the player’s crest, a surviving alliance if available and a rebuilt holding if recorded. Fall back to completed regions when older saves lack detailed history.

## 4. Art direction — a painted atlas that comes alive

![Four historical views of the Atlas, ocean, Greenwood and Pirate Cove](Castleforge_Artwork_Contact_Sheet.jpg)

Keep the dark green interface, warm metal trim and illustrated geography. Use ink outlines for information, painted surfaces for places and moving light for events. Carry the same crest, roof shapes and coastline landmarks between scales.

| Reference | What to change in the live renderer | Review test |
|---|---|---|
| Upper left · Atlas | Break up the rounded coasts with river mouths, headlands and sheltered ports. Run rivers downhill from ridges. Give each capital a distinct skyline and the symbol from §2. Keep faction borders separate from selection outlines. | At fit-to-screen, identify six powers and the player’s home. Zoom to a port and open the adjoining lane without moving the map. |
| Lower left · Greenwood | The keep is tiny against a uniform grid. Start closer. Add orchard rows, cart tracks, field edges and distant moving cloud shadows. Fade the grid outside the working area. Keep scenery clear of buildable cells. | From the opening view, find the keep and a legal tile immediately. Rotate through every view without scenery hiding selection. |
| Upper right · Sea | Replace evenly scattered white marks with long swell bands, short wind ripples and foam that follows the shore. Use cliff shadows, a narrow wet beach and irregular tree clusters to give islands height. Wakes curve behind turning ships and fade after stopping. | A still frame must distinguish land, safe water, harmful reef and a selected vessel without reading labels. |
| Lower right · Pirate Cove | Fit the battlefield into the space left by the controls. Collapse secondary details before shrinking the fleet. Put ship identity, repair availability and the current order together. | At 1366 × 768, see the full playable area and primary commands. At 390 × 844, select either ship and set a destination without scrolling the page. |

**Surface language.** Use pale chipped blocks for limestone, dark speckle and wider joints for granite, long grain and end rings for oak, triangular gaps for trusses and bright edge wear for iron. At distant zoom, simplify to silhouette and value. At close zoom, add joints and damage. Use fixed texture seeds so stone patterns stay attached to the same block while rotating.

**Color and motion.** Start with pine #182C29, parchment #F2E5C4, brass #D9AC64, deep ocean #153B55 and shallow water #388B91. Pair selection with a double outline, invalid placement with a cross and hazard with broken hatching. Reserve the brightest highlight for the current action. Detach cosmetic effects from simulation time. Reduced motion removes shake, sweeping camera moves and drifting overlays while keeping static warnings and progress.

**Atlas scale.** At overview show capitals, major landforms and urgent events. At regional scale show sites and routes. Up close show production, damage and actions. Switching a filter keeps location, zoom and selection. Offer a keyboard-accessible list for dense clusters. Give touch controls a 44 × 44 CSS pixel target and keep labels inside the viewport.

## 5. Sound direction — one kingdom, many arrangements

Write an original four-note home theme, D–A–B♭–F, with a long first note, two short notes and a held finish. Try 6/8 at 72 dotted-quarter beats per minute. In the menu, let a plucked string answer a soft flute. In Greenwood, leave space for birds, wood and the bell. At sea, stretch the phrase over two bars with creaking rope and rolling water. On the final Chronicle page, let the full ensemble finish the phrase on D.

**Music rules.** Build a quiet foundation, a melody and a percussion layer on the same clock. Bring percussion in on the next bar when danger begins. Remove it after six calm seconds. Pause softens the mix and stops repeated action sounds. A result ends combat music once. Returning to the Atlas resumes its theme without starting a second loop. Keep music tempo independent of battle speed.

| Event | Proposed sound | Visual equivalent and repetition rule |
|---|---|---|
| Valid placement | Oak knock, gritty stone tap or short iron ring | Small settling motion. First and last piece of a drag plus at most four taps per second. |
| Invalid placement | Soft muted knock | Cross and a specific reason. Repeat only when the reason changes or the player tries again. |
| Structural strain | Low creak rising to a dry snap | Stress lines on the affected span. Combine nearby failures into one sound with a debris tail. |
| Wave or ambush | Short horn from the approach direction | Edge pennant with countdown. One cue per event. Keep audible in mono. |
| Town month | Page turn, then a bell on the third stable month | Advance the three marks. On a reset, underline the failed requirement. |
| Dangerous water | Rope tension, then hull scrape on contact | Hatched boundary and contact flash. Play on entry, with a two-second cooldown. |
| Deal or repair | Coin slide and wax stamp, or two carpenter taps | Exact receipt or scaffold change. Trigger only after a successful transaction. |
| Win or loss | Home phrase resolves, or a lone low bell decays | Result title and measured cause. Play once per attempt, even after a burst of effects. |

**Mix proposal.** Give warnings and results priority over repeated effects and ambience. Replace the shared 42 ms suppression window with per-event limits. Start with 12 simultaneous effect voices, reserving two for priority cues. Lower music by 4 dB during a warning and recover over 600 ms. Vary ordinary impact pitch by up to 4%. Keep recognition cues consistent. Preserve independent music and effects settings and an offline synthesized fallback.

**When the game is silent.** Settings should distinguish Off, Volume zero, Tap to enable, Running and Unavailable. On a user gesture, resume audio and refresh status from the actual context. If blocked, offer **Enable audio**. If running but inaudible, point to tab mute and device output. Provide separate short effects and music previews with visible activity indicators. A meter only confirms a signal inside the game. Verify output by listening. No warning or objective should require hearing.

## 6. Build order and evidence

1. **Greenwood and the Atlas.** Complete §1, one convoy receipt, repair feedback and sound diagnostics. Keep the current offline game, save key, version 6 compatibility, kingdom API and scenario boundaries.
2. **Movement and feedback.** Test missions 17, 21, 27 and 33, then 35–37 with the new coast and audio. Fix unclear outcomes before changing difficulty.
3. **Campaign variety.** Expand faction requests, chapter variations, music arrangements and the finale. Run every mission in sequence with a real campaign and separately check replay entry. Keep online assets optional and outside the first milestone.

### Playtest sheet

All checks are **unrun**. For each attempt record build hash, device/browser, viewport, input, save state, mission, commander, player actions, elapsed time, outcome, unexpected behavior and a capture or short observation. Keep first-time players separate from practiced players.

| Check | Passing evidence |
|---|---|
| First session and resume | Skip and reopen the tutorial. Save, exit with Escape, resume and verify the same kingdom. Cancel New Game without losing progress. |
| Outcome accounting | Compare first win, replay, defeat and custom scenario from copies of one save. Verify one settlement of each result, correct turns and no campaign reward, damage or turn change from a scenario. |
| Atlas and diplomacy | Activate sites, routes, territories and war markers by touch, mouse and keyboard. Verify denied actions explain why and repeated clicks cannot double-spend. Verify Council waits for manual opening. |
| 17 and 21 | Send a group past a friendly wall from both directions. No squad oscillates indefinitely. In the workshop, test, zoom, steer, reset and edit the same machine on a widescreen display. |
| 27 and 33 | Record two good months, one failure and three good months. Confirm victory only on the final month. Compare matched convoy runs using §3. |
| 35–44 | Compare objectives with actual counts. Test every coast variant, blocked destinations, wind, selection after a loss, repair, auto toggle, last enemy and last friendly ship lost together. Require a surviving friendly ship for victory. |
| 45–50 | Identify each special event from visuals alone. Finish 50, review the Chronicle and resume without an attempted Mission 51. |
| Sound | Try a fresh tab, saved mute, zero volume, blocked start, background/return and ten restarts. Listen on speakers and headphones. Verify no doubled music, missing priority cues or lingering loops. |
| Performance and accessibility | Record a busy 60-second siege and storm at normal and fast speed. Target 60 fps on the test desktop and 30 on the test phone. Reduce particles first. Repeat muted, in grayscale, with reduced motion and using keyboard navigation. |

**Kira’s review.** After the first session, ask “Which moment would you show a friend?”, “Where did you feel stuck?” and “What do you want to do in your kingdom tomorrow?” Save the wording of her answers alongside the playtest notes. Let those answers guide the second pass.
