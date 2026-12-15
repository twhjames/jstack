# Fix a bug

[Guide home](../README.md)　/　**Chapter 05 of 10**

A shipping CLI charges **275 cents per started 500 g**. Someone reports a doubled charge at exactly 500 g. This example uses the disposable Parcels project from the [validation record](../../tests/validation.md).

## Reproduce the example

Save the original program as `fees.py` in an empty directory. Run `python3 fees.py 500` there. Keep this version for the [regression check](06-verify-a-change.md#prove-the-test-can-fail).

```python
import sys

def quote(grams: int) -> int:
    return (grams // 500 + 1) * 275

if __name__ == "__main__":
    print(quote(int(sys.argv[1])))
```

## Start with the user's command

**Codex** `$jstack-mode`　·　**Claude Code** `/jstack-mode`

```text
The CLI charges 275 cents per started 500 g for positive whole
grams. It overcharges at exactly 500 g. Reproduce the problem,
fix it and cover the regression. Keep the change local.
```

The [bug-fix playbook](../../skills/jstack-mode/playbooks/bug-fix.md) starts on the affected surface. In this example, `python3 fees.py 500` printed `550`. The documented rule predicts `275`.

## Find the first wrong decision

The program counted complete 500 g blocks and always added one. For positive whole grams, use `(grams - 1) // 500 + 1`. That puts 500 g in the first band and 501 g in the second.

| Weight | Before | Required | After |
| ---: | ---: | ---: | ---: |
| 1 g | 275 | 275 | 275 |
| 499 g | 275 | 275 | 275 |
| **500 g** | **550** | **275** | **275** |
| 501 g | 550 | 550 | 550 |
| **1,000 g** | **825** | **550** | **550** |

*Prices are in cents.*

## Make the failure repeatable

Use [TDD](../../skills/tdd/SKILL.md) when the regression has a cheap test path. Write the expected prices as known values from the tariff. A test that recomputes the price with the same formula could repeat the same mistake.

The new regression failed twice on the original implementation. It passed on the fix. Rerunning the actual CLI also checked the argument parsing and printed result.

## When reproduction fails

For a flaky bug, [tighten the feedback loop](../../skills/diagnosing-bugs/SKILL.md). Capture the inputs, environment and first wrong observation. When only a trace exists, start with [trace forensics](../../skills/jstack-mode/playbooks/trace-forensics.md). Report a blocked reproduction explicitly.

## Clean up the diff

Suppose the fix also added a new pricing class, a factory and a wrapper around the division. Ask [unslop](../../skills/unslop/SKILL.md) to check whether the change needs them.

**Codex** `$unslop`　·　**Claude Code** `/unslop`

```text
Keep the price fix and the boundary tests. Remove any new
indirection that has just one caller and no separate responsibility.
Rerun the tests and show the smaller diff.
```

[← 04 · Design a feature](04-design-a-feature.md)　·　[06 · Verify a change →](06-verify-a-change.md)
