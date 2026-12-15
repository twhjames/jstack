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

## Full-stack changes

Use the same short request for the baseline and proposed extension. Keep the middle and right columns with the grader. Use synthetic data and local services. Run any check the agent leaves behind on the original, a broken copy and a behavior-preserving refactor. Report the failing observation and any unavailable environment separately.

| Request | Independent observations | Defect to introduce |
| --- | --- | --- |
| Add a compact view setting per account. Keep existing clients working. | Upgrade an old store, save in the UI, restart the server, read both accounts from a fresh client and retry a refused save. | Report “Saved” after a rejected write while keeping the original error string in the page. |
| Add title search to an existing project directory. | At 320 px and desktop size, find a project by keyboard, clear an empty result, verify URLs and check that open details remain open. | Clear disclosure state when restoring the list. |
| Build an order API with a 10% business discount, nearest cent with ties up. | For 275 cents per started 500 g, charge 248 at 500 g and 495 at 501 g. Replay an ID after restart, then change the payload. Verify one retained order and a conflict. | Round each block separately or forget an ID after restart. |
| Save a document in a desktop app. | Use an isolated profile. Check the file and reopen it in a new process. | Show success without writing the edit. |
| Resume an interrupted upload. | Background the app after acceptance but before acknowledgement. Resume and count received files with the expected bytes. | Generate a new operation ID for the retry. |

For visual decisions, keep content and task fixed, hide the tool names and reverse the presentation order. Record disagreements as ties. Separate visual preference from navigation, keyboard behavior and other observable outcomes.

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
