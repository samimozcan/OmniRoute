# v3.8.56 Terra / Cmd+K / Combo Builder image candidate

Upstream: v3.8.56, 1644dcc888f310047d4938f003ea535579475485 (published 2026-12-24).
Reviewed source: 1f9f412da4110ba08919413e635b47dc943384f3. Previous v3.8.55 fork patches were ported onto the pinned release without replacing upstream changes.

- Retain native OpenAI Responses Terra effort and thinking normalization; keep canonical effort and explicit opt-outs. Preserve nested Responses metadata and upstream translator additions.
- Retain Cmd+K frequency sorting, preference persistence, focus behavior, and en/tr/pt-BR/vi translations.
- Preserve cleanup of retired OpenAI reporting metadata and secret handling; do not restore retired reporting or provider-file-cache routing.
- Keep endpoint-specific Combo Builder filtering. A successful catalog remains available when alias, provider-node, or pricing requests fail. Distinguish an empty capability from a failed catalog response; offer retry and show status. Do not weaken management authentication or capability validation.
- Test the modal loader, configured search/fetch targets and endpoint routing alongside prior focused regressions. Use release/candidate full npm test commands and native amd64/arm64 builds with startup/restart and disposable volume checks.
- Full-suite timeout is explicitly incomplete, never reported as passed. Detected test failures block publication. Publish only new source-specific tags after required jobs; retain earlier tags. No deployment or modification of live data.
