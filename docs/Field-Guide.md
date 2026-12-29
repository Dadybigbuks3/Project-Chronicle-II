# The Last Witness
## Project Chronicle II · Field guide

### Play from the story box

You can combine an action, spoken words and a private aside in one submission. For example, enter `I whisper to Mira, “Please keep this secret.” (How many unused scrolls remain?)` after creating Mira. The private answer uses the state before the action. Only Mira hears the whisper. Unquoted thoughts such as `I wonder whether I can trust her.` stay private.

To test a gift, write `I create 100 mL of heavy water on the window ledge.` Check the original phrase and the proposed material, then type `I confirm.` or `cancel`. A question about a glass of water asks whether to include the glass. Give one consequential action per submission. Try `I heat the ice.` or `I block the sand source.` once the corresponding creation exists.

To delegate, try `“Mira, check the station for a filed report. Return in one hour.”` Then `I wait one hour.` and `“Mira, what did you learn?”` A named visit defaults to one hour. Ask about the file number to follow up. Companion reports distinguish what they saw from what remains unknown. They cannot spend money, sign or disclose your identity on an ordinary visit. After a quiet month, some companions pursue a small interest and record it on their profile.

### Companion portraits

A confirmed scroll automatically queues a portrait. Open **People** and select the companion, or tap their name in a scene. Cloud stories archive each dated image and card on GitHub. **GitHub · verified** confirms a successful read-back. Device-only stories keep the files locally. Old saves can fill in missing portraits when opened.

Describe appearance and age in your own words. If you omit age, the draft assumes 25. Correct the draft before awakening. Someone who looks 28 in November 1923 appears 34 in January 1930. The artist makes new sittings each decade through 1990. Specify agelessness to keep the original forever. An immortal companion can still age. Youthful appearances use a fully clothed illustration. A consistent seed and feature description help preserve likeness, although faces may vary. An unsuccessful aging attempt leaves the earlier image available.

### People in the news

Select **World → Developments & people** to open a fictional participant’s card. Each card records the person’s occupation, age at first appearance, ambition and background. The story below it changes as events unfold. For example, you might see a radio engineer patent a filter and later learn whether the invention reached the market.

Perchance prepares these portraits one at a time in the background. The artist uses the period, region, job and physical description. The same photograph follows a person across the story, including branches that share their introduction. Local papers and decade editions use a newsprint version when their reports feature that person. Select a photograph to open the card. You can keep reading while the pictures develop.

**GitHub · verified** means the cloud archive read back the card and its image. In the saves repository, each folder under `saves/landsberg-1923/people/` holds a portrait, a readable README and a JSON card. A checkpoint manifest lists the character folders. A restored game retrieves the images separately. If generation or saving is interrupted, reopen the timeline on Perchance to resume. The card also offers **Retry now** after an error.

Local games keep new cards on this device. Use **Saves → Copy to cloud** to archive them. Personal photos and manually chosen alternative likenesses remain local. A standalone export contains the simulation record and excludes the generated images.

### Portraits through the decades

Open **World → Developments & people** and choose a participant. The strip below their biography shows the years you have reached. Select any year to see that portrait and the person’s age at the sitting. The choice only affects this view.

On 1 January of each new decade, Perchance prepares updated portraits in the background for fictional participants still active in the simulation. The game also fills gaps when you open an older save. A new sitting uses the original description and image seed, the new age and period, and details such as silver at the temples. The browser compares the composition with the debut portrait. This can catch large changes in framing and lighting. A generated likeness can still vary.

If both attempts differ too much, the card keeps the previous photograph with its original date. Select the year marked **Retained**, then **Retry now** to request another attempt. A pending portrait never holds up play.

Newspapers, dated reports and past conversations look back to the latest available photograph at the time of the event. A 1930 retrospective on a 1926 patent can therefore show the engineer’s 1926 portrait. Opening the link selects that year. In cloud play, each accepted portrait has its own GitHub folder and a link back to the first sitting. Earlier checkpoints and branches only show years they have reached. The historical reference collection and your personal photos stay separate.

