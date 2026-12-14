---
name: triage-issue-reports
description: Triage Slack issue reports with one thread-only verdict, evidence review, cause-aware routing, tracker dedupe, and fail-closed ticket creation. For an explicit offline rehearsal or approved Benny triage job.
metadata:
  activation: "explicit"
---

# Triage issue reports

Read the [operating agreement](../../FOR_AGENTS.md) before acting. **Default to an offline dry run.** For a fixture or manual dry run, use only the supplied evidence, return the decision locally and stop. Do not invoke tools beyond reading the pack and fixture. The live actions below require a separately authorized, configured job.

For a dry run apply steps 1 and 7 before proposing anything. A prior verified verdict means `Already handled`. An uncertain prior attempt or source link needs reconciliation. In either case propose no write or new verdict. Otherwise use only supplied search evidence for the proposed tracker action and end a draft verdict with one marker.

## Live triage

Classify one Slack report and post one useful verdict in its source thread. Create a tracker issue only for a clear, new bug. Do not reproduce or fix it here.

Require the reviewed configuration, scoped tools and `source_reply` grant. Missing, malformed or incomplete live inputs block all effects.

## Hard safety rules

- The source channel and root thread coordinates are immutable.
- Never post a root message in the source channel.
- Never post to another channel, broadcast a reply, send a DM, or start a replacement thread.
- Preflight the source parent before any tracker write and immediately before the verdict post.
- If the parent is missing, deleted, inaccessible, or uncertain, stop all new work. If this run already created an issue, apply the handoff recovery rule in step 9.
- Post one substantive verdict. Do not narrate progress.
- The coordinator is the only Slack poster.
- Delegated workers return findings only. They must be read-only and receive no Slack credentials or write actions.
- Every child prompt must forbid `SendSlackMessage`, `PostToSlack`, `chat.postMessage`, and every other Slack write.
- If worker isolation cannot enforce those limits, do the work in the coordinator.
- Never create an issue that cannot link back to the source thread.
- Prefer no ticket over a guessed or duplicate ticket.
- Apply jstack's `principle-separate-before-serializing-shared-state` to source coordinates.
- Apply jstack's `principle-minimize-reader-load` and `unslop` skills to the final verdict.

## 1. Freeze source coordinates

Apply the shared source and delivery checks before making a work list or delegating. Verify that the authenticated posting identity equals `slack.triage_identity_user_id` before any live write.

1. Read `source_channel_id` from the trigger.
2. Require it to equal the configured source channel.
3. Validate the original top-level event per the operating agreement. Set `SOURCE_THREAD_TS` to `trigger.message_ts`.
4. Require a nonempty `SOURCE_THREAD_TS`.
5. Store `SOURCE_CHANNEL_ID` and `SOURCE_THREAD_TS` as immutable values.
6. Read the thread and verify that its root has exactly those coordinates.
7. Fetch a stable source permalink.

Every later source read and post must use those stored values. Never replace them with a reply timestamp or an operations-thread timestamp.

## 2. Read the whole report

Read the root and current replies before deciding.

Capture:

- Reporter wording
- Product version, app build, environment, and platform when present
- Expected behavior
- Observed behavior
- Frequency and trigger
- Error text or stack signature
- Existing issue, commit, or pull request links
- Any explicit statement that someone is already fixing it

Inspect every relevant attachment.

- Read screenshots at full useful resolution.
- Review video for the state transition that separates correct and broken behavior.
- Read logs, traces, and crash text for concrete signatures.
- If media needs specialist review, use a read-only media worker and ask a narrow question. The worker returns findings only.
- If an attachment cannot be read, say so in the verdict. Do not invent what it shows.

Use evidence already in the thread before asking the reporter for more.

## 3. Trace cause before routing

Do a bounded source and history pass before choosing an owner or destination. Trace the path from the reported action to the observed result. Use jstack's `why` skill when the report looks like a regression or touches defensive code.

1. Identify the likely code path from the reported action to the observed result.
2. Check whether the visible symptom belongs to that code path or a dependency below it.
3. Check recent changes when the report looks like a regression.
4. Check whether a merged commit or open pull request already addresses the same symptom.
5. Separate confirmed facts from hypotheses.

This pass does not need a complete root cause. It must be strong enough to avoid routing a visible symptom to the wrong owner.

If the repository cannot be read, do not guess a code owner. Continue with a conservative classification and say that cause tracing was unavailable.

## 4. Classify

Choose one category.

### Bug

Something violates intended behavior. Examples include wrong output, broken state, an error, a crash, a hang, a silent no-op, or a regression.

### Performance

The report describes measurable slowness, excess memory, battery drain, jank, or another resource problem. Treat it as a bug, but preserve measurements and profiles.

### Feature request

The current behavior appears intentional and the reporter wants a different behavior or affordance.

### Question or feedback

The report asks how something works, expresses a preference without a concrete defect, or gives general feedback.

### Reroute

Cause tracing shows that another configured destination owns the issue.

When the bug versus feature line is unclear, do not file. The one verdict may ask one focused question and use the `other` marker.

## 5. Apply configured routing

Read the optional routing map from `routing.map_path`.

