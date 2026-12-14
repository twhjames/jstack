### Feature

**You own the design. Plan, review, verify.** Keep tightly coupled changes with one owner.

1. Trace the affected subsystem.
2. Use [architect](../../architect/SKILL.md) for unsettled boundaries. For a spec or ticket graph, use [ticket execution](../references/ticket-graph.md) within this playbook.
3. For work that benefits from delegation, assess throughput before splitting it.
   - **Blocking first steps.** Gates run before fan-out.
   - **Independent workstreams.** Disjoint files, services, or layers parallelize. Shared writes serialize.
   - **Shared mutable state.** Default to splitting the target (the **separate-before-serializing-shared-state** principle skill). Serialize only for real invariants.
   - **Smallest safe decomposition.** If one worker is best, name why.
4. Implement directly or give a worker a specific scope, file paths, success criteria and the organizing data shape per **principle-model-the-domain**. Prefer a state machine over scattered booleans, a table over repetitive branching, or a typed model over repeated shape assumptions. Use **arena** for material competing designs. Re-ground upstream-derived edits against source and verify every consumer of a changed primitive.
5. Verify on the matching surface. "Inconclusive" or wrong-surface is not a pass. Flag it.
6. Keep edits in small ordered units. Where requested, organize commits by dependency.
   Use the **sequence-verifiable-units** principle skill. Verify each unit before the next.
7. If the design is contested, `interrogate` before shipping.
8. If publishing is authorized, run **Opening a PR**.

Code-coupled work (one feature, one migration) goes to a single owner with the checkpoint inline. That owner can delegate independent tasks after the blocking phase. Parent-level fan-out is for slices that produce independent artifacts (audits, cross-subsystem investigations, competing experiments). Rewrite the checkpoint at phase boundaries. Spawn a fresh owner rather than chaining interrupts.

**Reply:** what you built, significant choices, verification evidence and open decisions.
