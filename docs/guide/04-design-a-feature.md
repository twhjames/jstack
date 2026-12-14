# Design a feature

[Guide home](../README.md)　/　**Chapter 04 of 10**

A customer gets a shipping quote at 10:00. They upgrade to a business account at 10:05 and buy the label at 10:08. **Which rate do they pay?**

## Settle the rule

**Codex** `$grill-me`　·　**Claude Code** `/grill-me`

```text
We’re adding business rates. Read the existing account and
pricing code. Interview me about the decisions the code leaves open.
Give me a recommendation with each question.
```

Use [grill-me](../../skills/grill-me/SKILL.md) to keep the discussion in chat. Use [grill-with-docs](../../skills/grill-with-docs/SKILL.md) when you want agreed terms and decisions recorded as you go.

For example, the team might agree that a **quote** promises a price until expiry. A **charge** records what the customer paid. They can have the same amount and different lifetimes.

## Decide where the rule lives

**Codex** `$architect`　·　**Claude Code** `/architect`

```text
Compare letting each caller select a tariff with returning
a priced quote from one module. Show both interfaces. Stop at a design.
```

If both the CLI and checkout pick a tariff, both must know the eligibility and rounding rules. A pricing module can hide those decisions behind one operation. Storing quotes also adds expiry and invalidation rules. With one caller and no price guarantee, that extra state may buy little.

Use [codebase-design](../../skills/codebase-design/SKILL.md) to inspect the interface. Try [arena](../../skills/arena/SKILL.md) if you want independent alternatives and your host can run them.

## Turn the answer into a test

Suppose the team honors the original quote until 10:10, with expiry exclusive.

| Purchase time | Expected result |
| --- | --- |
| 10:08 | Charge the quoted amount, even after the upgrade. |
| 10:10 | Require a fresh quote using the business rate. |

Use [to-spec](../../skills/to-spec/SKILL.md) for a shared contract. Use [to-tickets](../../skills/to-tickets/SKILL.md) when you need separate deliverables. A small, settled change can go straight to [TDD](../../skills/tdd/SKILL.md).

[← 03 · Understand the code](03-understand-the-code.md)　·　[05 · Fix a bug →](05-fix-a-bug.md)