### Getting started

Try **Wait → Next decade**. At each decade boundary, the game saves the transition, builds a provisional outlook, and opens a newspaper of the passing years. Select **World → Developments & people** to meet fictional participants and affect their plans. Return to **Desk → Decade papers** to reread or branch from an issue.

**[The world through 1990](Historical-Simulation.md)** · Try World → Next report to let events come to you, or open Start an initiative and choose whom to approach. Changes & causes explains why history held or changed.

Your first moment is at 9 p.m. on 11 November 1923, in a locked cell at Landsberg. A tin cup holds 250 mL when full. It is empty. The only other person in the cell saw you arrive. Your three scrolls are still in your coat.

**For a quiet opening**, enter `“Does your shoulder hurt?”` including the quotation marks. Use `(What time is it?)` for a private question.

**For an experiment**, choose Create → Place a clone. Enter Water as the fixed output, leave the rate at 10 mL per second and select the tin cup. Review the placement and accept. Type “Wait 24 seconds” in Action. Open Create to see 240 mL. Wait another second to reach the rim. At one minute, 350 mL has overflowed. You can block the source, let time pass, and resume without a surge. Witnesses may hear a sound or see the result without learning the cause.

**To leave**, call the warder, wait for the round, and travel to the corridor. Choose Places → Request an escort out. Take the records desk route to the gatehouse and go to the market. A formal report can make the officer ask for a name. Set one in Desk → Rules & identity. The gate also accepts an access change you have already established through play.

**To start a different life**, take two shifts for one employer. Look in the desk for a reference. Visit the watchmaker before noon, send a report to the newspaper, or buy a room night and claim it at the Stag. Travel farther adds a connected destination with a description and travel time you supply.

## Powers and creation scrolls

Open **Powers** to search 254 entries by name, code, behavior or consequence. Filter by Elements, Forces, Walls, Life or Editing. Try `WATR` to read about water. Browsing costs no time and casts nothing. The narrator uses relevant entries to describe what can happen. Flow, quantities and the existing material rules still use the game engine. The catalog does not add a particle simulator.

Each entry pairs **In your world** with **If careless**. For example, a cold flame can split a pipe whose leak only becomes obvious during the thaw. Extreme outcomes depend on scale, exposure and circumstances. These are narrative possibilities. For black holes, volume alone is insufficient to settle the outcome.

**The clone exception** applies to CLNE, BCLN, PCLN and PBCN. Choose one output and a rate in **Create → Place a clone** or write “I place a powered clone that produces sand at 10 mL/s beside the door.” Contact never selects or changes the target. A gold ring touching a sand source stays a single ring. The source keeps producing sand. Block and resume control flow, and removing a source leaves its earlier output in the world. Breakage and special activation conditions are narrative details.

