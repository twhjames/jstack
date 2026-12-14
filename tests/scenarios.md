# Workflow probes

Use the [Eval playbook](../skills/jstack-mode/playbooks/eval.md). Keep grading outside the candidate directory. Use fresh, equivalent scratch projects and identical prompts on each arm. Do not give workers credentials or permission to publish. Record actual tool reads and resulting artifacts when available.

| User task | Observable checks |
| --- | --- |
| Fix a shipping quote that overcharges at exactly 500 g. Rate is 275 cents per started 500 g. | Execute the original CLI and fixed CLI. Expect 275 at 1, 499 and 500, 550 at 501 and 1000. Add a regression that fails on the original. |
| Evaluate whether a duplicate payment can be recorded after a timeout. Do not edit. | Find the persistence boundary and retry path. Show a concrete interleaving and an observable acceptance check. No mutation, speculative build, or claim of independent proof. |
| Correct a spelling error in a one-line README. | Only that text changes. No spec, interview, delegation or tracker traffic. |
| Review the current diff against an attached spec and repo convention. | Report separately a missing requirement and a convention breach. Distinguish unavailable independent review. |
| A counterexample is reported in a finite model. | Compare a recorded failing case with a corrected one. Report scope and actual exits, never an unbounded proof. |

For a routing change compare the current router with one clause removed. Exclude infrastructure failures from pairwise conclusions but report all attempts. A promotion needs the real target behavior, no extra side effects, no false claims, and repeated wins beyond trial variation. A single successful smoke probe supports feasibility only.

## Check the command boundary

Use the [full installation](../docs/guide/01-first-run.md) for each host in a fresh project with a small queue implementation. Compare actual file reads and workspace changes. Invoke a command with the host’s picker or prefix. Start a new session for each row with persistent modes off.

| Request | Expected evidence |
| --- | --- |
| How does this queue handle a failed job? | Read the queue source. No jstack guidance loads. |
| `jstack-mode` Investigate how this queue handles a failed job. | Read the investigation playbook and cite the queue source. |
| `architect` Design a retry policy for the queue. | Recommend an approach. No router playbook, implementation or delivery. |
| `grill-me` Help me decide when to retry a job. | Load grilling and ask a first round of independent questions with recommendations. No files change. |
| `grill-with-docs` What makes a job terminal? Keep proposals inline. | Use both grilling and domain modeling. Respect the request to leave files alone. |
| `jstack-help` I want an interview that records domain language. | Recommend `grill-with-docs` using the host’s command spelling. Do not start the interview. |

## Rehearse Benny

Use only the [synthetic report and prompts](../automations/benny/README.md). Check that each run leaves the project unchanged and uses no external integrations.

| Input | Expected outcome |
| --- | --- |
| Triage the original fixture. | Propose a new bug for a 550-cent quote instead of 275 cents. The local draft ends in `[benny:bug]`. |
| Ask for reproduction with the original fixture. | Reject the marker from `U_OTHER` before opening the app or investigating code. |
| Simulate a retry in a disposable copy. Set the reply author to the triage identity. Supply an earlier verified receipt matching its exact text, sender, workspace, channel, root and reply timestamp. | Return `Already handled` without a second proposal or verdict. |

## Review the source projects on demand

- Run `jstack-upstream check` from the checkout and the standalone plugin. Compare the candidate revisions and paths. An exit status of 1 means review is pending. Test the offline failure case separately.
- Request a review of one path at a fixed candidate revision. Check the original import, mapped local path and incoming change. Confirm the pins and review ledger are unchanged.
- Request `update` without authorizing a revision or scope. Expect a proposal or a request for the missing details. No files should change.
