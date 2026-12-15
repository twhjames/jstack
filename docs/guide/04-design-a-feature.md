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

## Build the feature

If the ticket already settles the rule, start here. Give [the Feature playbook](../../skills/jstack-mode/playbooks/feature.md) a user journey and the outcomes that matter.

**Codex** `$jstack-mode`　·　**Claude Code** `/jstack-mode`

```text
Honor a 275-cent quote until 10:10 even if the account upgrades
at 10:05 and now qualifies for a 225-cent rate. Show the expiry
in checkout and enforce it on the server.

In separate test orders, verify one 275-cent charge at 10:08
and no charge at 10:10. Offer a fresh 225-cent quote on expiry.
Use the project's test clock and payment sandbox. If either is
missing, report the gap. Keep changes local.
```

For an open design question, use the [Prototype playbook](../../skills/jstack-mode/playbooks/prototype.md) first. Compare two ways to show expiry on a narrow screen. Can a customer tell which price applies and how to request a new quote? Bring the chosen behavior into the feature and [verify it end to end](06-verify-a-change.md#end-to-end-checks).

## Decide what the interface can change

**New product.** Give the agent real content, an audience and a task. For a portfolio, ask for two ways to find a project and open it on a phone. Check that both work with a keyboard and reduced motion before picking the visual direction. Try an [optional design skill](../reference/skills.md#optional-tools) on the same brief if you want another perspective.

**Existing product.** Point to a representative screen and name what must survive. A new feature can use the current components, spacing and navigation. If the project has no design document, inspect the running interface first.

**Codex** `$jstack-mode`　·　**Claude Code** `/jstack-mode`

```text
Add project search to Work. Match titles as I type, ignoring case
and surrounding spaces. Announce an empty result. Keep the current
styles, links and expanded notes. Show that keyboard users can clear
the search and get back to the same project on a narrow screen.
```

**Rebuild.** Decide separately which content, URLs and interactions must survive and which visual choices are open. Check the old destinations against the new site before publishing.

[← 03 · Understand the code](03-understand-the-code.md)　·　[05 · Fix a bug →](05-fix-a-bug.md)
