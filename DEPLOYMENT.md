# Deployment boundary — 2026-12-04

## Current authority
Production remains hosted by the original GreenKappa Labs repository and existing authenticated Cloudflare Worker. This canonical independent repository contains **no deployment job and no authorization to deploy**. Do not run Wrangler deploy from it. The inherited original config remains recoverable from baseline commit d2adcf1715c1e633d766780ad018d1271be201b2; it is no longer the default in current source.

## Isolated staging configuration
`studio/vector-forge/worker/wrangler.toml` now names `inklith-lite-staging`, with workers.dev and preview URLs disabled, no routes, no account ID, no external service bindings, and keep_vars disabled. QUOTA and LIBRARY Durable Objects are local classes with their own staging migration history; do not bind production namespaces. This configuration has not been deployed. The independent CI checks the configuration for isolation; it does not validate Cloudflare provisioning or prevent deliberate CLI overrides.

## Authorized future staging procedure
1. Approve target account, service name, access approach, costs and staging scope; do not alter production build connections, domains or hooks.
2. Pin a reviewed Wrangler version, run a local build and dry-run only, record exact source SHA and artifact. Review resulting metadata and ensure it names the staging service, not production. No remote resource creation in this gate.
3. Obtain explicit authorization for staging provisioning. Use separate staging secrets and storage; omit the AI provider key for deterministic acceptance. Verify no production credentials/data copied. Use synthetic artwork only.
4. After authorized staging access, verify release SHA, signed-out denial of assets/APIs, signed-in local edits, session expiry/logout, staging library isolation, PSD acceptance and real iPad workflows. No claims of live success from local CI.
5. Production migration is a distinct decision: obtain authorization; backup/export production data, test restore, inventory storage and secrets without copying secret values, choose a reversible routing/build cutover, verify exact SHA and representative authenticated workflows. Roll back to the prior known-good production deployment/routing if any gate fails. Do not delete the original Worker or namespaces as part of cutover.

## Rollback
No production changes have been made. The last verified code candidate before this configuration-only safety pass is 3e6efe4fec1f47835102d8e5f50e9e1c36399022. Revert the staging commit if necessary, not production resources. Never place a production Worker name back into the default canonical config.


## Canonical integration versus production release — 2026-12-09
The independent quality workflow includes a one-way mirror into the original GreenKappa Labs production source branch. Ordinary main pushes and PR merges run quality only. Synchronization requires a separate manual workflow dispatch on main with `release_production: true`, after explicit release authorization and full quality success. The destination workflow and live revision still require independent verification. Do not dispatch this option merely to test a candidate. This gate supersedes any earlier automatic mirror-on-main behavior; existing destination credentials, protected config and mirror checks remain unchanged.
