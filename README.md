# jstack

**jstack** is short for **Joint Stack**. It’s also **James’ Stack**, my personal toolkit for agentic engineering.

I switch between [Codex](docs/harness/Codex.md) and [Claude Code](docs/harness/Claude-Code.md), so I wanted the same skills and playbooks in both. jstack is agent-agnostic, with first-class support for both and optional support for [Cursor](docs/harness/Cursor.md).

**[Documentation →](https://twhjames.github.io/jstack/)** · [First run](docs/guide/01-first-run.md) · [How-to guides](docs/README.md) · [Skills](docs/reference/skills.md) · [Playbooks](docs/reference/playbooks.md) · [Updates and removal](docs/reference/updates-and-removal.md)

## Choose how to work

- **Give the router a goal.** Tell [jstack-mode](docs/guide/02-choose-a-workflow.md) what should happen and how to check it. It chooses the steps and brings in skills as needed.
- **Call one skill.** Use [architect](skills/architect/SKILL.md) to stop at a design, [tdd](skills/tdd/SKILL.md) to build from a failing test, or [jstack-help](skills/jstack-help/SKILL.md) to find the right command.

For a new feature, [follow a shipping quote through checkout](docs/guide/04-design-a-feature.md#build-the-feature) and [prove the test catches a pricing mistake](docs/guide/06-verify-a-change.md#prove-the-test-can-fail).

[Copy a prompt](docs/guide/10-recipes-and-pitfalls.md) for your agent. For a review, use [jstack-review](docs/guide/07-review-and-ship.md) to compare a change with the request and project standards. Claude Code’s built-in `/code-review` stays available for correctness bugs.

## Make it yours

I’ve used both [Lauren Tan’s pstack](https://github.com/cursor/plugins/tree/main/pstack) and [Matt Pocock’s skills](https://github.com/mattpocock/skills) in my own projects. I kept pstack’s router, playbooks and verification steps, then added selected skills from Matt to help me clarify requirements, model a domain and review code against a spec.

I’ll regularly [review changes from Lauren and Matt](upstream/upstream.md), compare them with jstack and bring over what improves my workflow. As new models come out, I’ll revisit the skills and playbooks to see which instructions still help and which I can simplify.

Have a suggestion? [Open an issue](https://github.com/twhjames/jstack/issues/new) or email me at [jamesteo2701@gmail.com](mailto:jamesteo2701@gmail.com).

You’re welcome to [fork jstack](https://github.com/twhjames/jstack/fork) and build your own Joint Stack. Start with [a correction you keep giving your agent](docs/guide/09-improve-the-stack.md), or [adapt the shared skills for Hermes Agent, Devin CLI or another coding agent](docs/guide/09-improve-the-stack.md#adapt-jstack-for-another-agent).

## Inside the repository

| Path | Contents |
| --- | --- |
| `skills/` and `agents/` | 78 skills including 24 principles, 22 playbooks and shared worker roles |
| `docs/guide/` | Ten numbered [how-to guides](docs/README.md) |
| `docs/harness/` | Command syntax, troubleshooting and plugin options for each agent |
| `docs/reference/` | Skill and playbook directories, updates and removal |
| `scripts/adapters/` | Agent settings used by the [installer](scripts/install.mjs) |
| `automations/benny/` | Optional [bug triage and reproduction](automations/benny/README.md) |
| `upstream/` | [Import decisions](upstream/inventory.md) and [how to review changes](upstream/upstream.md) |
| `tests/` | Integration tests, manual scenarios and the [validation record](tests/validation.md) |

Edit skills in `skills/`. Codex reads them directly. Claude Code and Cursor use the generated [`.jstack-native/` directory](docs/reference/updates-and-removal.md#why-jstack-native-exists).

[Optional tools](docs/reference/skills.md#optional-tools) · [Host capabilities](skills/jstack-mode/references/hosts.md) · [Contributing](CONTRIBUTING.md) · [Attribution](NOTICE.md)
