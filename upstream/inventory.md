# Import inventory

## Where the 78 skills come from

| Source | Reviewed | Kept as skill entries |
| --- | --- | --- |
| [Lauren Tan’s pstack](https://github.com/cursor/plugins/tree/c6a1d764ee9eb0308ee099e17c04e566c76128b9/pstack) | 60 skills and 3 separate automation skills | 60 including the router, 35 specialists and 24 principles. All three automation skills ship separately in [Benny](../automations/benny/README.md). |
| [Matt Pocock’s skills](https://github.com/mattpocock/skills/tree/8497ce434abe59d36dc159ef47d46b4f84912c4f/skills) | 40 skills across four categories | 17 specialists |
| jstack | Local maintenance | 1 [upstream review skill](../skills/jstack-upstream/SKILL.md) |

The [skill directory](../docs/reference/skills.md) groups the 53 specialists by task. Shared techniques can contribute to one entry. Both projects inform `tdd`, and Matt’s `prototype` material extends the existing playbook. The [playbooks](../docs/reference/playbooks.md) add no skill entries.

## Import decisions

The unit is a source skill including its scripts, tests, reference files and metadata. The [pstack index](pstack.tsv) and [Matt index](matt.tsv) enumerate every tracked file in scope with Git mode, blob ID, original path and direct destination. A dash means no file copy. Consolidated ideas can still have a destination in the table below. Generated Claude copies count once. [Source pins and scope](sources.json) define the audit boundary.

Preserve keeps the technique with only packaging, links or host normalization. Adapt changes behavior for an identified reason. Consolidate means one workflow owns an overlap. Optional components stay upstream for separate review. Exclude leaves them out.

| Source | Skills | Decision | Capability and rationale |
| --- | --- | --- | --- |
| local | jstack-upstream | original | Use the existing Git comparison script on demand and require review before adoption. |
| pstack | poteto-mode | adapt | Rename to jstack-mode. Keep playbooks, principle triggers, worker contract and scripts. Gate publication, deep work and delegation by scope and risk. |
| pstack | principle-* | preserve | All 24 leaves and their trigger text live behind the [index](../skills/jstack-mode/references/principles.md). |
| pstack | architect | adapt | Own architectural choices and delegate interface analysis to codebase-design. |
| pstack | arena swarm interrogate | adapt | Keep competitions, parallel coverage and rerun-based adversarial review with native workers and explicit gaps. |
| pstack | figure-it-out show-me-your-work | adapt | Handle long or unclassified execution with a private, auditable decision trail. |
| pstack | benchmark-checklist blast-radius | preserve | Measurement validity and cross-boundary regression review. |
| pstack | create-verification-skill maintain-verification-skill | adapt | Use project skills paths for Codex and Claude Code. Keep application drivers, feature maps and maintenance checks. |
| pstack | create-formal-verification-skill maintain-formal-verification-skill | preserve | Derive bounded models or code proofs and recheck correspondence after changes. |
| pstack | statechart | adapt | Retain TLC and Lean pipelines, renderers and all corpora. Resolve macOS temporary symlinks in one fixture. |
| pstack | tdd | adapt | Regression-first path plus Matt's feature slices and mock guidance. |
| pstack | how why teach reframe sharpen in-your-own-words | preserve | Walkthrough, history, teaching, vocabulary, prompt refinement and intent. |
| pstack | technical-writing typescript-best-practices unslop no-comments | preserve | Docs, language idioms, prose and comment review. |
| pstack | no-prose | adapt | Audit instruction files in the supported hosts’ directories. |
| pstack | reflect correct automate-me recall | adapt | Preserve correction evidence, personal preferences and scoped history. Separate private overrides and reviewed shared changes. |
| pstack | poteto-help setup-pstack | adapt | Rename to jstack-help and jstack-setup. Preserve interactive navigation, prompting recipes, role assignments and reasoning budgets through host capabilities and opt-in private preferences. |
| pstack | ketchup bro | adapt | Restore standalone progress summaries and plain-language restatements using the active session. |
| pstack | ketchup-video | adapt | Keep the subtitled recap workflow and disclose when rendering is unavailable. |
| pstack | make-bot-ui | adapt | Build a requested UI against the target project’s webhook contract. Keep secrets server-side and require permission for exposure. |
| pstack | setup-benny triage-issue-reports reproduce-and-fix-issues | adapt | Preserve the separate, dormant pack. Adapt Slack, tracker and app dependencies to approved host integrations. Default to offline rehearsal. |
| matt | ask-matt | consolidate | The jstack-mode router owns task selection. |
| matt | grilling | adapt | Use evidence first and reserve interview rounds for consequential decisions. |
| matt | grill-me grill-with-docs | adapt | Direct interview commands invoke grilling alone or combine it with domain-modeling for agreed records. |
| matt | domain-modeling codebase-design | adapt | Reuse glossary, ADR, deepening and alternative interface formats. Respect documentation scope and worker availability. |
| matt | improve-codebase-architecture | adapt | Keep the HTML survey and targeted follow-up separate from routine design work. |
| matt | diagnosing-bugs | preserve | Reproduction feedback loops, including a last-resort human interaction script, supplement Bug fix. |
| matt | to-spec to-tickets | adapt | Local drafts with measurable criteria, dependency edges and vertical slices. Publish only when authorized. |
| matt | implement implement-spec | consolidate | Feature owns execution. Use its ticket graph reference, test seams and two-axis closing review. |
| matt | tdd | consolidate | Keep feature red-green slices, public interface examples and mock drift checks under the pstack entry. |
| matt | prototype | consolidate | Use the pstack scratch workflow plus Matt's logic walkthrough and UI switcher references. |
| matt | code-review | adapt | Expose as [jstack-review](../skills/jstack-review/SKILL.md) to leave Claude Code’s bundled command available. Preserve separate standards and spec reports. Allow a supplied task as the spec, infer an unambiguous base and label solo reviews. |
| matt | pr | consolidate | Opening a PR owns the body. Keep before/after evidence and rollback risk, omit the competing visual template and its third-party content. |
| matt | research wayfinder | adapt | Primary sources and an optional multi-session decision map. Reuse local tracking and the prototype playbook. |
| matt | setup-matt-pocock-skills triage | adapt | Explicit opt-in tracker mapping, label roles, local, GitHub and GitLab templates and maintainer briefs. |
| matt | wizard | preserve | Human setup steps with a reusable Bash template. Inspect generated stages before running. |
| matt | retro | consolidate | Reflect owns session review, Correct owns structural fixes and Eval measures changes. |
| matt | handoff writing-for-agents | adapt | Private transfer notes and authoring guidance with portable metadata. |
| matt | teach wait-what | consolidate | Use pstack teach and plain-language explanation. Omit personal learning records. |
| matt | to-questionnaire | optional | Asynchronous stakeholder survey for teams needing it. Grilling covers live decisions. |
| matt | setup-ts-deep-modules perfect-docs | optional | In-progress dependency-cruiser enforcement and library doc site guidance need matching project tooling. |
| matt | chief-of-staff claude-handoff loop-me | exclude | Experimental personal wiki, provider-only handoff and workflow interview duplicate or conflict with scoped session handling. |
| matt | software-factory | exclude | Experimental task runner and platform design vocabulary falls outside the requested stack. |
| matt | writing-beats writing-fragments writing-shape | exclude | General article development outside engineering work. |
| matt | git-guardrails-claude-code migrate-to-shoehorn setup-pre-commit | optional | Frozen, project-specific hook and package migrations need an explicit technology choice. |
| matt | scaffold-exercises | exclude | Course scaffolding falls outside the engineering workflow. |

## Supporting files

| Source group | Decision and implementation |
| --- | --- |
| pstack plugin manifests, agents and Claude adapter | Generate Claude Code and optional Cursor packaging from the shared skill tree. Keep each agent’s installation settings in `scripts/adapters/`. Generate plugin manifests outside the shared skills so linked commands keep their short names. Codex reads its own metadata from the source. Map poteto-agent to jstack-agent. Keep role definitions, tool translations and a portable worker brief. |
| pstack playbooks, templates and helpers | Preserve all 22 routes. Adapt task ownership, tool defaults, permissions, PR steps and privacy. Preserve watch-pr and its Bun lock. Disable lifecycle scripts on bootstrap. Fix worktree paths containing spaces and allow lookup only in an explicitly supplied directory of project transcripts. Preserve the decision TSV and helper. |
| pstack docs, guide images, branding and ignore rules | Consolidate setup and usage into local docs. Exclude the old branding and screenshots. Keep original MIT notice verbatim. |
| Cursor monorepo integration | Inspect and track the generator, generated harness, marketplace entries, schemas, validation scripts and CI. Consolidate the generator's file mapping and adapter checks into canonical links and validation. These external files are audit inputs only. The host-specific controls and deslop stay upstream. Other plugins are outside pstack. |
| Matt packages, plugin, invocation rules and scripts | Preserve the YAML checker. Adapt the linking pattern with explicit destination and collision refusal. Preserve UI metadata for imported entries. Use explicit invocation for all linked commands to keep ordinary prompts native. Exclude release syncing, list script and marketplace registration tied to the original package. |
| Matt docs, maintainer rules, changesets, triage workflows and examples | Track the whole tree. Retain templates inside selected skills, exclude upstream-only release and issue administration. Keep the original MIT notice verbatim. |
| Excluded and optional skill directories | Their supporting scripts, examples, assets and metadata share the parent disposition. Consolidated directories contribute only files mapped in the index. No nested skill catalog or experimental code is installed. |
