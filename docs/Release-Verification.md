# Chronicle II · Release verification

## Living world and companion portraits · rules build 84e495f4f51c29009fca

The 66 automated checks cover the full engine, including ten new scenarios for prose, observation, errands, relationships, calendar ages, portraits, and older saves. A separate compatibility check replayed a timeline created by the previous 5e371d753d4a5128ce23 engine, then appended and replayed a turn under the new rules.

On a separate local story in the Perchance preview, a prose description of Mira produced a private draft, a confirmed birth and a 448 × 448 character portrait. The card marked her ageless at 28. A mixed heavy-water request and parenthetical question kept the measured volume and the OOC answer separate. A spoken station assignment, one-hour wait and spoken follow-up produced a report without a filing claim. The published game reopened the original cloud campaign at turn zero with all three scrolls.

A separate signed QA timeline tested the live Cloudflare and GitHub archive. Two distinct WebP fixtures exercised the 1923 and 1930 folders, first-portrait linkage, immutable retries, checkpoint restore and branch identity. A future date, an inconsistent visual study, duplicate aged image and extra sitting for an ageless character were rejected. The temporary QA device and origin were removed. The worker retains the quarter-hour retry schedule.

The image-generation test and the cloud storage test used separate timelines. The latter used test images. Facial consistency remains approximate and an earlier sitting can be retained.

## Powers and creation scrolls · rules build 5e371d753d4a5128ce23

**56 tests passed.** The browser update leaves the Worker and save rules unchanged.

- Tested all 254 catalog codes, category counts, aliases, separate dialogue and drafting, legacy draft recovery, partial replies, level boundaries, duplicate confirmation, replay and exhaustion.
- A local Perchance test used a live model to draft a level 80 archivist. The first response left the harm field blank. The revised conversation prompted for the missing detail, retained the earlier traits and accepted an explicit vulnerability. Discard kept the draft. Confirmation spent one scroll. The roster survived reload with companions at levels 80, 9999 and 0. The fourth attempt failed without a new turn.
- A fixed water source at 10 mL per second still predicted 25 seconds to fill the tin cup. Changing the substance updated the suggested properties. A 390-pixel standalone view fit the catalog and filtered 24 Life entries to a single result.
- The published game reopened the 1923 and 1926 photographs in the retrospective and returned to First night at turn zero with three scrolls.

## Portrait history · rules build 5e371d753d4a5128ce23

**51 tests passed.** The new coverage includes calendar boundaries through 1990, retirement, earlier branches, report dates, queue fallbacks, image alignment, and the original seed and appearance description.

- Perchance generated 1930 sittings for two existing fictional characters. The newspaper opened the 1923 and 1926 versions. Selecting 1930 on the doctor’s card moved his portrait from age 31 to 37.
- An isolated Worker test archived two different sample images for one character and verified both after checkpoint recovery. A duplicate preserved its original content. The Worker rejected a future year, an altered appearance descriptor and a copy of the debut image submitted for the later sitting.
- The image check compares composition. It cannot guarantee that AI portraits depict exactly the same face.

## Illustrated character cards · rules build ebbc09d7c6367afa6b66

**47 tests passed.** Four new tests cover identity across branches, article matching, local and cloud storage, and retries after connection failures.

- Perchance created three fictional biographies and 448 × 448 WebP portraits on a local test timeline. The published game reopened two of those portraits alongside the relevant stories in the 1930 retrospective. Selecting a portrait opened its matching card.
- In a separate hosted test the Worker wrote a sample WebP and biography to the GitHub test folder. It rejected a mismatched subject, retained the original card on duplicate submission and returned identical content after checkpoint recovery and branching. Temporary test access was removed.
- The production timeline remained at turn zero. No test characters were inserted into the player’s story.

## Decade editions · rules build 680c77facb2bbe695821

**43 tests passed** in the Node suite. From game/engine run `node build.cjs` and `node --test *.test.mjs`.

