---
name: architect
description: Compare types, interfaces and module boundaries for a design decision. Return an architecture recommendation.
---

On direct invocation, apply the [host and scope rules](../jstack-mode/references/hosts.md) once.

# Architect

On a standalone design request, return two grounded sketches, their tradeoffs, a recommendation and how to test the important assumption. Stop there. Leave product files unchanged. During a routed implementation, return the decision to the caller and let its original scope govern any edits.

Before writing code, trace every system the change touches, then sketch two different shapes for it (types, signatures, module boundaries) and pick the one where each piece of state has one owner, each task has one way to do it, and callers need to know least. Redesign instead of patching if workarounds repeat.

For consequential interfaces use [codebase-design](../codebase-design/SKILL.md) to compare depth, locality and test seams. For a contested design, use **arena** if available.
