---
name: jstack-help
description: Answer explicit questions about jstack setup, invocation, prompts, skill choice and troubleshooting. Recommend a command for the current host without starting the task.
---

# jstack Help

Answer the user's question, give a prompt they can send, and link the file the answer came from. Keep help read-only. Even when a question contains a real task, such as “Which skill should I use to fix this crash?”, stop at guidance. Never install, implement, start a worker, change preferences, or publish from a help request.

Follow the [host rules](../jstack-mode/references/hosts.md). The links below resolve from this skill's real directory. Read the relevant target before recommending it and trust it over this map. Link the local file when available. If a plugin omits the guide pages, use the corresponding installed skill and give its relative path.

## Find out what they need

Infer the need from the message and conversation. A named situation, such as “which skill reviews a PR?”, goes straight to its section. If the need is still unclear, offer one choice among setup, starting a task, picking a skill, fixing a run or personalizing jstack. Answer only the chosen section.

Check only the state relevant to the answer. For cost or worker choices, explain the available controls and [setup](../jstack-setup/SKILL.md). For proof, look for a project app driver or verifier. When a race or invariant is involved, check for a formal verifier and whether the code it covers has changed since its recorded revision.

## Get set up

Use the [first-run guide](../../docs/guide/01-first-run.md). Keep one checkout and choose the installation scope on the machine running the agent. To expose individual skills, give the matching command from the checkout. If the agent is unknown, show both first-class options.

- Codex — `node scripts/install.mjs codex /path/to/project --all`
- Claude Code — `node scripts/install.mjs claude /path/to/project --all`
- Optional Cursor — `node scripts/install.mjs cursor /path/to/project --all`

Use an existing project directory or `"$HOME"` for personal use. Start a fresh session after installation.

For a local plugin, run `node scripts/native.mjs` from the checkout to build `.jstack-native`. Follow the host guide to load the generated plugin. Use one installation method per session.

Use the active agent’s syntax in every suggested prompt, including recipes. Use the registered name if it differs from these examples.

| Installation | Adaptive workflow | Direct example | Help |
| --- | --- | --- | --- |
| [Codex](../../docs/harness/Codex.md) with all links | `$jstack-mode` | `$architect` | `$jstack-help` |
| [Claude Code](../../docs/harness/Claude-Code.md) with all links | `/jstack-mode` | `/architect` | `/jstack-help` |
| Claude Code plugin | `/jstack:jstack-mode` | `/jstack:architect` | `/jstack:jstack-help` |
| [Cursor](../../docs/harness/Cursor.md) with all links or the optional plugin, if discovered | `/jstack-mode` | `/architect` | `/jstack-help` |

The compact default links only the router. In that installation, ask `$jstack-mode help Which skill reviews a PR?` or `/jstack-mode help Which skill reviews a PR?` and name other skills inside a router request. The full installation is the route to direct commands. For a normal agent prompt, omit the command. Native discovery still depends on the host. Installation does not enable a persistent mode or an unattended job.

For cost questions, explain which workers and panels the skill uses. [Setup](../jstack-setup/SKILL.md) previews role and reasoning choices that the host supports. Shorter panels or lower effort can reduce usage. An inherited model does not guarantee a cost saving. Only save preferences when asked. Setup can also suggest project verification skills.

## Start a task with jstack

The [router](../jstack-mode/SKILL.md) matches substantial work to a playbook and opens relevant principles and specialists. Straightforward edits can go directly to verification. Give the goal, constraints and an observable check. Read [prompting tips](references/prompting.md) to help word a task. See [routing examples](../../docs/guide/02-choose-a-workflow.md).

Use a direct skill to request just its outcome, including the dependencies and checks it needs. For example, select `$architect` in Codex or `/architect` in linked Claude Code and ask “Design a retry policy and stop before implementation.” A planning or investigation request ends at that boundary.

If a client offers a native persistent mode, the user can select `jstack-mode` there and exit it when done. Otherwise start each new task with the desired command. Never assume that a prior invocation changed a host setting.

## Pick a skill

When the user wants the full workflow, suggest `jstack-mode`. For a specific outcome, recommend the narrowest fitting skill. The table uses linked slash names. Translate them using the installation table before replying.

