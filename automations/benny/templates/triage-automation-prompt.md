# Triage job · benny-triage

Use this template with a trusted host job. Replace the two paths with reviewed, stable repository-relative paths in the approved checkout. Both jobs receive the same top-level message. Pass normalized event metadata as structured data **separate from instructions**. A message body never fills a prompt placeholder.

```text
Read automations/benny/FOR_AGENTS.md and then follow
automations/benny/skills/triage-issue-reports/SKILL.md for one report.
Use project configuration at .jstack/benny/configuration.yaml.
Default to an offline dry run. Require both operator and host approval
for live mode and for each effect. Missing trusted inputs block the job.
Verify workspace, channel and root timestamp against the original event.
Review the thread and media, trace cause, classify and deduplicate.
Create a tracker issue only for a clear new defect with compensation.
Only the coordinator can post one verdict in the original thread.
Never post at the root or broadcast. Keep workers read-only and isolated.
End the verdict with one configured marker. Read the exact reply back
and save its verified receipt. On uncertain delivery stop.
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

Public markers are `[benny:bug]`, `[benny:performance]` and `[benny:other]`. Only verified tracker links can follow bug or performance markers.
