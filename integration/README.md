> Historical test. The [automated GitHub App trial](automatic/README.md) supersedes this relay for the fixed QA checkpoint.

# Project Chronicle II · Integration test 01

**29 December 2026 UTC · Passed with a signed-in relay.** An anonymous Perchance editor round-tripped a fixed, synthetic water fixture through an isolated personal Cloudflare Worker, D1 and a private GitHub repository. No actual campaign data was used. The relay ran through the authorized development connections. No unattended archive job, player login or installed GitHub App was configured.

## Results

| Boundary | Observation |
|---|---|
| GitHub | Both repositories were created as private. The test used a new Git tree and one commit for the manifest and checkpoint. Main advanced without force. |
| Perchance → Worker | The initial fetch failed for an unresolved reason. A GET then reported empty. The next submission succeeded from the same editor. The origin was allowlisted for this temporary test only. |
| Worker → D1 | First fixture returned 200 created. A duplicate returned 200 replayed. A changed fixture with the same ID returned 409. An unknown ID returned 422. |
| Worker → GitHub without credentials | The repository metadata check returned 403 and later 404. No private content was returned. The cause of the initial 403 was not established. |
| D1 → signed-in relay → GitHub | Read one D1 row, verified the fixed payload and published the [private checkpoint](https://github.com/Dadybigbuks3/Project-Chronicle-II-Saves/commit/62bac0d565ae36d10f5074af25307b5c1e2949af). |
| GitHub → relay → D1 | Fetched the manifest and checkpoint at that exact commit, validated ID, units, revision and full equality and put the recovered value in a separate archive column. First update changed one row. Duplicate changed zero. |
| D1 → Worker → Perchance | On editor reload the returned archived object matched every original field. Further submissions replayed or failed as expected. Final query found one row and one matching archive. |
| Isolation | New QA Worker and D1 named chronicle-ii-qa-v1 in the personal account only. Public workers.dev and preview routes were disabled and confirmed disabled after the test. QA database and Worker retained for further tests. |
| Local regression | Node test passed using real in-memory SQLite, a D1 interface shim and a mocked unauthenticated GitHub response. It also checks preflight, wrong origin and expiry. |

The fixture describes 60 seconds at 10 mL/s, a full 250 mL cup, 350 mL outside and three unused scrolls. It is a fixed transport test. It does not run AI, simulate water, prove concurrent writes or recover a deleted production database. The hard-coded fixture check also rejects malformed retries before general business logic. Do not reuse this endpoint for player data.

## Reproduce

Run `node --test integration/probe.test.mjs` from the repository root with Node 24 or newer. This local check requires no credentials or network calls. The live trial additionally used the following steps.

1. Provision a new isolated disposable D1 table using schema.sql and bind it as DB to probe.mjs. Set ORIGIN to the measured Perchance editor origin and EXPIRES to a short future Unix timestamp in milliseconds. Use no production bindings.
2. Use a new minimal generator with a simple output list. Replace the placeholder in perchance.html with the QA endpoint, then paste the HTML in that draft. Never insert credentials. The origin check is a browser filter, not player authentication.
3. Submit the sample, retry, and test both invalid requests. Read the one expected record through the authenticated Cloudflare admin connection. For a rerun, use a new isolated QA archive path and preserve the original proof.
4. Serialize the exact parsed payload into a checkpoint, create its manifest and publish both in a single private commit. Verify the head and read back both files at that revision. Compare with fixture.json before any database update.
5. Bind the restored JSON string, revision, turn ID and original JSON to the guarded update below. Retry once, check the counts and reload the editor to verify the restored object. Shut down the QA route.

~~~sql
UPDATE probe SET archived=?, archive_revision=?
WHERE id=? AND payload=? AND archived IS NULL;
~~~

Worker upload identifiers were 18b738739f9a42b18e8a3f508fcbd6e8 and fd96367642ed46e1ab446326f84ae999. The latter adds status classification to the anonymous check. The editor file is a cleaned copy with a placeholder endpoint. No production deployment was changed.

## Remaining gate

A separate server-side identity scoped to the saves repository must archive a new synthetic revision and read it back without an operator. Test owner authentication, denial after revocation, stale-head rejection, two devices, a new recovery slot and published iPhone Safari behavior. Keep QA data excluded from the playable campaign list.
