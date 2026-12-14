# Codex

[Guide home](../README.md)　/　Agents　/　**Codex**

[First run](../guide/01-first-run.md) covers installation and a test prompt for Codex alone or alongside Claude Code.

## Select a skill

Choose `$jstack-mode` or a specific skill from the [Codex skill picker](https://developers.openai.com/codex/skills/). Each skill’s `agents/openai.yaml` sets `allow_implicit_invocation: false`, so you decide when to invoke it. If an API client treats the name as plain text, use [structured skill selection](https://developers.openai.com/codex/app-server/) when available.

## Check discovery

From the target project, inspect the router link. For a personal installation, run the same check from your home directory.

```sh
realpath .agents/skills/jstack-mode/SKILL.md
```

Expect `<jstack>/skills/jstack-mode/SKILL.md` in the source checkout. If the path is missing, check that the installation destination matches the directory you opened. If you moved the checkout, see [updates and removal](../reference/updates-and-removal.md).

## Worker roles

Codex uses jstack’s [worker definitions](../../skills/jstack-mode/references/roles.md) as briefs. Delegation depends on the tools and permissions available in the current session. A solo review counts as self-review.

[Host mappings](../../skills/jstack-mode/references/hosts.md)　·　[Validation](../../tests/validation.md)
