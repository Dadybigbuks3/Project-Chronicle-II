# Project Chronicle II · The Last Witness

**[Living world and companion portraits](docs/Living-World-Solutions.md)** · Write actions and thoughts normally, put dialogue in quotes and ask private questions in parentheses. Describe a companion, correct the draft and awaken them by name. Cloud stories preserve their dated portraits in the saves repository.

**[Powers and creation scrolls](docs/Field-Guide.md#powers-and-creation-scrolls)** · Explore 254 abilities and effects. Design companions in conversation with `/scroll`, then type `/awaken` to review. The scene’s Create shortcut opens matter, fixed sources and glass fitting.

**[Portraits through the decades](docs/Field-Guide.md#portraits-through-the-decades)** · Browse dated likenesses on a fictional participant’s card. An old newspaper selects a photograph from the time of the report. Each accepted sitting keeps its own GitHub record.

**[Illustrated character cards](docs/Field-Guide.md#people-in-the-news)** · Perchance creates a period portrait and biography as each fictional participant enters the simulation. Select a photograph in a newspaper to follow that person’s story. Cloud timelines save these cards to the private GitHub archive.

**[The turn of the decade](docs/Historical-Simulation.md#the-turn-of-the-decade)** · Follow new people and original developments shaped by your actions. Long waits stop for a checkpoint and a retrospective newspaper at each decade boundary.

[Automatic historical review](docs/Historical-Simulation.md#automatic-historical-review) checks accepted exchanges in the background, applies supported consequences and resumes unfinished work from the journal.

**[The world through 1990](docs/Historical-Simulation.md)** · Open World to read incoming reports, organize initiatives, contact historical figures and trace the consequences of your choices.

A single-player historical sandbox for Perchance. Begin in Landsberg on 11 November 1923. Create matter, shape three independent companions, follow the evidence of an impossible arrival, or take the gatehouse route to an ordinary trade.

- [Field guide](docs/Field-Guide.md) and [verification record](docs/Release-Verification.md)
- [Download the standalone game](Play-Chronicle.html) using GitHub’s download button, then open the HTML locally. All 72 historical portraits are included. Perchance supplies the generative features in the hosted edition.
- [Portrait register](portraits/README.md) with individual cards, image files, credits and the machine-readable index
- [Perchance panes](game/perchance) and [engine, tests and save service](game/engine)
- [Original scope revision 3](docs/Chronicle-II-Scope.md) and [prior interactive design](docs/Chronicle-II.html)

## Rebuild

Use Node 24 or later. The build uses the standard library. From game/engine run the following commands.

~~~sh
node build.cjs
node --test engine.test.mjs release.test.mjs recovery.test.mjs history.test.mjs assessment.test.mjs decades.test.mjs album.test.mjs powers.test.mjs living.test.mjs
~~~

The HTML pane is self-contained apart from the public historical images, Perchance plugins and optional cloud connection. The downloadable edition inlines the bank. The service authenticates an approved browser and writes private, versioned checkpoints using the GitHub App. This repository contains code and public game assets. Keep credentials, personal campaigns, device configuration and generated backups outside it.

The dated roles are reading aids. Real people are fictionalized for alternate-history play. No dialogue is represented as an archival quotation. Image rights and source links are recorded per card.

