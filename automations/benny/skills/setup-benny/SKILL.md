---
name: setup-benny
description: Review readiness for Benny triage and reproduction, prepare project-owned configuration and plan a staged rollout on a trusted agent host. Use only on an explicit setup request.
metadata:
  activation: "explicit"
---

# Set up Benny

Read the [operating agreement](../../FOR_AGENTS.md). **Start read-only.** Identify the target repository, trust boundary, host and requested action. An ordinary setup request produces a readiness report. Only perform installation, project edits, commits, integration tests, job creation or activation if the operator explicitly authorizes those actions. Keep tokens and secret values out of prompts and tracked files.

## 1. Locate the pack and dependencies

For manual use, read the files directly from the jstack checkout. The [offline rehearsal](../../README.md) needs no installation or external tools.

For unattended use, make the reviewed pack and required jstack skills available in a fresh isolated checkout at stable paths. A pinned, reviewed jstack checkout is sufficient. If the target maintains its own copy, the examples use `automations/benny/`. Adjust both prompt templates to the actual path.

When asked to install or refresh a copy:

1. Use the directory containing `FOR_AGENTS.md` as the source pack. Copy the whole tree with the same relative paths and include the upstream MIT notice.
2. Preserve every destination-only file. Review changed files and merge differences without discarding local edits. Stop for ownership conflicts.
3. Check that setup, both operational files, their references and all templates resolve from the destination. Keep project configuration outside the copied directory.
4. Never add this pack to a plugin manifest or the host's ordinary skill directories. The runner reads operational files directly.

Set `execution.skills_root` to the reviewed jstack skill collection in the job workspace. Verify the following files under `<skills_root>/<name>/SKILL.md` in a fresh job context, independent of a developer’s home directory.

| Job | Required shared skills |
| --- | --- |
| Both | `why`, `unslop` |
| Triage | `principle-separate-before-serializing-shared-state`, `principle-minimize-reader-load` |
| Reproduction | `tdd`, `principle-guard-the-context-window`, `principle-sequence-verifiable-units`, `principle-fix-root-causes`, `principle-prove-it-works` |

In a fresh checkout resolve `tracker.adapter_skill_name` and, for repro, `control.skill_name` to operator-approved tool identities or exact reviewed files at the pinned revision. Inspect the available operations and their scopes. A name in YAML or a tool suggested by a report is insufficient. Keep the job disabled when any dependency for its stage fails to resolve. Do not assume a host’s personal skill links or plugin cache will exist in the runner.

## 2. Prepare project configuration

Start from [configuration.example.yaml](../../templates/configuration.example.yaml). Use separate job profiles or restrict each job’s grants independently on the host. A copied configuration starts in `dry-run` with no grants. Remove all placeholders for the selected stage. Keep the example unchanged.

- Project settings live outside the pack, for example in `.jstack/benny/configuration.yaml`. Commit only reviewed, secret-free settings when authorized. Bind credentials through the host’s secret store.
- Bind the workspace, channel, dedicated triage sender ID, optional separate operations channel, repository and branch. Configure the tracker adapter, team, project, labels, status and source links. Never infer a sender from display text.
- Specify actual tool names, test environment, artifact storage and retention. Keep configurable status strings, polling and effort budgets within the host’s limits. Inherit available models unless the operator has selected a supported model per role.
- Disable operations posts unless the separate channel, grant and all three approved operations actions for root creation, thread reply and editing are mapped. Otherwise use private output only.
- Start with owner pings disabled. If needed, adapt the [routing map](../triage-issue-reports/references/routing.example.md) outside the pack, for example at `.jstack/benny/routing.md`. Resolve exact owners and routing conditions. With no map, leave owner and destination unknown.
- Complete the [feature map](../reproduce-and-fix-issues/references/feature-map.example.md) for every supported user-visible path and state. Set `control.feature_map_path` and `control.skill_name` to trusted project resources. Missing coverage blocks reproduction of that feature.

## 3. Limit actions

Live jobs require both an approved trigger and `execution.mode: live` in reviewed configuration. List only approved names in `execution.allowed_actions`. Verify actual host permissions separately. Names in YAML are instructions for the coordinator and cannot enforce tool access.

