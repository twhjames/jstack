# Verification paths

Start with the project's instructions, CI and existing verify skills. Test the delivered artifact in its target environment. Match effort to risk.

- For recurring app checks use [create](../../create-verification-skill/SKILL.md) or [maintain](../../maintain-verification-skill/SKILL.md) to drive the user path and keep the feature map current.
- When tests cannot cover critical invariants use [create formal verification](../../create-formal-verification-skill/SKILL.md) or [maintain formal verification](../../maintain-formal-verification-skill/SKILL.md). Use [statechart](../../statechart/SKILL.md) for TLA+ or Lean. State bounds, assumptions and the link to implementation. A model result alone cannot verify deployment.
- For standards and requirements run [jstack-review](../../jstack-review/SKILL.md) on the actual change. For material risks use [interrogate](../../interrogate/SKILL.md) and rerun findings independently. Keep diagnostics separate from reproducible defects.
- If a surface is blocked, record the prerequisite and the specific missing observation. Run the closest feasible check and say what it establishes. Keep that lane unverified.
