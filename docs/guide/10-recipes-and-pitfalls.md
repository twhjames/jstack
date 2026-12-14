# Recipes and pitfalls

[Guide home](../README.md)　/　**Chapter 10 of 10**

Select the command shown for your agent and paste the text below it. Direct commands need [all skills linked](01-first-run.md). The [Claude Code plugin](../harness/Claude-Code.md) uses `/jstack:name`. With only the router linked, name the technique after `$jstack-mode` or `/jstack-mode`.

## Find the right skill

**Codex** `$jstack-help`　·　**Claude Code** `/jstack-help`

```text
I have a stack trace but can’t reproduce the failure.
Which skill should I use? Give me a prompt I can send.
```

Help stops at a recommendation. Send the suggested prompt to start work.

## Read a change you didn’t write

**Codex** `$how`　·　**Claude Code** `/how`

```text
Walk me through one expired quote on this branch. Where is the
expiry checked? What does the customer see? Cite the files. No edits.
```

Use [why](../../skills/why/SKILL.md) if you want the history behind a decision.

## Settle a disagreement before coding

**Codex** `$grill-with-docs`　·　**Claude Code** `/grill-with-docs`

```text
Our team uses “refund” for both a cancelled charge
and a payment sent back to a customer. Check the code first. Ask me
one question at a time and record the terms we agree on.
```

Use [grill-me](../../skills/grill-me/SKILL.md) to keep the discussion in chat.

## Add one behavior

**Codex** `$tdd`　·　**Claude Code** `/tdd`

```text
At exactly 10:10 a quote expiring at 10:10 must be rejected.
Start with one failing test through the public API. Make it pass,
then check the last valid instant.
```

## Check a performance claim

**Codex** `$benchmark-checklist`　·　**Claude Code** `/benchmark-checklist`

```text
This branch claims to halve checkout time.
Are both runs doing the same work? Show what the timer excludes
and what would invalidate the comparison.
```

## Challenge a fix

**Codex** `$interrogate`　·　**Claude Code** `/interrogate`

```text
Try to make the retry path charge twice using the local
fake provider. If you can, give me the shortest reproduction and
rerun it. Leave the fix to me.
```

## Pick up unfinished work

**Codex** `$jstack-mode`　·　**Claude Code** `/jstack-mode`

```text
Read the handoff. Compare it with the current diff and
rerun the last failing check. Tell me what changed before editing.
```

## Common pitfalls

| Symptom | What to change |
| --- | --- |
| The agent implements the first idea it suggests. | Ask for two interfaces and stop at a recommendation. |
| The regression passes on the old code. | Check that the test calls the affected entry point and uses an independently known result. |
| The agent repeats a failed fix. | Ask which assumption both attempts rely on and how to test it directly. |

[← 09 · Improve the stack](09-improve-the-stack.md)　·　[Guide home →](../README.md)
