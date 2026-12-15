# Skill directory

[Guide home](../README.md)　/　Reference　/　**Skills**

The collection has **one [router](../../skills/jstack-mode/SKILL.md), 53 specialists and 24 principles**. The [22 playbooks](playbooks.md) guide the router. It opens the files it needs for each task.

See [First run](../guide/01-first-run.md) to enable individual commands and [Recipes and pitfalls](../guide/10-recipes-and-pitfalls.md) for examples. The three [Benny workflows](../../automations/benny/README.md) stay outside the command picker. The [import inventory](../../upstream/inventory.md) records where each skill came from.

**[Understand](#understand)**　·　[Design](#design)　·　[Build](#build)　·　[Verify](#verify)　·　[Coordinate](#coordinate)　·　[Improve](#improve)

## Understand

| Skill | Reach for it when… |
| --- | --- |
| [jstack-help](../../skills/jstack-help/SKILL.md) | You want a command, setup guidance or help diagnosing a run. |
| [bro](../../skills/bro/SKILL.md) | The previous answer needs a plain-language restatement. |
| [ketchup](../../skills/ketchup/SKILL.md) | You need to catch up on progress and outstanding decisions. |
| [ketchup-video](../../skills/ketchup-video/SKILL.md) | You want the recap as a short subtitled video, if rendering is available. |
| [how](../../skills/how/SKILL.md) | You need to trace what happens at runtime. |
| [why](../../skills/why/SKILL.md) | You need to recover the reason behind an earlier decision. |
| [teach](../../skills/teach/SKILL.md) | You want a guided explanation of a subsystem. |
| [research](../../skills/research/SKILL.md) | A decision depends on a primary source outside the project. |
| [in-your-own-words](../../skills/in-your-own-words/SKILL.md) | You want to check the agent's understanding of your intent. |
| [reframe](../../skills/reframe/SKILL.md) | You need precise vocabulary for an unfamiliar problem. |
| [sharpen](../../skills/sharpen/SKILL.md) | The goal is clear but the prompt lacks a useful constraint. |

## Design

| Skill | Reach for it when… |
| --- | --- |
| [grill-me](../../skills/grill-me/SKILL.md) | You want an interview about a design, without changing files. |
| [grill-with-docs](../../skills/grill-with-docs/SKILL.md) | You want an interview with agreed terms and decisions recorded as you go. |
| [grilling](../../skills/grilling/SKILL.md) | A choice needs a concrete scenario and a recommendation. |
| [domain-modeling](../../skills/domain-modeling/SKILL.md) | Terms, lifecycle states or business rules conflict. |
| [architect](../../skills/architect/SKILL.md) | You need to choose ownership and boundaries before coding. |
| [codebase-design](../../skills/codebase-design/SKILL.md) | Too many callers need to know an implementation detail. |
| [improve-codebase-architecture](../../skills/improve-codebase-architecture/SKILL.md) | You want a visual survey of opportunities to simplify interfaces. |
| [to-spec](../../skills/to-spec/SKILL.md) | Decisions are settled and need a durable contract. |
| [to-tickets](../../skills/to-tickets/SKILL.md) | The work needs independently testable slices and dependency edges. |
| [wayfinder](../../skills/wayfinder/SKILL.md) | Open decisions span more than one session. |

## Build

| Skill | Reach for it when… |
| --- | --- |
| [diagnosing-bugs](../../skills/diagnosing-bugs/SKILL.md) | The failure is hard to reproduce reliably. |
| [tdd](../../skills/tdd/SKILL.md) | You want a failing regression or a feature built one observable behavior at a time. |
| [typescript-best-practices](../../skills/typescript-best-practices/SKILL.md) | You need a TypeScript-specific modeling or narrowing technique. |
| [no-comments](../../skills/no-comments/SKILL.md) | You want a scoped audit of redundant or workaround comments. |
| [technical-writing](../../skills/technical-writing/SKILL.md) | A technical document needs structure for its reader. |
| [unslop](../../skills/unslop/SKILL.md) | A draft needs a plain-language editing pass. |
| [make-bot-ui](../../skills/make-bot-ui/SKILL.md) | A target application needs a private control page for an authorized webhook routine. |
| [wizard](../../skills/wizard/SKILL.md) | A human must complete setup steps in a terminal. |

## Verify

| Skill | Reach for it when… |
| --- | --- |
| [jstack-review](../../skills/jstack-review/SKILL.md) | Check project standards and the original requirements in separate reports. [Compare with Claude Code’s built-in review](../guide/07-review-and-ship.md). |
| [blast-radius](../../skills/blast-radius/SKILL.md) | A change could break a caller outside the diff. |
| [interrogate](../../skills/interrogate/SKILL.md) | You need adversarial probes and reproducible findings. |
| [benchmark-checklist](../../skills/benchmark-checklist/SKILL.md) | A number could change an engineering decision. |
| [create-verification-skill](../../skills/create-verification-skill/SKILL.md) | A project needs a repeatable product driver and feature map. |
| [maintain-verification-skill](../../skills/maintain-verification-skill/SKILL.md) | The feature map may have drifted from the application. |
| [create-formal-verification-skill](../../skills/create-formal-verification-skill/SKILL.md) | A critical invariant needs model checking or a proof. |
| [maintain-formal-verification-skill](../../skills/maintain-formal-verification-skill/SKILL.md) | The code, assumptions or verifier have changed. |
| [statechart](../../skills/statechart/SKILL.md) | You want to inspect a TLC counterexample or a Lean proof graph. |

## Coordinate

| Skill | Reach for it when… |
| --- | --- |
| [figure-it-out](../../skills/figure-it-out/SKILL.md) | A cross-cutting goal has no narrower playbook. |
| [arena](../../skills/arena/SKILL.md) | Independent attempts at the same problem would reveal alternatives. |
| [swarm](../../skills/swarm/SKILL.md) | Disjoint investigations or implementation slices can run independently. |
| [show-me-your-work](../../skills/show-me-your-work/SKILL.md) | You need a private decision trail with evidence. |
| [jstack-setup](../../skills/jstack-setup/SKILL.md) | You want to preview or configure optional per-role models and effort. |
| [handoff](../../skills/handoff/SKILL.md) | Another session needs a concise transfer note. |
| [recall](../../skills/recall/SKILL.md) | You want to reconstruct context from authorized workspace history. |
| [setup-matt-pocock-skills](../../skills/setup-matt-pocock-skills/SKILL.md) | A project needs tracker mappings or domain documentation conventions. |
| [triage](../../skills/triage/SKILL.md) | You are classifying a maintainer queue with agreed label roles. |

## Improve

| Skill | Reach for it when… |
| --- | --- |
| [jstack-upstream](../../skills/jstack-upstream/SKILL.md) | Check pstack and Matt Pocock’s skills on demand, review differences and apply approved updates. |
| [reflect](../../skills/reflect/SKILL.md) | A session contains a lesson worth considering for reuse. |
| [correct](../../skills/correct/SKILL.md) | A recurring error deserves a structural fix. |
| [automate-me](../../skills/automate-me/SKILL.md) | You want a private skill for personal working preferences. |
| [writing-for-agents](../../skills/writing-for-agents/SKILL.md) | You are authoring a skill or project instructions. |
| [no-prose](../../skills/no-prose/SKILL.md) | You want to replace instructions with executable checks or test their removal. |

## Principles

The [principle index](../../skills/jstack-mode/references/principles.md) lists 24 decision rules. Each lives in its own file so the agent can open just the one it needs. For instance, [Attack the Premise](../../skills/principle-attack-the-premise/SKILL.md) helps after repeated failed fixes, while [Prove It Works](../../skills/principle-prove-it-works/SKILL.md) asks for evidence from the real artifact.

## Optional tools

Start with the project's existing tools. jstack's installer links skills. Each application manages its own dependencies.

| Goal | Start with | Add when needed |
| --- | --- | --- |
| Choose a layout | Use the [Prototype playbook](playbooks.md) to compare designs with real content. | For a second opinion, try [Impeccable](https://impeccable.style/docs) on the same brief in one project. [Set the boundaries](../guide/04-design-a-feature.md#decide-what-the-interface-can-change) before changing an existing design. |
| Explore a web flow | Use [Codex browser access](https://developers.openai.com/codex/app/browser) or [Claude Code with Chrome](https://code.claude.com/docs/en/chrome) when available. | [Playwright CLI](https://github.com/microsoft/playwright-cli) gives an agent a scriptable browser. Its skill is optional. |
| Protect a release | Run the application's existing tests. | For a new web suite, [Playwright Test](https://playwright.dev/docs/intro) provides assertions and a runner for local and CI use. It works without the separate agent CLI or skill. |

These add-ons are independent of jstack. For an example of what to assert, see [End-to-end checks](../guide/06-verify-a-change.md#end-to-end-checks).

### Tools for specific workflows

- **Statechart** can use mise to obtain toolchains. To supply your own, set `TLA2TOOLS` to the absolute path of the TLC jar with Java 11+ on PATH, or `LEAN_SYSROOT` to a Lean 4.34.1 installation. Check downloads and run only trusted models, views and projects.
- **GitHub PR watcher** uses Bun, a frozen lockfile and authenticated `gh`. First use installs dependencies in the checkout. GitLab tracker templates use `glab`.
- **Worktree audit** uses Bash and Git with optional `jq`, `rg` and forge access. It reads session exports only if you supply a project directory with `JSTACK_TRANSCRIPT_DIR`.

[Playbooks](playbooks.md)　·　[How routing works](../guide/02-choose-a-workflow.md)　·　[Installation and updates](updates-and-removal.md)
