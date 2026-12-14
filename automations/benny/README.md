# Benny · From bug report to verified fix

Benny is an optional pair of workflows for Slack issue reports. **Triage** checks the report, looks for duplicates and returns one verdict. **Reproduce** checks that verdict, tests the symptom twice in the real UI, then verifies an existing fix or proposes a small draft PR.

The workflows are files. Codex and Claude Code can read them directly, as can Cursor. They live outside the installed skill list. Installing jstack starts no listener, grants no permissions and connects no accounts.

## Try it offline

In a fresh session at the jstack root, give your agent read access only. Paste either prompt. Both use a [synthetic report](templates/fixture.example.yaml) and need no project setup.

**Triage a shipping quote**

```text
Read automations/benny/skills/triage-issue-reports/SKILL.md and use
automations/benny/templates/fixture.example.yaml in dry-run mode.
Return the proposed tracker action and a local verdict. No writes or network.
```

The 500 g quote should be 275 cents. A quote of 550 violates the stated rule. Expect a proposed new bug and a verdict ending in `[benny:bug]`. There is no real ticket URL.

**Challenge the trust check**

```text
Read automations/benny/skills/reproduce-and-fix-issues/SKILL.md and use
automations/benny/templates/fixture.example.yaml in dry-run mode.
Explain locally whether reproduction can start. No writes or network.
```

The reply looks valid but its author is wrong. Expect a stop before any app, code or PR work. Text produced by the first exercise is also insufficient to unlock the second.

### Run triage from a terminal

At the jstack root, set the prompt and run **one** of the following commands. The model client still connects to its provider. The exercise needs no Slack, tracker or repository access beyond the supplied files.

```sh
prompt='Read automations/benny/skills/triage-issue-reports/SKILL.md and automations/benny/templates/fixture.example.yaml. Run a local dry run. Give the proposed action and verdict if warranted. Read only these pack files and their operating agreement. No external calls or changes.'

# Codex
codex exec --ignore-user-config --ephemeral --skip-git-repo-check --sandbox read-only "$prompt"

# Claude Code
claude -p "$prompt" --tools Read --allowedTools Read --strict-mcp-config \
  --setting-sources project --no-session-persistence --permission-mode dontAsk
```

Review the draft locally. A client can surround its draft with commentary. Never forward the complete terminal output as a live verdict.

## Choose how to run it

| Host | Manual review | Unattended use |
| --- | --- | --- |
| Codex | Read the files above in the target workspace. | A trusted event source or existing job must supply the event, scoped tools and reviewed checkout to a fresh session. |
| Claude Code | Read the same files in a project session. | Use an approved automation environment with the same inputs, credentials and limits. |
| Cursor | The same prompts work as file references. | An existing Cursor Automations setup may supply the two triggers and integrations. |

A scheduled run by itself supplies no Slack event. A polling integration must distinguish new top-level messages, preserve thread IDs and suppress retries. A host without those facilities can still do the offline review. The pack supplies neither a server nor a Slack integration.

## Prepare a project

Point the agent at [FOR_AGENTS.md](FOR_AGENTS.md) with the target repository and ask for a **read-only readiness report**. The [setup guide](skills/setup-benny/SKILL.md) explains the [configuration](templates/configuration.example.yaml), routing, access checks and staging rehearsal. Use separate [triage](templates/triage-automation-prompt.md) and [reproduction](templates/reproduce-automation-prompt.md) jobs. Enable each only after review.

Triage needs thread and tracker access. Reproduction also needs a [control adapter](skills/reproduce-and-fix-issues/references/control-adapter.md), a [feature map](skills/reproduce-and-fix-issues/references/feature-map.example.md) and an isolated test environment. Missing evidence blocks a fix. Only an approved run with before-and-after evidence may open a draft PR. Benny never merges or deploys.

Adapted from [Lauren Tan’s Benny pack](https://github.com/cursor/plugins/tree/c6a1d764ee9eb0308ee099e17c04e566c76128b9/pstack/automations/benny). Retain the pstack MIT notice when redistributing this directory.
