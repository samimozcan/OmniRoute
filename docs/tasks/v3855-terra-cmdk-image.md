# v3.8.55 Terra / Cmd+K image candidate

Upstream: v3.8.55, 07315b10ac3293c54187b125a8041b097937bd19 (published 2026-12-06).
Reviewed source: 083696ad75f44a24d5b05232ca4e0da4e9e978fe. Previous v3.8.54 fork patches were selectively applied, not rebased from main.

- Terra uses the native OpenAI Responses route in v3.8.55. Normalize effort and thinking before converting Chat input and when accepting native Responses input. Preserve nested reasoning metadata. Keep flat reasoning_effort for Chat targets. A flat auto value must preserve a concrete nested effort or explicit thinking opt-out.
- Cmd+K retains the upstream CommandFooter, three shortcut hints and a separate frequency toggle. Keep keyboard focus on the search input after changing the preference.
- Retain the retired OpenAI metadata filter to prevent legacy secret leakage. No retired Admin reporting or provider-file-cache routing feature is restored.
- Exercise the resolved provider format in direct and combo tests. Validate the outbound URL and payload with a mocked transport.
- Build from the pinned reviewed production tree, two native architectures; only publish new commit-specific tags after regression and restart/volume tests. A bounded full-suite timeout is incomplete, not a pass; a real nonzero test result blocks publication.
- No live deployment or movement of existing image tags. Use a backed-up data volume when testing migration.

CI checks the release and candidate source hashes before tagging. Check the workflow evidence for the published digest and test results.
