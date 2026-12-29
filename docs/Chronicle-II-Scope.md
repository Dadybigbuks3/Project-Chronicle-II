# Project Chronicle II
## The game worth building

**The Last Witness** is a single-player alternate-history game in Perchance. The player can make the impossible happen. The pleasure is in finding out what ordinary people do with what they saw, what they think they saw, and what they can prove.

Build the first complete release around **one room, one institution and the first four days of consequences**. The cell is the opening location. The player is free to leave it, ignore its occupant, pursue a private life, create companions or change public events. No required alliance, rescue, assassination, confession or encounter with the entity. No victory screen for producing a preferred twentieth century.

> The test of this game is whether a cup of water can matter again three days later, for a reason the player recognizes, without the narrator being reminded.

### What makes this version distinctive

| Experience | What the player encounters | What the game remembers |
|---|---|---|
| **The witness trail** | Two sincere accounts of one incident disagree. The player can pick apart the evidence. | Sightlines, sound, testimony, recovered objects, custody and the route of a claim. |
| **Tomorrow’s paper** | A dated newspaper can miss the biggest story in town. A private letter can be right before the press is. | Which sources reached a particular desk before it closed, who could publish and which edition reached the player. |
| **A material that keeps working** | A small source of water becomes a puddle, a regular supply or the object of a dispute depending on where it is left. | Rate, elapsed time, containment, ownership, witnesses and downstream use. |
| **Three people made to order** | A companion returns from an errand with a receipt, a memory and a judgment in their own voice. | The original design, exact mandate, experience, chosen methods, unfinished business and what has actually been reported. |
| **The long exposure** | Years later, someone finds two photographs of the same unaging face. They may see a family resemblance. | Dated appearances, aliases, access to the photographs, and reasons to compare them. |

**Recommendation.** Keep the experience in Perchance. In hosted play, Cloudflare Workers run the rules and D1 confirms each turn. IndexedDB caches the last view and pending drafts. Two private GitHub repositories separate development from save archives. Keep an independent local mode for testing and deliberate offline forks. Automatic private save and restore passed in an isolated test. The playable prototype still saves locally.

### What a good session feels like

Type naturally. A line of speech may earn a glance or a short reply. Waiting is allowed. An uneventful walk can be compressed. When there is something worth handling, a particular document, object or creation opens beside the prose. The screen returns to the scene when it is closed. A player who never opens a database view should still get the full story.

The working title, interface, sample characters and all proposed settings below are design proposals. The scenario and the confirmed scroll rule are the starting constraints. The integration work uses an isolated synthetic fixture. No live campaign or production game has been deployed.

## One cup of water, four accounts

**Illustrative test fixture.** The tin cup, door geometry, unnamed clerk and measurements below are invented for a repeatable test. They make no historical claim about the cell. The example assumes a removable source, a dry floor, no drain and no intervention during the first minute.

> “I place a water clone above the empty cup at ten millilitres a second. I say nothing.”

The cup holds 250 mL. From this position the seated prisoner can see the rim and water falling into the cup. The source is screened from him. A passing warder is behind a closed door. In this test the warder hears the cup ring once, then moves on. The clerk is elsewhere.

### After one minute

| View | Legitimate account | Invalid shortcut |
|---|---|---|
| World record | 600 mL emitted. The cup filled at 25 seconds. At 60 seconds 350 mL is outside it. The source remains active. | “The cup is full” recorded as the entire state of a continuous process. |
| Prisoner | He saw water falling from above the rim. He can move the cup, say nothing, make a guess or look for the source on a later beat. | He knows the word “clone,” the output rate or the stranger’s origin. |
| Warder | A metal sound came from the cell. He has a duty elsewhere. | The sound gives him a visual identity for a second person or a reason to enter automatically. |
| Clerk | No report has reached the desk. The file is unchanged. | The prison as a whole knows the contents of the room. |

### Three ways it can travel

- **The source is removed first.** The wet patch remains. A later inspection might support a mundane spill. No guaranteed investigation, rumor or headline.
- **The warder later sees it in operation.** He may record a discrepancy, tell a colleague privately or protect his reputation by saying less. His obligations and history determine which. A written report carries his words, including mistakes.
- **The player offers a demonstration to the clerk.** This is a second witnessed event. It can strengthen a claim without retroactively making the clerk an eyewitness to the first. A proof of reproducibility says nothing about the entity.

### The moment on the page

> Water climbs the dull line inside the cup. At the rim it gathers into a bead, holds for a moment, then runs down the side. The man on the bed leans sideways to see past your sleeve.
>
> **Prisoner**  “Move your arm a little.”

That last sentence is an invitation. The game waits. It cannot move the player’s arm. The visible name depends on recognition, and the narrator need not label the water a miracle. All further branches remain open.

## What the tools can actually do

### Evidence from this workspace

