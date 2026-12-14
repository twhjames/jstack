# Implement an agreed specification

Read the spec and any tickets. Pin the acceptance scenarios and current base. With a single slice implement directly using [TDD](../../tdd/SKILL.md) where practical. Run focused tests and type checks along the way, the relevant full suite at integration and [spec and standards review](../../jstack-review/SKILL.md) against the original base. Check behavior on the real surface.

For multiple slices, apply the graph below. Default to local execution on the current branch. Only use separate integration branches, merges, PRs and ticket updates when the request authorizes them. If delegation is unavailable, execute in dependency order and report the missing independent review.

The tickets are not a list of steps. They are a **task graph** with blocking relationships between them. This means there is always a **frontier** of tickets which are ready to be grabbed.

For authorized independent work, give each worker fresh context.

Communication to and from subagents should be sparse. Communicate primarily through **context pointers**: to the spec, tickets, research notes, and previous commits. Don't duplicate information already available via pointers.

**Implementer subagents** should be run in the background where possible for maximum concurrency.

## Steps

1. Read the spec and tickets to understand the task graph.

2. (optional) Use an **exploration subagent** to conduct any exploration required by the tickets - relevant codebase files or external documentation. Ensure the exploration subagent can save files - it should save its markdown notes in a directory outside the repo, accessible by all future subagents. This lets **implementer subagents** focus on implementation rather than exploration.

3. For a requested branch workflow, create the integration branch. If the user requests a draft PR, open it after the first merge in step 5. Include closing references only if authorized.

4. For parallel execution use a fresh **implementer subagent** for each ticket, each in its own worktree on its own branch. Each implementer subagent:
   - confirms its worktree is based on the integration branch before starting, and stops on unexpected state;
   - uses [TDD](../../tdd/SKILL.md) to build the ticket;
   - merges the integration branch tip into its own branch before reporting done

5. Once an **implementer subagent** completes, merge its work to the integration branch with a **merger subagent**.

6. If this changes the **frontier** of available tickets, kick off more **implementer subagents** to work on the new tickets. This allows for maximum concurrency.

7. Once all tickets are complete, run [jstack-review](../../jstack-review/SKILL.md) on the integration branch. Fix all issues raised by the code review in a single fresh **implementer subagent**.

8. If authorized to publish and a draft PR exists, rewrite its body (keeping the closing references), comment the code review's reports on it and mark it ready for review. Otherwise report status and remaining blockers.

9. Clean up only authorized, clean worktrees created for this task.
