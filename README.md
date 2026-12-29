# Project Chronicle II · The Last Witness

A private Perchance alternate-history project. The current game is an early local prototype. The new hosted save architecture is in testing.

- [Project scope](docs/Chronicle-II-Scope.md) · [Interactive offline edition](docs/Chronicle-II.html) — download and open in a browser.
- [Perchance prototype setup](game/perchance/Setup.txt) · [HTML pane source](game/perchance/Chronicle.txt)
- [Automated save and restore results](integration/automatic/README.md) · [Earlier relay test](integration/README.md)
- [Private save archive](https://github.com/Dadybigbuks3/Project-Chronicle-II-Saves)

The installed GitHub App completed an automatic save and exact restore from Perchance through Cloudflare. Recovery from repository history also passed. The test route is disabled. The playable prototype still uses local storage. The existing Chronicle campaign is separate.

Keep saves, credentials and session data out of this repository. Run `node --test integration/probe.test.mjs` with Node 24+ for the local transport regression test.
