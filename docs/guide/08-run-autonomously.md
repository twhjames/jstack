# Run autonomously

[Guide home](../README.md)　/　**Chapter 08 of 10**

Tell the agent what it can do, how long it can run and what result should stop it.

## Give a bounded assignment

**Codex** `$jstack-mode`　·　**Claude Code** `/jstack-mode`

```text
Investigate the intermittent shipping regression for up to
30 minutes. Work locally in this checkout. Run the existing CLI tests
and capture any failing seed. Stop when the original failure is reproduced
and explained, or when the time expires. No push, PR or deployment.
Leave a short handoff if the cause is still unknown.
```

The agent can only keep working while its host can execute. If the session cannot run in the background, ask for a checkpoint before closing it. The [decision trail](../../skills/show-me-your-work/SKILL.md) records what changed, why, the evidence and the result. Keep raw logs private.

## Choose the level of authority

| Intent | Route | Limit |
| --- | --- | --- |
| Check one PR now | [Babysit](../../skills/jstack-mode/playbooks/babysit.md) in check mode | A status report, with no writes |
| Work toward a measurable local result | [Autonomous run](../../skills/jstack-mode/playbooks/autonomous-run.md) | Stop at the goal or time limit |
| Prepare a queue for review | [Autopilot stack](../../skills/jstack-mode/playbooks/autopilot-stack.md) | Stop before merge |
| Land approved work | [Shipping](../../skills/jstack-mode/playbooks/shipping.md) | Authorization and independent evidence at the relevant revision |
| Pause and resume | [Pause safely](../../skills/jstack-mode/playbooks/pause-safely.md) then [session pickup](../../skills/jstack-mode/playbooks/session-pickup.md) | Recheck current state before acting |

## What runs automatically?

**During a session**, the router selects relevant workflows. A skill file cannot keep an agent running after its host stops.

**For upstream changes**, use [jstack-upstream](../reference/updates-and-removal.md#upstream-checks) on demand or run `node scripts/upstream.mjs check` from the source checkout. Updates require a reviewed decision.

**For incoming reports**, [Benny](../../automations/benny/README.md) separates triage from reproduction. Start with its two offline rehearsals. They use a synthetic shipping quote and a forged reply, so you can check both the proposed bug and the reason to stop. A live deployment needs a trusted event source, thread and tracker access, an isolated app driver and a reviewed configuration. No jobs are activated by installing jstack.

For an existing maintainer queue, use [triage](../../skills/triage/SKILL.md). For a user-requested webhook control page, use [make-bot-ui](../../skills/make-bot-ui/SKILL.md). These are separate tasks.

[← 07 · Review and ship](07-review-and-ship.md)　·　[09 · Improve the stack →](09-improve-the-stack.md)