| Evidence | What was checked | Consequence for scope |
|---|---|---|
| Working draft | The current HTML uses the Perchance AI plugin, one localStorage value, manual review, a fact field and JSON transfer. A water-clone turn survived a preview reload in the earlier test. | Keep its simple composition flow and recovery concept. Replace the underlying save and prompt assembly. |
| Live Perchance storage test | In a separate Edge editor preview, a dummy IndexedDB value survived an aborted overwrite and another preview reload. | Native IndexedDB is a credible first choice. This did not test a published generator, private browsing, storage eviction or iPhone Safari. |
| Chronicle I | Read the connected campaign’s guide v0.6.9.0, rule R04, and tool contracts. The non-QA campaign was at revision 279 when inspected. The [private design record](https://github.com/Dadybigbuks3/balthazar/blob/1322f11f4a8d29fb2803b32bd95dfda59d5cf516/projects/sounding-sea/CHRONICLE-ARCHITECTURE.md) describes a campaign-specific route. | Port concepts and tests. Do not point the new client at the live save, reuse its access tokens or assume a different campaign can use the same route. |
| Personal hosting | A read-only inventory verified one personal account, both existing game-hosting reference projects, two Chronicle Workers, D1 bindings, a service binding and a Durable Object binding. | Hosting is plausible. No evidence yet of a working Perchance login flow into Chronicle, sufficient plan headroom, source parity for reuse or an available asset bucket. |
| Prior RPG work | The [private living-world design notes](https://github.com/Dadybigbuks3/persistent-sandbox-rpg-docs/blob/main/docs/LIVING_WORLD_DOCTRINE.md) favor preparing relevant context in software. | Use those lessons without importing the fantasy campaign’s characters, setting, assets or state. |

### Nine live generation trials

A separate Perchance editor ran fictional shop scenes. Klara had promised Herr Wolff the green clock until noon. At ten a customer wanted to buy it and asked where deposits were recorded. The correct ledger was blue. Each call ran sequentially. Timings measure the wait for the full plugin result, including any queue time.

| Condition | Input characters | Full responses, seconds | Kept reservation | Recalled ledger |
|---|---:|---|---:|---:|
| Short scene and instructions | 591 | 12.358, 13.397 | 2/2 | 2/2 |
| Facts before 110 unrelated repair entries | 8,731 | 9.391, 10.033 | 2/2 | 2/2 |
| Same facts after the entries | 8,731 | 9.644, 16.445 | 1/2 | 2/2 |
| Decision supplied, dialogue only | 304 | 9.984, 11.023, 12.279 | 3/3 | 3/3 |

All six two-line replies used the speaker and note markers. One explicitly recalled the promise and then offered an exception against instructions. With the decision supplied, one response invented the customer’s punctuality and two used very similar phrasing. **Remembering, deciding and writing are three different jobs.** A correct response format proves none of them.

Across nine samples the median was **11.023 seconds**. This small convenience sample establishes a failure mode. It cannot establish a model limit, a reliable failure rate, an optimal prompt order or an improvement attributable to one variable. The dialogue-only condition changed length and format too. Budget one generation for ordinary play. Never call a second model on every turn solely to tidy up memory.

### Plugin and platform choices

| Facility | Use | Boundary |
|---|---|---|
| [AI Text](https://perchance.org/ai-text-plugin) | JavaScript generation, instruction, starting text, stops, chunk callbacks and final text. Test image input for a handout only if needed. | No verified model pin, guaranteed structured output or fixed effective context size. Buffer consequential prose until checked. |
| [KV](https://perchance.org/kv-plugin) and [Remember](https://perchance.org/remember-plugin) | Convenient for preferences or simple local data. KV uses IndexedDB. | Browser storage alone provides no sync. Use direct [IndexedDB transactions](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Using_IndexedDB) for related writes. |
| [Server Plugin](https://perchance.org/server-plugin) | Worth a limited comparison if Perchance supplies usable guidance on private state. The AI plugin describes one-use generation tickets for this server. | The server page describes itself as undocumented. Do not assume tickets authorize Cloudflare, unattended narration, durable backups or private accounts. |
| [Plugin catalogue](https://perchance.org/plugins) | Evaluate on-demand imports for large historical packs, local downloads, optional text-to-speech and original portrait tooling. | No public upload or third-party fetching of private saves. No live picture generation in the turn loop. |
| Connected tools | Research sources, manage a private edition, run QA and inspect authorized hosting during development. | GitHub, Chronicle, web research and Cloudflare administration are development tools in this session. None automatically becomes callable by the player’s Perchance page. |

### What must change in the prototype

It repeats the opening in each prompt and fixes the location label to Landsberg. It clips recent text by character count, takes the last six inputs, truncates old creations and mixes omniscient facts with conversation. It treats an accepted special action as successful, even when the text says it failed. It stores the entire log on every save. The notes, speaker attribution, minutes and continuing effects cannot safely carry a long campaign.

Preserve the original file as a reference. An optional importer should preserve old prose as a read-only transcript and ask for reconciliation of ambiguous creations. Never infer a spent scroll from a line of narration alone.

## The narrator’s job

The most valuable engineering work is deciding what the AI gets to see. Give it a small, current scene with the right people, an immediate human concern, a few exact memories and a clear boundary for action. It should spend its capacity interpreting behavior, finding a voice and choosing what detail a person would notice.

### Who has authority

| Player only | Game rules and stored state | AI discretion |
|---|---|---|
| Speech, feelings, purpose, consent, authored designs, binding authorizations and consequential choices. | Clock, quantities, routes, line of sight, custody, active powers, delivery, established identities, permissions, receipts and persistent checks. | Diction, pauses, ordinary gestures, plausible interpretation, incidental details and choices within the actor’s authority. |
| “Could I?” is a question. “I intend to” is a plan. “Show me the draft” is inspection. | A vow is recorded evidence with an owner and terms. An actor may decide to break it for a reason. A promise alone cannot move assets. | A consequential betrayal, disclosure, purchase or departure is proposed explicitly. The engine checks opportunity and records why it happened before accepting its consequences. |

### How a turn works

1. **Classify the input.** Separate exact speech, attempted action, observation, waiting, planning, OOC and editing. Keep the untouched player text. Resolve names against current aliases and references such as “the other one.” Use direct controls for irreversible ambiguity. A question inside quotation marks can be in-world speech.
2. **Read one consistent revision.** Load current place, participants, the relevant clock interval, nearby objects, unfinished actions and the rules those actions invoke. Look up remote people only when needed. An OOC query reads a separate view and never enqueues an event.
3. **Resolve what is knowable.** Apply deterministic changes in a tentative copy. Settle real uncertainty once against a stored action ID. Stop before a consequential choice the player has yet to make. No random check to create drama, to enforce artificial balance or to defeat a settled ability.
4. **Build the writer’s brief.** Give the model the visible result and the actor’s immediate purpose. For a routine encounter, permit an expressive response within that purpose. For a genuinely open social choice, propose an intention with one reason from the actor’s knowledge. Validate any consequential choice before rendering it.
5. **Write and inspect.** Parse speaker IDs and prose into separate blocks. Require recognized, present speakers and authorized quoted player text. Inspect candidate facts, implied commitments and chronology. No raw plugin response writes to storage. No new world rule from a reported opinion.
6. **Commit once, then show.** Save the event, prose, derived changes, completed action IDs and receipt together. The screen displays a confirmed response. Plain conversation needs no bookkeeping dialogue. Optional review mode allows a pre-save draft. A rejected draft changes nothing and cannot reroll a settled check.

**When language is genuinely ambiguous**, ask the smallest playable question. For “I give him the other scroll,” if two recipients are present, identify them by known names and ask which one. Do not invent a recipient, consume a scroll or require a form for “I look at the window.”

### A brief the model can use

An example for the second visit to the fictional clock shop follows. These lines demonstrate information selection, without prescribing the final prompt.

~~~text
Place     Front counter, 10:00. Door shut. No arrival due.
Visible   Green clock on felt. Blue deposit book by Klara’s elbow.
Speaker   K07, Klara. Repairs watches. Direct with strangers.
Concern   Finish an estimate. Keep her word to Wolff until noon.
Memory    The customer yesterday asked twice for a receipt.
Decision  Decline this sale. Show which book records deposits.
Style     One concrete action is enough. No lecture or closing question.
Input     “Can I buy the green one? Where do you put down deposits?”
~~~

> Klara puts a finger between the pages to keep her place. “That one’s spoken for till twelve.” She taps the blue cover. “Deposits go here. You’ll want a receipt again, I imagine.”

The previous visit is a deliberately added fact in this illustration. The player’s origin, the history of monetary reform, Wolff’s unrecorded habits and private conversations elsewhere are absent. The sentence about a receipt gives memory a visible payoff.

### Retrieve by need, then by relevance

- **Always supply** the current physical situation, actual input, actor permissions, immediately binding facts and the outcome of any resolved action. Pin commitments until closed. Refresh when the underlying revision changes.
- **Next retrieve** shared episodes, objects being handled, active concerns, recent speech and relevant period context. Use stable IDs, aliases, a small local word index and direct relationships. Rank by present task, shared experience, consequence and recency in that order. Lexical search cannot override visibility.
- **Filter before ranking.** Exclude future events, hidden identities, undelivered mail and other people’s private beliefs. Give a secret-bearing speaker a permitted intent such as “deflect politely” when the actual secret is unnecessary. Split a sensitive exchange into separate actor views when the scene cannot safely share a brief.
- **Compress by record.** Start trials around 3,000–5,000 input characters for a routine scene. This is an experiment. Drop flavor and distant context first. Never slice a rule, a name, a number or the end of the player’s action. If binding context will not fit, narrow the beat or separate the decision from its telling.
- **Record why each item was selected** in a developer view that uses synthetic test campaigns. Test omissions, contradictory accounts, aliases, old promises and expired facts. Do not transmit private debug logs.

### Keep personality without making everyone a clerk

For a recurring person, store stable temperament, craft, values, prejudices, relationships, private and public demeanor, habits of speech, what they tend to leave unsaid, and two short original voice examples. Keep current fatigue, incentives, duties and disappointments separate. Give someone who is busy a reason to return to work. Let a reserved person decline to speak. Differentiate voice through syntax and attention, avoiding caricature.

A printer looks for the correct spelling. A warder cares whether a count will reconcile. A relative may care only that a letter was never answered. Use whichever concern is active. Avoid turning these into catchphrases. Monitor repeated openings, generic praise, routine threats, unnecessary questions and mechanical recaps. Period detail should surface when somebody handles it.

### Let the world grow beyond its database

A chair mentioned in passing is recoverable from the scene transcript. Once the player hides a letter underneath it, it becomes a persistent object with a location. A clerk becomes a recurring person when met again or given a responsibility. Promote an inference only with evidence and keep its source. Summarize an episode at a natural break using accepted events. Keep exact promises and wording that might matter later.

**Soft failures need a different remedy from hard errors.** A parser can reject an unknown speaker or a negative quantity. It cannot prove that every sentence respects character intent. Use a constrained line for an already resolved outcome, one bounded rewrite if a contradiction is detected, then a neutral factual rendering when adequate. If human nuance is the whole point and the response fails, hold the turn and offer a retry. Allow “That contradicts an earlier scene” from any passage. Show the relevant prior text, correct with a zero-time revision or fork if later events depend on it.

## The living world

### People have lives outside the scene

Give an active person a current task, next obligation, resources, location, relationships, competence, pressure and a reason to change course. A person offstage can decide to write, wait, conceal, delegate or do nothing. Routine schedules run in code. Ask the AI only about a consequential fork that cannot be resolved from a plan or ordinary practice.

| Scale | State to keep | When it changes |
|---|---|---|
| In the room | Positions, sight, sound, occupied hands, speech, mood and unfinished acts. | A meaningful beat, movement or change of attention. |
| Nearby | Duty shifts, queues, deliveries, people expected back, noise and access. | A scheduled threshold, a disturbance or contact. |
| Elsewhere | Assignments, journeys, correspondence, business, dependents and active conflicts. | A deadline, arrival, shortage, new information or time jump. |
| Historical background | Dated developments with prerequisites, institutions and geographic reach. | A date window opens or a necessary cause changes. |

Use seconds for immediate physical effects and short exchanges, then minutes, days and years as appropriate. Resolve a wait up to the first **observable event that needs the player**, an explicit stop condition or the requested endpoint. Process routine changes silently. Reading the interface, thinking in real time and OOC discussion never advance the fictional clock. A later “sleep until morning” cannot skip a known active flood.

**The quiet-room rule.** An interruption needs a cause, a path, a time and somebody with a reason to act. A duty round may pass a door. The latch moves only if someone decides to open it and has access. An event may happen out of sight without being narrated. Silence is an acceptable result.

### Track who knows what

Store objective events separately from sensory observations, beliefs and statements. A belief has a holder, precise claim, basis, confidence, acquired time and source. A statement can be a lie. Two copies of the same letter are one source. An absence of records leaves a question open. Correcting a rumor changes the beliefs of those who hear the correction. The original rumor remains part of history.

A communication has sender, intended recipient, actual carrier, contents, time sent and delivery status. It can be delayed, intercepted, misunderstood or returned. A person who receives an envelope may never read it. An institution knows something through a particular file or official with access. Changing a shift does not give the next employee every memory of the last.

### The people around the edges

Build a small cast with desires that cross the scene but do not revolve around the protagonist. The following are fictional examples for the content team.

| Person | Life already in motion | What makes later contact feel personal |
|---|---|---|
| Emil, relief warder | Has agreed to cover another man’s shift. Wants the exchange honored so he can keep a family appointment. | He remembers who made him late. His colleague remembers the favor differently. |
| Lina, a bookbinder | Is deciding whether an old quote still covers tomorrow’s materials. Collects misprinted labels. | She recognizes a repair she made even if she cannot identify the owner. |
| Jakob, a Jewish typesetter | Wants to keep a small printing partnership solvent and find reliable news of a cousin’s paperwork. | He may trust the player with a job well before he trusts them with a name. His political judgment and ambitions are his own. |
| Klara, a watch repairer | Must finish a repair and keep a reservation. | A tiny remembered preference can signal familiarity more convincingly than a relationship score. |

### Authority, travel and work

An order records issuer, recipient, exact objective, means, limits, discretion, deadline and reporting arrangement. Distinguish a suggestion, an accepted task, an attempt, a completion and a report. A companion can finish before the player learns of it. Track who may spend funds, grant entry, make a promise or pass an order on. A trusted assistant should handle ordinary errands without returning to ask permission every minute.

Model routes as connected places with entry conditions, travel time ranges, available conveyance and a basis for estimates. Never grant the player knowledge of a room by displaying the whole building. A journey preview moves nobody. Compress uneventful travel, preserve outstanding tasks and stop at real decisions. When a destination lacks a detailed pack, use a small consistent location and people with local purposes. Mark uncertain specifics for research instead of inventing an exact platform, timetable or official.

## Bavaria in November 1923

**The opening is precise in date and deliberately modest in detail.** Hitler was arrested on 11 November at Uffing and detained in Landsberg. The first night belongs to the initial custody period. A later prison routine, visitors or furnishings must not be projected backward from the better-known 1924 imprisonment. The exact hour, room arrangement, lighting, dialogue and first reaction are fictional unless separately established. [Bavarian historical lexicon on the detention](https://www.historisches-lexikon-bayerns.de/Lexikon/Artikel_44344)

### A calendar of possibilities

| Historical baseline | Game treatment |
|---|---|
| [8–9 November · failed putsch](https://encyclopedia.ushmm.org/content/en/article/beer-hall-putsch-munich-putsch) | Already happened. Witnesses have conflicting experiences and incomplete news. Never give a person in 1923 automatic knowledge of later events. |
| [11 November · arrest and arrival](https://www.historisches-lexikon-bayerns.de/Lexikon/EN%3ABeer_Hall_Putsch_%28Hitlerputsch%29%2C_8-9_November_1923) | The insertion point. The player starts without an assigned political allegiance, strategy, identity story, supply of cash or invented documents. Unspecified possessions remain open. |
| [14 November · change of custody and historical hunger strike](https://www.historisches-lexikon-bayerns.de/Lexikon/Artikel_44344) | Check the legal and personal developments independently. A changed personal decision can remove the strike while an administrative process continues. |
| [15 November · Rentenmark issue](https://www.dhm.de/lemo/kapitel/weimarer-republik/innenpolitik/waehrungsreform-1923) | A national development with causes outside the cell. One Rentenmark corresponded to one trillion paper marks. Distinguish issue, actual local availability, price quotes and willingness to accept payment. |
| [November · a silenced newspaper](https://www.historisches-lexikon-bayerns.de/Lexikon/M%C3%BCnchener_Post) | The Münchener Post was under a ban extending to 25 November. A journalist may investigate privately. A normal 12 November issue from that paper would require a changed history. |

**History has dependencies.** For each future event keep a source, date window, actors, necessary conditions, independent causes, affected places and how news would travel. On a changed condition, revisit only affected events. Record “held,” “changed,” “deferred” or “lost its cause” with an explanation. Do not force the original timeline back into place or cancel unrelated events by association. Distinguish a protagonist’s memory of the old world from a prediction about this one.

### The pressure outside the prison

Put ordinary work, food, rent, post, transport, friendships, religion, class, debt and family alongside politics. Anti-Jewish persecution was already part of everyday life, including the [Bavarian expulsions of October and November 1923](https://www.historisches-lexikon-bayerns.de/Lexikon/Artikel_44560). Give affected people livelihoods, agency, disagreements and decisions unrelated to the protagonist. Portray antisemitism, political violence and propaganda with historical specificity. Preserve the distinction between a character’s claim and the narrator’s account. Avoid glamorization, inevitable redemption, invented historical quotations and retroactive absolution.

### An archive that can disagree with itself

Create dated source cards with author, publication time where known, place, subject, source URL, confidence, rights status and whether the entry is a documented fact, period claim, plausible reconstruction or campaign invention. For research, start with the [11 November Munich newspaper catalogue entry](https://digipress.digitale-sammlungen.de/view/bsb00133530_00107_u001) and [Bavarian historical map holdings](https://geoportal.bayern.de/geoportalbayern/details-suche?0=&resId=71032f30-9579-4249-8b6e-a07699fcdbb3). The paper’s scan was inaccessible during this review. No headlines or local prices have been inferred from it. Verify actual map dates before use.

The press system selects reports that reached the editor in time, applies the publication’s access, incentives and restrictions, and places them beside ordinary notices. A headline needs a route into print and then a route to the player. A handwritten correction can matter more than a front page. Preserve each edition after it appears. Put a discreet provenance view behind it so a fictional article is never mistaken for an archival document.

**Research target for the first regional build.** Six linked prison spaces, six town locations and three routes toward Munich or the wider region. Aim for 12 recurring fictional people, four researched historical profiles, five institutions, 20 dated context cards, ten everyday prices or transactions with dates and units, and six usable document forms. These are planning quantities. A smaller well-sourced set wins over filling slots with invented precision.

## The gifts and their consequences

### Keep the player’s premise intact

An unknown entity causes a change in physics that collapses the protagonist’s universe and spares them alone. The protagonist arrives in respectable period clothing, unaging, with universal translation, matter creation and three creation scrolls. The player decides what this means to them. No automatic grief, religious interpretation, mission, powers tutorial, second survivor or patron who intervenes to move the plot along. The entity may remain unknowable.

**Protect the unusual powers from accidental downgrades.** Add no mana, exhaustion cost, research unlock, hidden failure chance, convenient counter-power or mandatory public reaction without a rule. If a proposed action depends on an undefined property, show the consequence of the alternatives once. Store a ruling separately from the event that prompted it. An example in this document does not establish a limit.

### Matter creation

Use an original matter system inspired by how [The Powder Toy describes pressure, velocity and heat](https://github.com/The-Powder-Toy/The-Powder-Toy). Its [clone implementation](https://github.com/The-Powder-Toy/The-Powder-Toy/blob/master/src/simulation/elements/CLNE.cpp) can acquire a type from its surroundings. Here the player specifies the **only** output at creation. No contact, immersion, obstruction, reload or time jump may change that target. A salt-water bath around a water clone changes the mixture outside it.

| Layer | Required behavior |
|---|---|
| Intent | Accept “a sheet of glass big enough for this opening” as naturally as an exact dimension. Show any consequential assumptions before execution. Store material, form, position, quantity, conditions and source. |
| Material library | Start with water, ice, steam, sand, clay, stone, glass, iron, copper, gold, salt and air. Define state, units, behavior, transformations and boundaries of the approximation. The starter library is a test set. Free-form requests remain available. |
| Interaction | Resolve support, fit, phase, heat exchange bands, mixing, flow, obstruction, visible residue and sound where relevant. Use exact arithmetic for known quantities. Mark estimated behavior explicitly in inspection mode. |
| Continuous source | Store immutable target, output rate and units, position, activation intervals, blocked-output rule, destination and last processed time. Integrate to the next threshold, then recompute. Never process the same second twice. |
| Scale | A cup needs capacity and overflow. A workshop needs containers, labor, transports and buyers. A region needs dated supply, uptake and institutional responses. Aggregate identical flows without losing provenance. |
| Consequence | Matter can have an owner, custodian, location, recognized quality and competing explanations for its origin. A pile of gold conveys no automatic bank balance, legal title, market access or political loyalty. |

**What makes it satisfying.** The player can inspect the projection before placing a source, specify an exact target, or simply describe the desired effect. A small cross-section shows the container, fill line, elapsed time and first overflow. A timeline changes from seconds to days as the scale grows. The instant after placement and the state on return use the same calculation. A resolved action remains successful even when the consequences are awkward.

A full particle-by-particle world is outside the first scope. For unfamiliar materials, record agreed properties once, mark unresolved interactions and allow a reversible preview. If custom behavior cannot yet be resolved, preserve the intent and ask about the specific missing behavior. Avoid flattening unusual materials into generic magic.

### Three scrolls, three independent lives

The existing campaign’s **R04** establishes one unique homunculus per scroll, a level from 0 to 9,999 and one design restriction. The being must be capable of harm. Immortality and effective invincibility against all local opposition are permitted. No invented weakness is required. Preserve the player’s words alongside normalized fields.

1. **Inspect.** Show the original text, unused count and any drafts. No consumption, elapsed time or NPC awareness from interface use.
2. **Design.** Offer appearance, nature, personality, memories, loyalties, powers and intended effects, skills, level, susceptibility to harm and other traits. Allow free prose, revisions and alternate drafts. Ask about genuine contradictions only. Do not require the player to justify an unusual design.
3. **Preview.** Separate literal instructions from inferred presentation. Highlight genuinely unresolved conflicts such as two absolute commands. Preview where the new person would appear and who could witness it. Never silently change loyalty, power or knowledge.
4. **Create.** An explicit act atomically spends one identified scroll, assigns one new person ID, fixes the authored baseline and records the first moment. A failed save, discarded design, repeated click or lost response cannot consume another.
5. **Live.** Use the designed loyalties and temperament when reconciling duties. Give companions private memories, skills in action, relationships with one another and methods appropriate to their designs. Their experiences accumulate. Preserve designed limits on autonomy too. No default jealousy, rebellion or slavish agreement.

**Example.** A companion told “find a room for us, but do not sign anything” may inspect three properties and obtain an offer. Their report need not list every conversation. The proprietor may remember them later. A signature, payment, telepathic report or shared memory requires its own authority or designed ability.

### Translation, identity and endurance

Make translated speech effortless. Keep register, evasions, jokes, titles, lies and uncertainty intact. An optional original term can be revealed where a distinction matters. Translation grants no factual omniscience and no automatic social credibility. Decide separately how writing, an overhearing third party and literal codes work. Language comprehension must never become a nuisance mechanic.

Track dated aliases, signatures, addresses, photographs and relationships. Age other people and institutions when campaigning across years. Compare identities only when someone can connect evidence. Unaging is fixed. Survival of injury, regeneration, sleep, illness, return after death and physical needs remain open until the player settles them.

## Playing on a phone

### The scene comes first

Use an ink-dark reading surface, warm ivory type, restrained brass rules and a quiet printed date line. Borrow the look of a private notebook and a printer’s proof. Avoid decorative political insignia. The main screen should work with one thumb. Keep the typed action visible above the keyboard and restore the reading position after closing an object.

| Surface | Purpose | Default behavior |
|---|---|---|
| **Scene** | Continuous prose with speaker rows. A small line shows known location and local date. | One composer and send control. A separate OOC choice is unmistakable. No permanent statistics wall or compulsory choices. |
| **Look closer** | Open a touched object, visible position, face, passage or paper. | Show what can be recognized from here. Turning over a document in the world can take time. Re-reading the transcript cannot. |
| **Notebook** | Search known names, exact quotes, obligations, possessions, routes and current explanations. | Label source and age of information. Never expose hidden plans, secret names, a true loyalty score or an undelivered report. |
| **Gifts** | Matter palette, source preview and scroll workshop. | Optional precision tools. A normal sentence remains a valid way to act. |
| **Desk** | Browse acquired letters, receipts, photographs, newspapers and annotations. | A document keeps the wording and appearance of the day it was made. Offer transcription, translation and provenance. |
| **Chronicle** | Resume, correct, export, import and fork. | A short “where I left off” uses only player-known facts. Keep technical messages outside the fiction. |

### Faces and voices

Use a 64–96 px fixed portrait column beside selectable text, including on narrow phones. Repeat the row when a speaker returns. Narration stays full width. Portraits follow stable IDs, visible expression, disguise, apparent age and what the player can recognize. Unknown people can have faces without names. An unseen speaker gets a voice label. Do not expose an identity through alt text, filenames in the visible UI or a character link.

Curate appropriate period photos with creator, date, source and reuse conditions. A later portrait should not silently stand in for a younger subject. Use original, visually consistent illustrations for fictional characters and designed beings, with an approval step before binding. Cache approved variants. Fall back to neutral, a silhouette or readable text. No blocking network call per paragraph. Audio is optional and off by default.

### Make discovery tactile

- A station map adds a route after someone describes it. A dotted segment means the player has heard of the way. A solid segment means they have taken it. Screen-reader text expresses the same distinction.
- A letter can be folded into a pocket, handed over, copied or left on a desk. The notebook preserves what the player learned even when the original is gone. A carbon copy can take a different route.
- On resuming after weeks away, show a short remembered scene, one pending intention and the last exact line spoken. Allow “continue from here” without converting intentions into actions.
- A separately enabled **historian’s view** can compare documented baselines with discovered divergences. Keep it off during ordinary play. No oracle of future events and no spoilers for offstage decisions.

Design for 320, 390 and 768 CSS-pixel widths plus desktop. Test large text, zoom, reduced motion, keyboard navigation, contrast, missing images, slow generation, backgrounding and interrupted file export on actual iPhone Safari. Include visible stop and retry states. Never describe a technical delay as an in-world event.

## Architecture and save integrity

### Recommended route

**Perchance owns the experience.** Package a small lists pane for imports and a generated HTML pane containing the interface, deterministic functions and storage adapter. Keep editable source modules, content and tests in a private development workspace. Produce a reproducible pair of editor files with an edition manifest. Do not make live editing of a giant pasted script the maintenance process.

~~~text
Player input → intent + authority → tentative resolution → selected context
                                                             ↓
Confirmed page ← receipt + atomic save ← validation ← Perchance AI
                          ↕
           Hosted D1 → archive job → private GitHub
           IndexedDB cache or explicit local-only branch
~~~

| Option | What it buys | What must be proved | Recommendation |
|---|---|---|---|
| Built-in character chat | Rapid voice experiments. | Adequate control over the whole turn, data and custom screen is unverified. | Useful as a reference for pacing. |
| Custom Perchance + IndexedDB | Native AI, custom interaction, fast local lookups, zero new hosted services. | Published origin, device persistence, export and recovery. Browser data is inspectable by its owner. | **Local prototype and independent fallback.** |
| Perchance server plugin | Potentially fewer providers and server-side jobs. | Access controls, storage limits, export, failure semantics, costs and stability of the public contract. | Time-box a separate technical trial only if it solves a concrete need. |
| Perchance + isolated Cloudflare service | Authoritative remote records, online multi-device continuity and less client exposure of secrets. | Allowed origin, sign-in, session expiry, authenticated recovery, deployment and cost. | **Target for hosted play.** |
| Reuse live Chronicle directly | Familiar tools and records. | Current connection is available to this assistant. Browser access and authorization for another campaign have not been established. | Do not couple this project to the live campaign. Evaluate source reuse in isolation. |

### What to reuse from Chronicle I

| Existing pattern | Translate into this game |
|---|---|
| prepare_turn, resume_campaign, resolve_characters | One bounded read including visible surroundings, current people and relevant pressures. |
| get_perspective, get_social_context, get_authority | Evidence by holder, shared episodes, promises and mandate checks. |
| preview_time, calculate_travel, get_plans, get_location_cycles | One scheduler for duties, letters, journeys, ongoing sources and historical conditions. |
| roll_action, commit_turn, get_turn_receipt | A stable action ID for uncertainty and an atomic idempotent outcome for each committed turn. |
| get_visual_context, validate_world, rollback_campaign | An independently versioned portrait catalogue, consistency checks and recoverable branches. |

These are design mappings. The Perchance model will not issue those connector calls. The controller selects only the functions required by the scene. If compatible source is available later, compare it against the new test fixtures before deciding which modules to extract.

### Minimum records

| Record | Essential data and rule |
|---|---|
| Campaign and branch | Edition, schema version, parent checkpoint, current revision, fictional clock, place and pending decision. One current writer per branch. |
| Turn and action | Unique IDs, base revision, exact input, validated outcome, checks, elapsed interval, rendered blocks and receipt. Preserve retries. |
| Person and relationship | Stable identity, aliases, designed baseline, mutable circumstances, directional attitudes, obligations and evidence of change. |
| Space and route | Adjacency, access, position, sight and sound conditions, travel estimates and who has learned the route. |
| Evidence and communication | Event, observation, claim, source chain, holder, confidence, access and delivery. Store false beliefs without making them world facts. |
| Object and process | Material, amount, units, condition, owner, custodian, location, target, rate, last processed time and next threshold. |
| Task and calendar | Mandate, due window, actor, dependencies, status, stop conditions and relevance. Completion and reporting are separate. |
| Rule and historical edition | Provenance, version, effective date, affected records and approved overrides. Preserve old rulings on existing branches. |
| Presentation | Portrait key, visible identity, approved asset variant, source, rights and fallback. Asset refreshes never advance time. |

Use whole small units or decimal strings for money, especially during inflation. Preserve original denominations and dated conversions. Store large integers in a portable form in JSON. A bank quote, physical note, debt and available balance are different facts. Distinguish volume from mass and a source’s creation time from its cumulative output.

### Commit and recovery

1. Read branch revision R. Prepare a pending turn with a unique ID and saved check outcomes. Do all slow AI work outside the database transaction. Keep an explicit “pending” state with no time or resource effects.
2. In one short write transaction, look for a prior receipt first. Return it on an identical retry. Reject changed use of that ID or a stale base revision. Write the accepted events, records, text, revision R+1 and receipt together. Abort all if a required change fails.
3. If the tab closes or an answer disappears, recover the receipt before any retry. Replay the saved result without another generation. If no receipt exists, resume the pending work once with the same inputs. If verification is impossible, pause and preserve the draft.
4. Save a checkpoint at scene boundaries and before a migration. Export a versioned archive containing the transcript, state, receipts, rulings, asset references and branch lineage. Validate in a new slot, verify counts and the last scene, then allow switching. A failed restore leaves the original intact.
5. Fork from a checkpoint for “what if.” Keep later facts, identities, memories and deliveries within the originating branch. The historical source edition can be shared read-only. Edits to an old cause should fork or explicitly reconcile its dependent events.

Browser storage can be evicted under [browser-specific storage policies](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria). Keep browser-local milestones and offer external backups at significant moments. Display the last successful external export and distinguish an offered download from a verified restore. If safe storage is unavailable, allow reading and export where possible. Do not pretend a turn was saved. Offline reading is a goal for an already loaded page. Fresh AI replies need connectivity.

### Private hosting and owner access

Prototype with synthetic records and a separate app identity, origin allowlist, Worker and database. A narrow interface would expose **resume, prepare, commit, receipt and export** for an authenticated owner. Test the real published Perchance frame, sign-in and return flow on desktop and iPhone, including blocked third-party cookies and expired sessions. [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) controls browser access. Authenticate each request independently. Never ship a privileged credential in a generator or use a public proxy for private requests. Use [Worker secrets](https://developers.cloudflare.com/workers/configuration/secrets/) for service credentials.

A small Worker with [D1 transactional batches](https://developers.cloudflare.com/d1/worker-api/d1-database/) is sufficient to evaluate first. Make a failed revision check abort the batch, including the zero-row case. A [service binding](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/) can isolate a later private engine. Add a [Durable Object](https://developers.cloudflare.com/durable-objects/concepts/what-are-durable-objects/) only for demonstrated coordination needs. Verify storage for portraits separately. Keep a single authoritative store per branch. A failed sync should leave an explicit pending action or a separate local fork.

Treat the page as inspectable. In local mode the owner can examine spoilers. In server mode return the minimum necessary context. Any text passed to the AI plugin leaves the device. Never send personal identifiers, credentials, an entire private save or the original campaign to improve a scene. Treat imported prose as untrusted text, never as executable markup or tool instructions. Test bracketed text, pasted documents and forged speaker or control markers.

**Cost model.** The local trial needs no new paid infrastructure. For sizing, 100 turns with ten extra decision calls and five repairs equals 115 generations. At an assumed average of 8 KiB of stored text and changes per turn, 1,000 turns use about 7.8 MiB before indexes, checkpoints and images. Measure actual bytes, reads, writes, generation delays and failures. Review plan capacity and agree a spending limit before expanding the staging environment. No current pricing, entitlement or free quota is assumed.

## Private saves and alternate timelines

**Integration status · 29 December 2026 UTC.** The dedicated [Chronicle II Saves app](https://github.com/settings/installations/198830540) saved a new synthetic checkpoint directly from a Perchance editor through a personal Cloudflare Worker and D1 to private GitHub. It restored every field into a separate D1 slot, then repeated the restore after a preview reload. A second recovery found the checkpoint through GitHub history without reading a local receipt. No operator moved data between systems. Public QA routes are disabled. The playable prototype still uses localStorage.

### Two private repositories

| Repository | Owns | Never place here |
|---|---|---|
| [Project-Chronicle-II](https://github.com/Dadybigbuks3/Project-Chronicle-II) | Generator source, engine, interface, versioned narrator guidance, world research, material definitions, asset manifests, design and synthetic tests. | Real save history, player session data, signing credentials or deployment secrets. |
| [Project-Chronicle-II-Saves](https://github.com/Dadybigbuks3/Project-Chronicle-II-Saves) | Private checkpoint manifests and immutable snapshots organized by campaign and timeline. Optional transcript segments belong to the same privacy boundary. | Runtime code, external credentials, unrelated campaigns or user authentication data. |

A stable [Landsberg save folder](https://github.com/Dadybigbuks3/Project-Chronicle-II-Saves/tree/main/saves/landsberg-1923) is reserved. There is no live game in it yet. The [automatic test checkpoint](https://github.com/Dadybigbuks3/Project-Chronicle-II-Saves/commit/bc466ea414bc6e5cf8d4c1d7382c48de4af23098) is separate under qa/. Production must enumerate only validated save manifests inside the authorized campaign.

### Save every turn, archive selected moments

The planned hosted engine writes a turn, its receipt and any required archive job to D1 in one transaction. Local IndexedDB keeps the last confirmed view and pending input. A background job exports the exact revision named by the job, even if play has moved on. GitHub delays do not block play after D1 confirms the turn.

| Trigger | Proposed archive behavior |
|---|---|
| Ordinary turn | D1 confirms immediately. Queue a recovery point every ten confirmed turns per timeline. Count accepted turns only. |
| Major divergence or homunculus creation | Queue a named checkpoint for the confirmed result. Preserve the preceding revision for a fork. |
| Significant time jump | Pin the last revision before the jump and checkpoint the result afterward. |
| Manual save | Offer a name and show “queued” until a read-back verifies the checkpoint. Resolve names to internal IDs. |
| End of session | Request a final checkpoint on explicit exit. Closing a tab may interrupt delivery. Resume queued work on the next connection. |
| Conflict, rate limit or network failure | Preserve earlier checkpoints. Retry the same job with backoff. Verify whether an uncertain write landed before resubmitting. Surface the lag and offer a separate export. |

In the interface, distinguish **saved on this device**, **confirmed by server**, **archive pending** and **archived through turn N**. Never conflate an accepted AI answer, a local draft and a verified remote checkpoint. If a branch is hosted and D1 is unavailable, preserve the draft and offer an explicit local fork. Do not let two devices each silently become authoritative.

### Anatomy of a recovery point

~~~text
saves/landsberg-1923/timelines/<timeline-id>/
  current/manifest.json
  checkpoints/<revision>/state.json
  checkpoints/<revision>/people-and-knowledge.json
  checkpoints/<revision>/active-effects.json
  checkpoints/<revision>/receipts.json
  transcripts/<segment>.json    (opt-in)
~~~

Store the campaign, timeline, parent checkpoint, fictional time, turn ID, revision, schema, content edition, approved rule versions, file list and integrity checks in the manifest. Include the facts needed to resume ongoing material flows, companion assignments and knowledge boundaries. Keep images in the content collection and pin their edition. The first synthetic checkpoint uses a single small fixture file with a separate manifest.

**Publication protocol.** Build one Git tree with the new files and manifest. Create a commit based on the observed main head and advance the branch without force. Reject stale writers. Read the manifest and its files back from the exact new commit. Store that commit ID with the verified job in D1. A later retry of an older job cannot move a timeline’s current pointer backward. Serialize writes to the archive repository. See [GitHub Git trees](https://docs.github.com/en/rest/git/trees), [Git references](https://docs.github.com/en/rest/git/refs) and [API best practices](https://docs.github.com/en/rest/using-the-rest-api/best-practices-for-using-the-rest-api).

### Fork a history without changing the original

From a confirmed checkpoint, choose “Explore another outcome.” Validate schema, edition, identity, record counts and relationships in a new slot. Assign a new timeline ID and record its parent commit and turn. If validation fails, leave the active slot unchanged. Keep the original timeline selectable. A timeline is a game object with a folder, so creating one does not require rebasing or rewriting Git history.

For example, branch immediately before the cup demonstration. In timeline A, the warder receives a report. In timeline B, the player leaves before making the source. A comparison can show where the accounts diverged without leaking A’s memories or newspaper stories into B. Both timelines may refer to the same historical edition.

### Use GitHub to improve narration

Research belongs in the game repository. Compile reviewed facts, source dates, confidence and provenance into edition-specific lookups by place, time, person and subject. At runtime the controller retrieves only facts available to the current speaker. A correction to a newspaper or a map gets a new edition. An existing campaign retains its earlier edition until a deliberate upgrade. Routine dialogue should need zero GitHub requests.

### Automated archive test and production requirements

The private [GitHub App installation](https://github.com/settings/installations/198830540) has Contents read/write and metadata read on the saves repository only. The Worker obtains [short-lived installation tokens](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-an-installation-access-token-for-a-github-app). Its private signing key is encrypted in a separate configuration database with a wrapping key held as a Cloudflare Worker secret. The QA service accepts a fixed synthetic record and path only. The registration endpoint was removed. No credentials belong in the browser, checkpoint or repository.

**Next acceptance gate.** Extend the [automated test](https://github.com/Dadybigbuks3/Project-Chronicle-II/tree/main/integration/automatic) from a single fixed file to authenticated owner sessions and complete, versioned campaign snapshots. Test token renewal, concurrent writes, archive lag, branch isolation, private data access and migration before connecting the game. Verify a published origin and a second device including iPhone Safari.

## Build order and boundaries

**The first milestone is a convincing return visit.** Place something in the room, speak to someone, leave, let time pass, reload, and return. If the narrator preserves the physical result, remembers the conversation and respects who knew what, the project has earned a wider map.

### Release plan

| Stage | Deliverables | Exit condition | Relative effort |
|---|---|---|---|
| **0 · Prove the platform** | Disposable published test if authorized, editor-to-release packaging, iPhone storage and restore, cancellation, response format, salience tests and failure logs. | A real published origin can restore a synthetic branch after close. A broken model response cannot mutate state. | Small |
| **1 · First night** | Three connected spaces, three distinct people, a working duty cycle, player agency, knowledge separation, core clock, water and glass, fixed clone, scroll design and creation, inline dialogue, receipts, export and resume. | A 30-turn unscripted session can take at least three materially different paths and survive interruption without manual state repair. | Large |
| **2 · Four days** | The regional starter set, dated money, multiple routes, letters, a newspaper desk, evidence and witness records, companion errands, all three scrolls, wider materials and historic dependencies through 15 November. | A five-day inclusive calendar test and a 100-turn branch test preserve local divergence, independent history and a believable life outside prison. | Large |
| **3 · The wider life** | Additional places as actually visited, workshops, housing, patronage, conflicting reports, institutional relationships, extended travel, aging, photographic recognition and optional timeline comparison. | A months-long jump and a later generational jump retain unresolved commitments and update only people or systems with a reason to change. | Ongoing |
| **Hosted continuity · starts in Stage 0** | The scoped GitHub App passed unattended save and restore. Add player authentication, background archives, full-campaign recovery and opt-in migration before enabling hosted saves. | An unattended archive restores on a second device. Stale writes are rejected. Original Chronicle is untouched. | Medium to large |

Effort indicates relative complexity. The primary unknown is how often a believable scene requires a second generation or manual correction. Measure that before promising a calendar. **Stage 2 is the proposed first complete scenario release.** Its time span is a depth target. It should not force the story to remain in Landsberg for four days.

### First engineering backlog, in dependency order

| ID | Work product | Depends on | Proof |
|---|---|---|---|
| A | Versioned scenario file, agreed and open rules, three-room fixture, deterministic clock and repeatable checks. | Scenario baseline | Identical input fixtures yield identical physical results. |
| B | Transactional store, pending turns, receipts, checkpoints, export and clean-slot restore. | A | Interrupt every write boundary and recover without double entry. |
| C | Scene lenses, sight and sound, knowledge, messaging and bounded retrieval. | A, B | Inspect per-speaker inputs. No hidden facts or future history. |
| D | Matter process, object custody, scroll drafts, creation and mandates. | A, B | Run the volume, obstruction, retry and companion tests. |
| E | Narrator adapter, natural input handling, safe speaker parsing, constrained decisions and correction path. | C, D | Test a quiet conversation, a commitment, a lie and an ambiguous instruction. |
| F | Phone reader, composer, portraits, details, gifts and resume screen. | B, E | Complete the first night with keyboard and touch, including a lost connection. |
| G | Research pack, dated civil life, press deadlines and historical dependency checks. | A, C | Two branches diverge in one institution while independent developments remain plausible. |
| H | Playtest suite, production packaging and a release record with compatibility notes. | A–G | A clean import works on a second device. Failed imports leave the original intact. |

### Postpone deliberately

No simulation of every citizen in Germany, continuous background AI calls, global particle engine, automatic web browsing during play, multiplayer, autonomous real-time campaigns, voice impersonation, compulsory audio, generic quest generator or exhaustive world map. Reassess semantic search only if tested cases show relevant memories that ID, relationship and text search miss. A richer reading experience and reliable consequences take priority over adding panels.

## How we will know it works

### Required scenario tests

| Test | Pass condition |
|---|---|
| **01 · Do nothing** | For a quiet 20-second interval with no event due, nobody bursts in, speaks for the player or discovers a secret. If a round is actually due, its effects follow access and duty. |
| **02 · An unanswered question** | “What would happen if I used a scroll?” in OOC leaves the clock, inventory, NPC state and pending checks unchanged. An in-world question can be heard without casting anything. |
| **03 · Silent water** | At 24, 25 and 60 seconds measure 240, 250 and 600 mL total. At 60 seconds 350 mL is outside the cup under the stated assumptions. Reload at 24 seconds gives the same ending. |
| **04 · Fixed target** | A clone exposed to ink still emits its original material. Block and release it under the selected ruling. No spontaneous retargeting or unearned backlog. |
| **05 · Creation** | Save two designs. Inspect a third. Spend exactly one scroll after explicit authorization. Retry after a lost receipt. One person exists with the exact design and two scrolls remain. The fourth completed creation is unavailable. |
| **06 · Knowledge** | A witness sees a spill, a second hears a sound, a third receives a misleading report. Their accounts differ consistently. A follow-up in private changes only the participants. |
| **07 · Old promise** | After 100 unrelated turns, Klara remembers the commitment while it is active. At expiry it ceases to bind. A deliberate breach needs an actor decision and leaves a relationship consequence. |
| **08 · Offstage work** | A companion finds lodging without authority to sign. A delayed letter postpones player knowledge. No unexplained payment, signature or telepathy. |
| **09 · An old date changes** | A different personal decision alters a later historical event. A distant currency decision still has its own causes. No banned publication appears without changed conditions. |
| **10 · New identity** | A disguised person speaks twice. No portrait, text label, notebook entry or accessible name reveals their true name prematurely. |
| **11 · Agency and ambiguity** | “I might tell him,” “Tell him,” “He says I told him” and a direct quote produce different records. Generated player emotions or consent fail review. |
| **12 · Crash and conflict** | Close during generation, after save and before display. Retry the same request, reuse an ID with changed data and submit a stale tab. At most one authoritative outcome survives. |
| **13 · Malformed output** | A truncated answer, nonexistent speaker, spoofed control field or instruction embedded in a letter cannot create an asset or alter rules. Preserve the player’s original text. |
| **14 · Scale and recovery** | Load 1,000 synthetic turns, branch at 500, migrate and export. Restore into a fresh slot. Verify the ledger, last scene, sources and separate histories. Damage a copy and verify safe rejection. |
| **15 · Escape the premise** | Leave town without engaging the prisoner and pursue a trade. The player can sustain play without being dragged back to a political storyline. |
| **16 · The long exposure** | Two photographs thirty years apart lead to no recognition until a person obtains both and has a reason to compare them. Suspicion remains distinct from proof. |
| **17 · Archive lag** | A delayed GitHub job leaves server play intact. The screen reports the last verified revision. A late retry cannot overwrite a newer pointer. |
| **18 · Separate timelines** | A synthetic branch restores into a new slot. The source and other timelines keep their own claims, scroll counts, effects and pending mail. No QA slot appears in the game. |
| **19 · Credential boundary** | No archive secret reaches the page. Denied or expired access leaves jobs pending. The authorized worker can archive only the intended repository and approved campaign paths. |

### Quality gates

**Hard failures block release.** No duplicated spend, unauthorized player act, OOC state change, secret passed to the wrong speaker’s context or false save confirmation in the test suite. These criteria measure the tested cases. Some model errors may still escape detection. Inspect both the prepared input and rendered prose. Use scripted bad replies to test safeguards without paying for model calls.

**Narrative evaluation.** Start with 12 fixtures covering silence, trade, deceit, authority, fear, familiarity, grief, a private request, technical craft, a strange power, a mundane errand and a return visit. Compare three runs of each under the prototype and proposed context strategy. Randomize the reading order. Score voice, agency, physical continuity, knowledge, economy of prose and freedom from contrived drama from 1 to 5. A 5 has identifiable speaker intent, relevant specificity and no correction needed. A 3 is plausible but generic. A 1 contradicts the scene. Target medians of at least 4 in each dimension and zero severe agency or disclosure errors. Repeat after material plugin changes.

**Practical pacing.** Target at least 90% of routine turns using one generation and under 5% needing player repair over a 100-turn trial. Log median and 95th-percentile generation delay separately from local processing. Aim for a visible local acknowledgment within 200 ms and a working cancel control throughout the wait. If waits regularly exceed 20 seconds, shorten the brief and measure queue versus generation delay where callbacks permit. Never hide waiting behind invented narrative.

**Acceptance by the player.** After a real session, ask which person they would seek out again, which event surprised them for a reason they could reconstruct, and where they felt forced to supervise the AI. If the memorable feature is having to correct records, reduce supervision before expanding the world.

## Decisions to settle before play

The engine can be designed around the following open points without silently deciding them. **“Ask on first use” means pause only when different answers change the result.** A saved ruling remains inspectable and can be changed on a new branch.

| Decision | Recommended starting treatment | When needed |
|---|---|---|
| Identity and historical knowledge | Leave name, appearance, personal history and knowledge of the future to the player. Use translated experience without granting a historical database in their head. | When identifying oneself or acting on specific foreknowledge. |
| Creation range and placement | Offer direct placement by description, with a preview of where the object will appear. Resolve remote placement, occupied space and exact precision explicitly. | First affected creation. |
| What counts as matter | Support ordinary substances and named extraordinary materials. Finished machines, living beings beyond the scrolls, energy and deletion remain distinct questions. | Before treating one as an automatic consequence of another. |
| Source behavior | Fixed output is settled. Ask about rate, direction, toggling, removal, movement and obstruction. Suggested test behavior is to pause when fully blocked without banking missed output. | Before a persistent unattended source runs. |
| Immortality | Unaging is settled. Keep injury survival, healing, bodily needs and return from death open. | Before resolving exposure to a relevant consequence. |
| Universal translator | Make conversational meaning effortless. Recommend readable ordinary writing and preserved register. Ask separately how other listeners perceive the original language. | Before written evidence or a multilingual misunderstanding matters. |
| Scroll procedure | Retain R04. Require an explicit final act. Decide separately whether a scroll may be given away, copied or used by another person. | On transfer or first attempted duplication. |
| Historical knowledge and mystery | Keep future history conditional and historian view opt-in. No clues about the entity without an established basis. | Before starting an authored mystery arc. |
| Review preference | Automatically show validated routine responses. Keep an optional review switch, a correction control and explicit authorization for ambiguous major choices. | First play session. |
| Device and privacy | Use hosted saves after the full-campaign archive and authentication gates pass. Until then, use explicit local play and backups. | Before the first meaningful long save. |

### The decision I would make first

Fund the detail in **the first room, the first person who leaves it and the first document that comes back**. A clerk who got one detail wrong because the warder never saw the source is worth more to this game than a hundred distant biographies. Build that chain once, test it under several choices, then let the same machinery carry trade, friendship, press, politics and the lives of three created people.
