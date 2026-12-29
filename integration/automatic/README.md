# Integration 02 · Automated private GitHub saves

**Live test passed on 29 December 2026 UTC.** An isolated Perchance editor in Edge submitted a fixed synthetic record to a personal Cloudflare Worker. The Worker wrote the record to QA D1, authenticated as the installed GitHub App, created one private commit, verified its contents, then restored from the commit. There was no operator relay or GitHub credential in the generator. The external route and preview URLs were disabled and checked afterward.

## Evidence

- [GitHub installation](https://github.com/settings/installations/198830540) for Chronicle II Saves 152246330. App ID 6443920. Personal owner Dadybigbuks3. GitHub reported one selected repository, Project-Chronicle-II-Saves, with Contents read/write and metadata read.
- [Private commit bc466ea](https://github.com/Dadybigbuks3/Project-Chronicle-II-Saves/commit/bc466ea414bc6e5cf8d4c1d7382c48de4af23098) was authored by the app bot. The only changed file was [the QA snapshot](https://github.com/Dadybigbuks3/Project-Chronicle-II-Saves/blob/bc466ea414bc6e5cf8d4c1d7382c48de4af23098/qa/automatic-cup/checkpoints/r000002.json). A separate read-only check found its exact expected contents. The branch head remained unchanged across repeats.
- Fixture revision 2, 75 seconds at 10 mL/s, 250 mL in the cup, 500 mL outside and three scrolls remaining. The harness verifies a known data structure. The scenario engine and AI were not involved.

| Check | Observed |
|---|---|
| Restore before saving | 404, no verified checkpoint |
| First save | 200 archived. The Worker read back the file at the new commit and matched the Git blob ID before confirming. |
| Identical retry | 200 replay with the original commit |
| Same ID, altered scroll count | 409 rejected |
| Unexpected turn ID | 422 rejected |
| Restore by turn ID | 200 restored into a new QA slot. Only the commit and blob references came from the existing receipt. The response was equal to the input. |
| Restore after editor reload | 200 reverified from GitHub |
| Recovery without local receipt | 200 cold-restored. The Worker queried main history by the known path, fetched the file at that commit and inserted it into a separate table verified empty before the trial. |
| Cold recovery after reload | 200 cold-reverified. A separate D1 query found one matching recovery row including identical payload, blob and commit. |

## Operational notes

Cloudflare Worker **chronicle-ii-archive** used compatibility date 2025-09-01 and nodejs_compat. QA deployment 4a8890f9-dc76-4f47-a8af-bcba424b93af ran the first test. QA deployment ab9a17cd-d7bd-4ae9-99dc-8bdd95d8cbfa added cold recovery. These were test deployments only. The older campaign Workers were untouched.

The GitHub manifest exchange was completed in a temporary Worker registration handler, which was removed. A disabled webhook URL was supplied for manifest validation. The private PEM was encrypted using AES-GCM and stored only as ciphertext in the CONFIG database. The wrapping key is a separate Worker secret. Preserve the WRAP secret binding across deployments. If lost, provision a replacement GitHub App key through a secure administrative flow. Do not put private keys, tokens or the contents of the configuration database in source, logs or backup checkpoints.

The runtime signs short-lived app assertions and requests installation access only for the specified private repository. It verifies the expected owner, installation selection, repository ID, visibility and default branch. The QA endpoint accepts a single fixed sample at a hard-coded path during a short test window. Its origin filter is not player authentication. Do not use the QA route for real player data.

## Rechecking in a controlled test window

1. Preserve the existing CONFIG binding and WRAP secret. Bind QA to an isolated database with the tables in qa.sql. The config.sql file documents the configuration schema and contains no key.
2. Use a temporary ORIGIN matching the measured Perchance frame and a short UNTIL Unix time in milliseconds. Enable the test Worker only for the trial. Use archive.mjs with nodejs_compat.
3. Open a disposable minimal Perchance editor. Set the lists pane to `output = Archive verification` and use perchance.html in the HTML pane. The included file targets the disabled QA Worker. Keep it separate from the game.
4. Run the round trip. Reload the preview, restore by ID and recover without a receipt. The original fixture will replay or recover from the existing file. For another first-write test, use a new fixed fixture, turn ID and unused QA path and an empty test slot. Never overwrite earlier evidence.
5. Verify the app bot commit and D1 rows, then disable external and preview routes. An error during recovery must leave the source archive intact.

## Remaining production work

The cold test assumes a known file path, an intact GitHub installation and intact access to CONFIG and WRAP. It does not simulate losing those credentials. The QA save uses one immutable file, not a complete campaign manifest. The fixture is checked against an expected value in the test code. Before enabling real saves, add player authentication, per-campaign access control, dynamic state validation, edition-aware restore, queued multi-file checkpoints, concurrent-write and token-expiry tests, and a published-device trial. The original playable prototype is still local.
