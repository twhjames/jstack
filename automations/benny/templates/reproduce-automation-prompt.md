# Reproduction job · benny-reproduce

Use this template with a trusted host job. Replace the two paths with reviewed, stable repository-relative paths in the approved checkout. Pass the original top-level event as authenticated structured data, separate from instructions. A reply timestamp cannot replace the original event.

```text
Read automations/benny/FOR_AGENTS.md and then follow
automations/benny/skills/reproduce-and-fix-issues/SKILL.md for one report.
Use project configuration at .jstack/benny/configuration.yaml.
Default to an offline dry run. Require both operator and host approval
for live mode and for each effect. Missing trusted inputs block the job.
Freeze source coordinates. Wait only within the configured budget for a
trusted [benny:bug] or [benny:performance] verdict in this exact thread.
Match the exact reply to the verified receipt. Recheck before each effect.
Allow one unprompted repro reply across retries and verification paths.
Respect ownership and verify existing fixes without authoring over them.
Use the configured control adapter and feature map in an isolated test
environment. Require two real UI reproductions and independent media review.
Only the coordinator may post. Never post at the source root. No workers
receive posting credentials. Stop if any gate is unmet. Only publish a
draft PR with separate authority and before-and-after proof. Never merge.
```

Expected event fields, all strings from the authenticated trigger:

```json
{
  "workspace_id": "{{SLACK_WORKSPACE_ID}}",
  "source_channel_id": "{{SLACK_CHANNEL_ID}}",
  "message_ts": "{{SLACK_MESSAGE_TS}}",
  "thread_ts": "{{SLACK_THREAD_TS_OR_EMPTY}}"
}
```