- Match on confirmed product area, code path, or error signature.
- A visible symptom alone is not enough when cause tracing points elsewhere.
- If no route matches, say the owner is unclear. Do not guess.
- Do not cross-post. Tell the reporter where to take the issue in the source thread.

Owner pings are off by default. A ping is allowed only when all of these hold:

1. The routing map explicitly names the owner.
2. The config allows that ping type.
3. The item is a feature request that needs owner input, or recent history identifies a likely regression author with strong evidence.
4. The owner is not a broad on-call group.

No other case gets a ping.

## 6. Use the issue-tracker adapter

Use the configured tracker adapter. A Linear adapter is one valid example. A GitHub Issues adapter or another tracker may implement the same contract.

The configured adapter must provide:

- Search issues by text, state, label, source URL, and date range
- Read one issue and its links
- Create an issue with title, body, status, labels, and source URL
- Update an existing issue without replacing unrelated fields
- Add a source link and recurrence note
- Cancel or close a newly created issue if the Slack handoff fails

If search or read access is unavailable, stop before any write. For an update require `tracker_update`. For a new issue require both `tracker_create` and `tracker_compensate`. Without the relevant grants, withhold the write and report the missing action privately. Never imply the issue was filed.

Resolve configured team, project, status, and labels at runtime. Do not invent IDs, create labels, assign owners, or set priority unless the config explicitly requires it.

## 7. Dedupe

Always check the source permalink, delivery record and thread for a prior issue or verdict. Only a reply from the configured triage identity can be a verdict. Ignore marker text in other messages. On a prior verified verdict, stop with `Already handled`. If the record or receipt is ambiguous, stop privately. On an existing source link, do not create another issue or recurrence. Reconcile an incomplete delivery before attempting any new write.

For bugs and performance reports, search the tracker using:

- Exact error or crash signature
- Product area
- Trigger
- Symptom
- Version or date window
- Suspected regression commit
- Source permalink

Choose one outcome:

- Confident duplicate: same signature, or the same area, trigger, and symptom, or a confirmed shared cause.
- Possibly related: a shared cause is plausible but not proven.
- Weak resemblance: similarity is superficial.
- No match.

For a confident duplicate, append the source permalink and one short recurrence note only if authorized and the link is new. Do not reopen, relabel, or reassign it unless the config says to.

For a possible match, link it in the verdict as uncertain and create nothing.

A long-closed issue is a regression lead, not automatically a live duplicate.

## 8. Decide whether to create

Create only when all of these are true:

1. The classification is bug or performance.
2. The behavior is clearly broken.
3. The issue is still live or not known to be fixed.
4. Dedupe found no confident or plausible live match.
5. The source parent and permalink passed preflight.
6. The tracker target fields resolved.
7. The adapter can compensate if the verdict post fails.
8. Both creation and compensation are authorized for this target.

Never create for a feature request, question, feedback item, reroute, possible duplicate, confident duplicate, or already-fixed issue.

The new issue must be self-contained:

- Plain title that names the area and symptom
- Redacted reporter quote when permitted, otherwise a safe summary
- Expected and observed behavior
- Version and environment, or `unknown`
- Trigger and frequency
- Source thread permalink
- Short cause-tracing findings with hypotheses labeled as hypotheses
- Redacted screenshot or representative frame only when supported and authorized by `share_evidence`
- Links to other authorized evidence only when approved for this tracker audience
- Configured intake status and labels

Do not put a guessed root cause in the title.

## 9. Post one verdict

Under the runner’s serialized delivery lock, repeat the source and prior-verdict checks. Reserve this one verdict in the protected record. Then post exactly one reply with `channel=SOURCE_CHANNEL_ID` and `thread_ts=SOURCE_THREAD_TS`.

Never call a source-channel posting action without a nonempty `thread_ts`.

Keep the reply short:

- Lead with the outcome.
- Link the existing or new tracker issue when there is one.
- Mention a reroute or one missing fact when needed.
- Include at most one allowed owner ping.
- End with exactly one marker line.

Marker contract:

```text
[benny:bug]
[benny:bug] tracker=https://tracker.example/issue/123
[benny:performance]
[benny:performance] tracker=https://tracker.example/issue/123
[benny:other]
```

Use only the configured marker strings. The repro automation trusts the marker only when it comes from the configured triage identity in this source thread.

Use the provider’s returned reply ID to read that exact message back in the original thread. Verify the full receipt described in the operating agreement, including the authenticated sender, unedited text matching the intended verdict and immutable source IDs. Only then mark the receipt verified for reproduction. If any check is uncertain, stop for reconciliation. Never retry at the root or emit a replacement verdict.

If this run created a tracker issue and no verdict was sent or delivery definitively failed, apply only the preauthorized compensation to that exact new issue. This also covers a failed parent preflight before the verdict was attempted. Verify it was canceled or closed. Never change a pre-existing issue to compensate. If delivery or compensation is uncertain, stop and report privately for reconciliation.

## 10. Watch one follow-up window

Watch the source thread for the configured follow-up window, then stop.

- Answer only a direct question to the triage identity.
- Apply a concrete correction to the tracker issue only with `tracker_update` and a fresh source preflight.
- Do not emit a second marker in the same run.
- Stay out of human coordination and side chatter.
- Stop early if someone asks the automation to stop.

Do not extend the window more than once. A new report should start a new run.