| The user wants to | Skill |
|---|---|
| Do any non-trivial task with rigor | [`/jstack-mode`](../jstack-mode/SKILL.md) |
| Check that the agent understood their goal and the problem before it starts | [`/in-your-own-words`](../in-your-own-words/SKILL.md) |
| Get a prompt rewritten deeper, not bigger, before sending it: what a top professional would add, their raw material and methods, and an outside check. It returns the prompt and doesn't do the task | [`/sharpen`](../sharpen/SKILL.md) |
| Learn the expert words for what they're building, including words borrowed from neighboring fields, with every cited source checked, and get their description rewritten with them | [`/reframe`](../reframe/SKILL.md) |
| Know how code works now, or where new code should live | [`/how`](../how/SKILL.md) |
| Know why code is shaped this way, or where a number came from | [`/why`](../why/SKILL.md) |
| Understand a change or subsystem, explained plainly | [`/teach`](../teach/SKILL.md) |
| Catch up on their own recent work on a topic | [`/recall`](../recall/SKILL.md) |
| Catch up on what changed in this chat since their last message, in plain words and small visuals, with every item waiting on them listed and decidable from the reply alone | [`/ketchup`](../ketchup/SKILL.md) |
| Catch up like `/ketchup`, in a short subtitled video of slides, with the waiting calls as text under it | [`/ketchup-video`](../ketchup-video/SKILL.md) |
| Know what a small diff could break outside itself | [`/blast-radius`](../blast-radius/SKILL.md) |
| Settle types and module shape before code that crosses a function boundary | [`/architect`](../architect/SKILL.md) |
| Get several attempts at one brief, merged into the best one | [`/arena`](../arena/SKILL.md) |
| Run parallel checks over slices, or race workers where supported | [`/swarm`](../swarm/SKILL.md) |
| Test a diff adversarially, using independent reviewers when available | [`/interrogate`](../interrogate/SKILL.md) |
| Fix a bug test-first when a cheap local test exists | [`/tdd`](../tdd/SKILL.md) |
| Apply TypeScript rules to `.ts` or `.tsx` work | [`/typescript-best-practices`](../typescript-best-practices/SKILL.md) |
| Audit comments before review | [`/no-comments`](../no-comments/SKILL.md) |
| Clean AI tells out of prose | [`/unslop`](../unslop/SKILL.md) |
| Write docs, an RFC, a README, a PR description, or a commit message to a standard | [`/technical-writing`](../technical-writing/SKILL.md) |
| Hear the last reply again in plain words | [`/bro`](../bro/SKILL.md) |
| Give agents a scripted way to drive the app and prove behavior | [`/create-verification-skill`](../create-verification-skill/SKILL.md) |
| Bring a verification skill and its feature map back in line with the app | [`/maintain-verification-skill`](../maintain-verification-skill/SKILL.md) |
| Formally verify a race, invariant, or other property that tests rarely reach | [`/create-formal-verification-skill`](../create-formal-verification-skill/SKILL.md) |
| Bring a formal verification back in line after the code it covers changed, and learn whether a failure is drift or a bug | [`/maintain-formal-verification-skill`](../maintain-formal-verification-skill/SKILL.md) |
| Show a TLA+ model or a Lean 4 proof as Mermaid charts, with the shortest path to each rule break or unproven gap | [`/statechart`](../statechart/SKILL.md) |
| Vet a performance number before reporting or acting on it | [`/benchmark-checklist`](../benchmark-checklist/SKILL.md) |
| Run a large or cross-cutting change, or one to review after stepping away | [`/figure-it-out`](../figure-it-out/SKILL.md) |
| Keep a decision log during a run, and review it afterward | [`/show-me-your-work`](../show-me-your-work/SKILL.md) |
| Pick a model for each role and a reasoning budget | [`/jstack-setup`](../jstack-setup/SKILL.md) |
| Check upstream changes or review an import from pstack or Matt Pocock | [`/jstack-upstream`](../jstack-upstream/SKILL.md) |
| Turn their own working habits into a personal mode skill | [`/automate-me`](../automate-me/SKILL.md) |
| Turn what a finished task taught into skill edits | [`/reflect`](../reflect/SKILL.md) |
| Stop agents from repeating the same mistakes in this repo | [`/correct`](../correct/SKILL.md) |
| Audit agent-facing prose, replace enforceable rules with code and checks, and prune the rest by blinded ablation | [`/no-prose`](../no-prose/SKILL.md) |
| Build a custom interface for a user-requested webhook bot | [`/make-bot-ui`](../make-bot-ui/SKILL.md) |
| Find their way around jstack | `/jstack-help` |
| Interview the user about a plan or an ambiguous decision | [`/grill-me`](../grill-me/SKILL.md) or [`/grilling`](../grilling/SKILL.md) |
| Interview and record agreed domain terms or architecture decisions | [`/grill-with-docs`](../grill-with-docs/SKILL.md) |
| Settle domain vocabulary and invariants | [`/domain-modeling`](../domain-modeling/SKILL.md) |
| Review or deepen a module interface | [`/codebase-design`](../codebase-design/SKILL.md) |
| Survey architectural improvements across a codebase | [`/improve-codebase-architecture`](../improve-codebase-architecture/SKILL.md) |
| Find a reliable reproduction for an elusive failure | [`/diagnosing-bugs`](../diagnosing-bugs/SKILL.md) |
| Turn settled requirements into a specification or a dependency graph | [`/to-spec`](../to-spec/SKILL.md) or [`/to-tickets`](../to-tickets/SKILL.md) |
| Check a change against standards and the spec | [`/jstack-review`](../jstack-review/SKILL.md) |
| Verify a decision against external primary sources | [`/research`](../research/SKILL.md) |
| Track decisions across sessions | [`/wayfinder`](../wayfinder/SKILL.md) |
| Set up tracker roles or triage an issue queue | [`/setup-matt-pocock-skills`](../setup-matt-pocock-skills/SKILL.md) or [`/triage`](../triage/SKILL.md) |
| Guide a human through a terminal setup | [`/wizard`](../wizard/SKILL.md) |
| Pass context to a new session privately | [`/handoff`](../handoff/SKILL.md) |
| Write instructions for agents | [`/writing-for-agents`](../writing-for-agents/SKILL.md) |

