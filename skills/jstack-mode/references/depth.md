# Resolve the decision, then resume

Name the uncertainty and the smallest observation that could settle it. Check the repository, contracts, previous decisions, examples, and tests. Use only the rows that can change the result.

| Decision | Read and apply |
| --- | --- |
| Missing behavior, conflicting constraints, explicit interview | [Grilling](../../grilling/SKILL.md) for unresolved choices. Recommend a default. Express success as a scenario with an observable result. |
| Terms, lifecycle or invariant | [Domain modeling](../../domain-modeling/SKILL.md) for language and edge cases, [Model the Domain](../../principle-model-the-domain/SKILL.md) for representation. Document only when needed. |
| Novel technology or competing approaches | [Research](../../research/SKILL.md) for primary sources or [Prototype](../playbooks/prototype.md) for a falsifiable experiment. After repeated failed fixes [attack the premise](../../principle-attack-the-premise/SKILL.md). |
| API, deep refactor, architectural debt | [Architect](../../architect/SKILL.md) owns the decision. Use [codebase design](../../codebase-design/SKILL.md) for depth and testing at the interface. Compare caller cost, ownership, rollout and reversibility. |
| Shared state, distributed change or migration | Identify writers and compatibility windows. Test retries, interleavings, partial failures, old consumers and rollback. Read [idempotence](../../principle-make-operations-idempotent/SKILL.md) and [shared state](../../principle-separate-before-serializing-shared-state/SKILL.md) as applicable. |
| Auth, payments, sensitive data or irreversible action | Pin permissions and invariants. Verify denial, recovery and duplicate handling in an authorized isolated environment. Check [adjacent risks](../../blast-radius/SKILL.md) and seek independent review. |
| Durable agreement needed | Use [to-spec](../../to-spec/SKILL.md) for synthesis and [to-tickets](../../to-tickets/SKILL.md) only for separately deliverable slices. Use [wayfinder](../../wayfinder/SKILL.md) for an explicitly requested multi-session decision map. |

Stop deliberating when remaining uncertainties are reversible or immaterial. A direct request for advice, planning or review ends at that deliverable.
