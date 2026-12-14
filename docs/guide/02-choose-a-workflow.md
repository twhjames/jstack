# Choose a workflow

[Guide home](../README.md)　/　**Chapter 02 of 10**

Use [jstack-mode](../../skills/jstack-mode/SKILL.md) when you know the outcome and want the agent to choose the steps. [Call one skill](#choose-one-skill) for a specific result, or [send a plain prompt](#use-the-agent-normally) to work without the router.

## Let the router choose

Suppose a job fails after the server has already charged a customer. The same retry can lead to three different playbooks. Follow one path from top to bottom.

```mermaid
flowchart TB
    accTitle: How jstack-mode routes a payment retry
    accDescr: Ask why the retry charged twice to start an investigation, ask for a fix to reproduce and correct the bug, or ask for a new retry limit to start a feature. Each route ends with evidence.
    mode(["<b>jstack-mode</b><br/>What is your goal?"])
    mode --> why["Why did we<br/>charge twice?"]
    mode --> fix["Stop duplicate<br/>charges"]
    mode --> add["Allow at most<br/>three retries"]
    why --> investigation("<b>Investigation</b><br/>Trace both charges")
    fix --> bug("<b>Bug fix</b><br/>Reproduce, then fix")
    add --> feature("<b>Feature</b><br/>Enforce the new limit")
    investigation --> proof(["Check the result<br/>and show the evidence"])
    bug --> proof
    feature --> proof

    classDef router fill:#115e55,stroke:#50ac99,stroke-width:2px,color:#fff
    classDef request fill:transparent,stroke:#829694,stroke-width:1.5px
    classDef playbook fill:#d6f3e9,stroke:#36997e,color:#0c463d
    classDef check fill:#ffebd4,stroke:#cd8246,color:#663610
    class mode router
    class why,fix,add request
    class investigation,bug,feature playbook
    class proof check
```

The router picks a [playbook](../reference/playbooks.md) for your goal and reads the [principles](../../skills/jstack-mode/references/principles.md) and [specialist skills](../reference/skills.md) it needs along the way. For a clear, low-risk edit such as a spelling fix, it can go straight to the change and a check.

### Investigate without editing

**Codex** `$jstack-mode`　·　**Claude Code** `/jstack-mode`

```text
Investigate whether a retry can charge the customer twice.
Show the sequence of events and a test that would catch it. No edits.
```

The [investigation playbook](../../skills/jstack-mode/playbooks/investigation.md) should trace the charge through the timeout, receipt and retry. A useful answer names the point where the payment succeeded but the caller still thinks it failed.

### Fix the defect

**Codex** `$jstack-mode`　·　**Claude Code** `/jstack-mode`

```text
Fix the duplicate charge. Simulate a timeout after the first
successful payment. Show that retrying leaves exactly one charge.
```

The [bug fix playbook](../../skills/jstack-mode/playbooks/bug-fix.md) calls for a reproduction before and after the change. Check the recorded charges as well as the response to the retry. A successful response alone can hide a second charge.

### Add a new rule

**Codex** `$jstack-mode`　·　**Claude Code** `/jstack-mode`

```text
Allow at most three retries after the first payment attempt.
Use a fake payment provider and show that a fourth retry never reaches it.
```

The [feature playbook](../../skills/jstack-mode/playbooks/feature.md) starts with the new rule. Check both sides of the limit. The third retry should reach the fake provider if the earlier attempts failed. The fourth should never run.

## Choose one skill

**Codex** `$architect`　·　**Claude Code** `/architect`

```text
Compare two ways to prevent duplicate charges. Recommend
one and explain what each caller would have to change.
```

[Architect](../../skills/architect/SKILL.md) ends at a design. [Interrogate](../../skills/interrogate/SKILL.md) can run a test to prove a defect and stop at the finding. Each direct skill brings its own checks. Explore the [skill directory](../reference/skills.md) for other stopping points.

## Use the agent normally

Send a plain prompt. Installation leaves the router off. If you selected a persistent mode in your client, exit it first. Start a fresh session for a clean context.

## Steer a run

You can name a [principle](../../skills/jstack-mode/references/principles.md) mid-task. For example, “Attack the Premise. Both fixes assume the receipt is written before the retry. Can we prove that?”

| If the agent… | Try saying… |
| --- | --- |
| Keeps trying the same fix | “Attack the premise. Which assumption do both fixes share?” |
| Proposes a new abstraction | “Show the smallest change that handles the failing case.” |
| Stops after a green build | “Run the customer’s command and show the output.” |
| Starts building during design | “Stop at a recommendation. Leave the files alone.” |

[← 01 · First run](01-first-run.md)　·　[03 · Understand the code →](03-understand-the-code.md)
