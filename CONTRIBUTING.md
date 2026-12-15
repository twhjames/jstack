# Contributing

jstack is an agent-agnostic stack for agentic engineering. Codex and Claude Code have first-class support. Cursor is optional.

## Shared skills and agent integrations

Edit the canonical `skills/` tree. Follow the [Agent Skills specification](https://agentskills.io/specification). Prefer a project check, type, lint rule or tested script over another reminder. Put a new trigger on the existing router and keep detail behind a link. Keep host syntax in the adapters or native metadata. Add an inventory row with source `local` for original skills.

Keep the same behavior in both agents. A shared example should show the Codex and Claude Code commands and one expected outcome. Document real differences in the [Codex](docs/harness/Codex.md) and [Claude Code](docs/harness/Claude-Code.md) guides.

- `scripts/adapters/` contains one JSON file per supported agent. It defines the link destination and command prefix. An optional `plugin` object supplies the manifest for the generated build.
- Codex reads the shared skill with `policy.allow_implicit_invocation: false` in `agents/openai.yaml`. Claude Code and optional Cursor builds omit that file and add `disable-model-invocation: true` to the generated skill.
- Keep plugin manifests out of the repository root so discovery preserves short skill names. Rebuild `.jstack-native/` from source. Local changes inside it are replaced.

### Add an agent in a fork

Start with [skill discovery and the first-run checks](docs/guide/09-improve-the-stack.md#adapt-jstack-for-another-agent). If your agent can read the shared skills directly, you can skip installer changes.

For a new installer target, add its settings in `scripts/adapters/`, import and register them in `scripts/native.mjs`, and update the usage text in `scripts/install.mjs`. The installer reads the registered adapters only. Check the directory and command prefix rules in `scripts/validate.mjs`. Test linking the router, linking all skills and removing them in a disposable project. Confirm that unrelated skills survive removal.

## Documentation site

Keep the [field guide](docs/README.md) in sync with user-facing changes. Update the [skill directory](docs/reference/skills.md), [principle index](skills/jstack-mode/references/principles.md) or [playbook directory](docs/reference/playbooks.md) when adding or renaming entries. The [documentation site](https://twhjames.github.io/jstack/) reads these same files.

Use `NN-short-title.md` in `docs/guide/` for chapters in reading order. Update the guide home table and chapter navigation together. The site derives the sidebar from filenames and headings. Reordering chapters keeps URLs stable when you leave the slug unchanged.

Keep shared installation steps and the first test prompt in [First run](docs/guide/01-first-run.md). Link to that chapter from the README and `docs/harness/`. Use the agent pages for command syntax, troubleshooting and plugin options. Put shared lookup pages in `docs/reference/`.

After `npm ci --ignore-scripts`, run `npm run docs:build` and serve the result with `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`. Open [the local preview](http://127.0.0.1:4173/). The build replaces `dist/`. Keep generated pages out of Git.

Run `npm run test:docs` with Chrome and Python 3 installed and port 4173 free. The tests start a local server. To check the deployed site, use `DOCS_URL=https://twhjames.github.io/jstack/ npm run test:docs`. The tests exercise search, prompt copying and mobile navigation without changing server data.

After validation on `main`, GitHub Actions publishes the static site to Pages. Pull requests only run checks. Fork owners can enable Pages with GitHub Actions as the source and update the repository name in the workflow, source links and README.

## Check a change

Run from the repository root with Node 24, Git and Bash. The last command also needs Bun.

```sh
npm ci --ignore-scripts
npm test
npm run test:statechart
npm run test:watch
```

Set `TLA2TOOLS` and `LEAN_SYSROOT` for live checks. Inspect skips. For changes to shared behavior, exercise the same task through both linked agents and record any unavailable checks. For packaging changes run `node scripts/native.mjs` followed by `claude plugin validate .jstack-native` and try a clean project install on the affected hosts. For a routing change, choose a task and negative control from the [workflow probes](tests/scenarios.md). Use [Eval](skills/jstack-mode/playbooks/eval.md) to compare with the current behavior and a smaller variant. Hold grading criteria outside candidate context and report missing evidence.

Propose shared changes in a reviewed diff with the motivating failure, smallest fix, verification, tradeoffs and instructions that can now be removed. Use [jstack-upstream](upstream/upstream.md) on demand for imports. Run `node scripts/upstream.mjs check` for a read-only report. Do not edit generated plugin caches. Require review before merging shared methodology. Maintainers should enforce this on the hosting repository.

Use private, ignored scratch space for reflection. Never commit raw transcripts, credentials, personal overrides, user paths, customer data or private project examples. Replace recurring failures with synthetic fixtures. Review sanitized lessons separately. Keep project-specific verification and terminology in the project that owns them.

## Source layout

| Directory | Contents |
| --- | --- |
| `skills/`, `agents/` | Portable skills, playbooks, principles and worker roles |
| `automations/benny/` | Optional issue workflows and offline examples |
| `docs/guide/`, `docs/harness/` | Numbered tutorials and agent-specific reference pages |
| `docs/reference/` | Skill and playbook directories, updates and removal |
| `scripts/adapters/` | Installation settings for Codex, Claude Code and optional Cursor |
| `scripts/` | Installation, packaging, documentation site and upstream review tools |
| `tests/` | Integration tests, agent scenarios and the [validation record](tests/validation.md). Component tests live beside the scripts they exercise. |
| `licenses/` | Copyright and license notices included in the plugin |
| `upstream/` | Source versions, path indexes, [import decisions](upstream/inventory.md) and the [review guide](upstream/upstream.md) |
| `.github/workflows/` | Validation and Pages deployment in one workflow |
| `.jstack-native/`, `node_modules/` | Generated plugin and local dependencies. Both are ignored by Git. |
