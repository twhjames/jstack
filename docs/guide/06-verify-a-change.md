# Verify a change

[Guide home](../README.md)　/　**Chapter 06 of 10**

Start with the claim you plan to make. **What could go wrong while your test still passes?**

## Prove the test can fail

In [Parcels](05-fix-a-bug.md), a 500 g shipment costs 275 cents. Calling the same pricing helper to predict the CLI output creates a tautological test of the price. Both sides can agree on the wrong answer.

Save this as `check_fees.py` beside [the original program](05-fix-a-bug.md#reproduce-the-example). Run `python3 check_fees.py` from that directory before and after the fix. The expected prices come from the tariff.

```python
import subprocess
import sys

for grams, cents in [(499, 275), (500, 275), (501, 550), (1000, 550)]:
    got = subprocess.check_output(
        [sys.executable, "fees.py", str(grams)], text=True
    ).strip()
    if got != str(cents):
        raise AssertionError(f"{grams} g: expected {cents}, got {got}")
```

Apply [Test Behavior, Not Implementation](../../skills/principle-test-behavior-not-implementation/SKILL.md) in two directions.

1. **Break the behavior.** Run the same check on the original bug or introduce a small fault in a disposable copy. At 500 g it should report 550 instead of 275. A missing executable or login failure tells you nothing about the price.
2. **Keep the behavior.** Rename the private helper or change how it rounds. The same check should still pass if the customer pays the same amount.

See [TDD pitfalls](../../skills/tdd/feature.md#anti-patterns) for circular expectations and mocks that drift from the real service.

## Choose the check

Use the smallest check that can disprove your claim. Exercise the delivered product for claims about the whole journey.

| Claim | What to exercise | What to observe |
| --- | --- | --- |
| A portfolio links to the right destination | Follow a project link by keyboard and on a touch screen | Check the exact approved URL. Cover a live site, a repository-only project and a project with neither link. |
| A preference survives a restart | Save through the API, restart the service and read through a fresh client | The same account sees the new value. Another account keeps its own value. |
| A desktop app saves a document | Save, quit the packaged app, relaunch and reopen the file | The edits survive. A browser preview alone cannot establish this. |
| A mobile app resumes an upload | Interrupt and resume the app on the target simulator or device | One completed upload appears. Record the OS and device used. A resized browser covers mobile web only. |
| A change is faster | Compare the same journey, input and environment before and after | Report repeated measurements and check that the result stays correct. |

## End-to-end checks

Explore the flow in your agent's browser when available. If a regression would block a release, keep a repeatable check in the app's test suite. [Choose a runner](../reference/skills.md#optional-tools) only if the project needs one.

For the [quote feature](04-design-a-feature.md#build-the-feature), use separate orders, a controlled server clock and a payment sandbox.

| Attempt | Customer sees | Independent check |
| --- | --- | --- |
| 10:08, before expiry | A receipt for 275 cents | Look up that order in the sandbox. Exactly one charge of 275 cents exists. |
| 10:10, at expiry | A fresh offer of 225 cents | Once processing finishes, the expired order has zero charges. |

The first case proves the lookup can see a charge. For asynchronous processing, wait for the order to reach a final state. A timeout leaves the result open. A stubbed payment response only covers the app's handling of that response.

In an isolated copy, allow checkout at exactly 10:10. The second case should catch the unwanted charge. Restore the rule and rerun both cases. Keep the full matrix of prices and times in fast pricing tests.

**Before release**, run critical journeys against a clean test environment. Isolate test accounts and orders, keep redacted failure evidence and investigate flaky retries. **After deployment**, use approved, non-destructive smoke checks such as opening a public project page. Keep fault injection, test charges and destructive resets out of production.

## Catch a false success

A settings page can say “Saved” even when the service rejected an update. Searching the HTML for an error message misses that bug if a later step overwrites it. Exercise the same action twice with different outcomes.

**Codex** `$jstack-mode`　·　**Claude Code** `/jstack-mode`

```text
Use two disposable accounts with compact view off. Save it for Ada
and restart the service. Read both accounts through a fresh client.
Turn compact view off for Ada. Reject this save before it writes.
Check the message she sees and read both accounts again. Allow the
retry and check both accounts. Leave one repeatable command.
```

| Step | What Ada sees | Fresh read of Ada / Ben |
| --- | --- | --- |
| Save “on” and reopen | Compact view is on | On / Off |
| Reject “off” before writing | Visible failure and a way to retry | On / Off |
| Allow the retry and reopen | Compact view is off | Off / Off |

In a disposable copy, make the page always report success after the request finishes. The check should fail on the message even though the stored value is correct. Restore the page, rename a private helper and rerun. An unrelated connection error leaves this question open.

A lost response is different. The server might have saved the change. Check the final state before claiming it failed. For a retried upload or payment, count completed effects for that operation.

See [the field guide’s own browser checks](../../tests/docs.spec.mjs) for a smaller example. They reject one clipboard write, inspect the selection and clipboard, then retry successfully.

## Make the check reusable

**Codex** `$jstack-mode`　·　**Claude Code** `/jstack-mode`

```text
Use create-verification-skill for our shipping CLI. Build a project
verifier with a smoke check and feature map. Verify the command at the
weight boundaries. Keep application code unchanged.
```

In the Parcels trial the generated driver ran seven cases. The old CLI failed at 500 and 1,000 g. The corrected CLI passed all seven. A known failure establishes that the verifier can catch this defect. Keep that verifier in the application repository and use [maintenance](../../skills/maintain-verification-skill/SKILL.md) when the product changes.

If both agents already know how to run a reliable project command, keep using it. Add a verifier when the startup steps, test data or user journeys need explaining. Keep one implementation behind both agents' instructions.

## When ordering matters

[Create a formal verifier](../../skills/create-formal-verification-skill/SKILL.md) when the costly failure depends on interleavings or an invariant that ordinary tests rarely exercise. Use [statechart](../../skills/statechart/SKILL.md) for TLA+ models or Lean proofs.

In the included TwoPhase example, TLC found a five-step violation. The corrected model passed within its checked state space. State the model bounds and explain how the implementation matches the model. Continue to run the actual product.

## Report the result

> **Verified** · The shipping CLI returned 275 cents at 500 g and 550 at 501 g. The regression failed on the previous version and passed on the fix.
>
> **Open** · The checkout API was outside this run. No independent reviewer was available.

[← 05 · Fix a bug](05-fix-a-bug.md)　·　[07 · Review and ship →](07-review-and-ship.md)
