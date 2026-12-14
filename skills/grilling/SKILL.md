---
name: grilling
description: Stress-test a design or requirement with concrete scenarios and recommended decisions. Use for interviews or unresolved consequential choices.
---

On direct invocation, apply the [host and scope rules](../jstack-mode/references/hosts.md) once.

Resolve uncertainties from the code, documentation and cheap experiments first. For an explicit interview, explore the full design. Otherwise ask only about remaining consequential decisions. Map these as a **design tree** where dependent decisions branch from earlier ones.

Work the tree in **rounds**. The **frontier** is every decision whose prerequisites are already settled: the questions you can ask _now_ without guessing at answers you haven't heard yet. Ask the whole frontier in one round: number each question and give your recommended answer. Then wait for the user's answers before the next round.

Format a round like so:

```
❓ **Q1** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>

---

❓ **Q2** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>
```

Word each question so "yes" accepts your recommended answer.

Each round the user answers reshapes the tree: settled decisions push the frontier outward and unblock questions that depended on them. Recompute the frontier and ask the next round. A question whose answer depends on another question still open in this round belongs to a _later_ round, not this one.

Look up facts yourself or delegate when useful and authorized. Take reversible implementation decisions independently.

Stop when the decision is clear. For an interview, summarize the agreement and stop. For routed work, resume the original task once material choices are settled.
