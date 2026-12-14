# Verify an existing fix

Use only within an authorized reproduction run under the [operating agreement](../../../FOR_AGENTS.md) when an open pull request or merged commit plausibly fixes the report.

The existing artifact owns the fix. Verify it. Do not edit it, author a competing patch, or open another pull request.

## Reuse the reproduction gates

Remain inside the [reproduction workflow](../SKILL.md). Apply steps 1–3 and 5–6 before running either build. Match the reported path to a completed feature-map section. Resolve the approved control adapter and confirm all seven capabilities in [the control contract](control-adapter.md) plus an isolated independent media reviewer. If any prerequisite is absent, record `Blocked` privately and stop.

Use the original source coordinates and the pinned, verified verdict receipt. Recheck both before each build and each post. A different verdict, changed parent, revoked scope or new ownership claim stops this run. Use the same single unprompted repro reply allowance as step 1, including across retries and path changes. If already used, keep the result in private output. If uncertain, stop for reconciliation.

## Qualify the artifact

Require one concrete artifact:

- An open pull request with code changes that address the symptom
- A merged pull request
- A merged commit with matching code and intent

A thread claim, tracker status, branch name, or cause hypothesis without a pull request or commit is not enough.

When several artifacts exist, choose the one linked from the source thread or tracker. Otherwise choose the closest match to the affected code and state why.

## Protect the working tree

Use an isolated worktree or another clean checkout when the repository supports it. Do not overwrite user changes.

Record:

- Baseline revision
- Patched revision
- Pull request or commit URL
- Build and environment inputs shared by both runs

Verify each link belongs to the approved forge and repository. Run candidate code in isolation with no posting credentials.

## Measure the baseline

For an open pull request, use its base branch as the baseline.

For a merged fix, use the revision immediately before the fix when that revision builds and represents the old behavior.

Through the configured control adapter:

1. Bring up the baseline app.
2. Confirm the correct app and environment.
3. Run the reported path through real UI actions.
4. Observe the discriminating symptom.
5. Reset and repeat it.
6. Capture baseline recording, screenshot, and state check.

If the symptom does not appear twice on the baseline, there is no baseline. Do not claim that the fix works.

## Measure the patched build

Build and run the pull request or fix commit with the same environment and data.

1. Run the same UI path.
2. Reset and repeat once for two independent runs.
3. Confirm that the broken state is gone.
4. Confirm the expected state appears.
5. Capture after recording, screenshot, and the same state check.

Do not stop at compilation or tests. The after result must come from a running patched app.

## Confirm the comparison

Have an independent read-only media reviewer inspect the recordings, screenshots and matching state checks from both builds. Require confirmation of the precise broken baseline and the observed patched result. If the reviewer cannot see the relevant state or disagrees with the claimed result, use `Inconclusive`. Re-read the current artifact revision before reporting. Stop if it moved away from the tested revision.

## Outcomes

### Confirmed

The baseline reproduces twice and the patched build resolves it twice, with independent evidence confirmation.

- Mark operations status as verified.
- Link the artifact.
- Only if the shared reply allowance remains unused, follow the step 1 reservation, preflight and read-back procedure for one concise source-thread reply.
- Include the before and after result.
- Open no pull request.

### Insufficient fix

The symptom appears on both baseline and patched builds.

- Mark operations status as reproduced but not fixed.
- Link the artifact and say it did not resolve the symptom.
- Use the normal confirmed-repro update only if the same shared reply allowance remains unused. Follow the step 1 reservation, preflight and read-back procedure.
- Open no competing pull request.

### Inconclusive

The baseline does not reproduce, the patched app cannot run, or the evidence does not show the discriminating state.

- Do not claim success.
- State which half could not be measured.
- Keep the result in the operations thread or run output.
- Post nothing in the source thread unless a direct question requires an answer.

## Cleanup

Stop both builds, remove temporary profiles and captures according to retention policy, and return the repository to its prior state without discarding user work.