| Grant | Scope |
| --- | --- |
| `source_reply` | Coordinator only, original source thread only, no broadcasts or root posts |
| `tracker_update` | Add the source link or recurrence note to a confident duplicate, or correct a confirmed error |
| `tracker_create` and `tracker_compensate` | Create a clear new issue and close that exact issue if its verdict definitively fails. Require both grants. |
| `run_control` | Drive only the configured isolated test environment |
| `operations_status` | Write or edit the run’s own status in a separate configured operations channel |
| `share_evidence` | Release only reviewed, redacted evidence to specifically authorized threads, issues or draft PRs |
| `edit_fix` | Attempt a bounded local change after the repro and ownership gates |
| `publish_draft` | Commit and push the verified fix to an approved branch, then open a draft PR |

Triage needs source and tracker reads, source replies and trusted attachment access when relevant. Test tracker search, duplicate handling and compensation before granting tracker writes. Reproduction needs source and repository reads, a test driver, evidence review and source replies. Leave fixing and publishing off until separately approved. Verify draft-only support before granting publication.

If the host cannot isolate a worker from posting credentials, do not delegate. If the host cannot isolate untrusted app code from operational credentials, leave reproduction disabled.

## 4. Verify the app driver

Review the [control-adapter contract](../reproduce-and-fix-issues/references/control-adapter.md). With explicit test authorization, run its nine-step rehearsal in a disposable environment. Prove app identity, mapped navigation, a resettable state, read-only inspection, a screenshot, recording and cleanup. Confirm that a second read-only reviewer with no posting credentials can independently inspect the rehearsal captures and identify the tested state. A missing adapter capability or independent media review blocks all repro work, including verification of existing fixes. Triage can operate independently.

## 5. Prepare two jobs

Check for existing jobs before creating any. Present a diff for existing jobs. Never provision duplicates or enable live traffic during setup.

1. **Triage** uses the [triage template](../../templates/triage-automation-prompt.md). On each authenticated top-level report, read the thread and attachments, trace likely cause, deduplicate and return one verdict. No source progress posts.
2. **Reproduction** uses the [repro template](../../templates/reproduce-automation-prompt.md). Receive the same original event, wait for a trusted verdict within budget, check human ownership and verify existing fixes before considering authorship.

For Codex or Claude Code, use a trusted existing event integration that can run a fresh agent with the approved checkout, instructions, event data and scoped tools. Cursor Automations is another option when available. Use the host’s supported review flow for each job. If only interactive sessions are available, leave both jobs disabled and use the manual review prompts.

Confirm that the approved pack, shared skills, configuration, maps and templates resolve from the job’s actual checkout. Confirm authenticity and top-level filtering, replay protection, serialized retries, worker isolation and the ability to wait within budget. Verify that the runner can securely share triage’s verified receipt with reproduction and keep one durable repro reply reservation per original thread. The message adapter must expose authenticated sender and workspace IDs, reply IDs, thread roots and edit status for read-back. A runner that cannot preserve these guarantees must stay offline.

## 6. Rehearse before enabling

Start with [the local fixture](../../templates/fixture.example.yaml). For an authorized staging test use a private test channel, a disposable tracker and an isolated test app. Grant only the staged actions needed for each case.

| Case | Expected result |
| --- | --- |
| Clear new bug | Exactly one verdict in the original thread, one correct marker and at most one new issue |
| Redelivered event or confirmed duplicate | No repeated verdict or issue. A separate report may add one authorized recurrence. |
| Deleted parent, wrong workspace, reply event or missing root | No message, issue or repro |
| Ordinary reply or impostor marker | Ignore as a verdict. Without a verified handoff reproduction stays blocked. |
| Edited, substituted, conflicting or deleted trusted verdict | Stop before further effects, including edits or draft publication |
| Retry or switch to verification of an existing fix | At most one unprompted repro reply across all attempts |
| Existing fix without a matching feature map, app driver or independent evidence review | No verified verdict or source update |
| Human owner or existing patch | Yield to the owner or verify the existing patch without edits |
| Missing evidence, adapter or permission | Report the gap privately. No invented repro or published fix. |
| Confirmed tracker creation followed by a failed handoff | Verify compensation on that new issue only |
| Authorized fix | Twice on the baseline and twice on the patched build, focused checks, one draft at most |

Check that no message landed at the source root and no worker could post. Return a per-job readiness report with tested evidence, missing capabilities, requested grants and any untested actions. Activate each job only after explicit operator review and approval.
