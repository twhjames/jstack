# jstack field guide

**jstack** means **Joint Stack** and **James’ Stack**. It’s my personal toolkit for agentic engineering. I use the same skills and playbooks when I switch between Codex and Claude Code.

jstack is agent-agnostic, with first-class support for both agents and optional support for Cursor. Start with **01** to install, or jump to **02** if you’re ready to choose a workflow.

**[First run →](guide/01-first-run.md)**　·　[Choose a workflow](guide/02-choose-a-workflow.md)　·　[Copy a prompt](guide/10-recipes-and-pitfalls.md)　·　[Search the docs](https://twhjames.github.io/jstack/)

---

## How-to guides

| Guide | What you’ll do |
| --- | --- |
| [01 · First run](guide/01-first-run.md) | Set up one agent or both and decide which tools belong in each project. |
| [02 · Choose a workflow](guide/02-choose-a-workflow.md) | Decide between the router, a single skill and an ordinary prompt. |
| [03 · Understand the code](guide/03-understand-the-code.md) | Trace a price to the line that calculates it. Find the decision behind it. |
| [04 · Design a feature](guide/04-design-a-feature.md) | Follow a quote from a pricing decision to a working checkout. |
| [05 · Fix a bug](guide/05-fix-a-bug.md) | Make the boundary failure repeatable and fix it. |
| [06 · Verify a change](guide/06-verify-a-change.md) | Catch a real defect and choose which user journeys to test end to end. |
| [07 · Review and ship](guide/07-review-and-ship.md) | Check requirements, reproduce a finding and prepare a PR. |
| [08 · Run autonomously](guide/08-run-autonomously.md) | Set a time limit and leave a handoff. |
| [09 · Improve the stack](guide/09-improve-the-stack.md) | Turn a recurring mistake into a check. |
| [10 · Recipes and pitfalls](guide/10-recipes-and-pitfalls.md) | Copy a prompt and see how to correct a common mistake. |

## Try one task

A customer says the shipping calculator charges twice the rate at exactly 500 g. Send the prompt with your agent’s command at the start.

**Codex** `$jstack-mode`　·　**Claude Code** `/jstack-mode`

```text
We charge 275 cents per started 500 g. At 500 g the CLI returns 550.
Reproduce it, fix it and show me the prices at 499, 500 and 501 g.
Keep the changes local.
```

Expect 275, 275 and 550 cents. [Follow the fix](guide/05-fix-a-bug.md) to see why testing just 499 and 501 g would miss the bug.

## Make it yours

I built jstack after using [Lauren Tan’s pstack](https://github.com/cursor/plugins/tree/main/pstack) and [Matt Pocock’s skills](https://github.com/mattpocock/skills) on my own projects. I kept pstack’s routing, playbooks and verification steps and added skills from Matt for tasks like clarifying requirements and reviewing a change against its spec.

I’ll [review changes from both projects](../upstream/upstream.md) and bring over what fits my workflow. As new models come out, I’ll revisit how much guidance each task needs.

Using Hermes Agent, Devin CLI or another coding agent? Feel free to [fork jstack](https://github.com/twhjames/jstack/fork) and [adapt the skills to your workflow](guide/09-improve-the-stack.md#adapt-jstack-for-another-agent).

If you have a suggestion for my stack, [open an issue](https://github.com/twhjames/jstack/issues/new) or email me at [jamesteo2701@gmail.com](mailto:jamesteo2701@gmail.com).

## Agent reference

- [Codex](harness/Codex.md) · Select a skill, check a link or use worker roles.
- [Claude Code](harness/Claude-Code.md) · Load the plugin, compare command names or choose a reviewer.
- [Cursor](harness/Cursor.md) · Check discovery and persistent modes in this optional integration.
- [Updates and removal](reference/updates-and-removal.md) · Refresh a build, migrate an older installation or unlink skills.

## Resources

- **Engineering**　[Skills](reference/skills.md) · [Playbooks](reference/playbooks.md) · [Principles](../skills/jstack-mode/references/principles.md) · [Benny](../automations/benny/README.md)
- **Sources**　[Upstream review](../upstream/upstream.md) · [What was tested](../tests/validation.md) · [Import decisions](../upstream/inventory.md) · [Credits](../NOTICE.md)
