# Verify a change

[Guide home](../README.md)　/　**Chapter 06 of 10**

Start with the claim you plan to make. Then decide what evidence could disprove it.

| Claim | Strong evidence | Remaining limit |
| --- | --- | --- |
| The CLI charges the correct amount. | Run the delivered command at and around each boundary. Inspect exit code, stdout and stderr. | This covers the inputs you ran. |
| The feature meets its contract. | Trace each acceptance case to observed behavior and review the diff against the spec. | Missing requirements remain unresolved. |
| A retry cannot duplicate a charge. | Inject a timeout after the simulated side effect but before saving the receipt. Inspect the side-effect count after retry. | Real provider guarantees require separate confirmation. |
| The change is faster. | Compare equivalent work against the baseline with repeat runs. Check correctness and explain the limiting factor. | A microbenchmark may miss the user-visible path. |

## Make the check reusable

**Codex** `$jstack-mode`　·　**Claude Code** `/jstack-mode`

```text
Use create-verification-skill for our shipping CLI. Build a project
verifier with a smoke check and feature map. Verify the command at the
weight boundaries. Keep application code unchanged.
```

In the Parcels trial the generated driver ran seven cases. The old CLI failed at 500 and 1,000 g. The corrected CLI passed all seven. A known failure establishes that the verifier can catch this defect. Keep that verifier in the application repository and use [maintenance](../../skills/maintain-verification-skill/SKILL.md) when the product changes.

## When ordering matters

[Create a formal verifier](../../skills/create-formal-verification-skill/SKILL.md) when the costly failure depends on interleavings or an invariant that ordinary tests rarely exercise. Use [statechart](../../skills/statechart/SKILL.md) for TLA+ models or Lean proofs.

In the included TwoPhase example, TLC found a five-step violation. The corrected model passed within its checked state space. State the model bounds and explain how the implementation matches the model. Continue to run the actual product.

## Report the result

> **Verified** · The shipping CLI returned 275 cents at 500 g and 550 at 501 g. The regression failed on the previous version and passed on the fix.
>
> **Open** · The checkout API was outside this run. No independent reviewer was available.

[← 05 · Fix a bug](05-fix-a-bug.md)　·　[07 · Review and ship →](07-review-and-ship.md)
