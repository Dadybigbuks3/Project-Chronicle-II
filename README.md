# Project Chronicle II · The Last Witness

A private Perchance alternate-history project. The current game is an early local prototype. The new hosted save architecture is in testing.

- [Project scope](docs/Chronicle-II-Scope.md) · [Interactive offline edition](docs/Chronicle-II.html) — download and open in a browser.
- [Perchance prototype setup](game/perchance/Setup.txt) · [HTML pane source](game/perchance/Chronicle.txt)
- [Integration results and retest procedure](integration/README.md)
- [Private save archive](https://github.com/Dadybigbuks3/Project-Chronicle-II-Saves)

The first synthetic checkpoint was recovered through an authenticated relay. Cloudflare does not yet have its own private GitHub credential. The hosted QA endpoint is disabled. The existing Chronicle campaign is separate.

Keep saves, credentials and session data out of this repository. Run `node --test integration/probe.test.mjs` with Node 24+ for the local transport regression test.
