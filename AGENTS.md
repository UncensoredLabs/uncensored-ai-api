# Public repository boundary

- Public commits use `UncensoredLabs <accounts@uncensoredlabs.dev>` for author and committer. Keep this identity scoped to this repository; do not import unrelated Git history.

- This repository contains only public UncensoredLabs guides and original examples. Never copy private platform source, Git history, deployment configuration, secrets or customer data into it.
- Verify catalog prices/limits with the public `/v1/models` endpoint and date snapshots. Link live performance rather than inventing fixed latency, uptime or speed guarantees.
- Run `node scripts/check.mjs` and parse Python examples before publishing. Paid inference is not part of these checks; report separately whether it was exercised.
- Examples use application API keys from environment variables, Chat Completions and disabled automatic retries. Account sign-in keys are different credentials.
