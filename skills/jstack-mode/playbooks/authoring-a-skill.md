### Authoring or modifying a skill

**You own the skill's voice.**

1. Use the native skill authoring tool if available and [writing-for-agents](../../writing-for-agents/SKILL.md) for instruction design. Follow the open Agent Skills spec. For jstack, keep provider extensions outside canonical frontmatter.
2. Validate the skill: frontmatter has `name` and `description`, referenced files exist, cross-skill links resolve.
3. For jstack run `npm test`. Exercise a real task. Use [Eval](eval.md) for changes in judgment, overhead or routing. Require review before promoting shared changes.
4. If publishing is authorized, run **Opening a PR**.

When in doubt, delete. Keep only prose that changes a decision. Tell it to do the thing and skip the reason. Explain only when the rule is confusing without one. Match tone to scope. Point at structural sources (types, READMEs, config) per the **encode-lessons-in-structure** principle skill. Delegate to other skills by path. Don't restate. A workflow you keep hitting but isn't captured → propose a new skill.

**Reply:** summary of the skill, key design decisions, validation notes.
