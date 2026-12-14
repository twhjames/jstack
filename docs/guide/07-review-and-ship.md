# Review and ship

[Guide home](../README.md)　/　**Chapter 07 of 10**

Suppose a shipping quote expires at 10:10. You want to know whether checkout can accept an expired quote and whether the change implements everything the ticket promised.

## Choose a reviewer

| Question | Use |
| --- | --- |
| Can this change cause a correctness bug? | Claude Code’s [built-in `/code-review`](https://code.claude.com/docs/en/code-review-local) looks for defects in a diff. |
| Did we build what was requested and follow the repository’s rules? | [jstack-review](../../skills/jstack-review/SKILL.md) reports requirements and standards separately. |
| Which other callers could break? | [blast-radius](../../skills/blast-radius/SKILL.md) traces the affected callers. |
| Can we reproduce a suspected failure? | [interrogate](../../skills/interrogate/SKILL.md) runs a check and reruns each finding. |

## Check the requirements and standards

**Codex** `$jstack-review`　·　**Claude Code** `/jstack-review`

```text
Compare this branch with main. At or after 10:10, checkout must reject
the expired quote and offer a fresh one. Check both requirements and
our project standards. Report findings only.
```

With the Claude Code plugin, use `/jstack:jstack-review`. With only the router linked, select `$jstack-mode` or `/jstack-mode` and ask it to use `jstack-review`.

The [review skill adapted from Matt Pocock](https://github.com/mattpocock/skills/blob/8497ce434abe59d36dc159ef47d46b4f84912c4f/skills/engineering/code-review/SKILL.md) keeps two kinds of findings separate.

- **Standards** — If the repository requires a shared clock and checkout reads the system time directly, the reviewer cites that rule. It labels maintainability concerns as judgment calls.
- **Spec** — The reviewer checks for missing, incorrect or extra behavior. For example, checkout rejects the expired quote but never offers a replacement.

A task description can supply the requirements. If there’s no spec or request to compare against, the report marks Spec unavailable. When independent workers are unavailable or unauthorized, jstack labels the separate passes as self-review.

## Look for a bug in Claude Code

For a clean branch with the changes committed, use the native command to inspect the diff from the merge base with `main`.

```text
/code-review high main...HEAD
```

For example, a strict `now > expiry` comparison accepts the quote at exactly 10:10. A requirements review can catch that too. Confirm the finding by testing checkout just before expiry and at the boundary.

The native command also accepts a PR number or a path. Without a target it includes uncommitted changes. It follows applicable project instructions and reports by default. Its optional `--fix` and `--comment` flags request edits or posted comments. These flags are specific to Claude Code’s reviewer.

## Prepare a pull request

**Codex** `$jstack-mode`　·　**Claude Code** `/jstack-mode`

```text
Draft a PR description for the shipping fix. Include the
failing command, the before and after prices, and what we haven’t
tested. Leave it in chat. No commit, push or PR.
```

When you want to publish, name the target branch and say whether to open a draft. The [opening a PR playbook](../../skills/jstack-mode/playbooks/opening-a-pr.md) covers how to split commits and describe the change.

## Check an existing PR

**Codex** `$jstack-mode`　·　**Claude Code** `/jstack-mode`

```text
Check PR 42 once. Which required checks or review threads
still block it? Report only. No changes or merge.
```

[Checking a PR](../../skills/jstack-mode/playbooks/babysit.md) and [shipping it](../../skills/jstack-mode/playbooks/shipping.md) are separate requests. After a new commit, verify the revision you actually intend to land. If an independent review is required and unavailable, leave the PR open.

[← 06 · Verify a change](06-verify-a-change.md)　·　[08 · Run autonomously →](08-run-autonomously.md)
