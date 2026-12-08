# INKLITH production mirror

Canonical source: Trevlabev/INKLITH main. Destination: Trevlabev/GreenKappa-Labs feature/vector-forge-studio (existing Cloudflare Worker). Main pushes and manual runs first execute independent quality; only successful main jobs synchronize. Configure GKL_REPO_SYNC_TOKEN as an Actions repository secret with Contents read/write on the destination repository. No token in source.

The bridge copies only three tracked studio subtrees, retains the pinned production Wrangler configuration, excludes the canonical staging-only boundary test, and records the exact canonical commit in PRODUCTION-MIRROR.json. It checks expected Git blob identities, rejects independent destination edits and non-fast-forward pushes, and never copies workflows, credentials or runtime storage. If the production config or source isolation contract changes, stop and review. Do not edit the mirror directly.

A successful sync is not a verified deployment. The destination's existing INKLITH unified release workflow checks the Cloudflare Worker and exact mirror commit. Inspect its run and the live /api/release endpoint. Rollback is an ordinary reviewed revert on canonical main followed by the same pipeline; emergency Worker rollback remains a provider-side action. Do not force-push. If a manual emergency mirror edit is needed, reconcile before resuming. The existing Worker, Durable Objects, auth secrets and URL are unchanged. Token expiration requires rotation in Actions secrets.

## 2026-12-08 mirror correction
The first main release passed quality and exact staged-tree checks but stopped at a redundant Git whitespace gate (exit 2). The mirror now validates exact approved blob identities and allowed paths without rewriting or rejecting source formatting. A real temporary Git repository regression reproduces the old failure and confirms preservation plus rejection of changed source bytes.
