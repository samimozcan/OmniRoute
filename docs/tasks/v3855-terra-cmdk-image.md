# v3.8.55 Terra / Cmd+K image candidate

Upstream: v3.8.55, 07315b10ac3293c54187b125a8041b097937bd19 (published 2026-12-06).
Reviewed source: aa8bc6b99986e2722cf3aa3af597649702353d96. Previous v3.8.54 fork patches were selectively applied, not rebased from main.

- Terra: the upstream OpenAI helper is byte-identical to v3.8.54, and the native Chat-specific normalizer was absent. Preserve the two native Chat normalization boundaries and existing upstream Responses/cache-control handling.
- Cmd+K: upstream still lacks the optional frequency preference. Port bounded browser storage, execution counting and ranking; retain the upstream CommandFooter and attach the existing toggle inside its control-aware footer.
- Retain the retired OpenAI metadata filter to prevent legacy secret leakage. No retired Admin reporting or provider-file-cache routing feature is restored.
- Carry the prior regression tests; upstream changes, actual runtime behavior and any test failures must be checked by CI.
- Build from the pinned reviewed production tree, two native architectures; only publish new commit-specific tags after regression and restart/volume tests. A bounded full-suite timeout is incomplete, not a pass; a real nonzero test result blocks publication.
- No live deployment or movement of existing image tags. Use a backed-up data volume when testing migration.

Runtime tests and registry publication are not verified at source commit time.
