# Chronicle II · Release verification
29 December 2026 UTC · Rules build 548ffb2b63723b735bc3

## 1. Infrastructure and isolation

- Confirmed the personal account and existing deployment before writing. Reused the dedicated Chronicle II archive Worker and GitHub App. Added a new play database, separate from the existing configuration store, test database and original Chronicle.
- Reviewed the three previous source revisions before changing the game repository to public at the owner’s request. The private save archive remains separate. The Worker verifies the configured identity and repository, requires a signed request and checks the exact published origin.
- The generator was briefly listed by Perchance on first creation. It was changed to **unlisted** as soon as the listing menu became available. The saved editor continued to show unlisted after the final update. Listing controls discoverability. Anyone with the address can read the generator and start local play.
- The final release has CONFIG, PLAY, ORIGIN and WRAP bindings. The temporary test origin and its approved device were removed. The QA tier never appears in the live list. No original Chronicle record was modified. The earlier QA-only integration reports are historical records.

## 2. World and history

- Deterministic scenarios exercise quiet time, water at 24, 25 and 60 seconds, an ink contact, obstruction without catch-up, a panel that fails clearance, and three unique scroll creations including a retried command.
- Distinct evidence reaches a direct observer, a warder and a clerk. A disguised speaker does not expose the original name through their label or portrait ID. The watchmaker’s reservation survives 100 unrelated actions. Delayed delivery, an unsigned lodging inquiry and two dated photographs are covered.
- The market route goes through the corridor, escort, records desk and gate. Tests earn a reference, pay for lodging, let it expire, and compare a normal currency reform against a changed timeline. Travel to Munich and Augsburg, generation changes and a 100-plus-turn regional branch are covered.
- The engine replayed 1,000 turns and branched at turn 500. All 72 card records have a source, credited WebP and individual card. Fourteen are dated to 1923. The later-year filter returned two for 1990.

## 3. Narration and local continuity

- A live Perchance test generated an in-character reply to an offer of water, with narration and a separate named speaker. The player’s own sentence stayed separate. A no-time question about the scroll count returned three. Stop retained the input and ignored the late generation.
- Found and corrected a missing event collection in out-of-character requests. Added current readings and a direct answer for measured quantities. The published game reported an empty 250 mL cup without accepting a turn. Tested the direct Perchance image plugin, obtained a labeled 512 × 512 reconstruction and returned to the photograph.
- A 320 × 616 browser frame ran the two-turn clone test. The 250 mL meter and 350 mL spill were visible. A fork survived a reload alongside its parent. Edge downloaded the JSON. Its extension could not populate the file chooser, so the exact downloaded bytes went through the same restoreFile implementation in Node. The verified result had two turns, 250 mL inside, 350 mL outside and three scrolls.
- A separate 1,000-turn file round trip replayed into a fresh ID. A changed payload failed validation. The release uses an edition check and replay. It does not silently import a legacy Chronicle I or prototype database.

## 4. Hosted play and GitHub recovery

- A temporary signed QA device was denied before pairing. Ten test turns confirmed in D1, including a fixed source, an explicitly created companion and a day jump. A lost-response lookup and exact retry returned the original receipt. Changed input under the same ID and a stale writer were refused.
- Early simultaneous archive jobs encountered non-fast-forward errors. Retries recovered them. The release serializes writers with a database lease. During a rolling deployment a check caught mixed scene wording. The client and service now compare a rules stamp and a digest of each proposed event. An outdated client was refused with HTTP 426 in the final trial.
- Final trial revisions 0, 2, 3, 5, 6 and 10 were read back from their exact GitHub commits. All six matched the corresponding local replays. Each took one attempt. A recovered revision 2 was stored as an independent timeline, and the source was still at 10. Source revision 2 had 240 mL and three scrolls. Revision 3 had 240 mL and two scrolls.
- Each GitHub recovery point has one manifest plus one or more compressed JSON parts. They include the full playable text, action IDs, state, relationships and lineage. A SHA-256 digest protects each part. An independent current pointer advances only to a newer revision. A 15-minute schedule retries unfinished work.
- Edge paired to the actual published game. Its opening timeline was confirmed in D1, resumed after reload, was archived automatically and then verified via the published Recovery preview. The player’s opening was left at turn zero. No QA branch was copied into the live archive.

## 5. Release and limits

**17 automated tests passed** in the Node release suite. Run from game/engine with Node 24 or later.

~~~sh
node build.cjs
node --test engine.test.mjs release.test.mjs recovery.test.mjs
~~~

An Edge viewport override scaled the outer site and game iframe differently, producing a clipped screenshot. The resizable Perchance editor was then used to make the actual game frame 390 CSS pixels wide. All six navigation controls, the composer, location and register fit. The standalone UI was checked at 390 × 844 and 320 × 616. A physical iPhone, its software keyboard and a second physical device were not tested.

The 36 scripted context probes use 12 situations three times. They check for private information and input retention. They do not constitute a blinded model comparison or a 100-turn live latency benchmark. Open-ended narration can still need correction. The generation prompts are guidance, not a proof of historical or social accuracy. Scroll capabilities, exceptional material behavior and major counterfactual consequences sometimes need player rulings. The fixed historical scenario focuses on the 1923 opening and the period through 1924. The register spans 1923–1990.

The hosted record limit is about 1.82 MB of compressed, Base64-encoded state per timeline. The replay guard accepts up to 20,000 events and the JSON importer accepts files up to 16 MB. The verified scale is 1,000 synthetic turns. A limit is not a tested capacity claim.

