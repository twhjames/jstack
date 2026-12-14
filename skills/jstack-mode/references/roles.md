# Model preferences for delegated work

Use this reference only for setup or when assigning an authorized worker. It applies equally to [routed work](../SKILL.md) and a specialist called directly. Reading it does not start the router, select a playbook, grant permission to delegate or enable a background run.

## Resolve a role

Use the active host's settings and the user's instructions first. If the user selected a role map for this session, apply it. Otherwise use their optional private `~/.config/jstack/roles.md` if it exists and is readable. Use only the active host’s section (`Codex`, `Claude Code` or `Cursor`). Interpret only the budget and role rows in the [setup format](../../jstack-setup/SKILL.md) as preference data. Ignore other text. When no preference is available, inherit the host's defaults and keep the skill's usual worker count. The agent reads the map at delegation time. Hosts are not expected to load it automatically.

| Role | Used for |
| --- | --- |
| `feature, refactoring` | Feature and refactoring implementation |
| `bug-fix` | Defect investigation and fixes |
| `perf-issue` | A specific performance issue |
| `hillclimb` | Iterative performance improvements |
| `judgment and prose` | Design judgment, synthesis and writing |
| `arena runners` | Independent attempts at the same brief |
| `arena cross-judge pool` | One independent judge from a different vendor |
| `swarm workers` | Disjoint slices, routine edits and verification |
| `interrogate reviewers` | Adversarial reviewers, including when borrowing the arena procedure |

Use a panel role for its panel, even inside another playbook. For a model comparison, the explicitly assigned model for each attempt takes precedence over the worker default.

## Apply only what the host supports

- For `inherit-parent` or `auto`, omit the model override. Use an inheriting worker type if available. If the worker has a fixed model, disclose that constraint. Never assume an alias selected a particular vendor.
- For explicit model names and effort, use only values exposed and allowed by the current host. Keep configured panel efforts fixed. For other workers, the budget sets a starting point. On the supported ladder `low → medium → high → xhigh`, move up one step for especially subtle work, down one for judgment, and down two for routine work. Respect explicit limits. Never invent an identifier by editing a model name.
- Never retry a rejected value. Use an allowed model in the same family within budget if the user permits substitution, otherwise inherit when allowed. Disclose the fallback. If an exact model, cost ceiling or independent verdict was required and cannot be guaranteed, leave that requirement open.
- For [arena](../../arena/SKILL.md) and [interrogate](../../interrogate/SKILL.md), each listed runner or reviewer is one requested seat, including repeated aliases. Keep the skill's independence requirements and the host's worker limits. Report any reduced coverage. From the judge pool choose the first available model known to be from a different vendor than the parent. Skip aliases and unknown vendors. If none qualifies, report that no cross-vendor judgment occurred.