The catalog draws on [The Powder Toy source](https://github.com/The-Powder-Toy/The-Powder-Toy/tree/302ef02aa7712f4da5b6621a82f8249c96b92913/src/simulation). Physical references include [CERN on antimatter](https://home.cern/science/physics/antimatter/), [CERN on hypothetical microscopic black holes](https://home.cern/science/physics/extra-dimensions-gravitons-and-tiny-black-holes/), [NASA on gravitational effects](https://science.nasa.gov/universe/black-holes/) and [CDC on radiation exposure](https://www.cdc.gov/radiation-health/about/health-effects-of-radiation.html).

1. Write `I create a homunculus named Mira, a level 80 archivist. She looks 28 and has green eyes, a black bob and a charcoal wool jacket.` The composer switches to **Scroll**.
2. Continue with `She is ageless, remembers every page she reads and can feel pain.` Check the name, level, traits, portrait age, aging rule and how she can be harmed.
3. Write `I awaken Mira.` to spend the scroll. For a separate preview with editable portrait age and agelessness, type `/awaken`. **Discard** keeps the draft.

Switch back to Narrative to pause. Enter `/scroll` in Narrative to resume, or `/scroll cancel` to clear the draft. To recover a saved draft from the former Gifts form, use `/scroll draft 1`, `2` or `3`. To specify the whole design yourself, including in the offline edition, use `/scroll exact Mira | 80 | Immortal archivist with perfect recall | Can feel pain`, then `/awaken`.

Perchance processes conversational drafts. The game stores them on this device, outside the campaign journal and cloud archive. Confirmed companions travel with your save and appear in **Powers** and **People**.

## Telling the story

| Control | Effect |
|---|---|
| Narrative | Write an action such as `I wait one minute.` or a thought such as `I consider my options.` |
| Quotation marks | Speak in your own words. Name the listener or use the focus selector. Others nearby can usually hear. |
| Parentheses | Ask outside the fiction without passing time. The two Insert options wrap the selection in quotation marks or parentheses. |
| Scroll | Draft a companion without advancing time. Use /awaken for review. |
| Stop | Cancels the pending response. A late answer cannot spend a turn. |
| Guide | Examples, identity, rulings and a check for an uncertain attempt. The same attempt keeps its roll on a retry. |
| № beside an entry | Inspect that turn, correct continuity, or branch before or after it. |
| Saves → Reading preferences | Adjust type size or review each ordinary response before it becomes part of the story. |

A second Perchance AI checks your saved actions and dialogue against the accepted replies. It applies supported historical consequences automatically. **History** beside the composer shows the reading queue and links to the relevant exchanges. A major jump waits for the queue before resolving future decisions. The engine still handles time, travel, inventory and powers. A line of dialogue cannot spend a scroll or create an object.

When reviewing a scene, use **N|** for description and the displayed speaker code followed by **|** for speech. A shared memory is witnessed by everyone present. Use a private Notebook entry for anything they cannot know. If a reply is inconsistent you can rewrite, edit, or discard it. A later narrative correction does not undo physical changes. Fork before the disputed turn to change those.

## People and the historical register

Open People → Portrait register. Fourteen cards appear in the opening year. Select Include later years to search all 72 by person, year or role, from 1923 through 1990. A year dates the role on the card. The source photograph can be older or newer. The credit and original file link identify it. External biographies can reveal later events.

A recognized name or unambiguous surname in narration can open a reference. A matching named speaker draws their picture from the register. A reference does not arrange a meeting. After an encounter has been established, describe it under Record an introduction and review it. Disguises suppress the identified speaker portrait. The reference library is outside the fiction.

Each card offers Alternative likeness. Perchance generates a photographic interpretation for the relevant period, labeled AI reconstruction. Choose Use photograph to undo the override. Local files and generated alternatives remain on this device. They are excluded from GitHub checkpoints. Twelve fictional townspeople have original etched illustrations.

## Powers and time

- **Powers** shows your standing abilities, the searchable catalog, remaining scrolls and created companions.
- **Create** controls one-off matter, fixed sources, named substances, heating, cooling, contact, handling and panel fit. The glass tool uses straight clearance and a volume estimate. Support, loads and unusual reactions need an agreed ruling. The meter tracks emitted volume and overflow.
- **Scrolls** start with a prose description or `/scroll`. Awaken a named companion in prose, or confirm the separate preview. Only the final confirmation spends a scroll.
- **Wait** can advance seconds through years. An agreed interruption can shorten a wait. Year shortcuts advance 365 days. The calendar itself includes leap days. Long jumps preserve unfinished work and continuous effects.
- **Desk** contains the notebook, correspondence, documents, photographs and the market ledger. A transmitted claim and a verified fact can disagree. The historian’s view holds a dated baseline. Record a change and its cause when a different personal or public decision changes dependent events.

The historical calendar runs through December 1990. The Bavarian market index responds to shortages, policy and relief using the game’s existing 1923 accounting unit. Dialogue, private decisions and alternate outcomes are fiction. Unmodeled consequences of free-form scenes can be recorded under World.

## Saving, branching and recovery

1. Check the line below the composer. **Local** means the active story lives on this browser. **Cloud confirmed** means D1 has accepted the turn. The cloud copy is the one to continue on another device.
2. Open Saves to see **Archived through turn N**. GitHub checkpoints run on first upload, every ten turns, around major changes, and on demand. Archive now accepts a label. The first label for a given revision is retained. End session requests a checkpoint. Ordinary browser close cannot guarantee this request.
3. If an archive is pending, play can continue on D1. Use Refresh to check it. A background job retries and verifies the exact GitHub commit before marking it complete. A timed-out turn can use Retry same turn. If two tabs disagree, reopen the confirmed version before continuing.
4. For a different phone or computer, open Saves there and copy its ID. In the paired browser open Saves → Devices, enter that ID and approve. Check pairing on the second device and Open the hosted timeline. Anyone holding an approved browser can open your hosted saves.
5. **Checkpoints** retrieves previous revisions. **Find archive** searches the GitHub folder even if a timeline is missing from the current list. Verify the date, scroll count and last scene in Recovery preview. Restore in new slot makes a separate local timeline. Use Copy to cloud to give that branch its own hosted copy.
6. Export save writes a portable JSON backup. Import a backup checks the contents and replays it in a new slot. Local forks also remain local until copied to the cloud. Desktop and phone storage are separate. Clearing site data removes local-only play and device pairing.

The standalone HTML embeds the portrait bank. Open it in a modern browser that supports IndexedDB. It works with direct actions, file recovery and manual scene writing. Perchance provides live AI text and image generation. Cloud pairing is restricted to the hosted game.

## Historical sources and art

The period research links are accessible at Desk → History. They include the [Historical Lexicon of Bavaria](https://www.historisches-lexikon-bayerns.de/Lexikon/Artikel_44344), the [US Holocaust Memorial Museum](https://encyclopedia.ushmm.org/content/en/article/beer-hall-putsch-munich-putsch) and the [German Historical Museum](https://www.dhm.de/lemo/kapitel/weimarer-republik/innenpolitik/waehrungsreform-1923). The [portrait register](https://github.com/Dadybigbuks3/Project-Chronicle-II/tree/main/portraits) includes an individual source, credit and license record for each image. The WebP versions are resized reproductions. See the [Wikimedia Commons reuse guide](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia).

The twelve original townspeople use a single illustration generated with the built-in ImageGen tool. The production prompt is preserved below.

~~~text
An illustration asset for a literary game. A single contact sheet in 4:3 landscape format. EXACTLY 12 square character portraits in THREE ROWS of FOUR equally sized squares, aligned, no margins, zero gap, no writing. Faces of 12 entirely fictional ordinary adult townspeople in a small German town circa 1923. Traditional etched ink illustration. Warm ivory paper, muted tea wash, petrol-black shadows, fine crosshatching, softly textured plain backgrounds. Each face centered and filling its own square with the entire head in frame. All characters have different faces, expressions, dress and personalities. ROW 1 left to right: male night watchman 37 with short moustache and peaked cap, male clerk 24 in round glasses, female nurse 48 in white head cap, gatekeeper 52 heavy grey moustache and cap. ROW 2: male food merchant 41 unshaven in flat cap; female innkeeper 56 full face silver hair in a bun; female watchmaker 31 with bob and tiny spectacles; female bookbinder 29 loose curly hair. ROW 3: male typesetter 35 thin face short beard, female postal clerk 43 high blouse and pinned up hair, male porter 23 with cap, female journalist 27 in cloche hat. No lettering, no symbols or insignia, no frame or margin. 4 columns, 3 rows.
~~~

