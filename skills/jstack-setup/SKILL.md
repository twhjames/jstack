---
name: jstack-setup
description: Configure jstack worker roles and reasoning budgets on request. Inspect supported choices, preview the mapping, and save private preferences only if requested. Offer project verification and formal checks when relevant.
---

# jstack Setup

Use the [host rules](../jstack-mode/references/hosts.md) and the [role table](../jstack-mode/references/roles.md). This is a standalone setup conversation. Do not launch workers or start a project change just to configure them.

## 1. Detect available models

Inspect the actual worker tool's supported model and effort options in this session. Use an available read-only model list for missing details. If you cannot determine a requested option, ask for the choices the host shows the user or keep inheritance. Never guess a model name, infer vendor diversity from two names, or promise that this host can override models.

## 2. Load current choices

Read a user-supplied session map or the private `~/.config/jstack/roles.md` when accessible. Keep each current selection and its order. Flag unsupported, unknown, duplicate or retired settings for review. With no map, inherit the active model and leave panel sizes to the individual skills. If the request is just to inspect settings, report what you found and stop.

## 3. Budget, map and confirm

Offer the current budget and three starting targets when the host supports them. On a host without effort controls, say so and keep the host's default. A reasoning target is not a spending limit.

| Budget | Most roles | Swarm workers and standard panel seats |
| --- | --- | --- |
| Large | xhigh | high |
| Medium | high | medium |
| Small | medium | low |

For a new selection, use a supported level at or below the target in the chosen family. Preserve explicit selections on subsequent runs unless the user asks to change them. If effort is encoded in model names, use a confirmed name from the host. If the model and effort are separate options, keep them separate. When a requested combination is unavailable, offer valid choices.

Show the nine roles, their effective models, effort and any limits. Let the user change individual roles, select `auto` or `inherit-parent`, or choose an ordered list for each panel. Each arena runner or interrogate reviewer adds one worker. The arena cross-judge pool supplies at most one judge, tried in order across vendors. Explain how the proposed setup changes the number of calls. Confirm the user's choices, respecting any choices already given.

## 4. Validate

Check each explicit value against the active host, including every panel seat. Keep at least two runners for an arena comparison. Make missing independent or cross-vendor coverage visible. A role can be left unset. Never replace an unknown choice silently.

## 5. Apply the preferences

By default return a preview for this conversation. Only when the user asks to save, write the agreed map to `~/.config/jstack/roles.md` outside the project. Do not edit host rules, user startup files or plugin contents. Preserve unrelated content and other hosts' choices. If the path is a symlink, points into a shared checkout or has an unfamiliar format, stop at a preview and explain the conflict.

Use a heading for the active host (`Codex`, `Claude Code` or `Cursor`). Read only that host's section. Within it, use the exact role names from the table with one row per configured role. A comma separates panel seats in the Model column. Match effort by position, or use `default` for the host's setting. Omitted roles keep the skill's defaults. A partial example follows.

```markdown
## Codex

Budget: medium

| Role | Model | Effort |
| --- | --- | --- |
| feature, refactoring | inherit-parent | default |
| arena runners | auto, auto | default, default |
| swarm workers | inherit-parent | default |
```

Read back a saved map and check it against the confirmed choices. Repeating setup with the same values should make no change. Report whether the result was a preview, a session choice or a saved preference. An installed skill can consult a saved preference before its next delegation when the host permits file access. Only a real worker run can verify which settings were applied.

## 6. Offer project checks when useful

During a full setup, check for a project-specific app driver or verification skill and for an existing formal verifier. If either is missing, offer each relevant option once. Skip this for a model-only request.

- [Create a verification skill](../create-verification-skill/SKILL.md) to exercise the real product and capture evidence.
- [Create a formal verification skill](../create-formal-verification-skill/SKILL.md) for a property where model checking or proof would help.

Run the selected skill only if the user asks. Keep the setup independent of both.
