# Playbook directory

[Guide home](../README.md)　/　Reference　/　**Playbooks**

A playbook is a sequence of steps the router follows. Describe your goal to `jstack-mode` or ask for a playbook by name. Each link opens the exact instructions the agent uses.

## Find the cause

| When you need to… | Use | Evidence to expect |
| --- | --- | --- |
| Understand an unfamiliar subsystem | [Investigation](../../skills/jstack-mode/playbooks/investigation.md) | Cited explanation with no edits |
| Correct broken behavior | [Bug fix](../../skills/jstack-mode/playbooks/bug-fix.md) | The same reproduction before and after |
| Inspect a running process | [Runtime forensics](../../skills/jstack-mode/playbooks/runtime-forensics.md) | A live observation tied to the cause |
| Diagnose a captured failure | [Trace forensics](../../skills/jstack-mode/playbooks/trace-forensics.md) | Trace events tied to source |
| Explain one slowdown | [Performance issue](../../skills/jstack-mode/playbooks/perf-issue.md) | A limiting factor and comparable measurements |
| Improve a metric over repeated attempts | [Hillclimb](../../skills/jstack-mode/playbooks/hillclimb.md) | A baseline, controlled trials and a stopping point |

## Design and build

| When you need to… | Use | Evidence to expect |
| --- | --- | --- |
| Decide between approaches | [Prototype](../../skills/jstack-mode/playbooks/prototype.md) | A disposable demonstration and recommendation |
| Add behavior | [Feature](../../skills/jstack-mode/playbooks/feature.md) | Working acceptance cases on the target surface |
| Change structure while preserving behavior | [Refactoring](../../skills/jstack-mode/playbooks/refactoring.md) | A baseline and equivalence check |
| Match a visual reference | [Visual parity](../../skills/jstack-mode/playbooks/visual-parity.md) | Comparable captures and image differences |
| Plan an ordered rollout | [Multi-phase plan](../../skills/jstack-mode/playbooks/multi-phase-plan.md) | Dependencies and checks per slice, stopping at a plan |

## Coordinate and ship

| Goal | Playbook | Boundary |
| --- | --- | --- |
| Prepare a PR | [Opening a PR](../../skills/jstack-mode/playbooks/opening-a-pr.md) | Publish only when authorized |
| Inspect CI or respond to review | [Babysit](../../skills/jstack-mode/playbooks/babysit.md) | Report status by default |
| Land a verified change | [Shipping](../../skills/jstack-mode/playbooks/shipping.md) | Hold at the first unverified dependency |
| Work toward a checkable goal | [Autonomous run](../../skills/jstack-mode/playbooks/autonomous-run.md) | Respect the stated budget and stop condition |
| Prepare dependent PRs | [Autopilot stack](../../skills/jstack-mode/playbooks/autopilot-stack.md) | Stop before merge |
| Deliver an authorized queue | [Autopilot full](../../skills/jstack-mode/playbooks/autopilot-full.md) | Independent verification and explicit merge authority |
| Resume earlier work | [Session pickup](../../skills/jstack-mode/playbooks/session-pickup.md) | Reconcile the handoff with current state |
| Leave a durable checkpoint | [Pause safely](../../skills/jstack-mode/playbooks/pause-safely.md) | Preserve unfinished work |
| Reclaim unused worktrees | [Worktree cleanup](../../skills/jstack-mode/playbooks/worktree-cleanup.md) | Audit first and require authorization for removal |

## Improve the methodology

| Goal | Playbook | Deliverable |
| --- | --- | --- |
| Add or change a skill | [Authoring a skill](../../skills/jstack-mode/playbooks/authoring-a-skill.md) | A reviewable change with resolved links and an exercised workflow |
| Decide whether guidance helps | [Eval](../../skills/jstack-mode/playbooks/eval.md) | Comparisons, evidence and uncertainty |

[How routing works](../guide/02-choose-a-workflow.md)　·　[Skills](skills.md)　·　[Principles](../../skills/jstack-mode/references/principles.md)
