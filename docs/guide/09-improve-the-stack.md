# Improve the stack

[Guide home](../README.md)　/　**Chapter 09 of 10**

When an agent misses a pricing boundary twice, a regression case usually prevents the third mistake more reliably than a longer instruction.

## Start with a session

**Codex** `$jstack-mode`　·　**Claude Code** `/jstack-mode`

```text
Reflect on this session. Which correction would change a future
decision? Separate project checks from personal preferences. Propose
the smallest change and wait before editing shared skills.
```

| What you learned | Where it belongs | Example |
| --- | --- | --- |
| A product invariant | Application tests, types or verifier | Exact multiples must stay in the lower billing band. |
| A personal preference | A private user skill | You want short summaries with evidence first. |
| A repeatable engineering decision | A reviewed jstack change | A risky retry investigation should check the persistence boundary. |
| A workaround for one model | A temporary experiment | Compare the workflow with that instruction removed. |

[Reflect](../../skills/reflect/SKILL.md) proposes lessons. [Correct](../../skills/correct/SKILL.md) looks for structural fixes. [Automate me](../../skills/automate-me/SKILL.md) can capture private preferences with the user's permission. Keep transcripts, customer examples and private project details outside this repository.

## Check whether a rule earns its place

1. Pick an actual failure and a simple task that should stay simple.
2. Compare the existing workflow with one change. Keep inputs, tools and grading criteria consistent.
3. Inspect changed files and executed commands. Check whether the agent opened the relevant guidance.
4. Repeat when a single result could be luck. Keep inconclusive results visible.
5. Prefer a smaller workflow when it delivers the same observable outcomes.

In the [routing pilot](../../tests/validation.md), both variants ultimately opened the depth guidance. That showed a working path, but it could not establish whether the extra wording helped. The [Eval playbook](../../skills/jstack-mode/playbooks/eval.md) describes stronger controls.

## Adapt jstack for another agent

[Fork jstack](https://github.com/twhjames/jstack/fork) and start with the `SKILL.md` files in `skills/`. Keep the folder layout intact. Even a direct call to [architect](../../skills/architect/SKILL.md) reads the [shared host rules](../../skills/jstack-mode/references/hosts.md), and [jstack-mode](../../skills/jstack-mode/SKILL.md) opens sibling skills as needed.

These examples use each agent’s own skill discovery. Neither agent has a tested jstack integration.

- **[Hermes Agent](https://hermesagent.com/docs/user-guide/features/skills#external-skill-directories)** can scan your fork’s `skills/` directory. Add its absolute path to `skills.external_dirs` in `~/.hermes/config.yaml`. Hermes can edit files there if it has write access.
- **[Devin CLI](https://docs.devin.ai/cli/extensibility/skills/overview)** looks for project skills at `.devin/skills/<name>/SKILL.md`. Make sure the agent can follow each skill’s links back to the other files in your fork.

Try the [first-run prompts](01-first-run.md) using your agent’s own commands. Check that the router cites real files and that `architect` recommends a design without editing code. Adapt tool names and permissions in your fork before trying workflows that write files or delegate work.

## Review the change

Run the checks in [Contributing](../../CONTRIBUTING.md). For a change imported from Lauren Tan or Matt Pocock, use [jstack-upstream review](../../upstream/upstream.md) to compare the previous source, jstack's copy and the incoming revision. Keep the decision and the reason together.

[← 08 · Run autonomously](08-run-autonomously.md)　·　[10 · Recipes and pitfalls →](10-recipes-and-pitfalls.md)
