# Understand the code

[Guide home](../README.md)　/　**Chapter 03 of 10**

A parcel weighs 500 g. The shipping CLI prints `550`. Before changing the calculation, find out where the second charge comes from.

## How does it work?

**Codex** `$how`　·　**Claude Code** `/how`

```text
Trace a 500 g parcel from the CLI argument to the printed price.
Show the values at each step and the first place they change.
```

In the [shipping example](05-fix-a-bug.md), parsing preserves the weight. The pricing function counts one complete band and adds another. Multiplication and printing both use the value they receive.

## Why does it work that way?

**Codex** `$why`　·　**Claude Code** `/why`

```text
Why does pricing always add one band? Look for a test, tariff
rule or commit that explains it. Separate evidence from guesses.
```

[How](../../skills/how/SKILL.md) can show **where** the calculation happens. [Why](../../skills/why/SKILL.md) needs evidence of intent. An old test for 501 g explains why rounding up matters. It tells you nothing about the intended price at exactly 500 g.

## When the words are the problem

If “price” means the amount shown yesterday and the amount charged today, ask for two examples.

**Codex** `$domain-modeling`　·　**Claude Code** `/domain-modeling`

```text
Find where we use “price” for both a quote and a
charge. Suggest definitions from the code. Keep them inline for now.
```

Use [teach](../../skills/teach/SKILL.md) for a walkthrough, [recall](../../skills/recall/SKILL.md) for earlier work you’ve authorized the agent to read, or [research](../../skills/research/SKILL.md) when the answer depends on an external source.

[← 02 · Choose a workflow](02-choose-a-workflow.md)　·　[04 · Design a feature →](04-design-a-feature.md)
