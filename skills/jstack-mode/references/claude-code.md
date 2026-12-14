# jstack in Claude Code

Use these mappings for the tool and role names in imported workflows. `<jstack>` means the folder that holds `skills/` and `agents/`. Omit unsupported fields and disclose any capability gaps.

## Tools

| Workflow term | Claude Code |
| --- | --- |
| `Task` | `Agent` |
| `AskQuestion` | `AskUserQuestion`. In `-p` mode it is absent, so ask in plain text. |
| Open a todolist, or copy steps into the todolist tool | Use `TodoWrite` if the session offers it. Otherwise keep the list in your reply and update it at each phase. |
| Run another jstack skill (`/name` or "the **name** skill") | `Read` `<jstack>/skills/<name>/SKILL.md` and follow it. Use `/name` for linked skills and `/jstack:<name>` for plugin installs. |
| `Grep`, `Glob` | `Bash` with `rg` when the session has no `Grep` or `Glob`. |

## Subagent fields

| Workflow term | Claude Code |
| --- | --- |
| `subagent_type: generalPurpose` | `subagent_type: "general-purpose"` |
| `jstack-agent`, `comment-sicko` | `jstack:jstack-agent`, `jstack:comment-sicko` |
| `readonly: true` | `subagent_type: "Explore"`. If the tool can write, the brief also says "do not edit files", and you check `git status` afterward. |
| `readonly: false` | `general-purpose`. It keeps the session's MCP servers. |
| `environment: "cloud"` | Use an authorized remote runner if available. A local worktree only provides file isolation. |
| `environment: "local"` | Omit. |
| `cloud_base_branch: <b>` | Tell the worker to check out `<b>` first. |
| `run_in_background: true` | Omit. Use background mode only when offered. |
| `resume` | Spawn a new agent and paste the earlier result into its brief. |
| `file_attachments` | List the paths in the brief. |

Use plugin role names only if registered. Otherwise provide the role brief to an available native worker. A worktree isolates files but cannot emulate cloud infrastructure. For unavailable features use the [shared host rules](hosts.md).
