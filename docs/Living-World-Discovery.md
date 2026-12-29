# Living world | Review and discovery notes

**Project Chronicle II · The Last Witness**  
**Review date** 29 December 2026 · Portrait-aging release

The most useful distinction in this review is between what the game has recorded and what a character can bring into the next conversation. In one test, the save correctly preserved a melted piece of ice. The narrator still saw ice on the ledge. In another, a companion remembered a confidence when asked about a hearing but missed the connection when asked about trust.

These notes explore four player experiences. The ideas are possibilities for discussion. No implementation, priorities, or changes to campaign rules are assumed.

## 1. Narrative and world synchronization

**What I observed.** I created 200 mL of ice on a window ledge, applied heat, and reloaded the test timeline. The object register identified the exposed material as water. The next narrator prompt said `Visible · Ice · On the window ledge`. A witness also remembered seeing ice appear. That memory was accurate at the time.

In a second test, a sand source produced 600 mL in one minute. I asked “Is it still running?” and compared the full narrator prompt before and after blocking the source. The prompts were identical, although the register correctly showed the change.

**Why it matters.** A witness can truthfully remember the ice appearing, see water now, and have no idea what melted it. All three facts can coexist. A narrator who gets only the original material has little chance of making that distinction.

**Possibilities worth discussing**

- A short description of the present scene could draw on current material, visible quantity and motion. A source that has stopped might leave a pile of sand and a suddenly quiet room.
- A separate account of what each witness saw could preserve uncertainty about the cause. A guard outside the door might hear the flow stop without knowing a source exists.
- A conspicuous creation might leave local evidence that later reaches a newspaper or an official. The current automatic historical review covers selected exchanges. Creation, source changes and scroll births do not independently enter that queue. Many such events could reasonably stay private.

**Open question.** When the player conceals the origin of an effect, which consequences remain perceptible? A flowing source, a blocked source and a hidden source with visible output offer three versions of the same scene.

*Evidence* · [Object state and transformations](../game/engine/world.js#L197-L209) · [Scene context](../game/engine/story.js#L25-L40) · [Historical review eligibility](../game/engine/audit.js#L1-L13)

## 2. Natural-language actions

**What I observed.** The action interpreter recognized the quantity in three requests but proposed a different substance each time.

| Player input | Material in the preview |
| --- | --- |
| I create 100 ml of saltwater | Water |
| I create 100 ml of heavy water | Water |
| I create 100 ml of sandstone | Sand |

These were previews. No incorrect creation was committed. The interpreter looks for a familiar material name inside the sentence, and the first match can win. The review screen gives the player a chance to catch the substitution.

**Why it matters.** “I create a glass of water” and “I create a pane of glass above the water” contain the same material names. The intended object changes with the sentence. A longer dictionary alone would leave this ambiguity.

**Possibilities worth discussing**

- Keeping the player's exact substance phrase visible beside the interpretation could make substitutions easier to spot. An unfamiliar material could remain in the player's own words.
- One short clarification might be enough when the distinction matters. “Do you want the water alone, or a glass as well?”
- The existing distinction between Action, Speak and out-of-character questions offers a useful comparison. “I create saltwater,” “I tell him I can create saltwater,” and “What would saltwater do here?” express different intentions.

**Open question.** Which interpretations feel safe to accept conversationally, and when does a preview help? A reversible gesture, a continuously flowing source and the last creation scroll carry very different stakes.

*Evidence* · [Interpretation and material matching](../game/engine/story.js#L104-L136) · [Material vocabulary](../game/engine/edition.js) · [Matter preview](../game/engine/app.js#L204-L216). The separate [Powers handoff](Powers-Tab-Handoff.md) proposes additional matching. These observations concern the reviewed release.

## 3. Autonomous character behavior

**What I observed.** I sent the same companion on two one-hour visits with different orders, “Find a missing ledger” and “Visit the station.” Both returned the same general report. The visit was complete and the outcome remained open. The game tracked the absence, return time and report. It also has more specific outcomes for room and price inquiries.

Elsewhere, the decade system already gives fictional historical actors personal aims and alternative outcomes. That provides an interesting point of comparison for close companions.

**Why it matters.** A cautious report avoids inventing success or spending money without permission. Yet a companion could come back empty-handed and still have something specific to say. “The clerk recognized the ledger’s binding. He wanted to know who sent me, so I left.” That would tell the player something about both the investigation and the companion.

**Possibilities worth discussing**

- An errand might produce an observation, an obstacle, or a decision the companion deferred. A follow-up could emerge through a letter, a witness or a later conversation.
- During a long absence, a companion might pursue a modest personal aim consistent with their authored traits. A loyal archivist could preserve threatened records while declining to reveal the player's identity.
- A quiet interval could remain quiet. A decade of elapsed time need not generate a decade of compulsory reports.

**Open question.** Where does personal initiative end and delegated authority begin? If the archivist finds the ledger for sale, would she reserve it, ask for funds, or simply report the price? Her authored loyalties, available money and prior instructions could each matter.

*Evidence* · [Errand resolution](../game/engine/world.js#L54-L61) · [Orders and reports](../game/engine/world.js#L217-L224) · [Companion constraints](../game/engine/life.js#L55-L66) · [Historical actors and goals](../game/engine/decades.js#L68-L88)

## 4. Persistent relationships

**What I observed.** I recorded “Kept my secret at the hearing” for a companion, then added six ordinary shared experiences. The original entry remained in the relationship record. I compared two prompts from the same point in the timeline.

| Question | Earlier confidence in narrator context |
| --- | --- |
| Can I count on you again? | Absent |
| Do you remember the hearing? | Present |

The game selects up to five memories using shared words and includes up to three recent relationship entries. Active promises and some historical commitments have separate handling. The test shows a limit in recall. It does not establish how a live model would answer either question.

**Why it matters.** A player may expect discretion earned years ago to influence a new request without having to name the original incident. Someone can trust the player with a secret and still refuse to lend them money.

**Possibilities worth discussing**

- A few defining moments could remain available alongside recent encounters. The character's reason for trusting someone might be more useful than a single friendship score.
- A memory could matter because the present request raises a similar issue, such as discretion, debt, danger or a broken promise.
- Characters could disagree about the same incident. The archivist remembers protecting a confidence. A clerk who saw her leave may suspect concealment. Neither automatically knows the other's motives.

**Open question.** What would change the relationship in a way the player could notice? A private warning, a refusal to put something in writing, or a willingness to vouch for the player could each convey a different kind of trust.

*Evidence* · [Memory selection](../game/engine/world.js#L102-L106) · [Promises and relationships in narration](../game/engine/story.js#L18-L29) · [Historical support and opposition](../game/engine/audit.js#L134-L141)

## One scene that connects the four questions

In 1923 the player asks Mira to keep a water source secret. A guard hears the flow stop. Mira later visits the station to learn whether anyone filed a report. Years later the player meets her again and asks, “Can I count on you again?”

What might still be physically present? What did the guard actually learn? How did Mira understand her authority at the station? Which part of their shared history gives the last question its meaning?

Several outcomes could be convincing. The interesting distinction is whether the player can trace the consequences back to what happened, who witnessed it and what each person chose.

---

**Scope and limits.** I compared the local review copy with GitHub versions of `app.js`, `story.js`, `world.js`, `audit.js`, `life.js` and `decades.js`. All 51 existing tests passed in an isolated build. The examples above came from additional synthetic engine and prompt checks. The dialogue examples under possibilities are illustrative. No live Perchance responses, player saves or production services were used for these checks.