- A 1990 destination paused at all seven decade boundaries and reached the end of 1990 after continuation. A fork at 1950 reproduced its earlier editions. A pre-expansion save spanning multiple decades still replayed unchanged.
- A generated test character arrived on schedule. Supporting her proposal and opposing it in separate branches produced different reports, memories, influence and market prices. The tests also covered an ordinary action reaching midnight, a development created after an exchange, privacy, public demonstrations, anachronisms, duplicate names and mixed AI and local drafts.
- In the Perchance editor, two local stories produced different 1930 papers and outlooks. A multi-decade jump retained its original date. Following a new development led to an invented clerk whose profile offered support and opposition. The saved paper reopened with the same participants. A fictional first name matching a historical surname now links to the fictional participant.
- An isolated hosted timeline stopped at 1930. Cloudflare confirmed the edition, accepted an appeal, and handled a repeated save without duplicating the edition. A GitHub restore reproduced the exact forecast, participant data, newspaper and original 1990 destination. Temporary test access was removed.
- The unlisted release was reloaded in Edge. The new Wait and World controls appeared with the original 1923 cloud timeline still at turn zero. AI generations vary. The tests cover selected examples and deterministic replay, not the historical plausibility of every possible forecast.

## Automatic historical review · rules build 77b9055416c343423dd2

**34 tests passed**, including seven focused on review and recovery. Run `node build.cjs` followed by `node --test *.test.mjs` in game/engine.

- The reviewer reads confirmed in-world exchanges in order and cites numbered evidence. It rejects skipped rows, unsupported keys and stale source IDs. Pending reviews survive reloads. A timeline switch invalidates a late reply.
- Tests cover a slow first response, two additional exchanges, time-jump continuation, incomplete output, a failed save, identical retry, a later explicit ruling, rejected hypothetical claims, diary exclusion, private commitments and public consequences.
- The real Perchance model treated a hypothetical exchange as inconclusive. In a controlled alternate scene with an edited reply, it recognized a signed political resignation. A preview through 1990 then returned a different government. No World ruling was entered.
- In a separate QA timeline on the hosted service, another exchange arrived before the first review. Reopening recovered precisely one outstanding source. A duplicate receipt was idempotent. The 1990 world at revision 5 matched both the hosted copy and the replayed GitHub checkpoint. Temporary test access was removed.
- After publication the connected browser returned to the original opening on the same unlisted link. The production game showed cloud confirmation and an empty queue. These checks do not establish the accuracy of arbitrary model judgments.

## Historical expansion · rules build ad687aafc2d15195a40f

The simulation now covers the opening through 31 December 1990. See the [simulation guide](Historical-Simulation.md) for the rules and limits. The original release record below is retained for comparison.

- **27 tests** cover the original 17 checks and ten additional checks. The historical tests cover all 68 calendar years, 217 dated decisions including 29 possible alternate developments, 134 half-yearly initiatives, report delays, divergent governments, private responses, the effect of economic assistance, forks and compatibility. Run `node build.cjs` and `node --test engine.test.mjs release.test.mjs recovery.test.mjs history.test.mjs` from game/engine.
- A synthetic save from the previous build replayed unchanged. The historical control reached reunification and the December 1990 election. An early withdrawal changed the European war and kept the Pacific conflict in play. Closing the reform path after 1988 left Germany divided. An alternative 1960 travel agreement led to open-border negotiations in 1990.
- In a separate QA slot, the hosted service advanced a divergent game with outstanding correspondence to 31 December 1990. It returned an identical result from live storage and from a verified GitHub checkpoint at revision 3. The temporary test device and origin were removed.
- The Perchance preview returned 322 reports on the historical route. A separate local Edge branch with the withdrawal returned 245 reports, a different government and a searchable explanation. After publication the owner’s browser showed the new World controls and cloud confirmation at the unchanged opening.
- The simulation uses selected conditions and historical participants. An unprecedented intervention can still need an explicit ruling. The tests cover deterministic state and prompt content. They cannot guarantee the accuracy of generated dialogue.

## Original release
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

The 36 scripted context probes use 12 situations three times. They check for private information and input retention. They do not constitute a blinded model comparison or a 100-turn live latency benchmark. Open-ended narration can still need correction. The generation prompts are guidance, not a proof of historical or social accuracy. Scroll capabilities, exceptional material behavior and major counterfactual consequences sometimes need player rulings. The original 1924 cutoff was superseded by the historical expansion. The register spans 1923–1990.

The hosted record limit is about 1.82 MB of compressed, Base64-encoded state per timeline. The replay guard accepts up to 20,000 events and the JSON importer accepts files up to 16 MB. The verified scale is 1,000 synthetic turns. A limit is not a tested capacity claim.