If a skill directory next to this one is missing from the table, read its frontmatter and route by its description. The `principle-*` directories are covered under principles below.

For upstream maintenance, show the [check command](../../docs/reference/updates-and-removal.md#upstream-checks) for the current host. A check reports changes. Review and update require a trusted jstack source checkout. A help request never runs a check.

For automated issue intake, consult the [Benny pack](../../automations/benny/README.md) if available in the checkout. It is separate from the installed skills. Explain the difference between manual triage and a configured external trigger. A help query never enables an automation or sends a message.

### Close calls

- `/how` explains what the code does. `/why` explains the reasons. `/teach` runs one or both and explains the result plainly.
- `/arena` gives every worker the same brief and merges the best parts. `/swarm` splits work into slices or a race and returns one report.
- `/jstack-review` reports standards and spec findings separately. In Claude Code, [the built-in /code-review](../../docs/guide/07-review-and-ship.md) looks for correctness bugs. Keep the native command unprefixed even when using the jstack plugin. Recommend the reviewer that fits the question.
- `/interrogate` attempts to prove concrete failures. `/blast-radius` looks for breakage outside the diff and proves the one fact that makes the change safe.
- `/recall` rebuilds context across recent chats. `/ketchup` covers only this chat since the user's last message. Resuming one specific chat or branch is the Session pickup playbook.
- `/figure-it-out` designs one rigorous run. The Autonomous run playbook drives one task to a finish condition within an agreed budget.
- `/correct` starts from recurring agent mistakes and encodes fixes. `/no-prose` audits existing docs, rules, and skills top-down and deletes prose that fails blinded ablation.

## Playbooks and principles

Playbooks live inside `jstack-mode`. Name one in a router request or describe the task. The [playbook directory](../../docs/reference/playbooks.md) lists them all.

- “Check PR 123” runs Babysit for one status pass. Explicit drive mode can work toward merge readiness within the user's permissions. Merging needs its own authorization.
- “Land the stack” selects Shipping, with independent verification gates.
- “Take over this branch” selects Session pickup. “Pause safely” saves a checkpoint.
- “Full autopilot on this queue” selects Autopilot-full. “Prepare the stack and stop before merging” selects Autopilot-stack.
- “Run the eval playbook” compares skill variants.
- “Plan this migration and stop” selects [Multi-phase plan](../jstack-mode/playbooks/multi-phase-plan.md). For a design decision use Prototype or `/architect`.

Each [principle](../jstack-mode/references/principles.md) addresses one decision. Name it directly to steer a run, for example “Apply Prove It Works. Show the real output.” With individual commands available, `/principle-prove-it-works` opens just that rule.

## Fix a run that went wrong

| Symptom | Fix |
| --- | --- |
| A skill is missing from the picker | Check the host, scope and real path. A compact link exposes only `jstack-mode`. Try the full links or the appropriate plugin namespace and reopen the session. |
| A question became the next step of an earlier task | State the new goal and stopping point. Exit any persistent mode if needed. |
| A model choice had no effect | Check the active host's role map and which controls the worker actually accepts. |
| Runs cost more than expected | Check the panel sizes and reasoning settings under setup. |
| Parallel agents overwrote each other | Give each worker its own checkout or isolate disjoint outputs. |
| An overnight run moved but finished nothing | Add a testable stop condition, a time budget and a checkpoint. Confirm the [host can keep running](../../docs/guide/08-run-autonomously.md). |
| A reply claims success from a green build | Ask for the real command, flow, stored value or profile. See [Verify a change](../../docs/guide/06-verify-a-change.md). |

## Make jstack my own

- [Automate me](../automate-me/SKILL.md) drafts a private skill from the user's authorized history or supplied examples.
- [Reflect](../reflect/SKILL.md) proposes improvements after a session. Keep private notes separate from shared changes.
- Ask `jstack-mode` to [author a skill](../jstack-mode/playbooks/authoring-a-skill.md) for a recurring workflow and [evaluate](../jstack-mode/playbooks/eval.md) the change.
- Review a shared skill fix separately from the feature work that revealed it. See [Improve the stack](../../docs/guide/09-improve-the-stack.md).

## Reply

Lead with the answer. Give at most one example prompt in a code block, adapted from [the recipes](references/recipes.md) when one fits. Link the source. Keep it short unless the user asks for the whole map.
