# Living world and companion portraits

The [discovery report](Living-World-Discovery.md) describes four situations where the narrator had too little evidence to act on the recorded state. The examples below work in the main story box. Enter each line separately, without adding quotation marks around the actions. Use the cloud timeline on Perchance for automatic GitHub portraits.

## A scene to try

1. `I create an ageless homunculus named Mira, a level 80 archivist. She looks 28 and has green eyes, a black bob and a charcoal wool jacket. She can feel pain.`
2. Read the draft and correct any details in prose. Then type `I awaken Mira.` This spends a scroll. To see a separate review first, use `/awaken`.
3. `I create a hidden fixed source of sand at 10 mL/s behind the bed.` Check the proposed material, rate and position. Type `I confirm.`
4. `I whisper to Mira, “Please keep this secret.” (How many unused scrolls remain?)`
5. `I wait one minute.` Then `I block the sand source.` The source has emitted at least 600 mL. Time spent speaking contributes to the total.
6. `“Mira, check the station for a filed report. Tell no one. Return in one hour.”`
7. `I wait one hour.` Then `“Mira, what did you learn?”`
8. `“Mira, ask for the file number.”` starts a follow-up. Later, try `“Mira, can I count on you again?”`

A question in parentheses stays outside the fiction. The game answers it from the state before any accompanying action. Only the story portion reaches the journal. Quoted speech can give a companion an order. Quoting a description of a gift cannot invoke it. Write thoughts explicitly with wording like `I think about…` to keep them private. Use one consequential action per submission. The game can combine that action with speech and an aside.

## 1. What is visible now

The engine supplies the current material, amount, motion and placement ahead of optional narration context. Heat 200 mL of ice on the ledge and the current scene says **Water**. An eyewitness can still remember seeing ice. A blocked 10 mL/s sand source leaves a settled pile and accumulates no catch-up volume.

Concealing a source normally leaves the output visible. The source form also lets you screen the output. A nearby observer gets the visible part. A warder in the hall can hear the start and stop of a sufficiently loud flow or the sound at the tin cup. The sound conveys no material, creator or mechanism.

At a public site with an independent witness, a sudden appearance, conspicuous flow of at least 10 mL/s or display of at least 10 L can leave local news. The engine groups repeated incidents by place, kind and month. The public report becomes available after two days and can inform future developments. The history reviewer receives a redacted observation. A sighting alone cannot enact a policy or establish a named person’s fate. Authored abilities, placement secrets and the text of the scroll stay out of this report.

## 2. What the player intended

The composer separates parentheses, quoted dialogue and unquoted words before looking for commands. Its creation draft shows the requested phrase alongside an exact catalog match or the original custom material. Try `I create 100 mL of heavy water.`, `I create 100 mL of saltwater.` or `I create 100 mL of sandstone.` A glass of water prompts a choice between water alone and a glass as well. For a pane, enter dimensions such as `396 x 596 x 4 in 400 x 600` in millimetres. Reply `I confirm.` or `cancel` to the draft. Unfamiliar materials carry their stated identity. The engine does not simulate a full chemistry model.

## 3. What companions do away from you

Give a named companion a concrete objective and return time. A direct errand defaults to an hour. A short trip limits what they can see. A missing ledger leads to an index and a question about the year. A station inquiry distinguishes public notices from records behind a counter. Repeat visits can build on earlier inquiries. Discretion, the companion’s authored traits and known confidences shape the report. An errand grants no authority to spend, sign or reveal the player’s identity.

Reports persist with the person, including across save and restore. Some archivists, healers and engineers pursue a small personal task over a quiet month. This appears on the character’s profile and is capped at one initiative per decade. The errand outcomes use authored rules. Perchance handles the subsequent conversation.

## 4. What a relationship means

Memory retrieval combines recent encounters, relevant words and the personal significance of discretion, debt, danger and commitments. A request for trust can surface an old confidence even after six unrelated conversations. A request to borrow money prioritizes the history of repayment. The narrator receives guidance to express a boundary, hesitation or choice. A request for secrecy and a reply agreeing to keep it are different memories. A whisper to a named listener limits the exchange to that person. The game does not assign a universal friendship score.

## Portraits, dates and recovery

The confirmed description and original creation turn identify each companion. The background artist extracts stable features and reuses the first portrait’s visual study and seed. A new sitting is scheduled on 1 January each decade through 1990 for companions who age. Age advances on the anniversary of creation. A design made in November 1923 at an apparent age of 28 appears 34 in January 1930. The default is 25 when no age is stated. Immortality alone permits normal aging. Ageless designs retain a single likeness. Young appearances use a fully clothed, illustrated treatment.

Open **People** and the companion’s profile for the original design and dated portraits. A dated conversation or newspaper can show only an image available by that date. A public appearance may be illustrated without disclosing a private scroll. Composition checks can retain an earlier image if the new one differs too much. They cannot guarantee identical facial features.

The cloud archive stores the image, card and readable summary under `saves/landsberg-1923/people/` in the saves repository. **GitHub · verified** means the files were read back. Device-only stories stay local. Reopening an older timeline derives the portrait from its original scroll and queues missing images. Previous turns replay under their original rules. Branches share portraits for the same creation, while newly created people get their own identity.

## Implementation and checks

- [Narrative parsing, observations, errands and memory](../game/engine/living.js)
- [Scene prompts and replay](../game/engine/story.js)
- [Scroll conversation and creation drafts](../game/engine/powers.js)
- [Dated companion identity](../game/engine/sitter.js), [Perchance album](../game/engine/album.js) and [GitHub archive](../game/engine/album-service.js)
- [Regression scenarios](../game/engine/living.test.mjs) and [release verification](Release-Verification.md)
