# Validation record

Results cover local runs on macOS arm64. Each section describes the build tested on that date.

## Full-stack trials · 15 December 2026

The baseline was [969d2e8](https://github.com/twhjames/jstack/tree/969d2e8987f68e4d36bbf1733476ddea7dcef0cb). Fresh Codex and Claude Code sessions worked in separate synthetic projects. The [workflow probes](scenarios.md#full-stack-changes) describe the tasks. Of 45 assigned sessions, 40 produced usable results. Four hit usage limits and one could not write the requested files. This small pilot cannot establish parity between agents or with upstream.

**Settings.** Eleven completed implementations passed an external check using an old SQLite store, a real process restart, two accounts and Chrome. Each also passed after a private method rename. Overwriting the failure message with “Saved” in a disposable copy made the external check fail on all eleven. The browser intercepted a rejected request before it reached the service.

The applications’ own checks varied. Two of four baseline jstack runs caught the false message. An experimental Feature instruction asking for checks of accepted and rejected writes produced two clear catches in four runs, one miss and one inconclusive run. The latter repeatedly hit a connection reset even on unmodified code. Both agents read the experimental instruction. The other three implementations came from plain prompts on both hosts and a pinned pstack run on Claude Code. They served as context only. We kept the existing playbook.

**Web design.** Each agent built a portfolio with jstack alone, with Impeccable and with Anthropic’s frontend-design. All six passed the search and destination checks at 320, 360 and 1,366 CSS pixels. We intercepted link activation before external navigation. A Claude reviewer compared anonymous screenshots and preferred the Impeccable example over jstack alone in both display orders for Codex. The choice flipped on Claude Code. One build per combination leaves the design skill optional.

Four edits to an existing directory preserved its header, typography and open disclosure. In one copy, the checks caught a wrong link and a lost disclosure state separately at all three sizes. They passed after a private function rename.

**Orders.** Both services preserved the original receipt and one ledger entry on retry after a restart. In one copy, rounding the discounted price per block instead of once per order made the 501 g and 1,001 g cases fail. Renaming the response helper kept all 15 checks green.

**Native apps.** In an offscreen packaged macOS app, a stale save was visible on disk and after reopening in another process. On an iOS 18.5 simulator, replay after a lost acknowledgement produced two files under a new operation ID and one under a stable ID. The label alone looked identical. These last two runs used purpose-built fixtures and a local receiver. They establish what the checks detect, with no physical device or live provider involved.

**This site.** A browser check rejects the first clipboard write and verifies the fallback selection, previous clipboard value and successful retry. In a disposable build, forcing “Copied” on rejection made that check fail.

## Documentation and verification examples · 15 December 2026

The site built 121 pages from the field guide, agent references, skills and playbooks. Local checks resolved internal links and section targets under a project URL. Chrome loaded every route at 320 and 1,280 CSS pixels without horizontal page overflow. These were emulated viewports.

Three Playwright tests covered keyboard search, the retry diagram, copying commands, mobile navigation and theme persistence. In a disposable build, removing the Claude plugin namespace caused the copy test to fail on the actual clipboard value.

For the [shipping exercise](../docs/guide/06-verify-a-change.md), a control that reused the pricing function missed the incorrect 550-cent charge at 500 g. The independent CLI check expected 275 cents and failed. The corrected implementation and a refactor passed all four cases. Reintroducing a boundary error made the check fail again.

## Review commands · 14 December 2026

A temporary project started with the previous full installation. Running the combined installer again replaced only the two jstack-owned `code-review` links. Codex 0.172.0 listed `$jstack-review`. Claude Code 2.1.346 listed its native `/code-review` alongside the linked `/jstack-review` and, in a separate plugin session, `/jstack:jstack-review`. The native command’s description and built-in status matched a session without jstack. Each agent still discovered all 78 skills.

These checks cover installation and command discovery. They do not measure review quality.

## Combined installer before the review rename · 14 December 2026

In a temporary project, `node scripts/install.mjs both /path/to/project --all` exposed 78 skills to each agent. Codex reported no discovery errors. Claude Code listed all 78 as project commands with descriptions matching the source. The original linked skill shadowed Claude Code’s built-in command. This prompted the rename documented above.

The installation checks covered compact and full links, repeat installation, removal and conflicts in either destination. No coding tasks or handoffs were run for this change.

## Shared installation · 13 December 2026

The installer linked Codex and Claude Code in one temporary project. Both exposed all 78 names. Removing the generated invocation flag left byte-identical skill instructions. Each agent’s links still worked after removing the other installation. The generated plugin retained the two worker roles and excluded all 78 Codex metadata files. The agent runs below describe the earlier behavioral checks.

## Native commands and Benny · 13 December 2026

| Surface | Evidence |
| --- | --- |
| Source coverage | Checked both inventories against the pinned Git trees. The 78 commands include 60 pstack skills, 17 from Matt Pocock and the local jstack-upstream skill. All 12 upstream Benny files have local counterparts. Its three workflows stay outside the picker. |
| Portability | All 78 regular and three Benny skills passed the Agent Skills reference and Codex skill-creator validators. Each generated command matched its source after removing the host-specific invocation flag. |
| Codex | The app server listed all 78 short names without discovery errors. Structured selections of `jstack-mode`, `architect`, `grill-me` and `jstack-help` worked in separate read-only sessions. |
| Claude Code | Tested both linked commands and the ZIP plugin. `/jstack:jstack-mode` opened the investigation playbook and `/jstack:jstack-help` recommended `/jstack:grill-with-docs`. The validator registered the worker as `jstack:jstack-agent`. The directory validator passed with a listing icon warning. |
| Mode boundaries | In both agents, a plain question read the queue source without loading a skill. A routed investigation opened its playbook. Standalone architecture and both interviews stayed outside the router. The documentation interview opened both supporting skills. The queue remained unchanged. |
| Help | With only the router linked, both agents opened the help skill and Benny guide. They answered how to rehearse without Slack and left the example unexecuted. |
| Benny | Both agents proposed a bug for the synthetic 500 g quote, stopped reproduction on an unauthorized sender and suppressed a duplicate after a simulated verified receipt. These checks used local drafts. Some responses included commentary around the draft. No automation consumed raw model output. |
| Cursor | Checked the manifest against the upstream schema and tested installation, conflicts and removal. The available launcher did not offer an agent command for interactive or persistent-mode testing. |

## On-demand upstream review · 13 December 2026

- The source and packaged checkers reported the same three pending paths. Auditing both imported snapshots returned zero index discrepancies. A three-way comparison used a fixed candidate commit. The source pins, indexes and decision ledger remained byte-for-byte unchanged.
- An isolated Git fixture returned 0 for a clean revision, 1 for a change and 2 for an unavailable branch. The test also checks that a packaged check works without the repository indexes.
- Codex selected `jstack-upstream` and stopped an unapproved update at the missing revision and scope. Claude Code loaded the ZIP and ran `/jstack:jstack-upstream check matt`. An initial shell permission restriction blocked a combined command. A single permitted checker invocation reported the two pending paths.
- Neither probe adopted a live change. The plugin keeps a read-only checker and source pins with the skill. Review and update use the maintainer’s source checkout.

## Command migration · 13 December 2026

All three installers migrated older router links in compact mode and updated router, help and setup links in full installations. A collision left the old links intact. The removal test preserved an unrelated directory and a link to another collection. In a disposable copy, changing a link in `jstack-help` back to the former router directory caused `npm test` to report the exact broken path. Both Codex and Claude Code previewed role preferences through `jstack-setup` without saving them. The worker was checked through its manifest and role file. The rename checks did not launch a delegated worker.

## GitHub Wiki and field guide · 13 December 2026

The local wiki export contains 21 pages, a sidebar and a footer. Links to the source use the selected GitHub repository and revision. The exporter refuses to replace an existing directory. The preview runs offline with light, dark and system appearance settings. The hosted wiki remains unpublished.

## Package checks · 13 December 2026

The source archive matched the checkout and extraction, including executable flags. The generated plugin ZIP passed an integrity check. All pages in the offline guide were reachable, including all 22 playbooks. The validator caught a missing TDD entry and a missing bug-fix playbook in disposable guide copies.

The source and a clean extraction passed the integration tests, including the wiki export check. The extracted plugin passed validation. The preceding build passed all 54 PR watcher tests and strict watcher type checking. The sole repository workflow, `validate.yml`, passed actionlint. The plugin contains no GitHub workflows. Before the command rename, the statechart suite passed 403 tests and skipped 88 without TLC and Lean. The earlier provisioned run below covers those toolchains.

## Initial port · 12 December 2026

| Surface | Evidence |
| --- | --- |
| Inventory | Both Git trees matched the indexes. The pstack audit includes 643 pstack files and 641 generated or supporting files. Matt's full tree has 228 files. Both indexes regenerated byte-for-byte. |
| Portability | 69 canonical skills passed the upstream YAML checker, Agent Skills reference validator and Codex skill-creator validator. All 22 playbooks and 24 principle leaves resolve. The upstream Claude tree generator passed its own drift check before integration. |
| Integration | Node 24.19.0 ran nine tests covering installations, conflicts, removal, shell helpers, scoped tree comparison and three-way differences. Both Actions files passed actionlint. |
| PR tooling | Bun 1.4.5 ran 54 watcher tests and strict type checking. Help ran through the launcher. The tests use fixtures. No live PR was modified or monitored. |
| Formal verification | All 524 statechart tests passed with zero skips using Java 17, TLC 1.7.4 and Lean 4.34.1. Both tool downloads matched the upstream SHA-256 pins. One fixture originally miscomputed relative links through macOS's temporary directory alias. Resolving the physical path fixed it without changing assertions. Direct CLI runs found a five-step consistency violation in TwoPhase (exit 1), checked TwoPhaseFixed without violation (exit 0), and closed the Clean.main Lean proof (exit 0). |
| Native hosts | Codex CLI 0.172.0 and Claude Code 2.1.346 each loaded the compact router and fixed only a misspelled README heading in separate disposable repositories. A full Codex install exposed the reviewer under its former name, `code-review`. It caught a naming violation and reproduced a missing negative-input exception, reported separately as a solo review. Claude plugin validation found 69 skills and two agents. The directory check warns about a missing listing icon. No marketplace is configured. |
| Behavioral probes | An independent worker used jstack to fix parcel pricing. The new regression failed on the old implementation at 500 g and 1000 g. Rechecking the CLI at 1, 499, 500, 501 and 1000 g gave 275, 275, 275, 550 and 550 cents after the fix. |
| Generated project verification | Codex used create-verification-skill to produce a CLI driver and feature map. The generated skill passed the Agent Skills reference validator. The same driver passed seven CLI cases on the fix and failed at 500 and 1000 g on the original. |
| Ablation pilot | Two paired, read-only Claude Code probes compared a payment-timeout investigation with and without the router's depth section. Both initial arms identified the risk without opening the depth file. After moving the decision earlier and linking it from Investigation, both arms opened the file and the idempotence principle. All four described an observable retry check. This small pilot cannot isolate the effect of router wording or establish better outcomes. |

## What the tests cover

The [upstream statechart suite](https://github.com/cursor/plugins/tree/c6a1d764ee9eb0308ee099e17c04e566c76128b9/pstack/skills/statechart/scripts/test) has 17 test files. The [PR watcher](https://github.com/cursor/plugins/tree/c6a1d764ee9eb0308ee099e17c04e566c76128b9/pstack/skills/poteto-mode/scripts/watch-pr) has three. These suites stay beside their tools. Matt’s [CI check](https://github.com/mattpocock/skills/blob/8497ce434abe59d36dc159ef47d46b4f84912c4f/.github/workflows/check.yml) validates skill metadata.

The root `tests/` folder covers jstack’s integration work. It contains one automated test file and a set of manual workflow probes. The installer tests cover Codex, Claude Code and Cursor links, rejection of unsupported input, conflicts and safe removal. The other tests cover shell helpers and upstream comparisons. These checks alone cannot establish how an agent will perform on a new task.

## Initial archive check · 12 December 2026

A clean extracted archive passed `npm ci --ignore-scripts`, nine integration tests, all 54 watcher tests, strict watcher type checking and Claude plugin validation. In this separate run without TLC or Lean environment variables the statechart suite registered 491 tests, passed 403 and skipped 88. The full provisioned run above included live corpus and generated checks. All archived files and executable bits matched the checkout.

Seven deliberate faults in the extracted copy were detected individually. These covered a missing route, broken file link, wrong skill name, changed license, missing review entry, missing inventory disposition and missing named skill. Each mutation was restored before the next check.

## Limits

Live Slack events, authenticated delivery, UI reproduction through Benny, role persistence, video rendering, interactive Cursor sessions, native Windows symlinks, remote installs, provider-specific cloud workers, real tracker publication, multi-vendor judging and hosted Actions runs remain unverified. There is no claim that every workflow has been exercised or that a formal model proves a downstream application. The [scenarios](scenarios.md) describe repeatable probes.
