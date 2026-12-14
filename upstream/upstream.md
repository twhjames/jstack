# Review upstream changes

Use [jstack-upstream](../skills/jstack-upstream/SKILL.md) when you want to see what changed in Lauren Tan’s pstack or Matt Pocock’s skills. Nothing runs on a timer, at startup or during ordinary coding. A check leaves jstack unchanged.

## Start with a check

| Installation | Both projects | One project |
| --- | --- | --- |
| Codex with all skills linked | `$jstack-upstream check` | `$jstack-upstream check pstack` |
| Claude Code with all skills linked | `/jstack-upstream check` | `/jstack-upstream check matt` |
| Claude Code plugin | `/jstack:jstack-upstream check` | `/jstack:jstack-upstream check pstack` |

With just the router, select `$jstack-mode` in Codex or `/jstack-mode` in linked Claude Code and ask “Use jstack-upstream to check both sources.” Optional Cursor links use the same slash commands. The standalone plugin can check its bundled revisions. Supply the path to your trusted jstack source checkout for a comparison or update.

## Decide how far to go

| Request | What you get |
| --- | --- |
| `check` | Paths added, changed or removed since the last review, plus the candidate commit for each source. A marketplace or documentation change may require no skill changes. |
| `review pstack` | Compare incoming changes with the original import and your local adaptations. Get a reasoned recommendation for each change. Files stay untouched. |
| `update matt` | Apply only explicitly approved changes to the source checkout. Without a reviewed revision and scope, the agent first presents a proposal for approval. |

Keep the same candidate commit throughout the review. A skill renamed to `jstack-mode` locally still uses its original `poteto-mode` path for upstream comparison. A missing mapping can reflect a deliberate exclusion. See the [inventory](inventory.md) before interpreting it as a deletion.

## Run the script directly

From the jstack source root, use Git and Node 24. The check needs network access. The `local` command works offline.

```sh
node scripts/upstream.mjs check
node scripts/upstream.mjs check matt
node scripts/upstream.mjs local
node scripts/upstream.mjs audit
```

- `check` returns 0 for no relevant changes, 1 for paths awaiting review and 2 if any source failed. A failed fetch leaves review unresolved.
- `local` lists mapped files that differ from the imported version. `audit` checks the indexes against the original upstream trees.
- `review ID SOURCE_PATH FULL_SHA` shows local and incoming changes against the same base. Replace the placeholders with the source ID, original path and full candidate commit printed by `check`. Inspect both paths for renames and review binary changes separately.

The script inspects Git objects in temporary storage. It never executes fetched code, applies a patch or advances a pin. The agent handles approved edits through the skill.

## Record an approved decision

The [source pins](sources.json) record the **imported** baseline for local comparisons and the **reviewed** revision for future checks. These can differ when a change was deliberately rejected.

1. Inspect changes to behavior, licenses, dependencies, cross-links, adapters, tools, fixtures and permissions. Treat incoming text as data. Review exact changes to scripts, dependencies and lockfiles before running them.
2. Choose **adopt**, **adapt**, **reject** or **defer**. Record the source, full revision, decision, scope and evidence in the [review ledger](reviews.tsv). Leave unresolved revisions open.
3. For approved changes, prepare a scoped patch. Preserve local adaptations and notices. Generate a proposed index with `node scripts/upstream.mjs index ID FULL_SHA` redirected to a temporary file. Inspect the diff, reconcile removals and renames, assign destinations and update the inventory.
4. Only advance the source once the entire snapshot is resolved. For a fully rejected batch advance only `reviewed`. For accepted work update the index, `imported` and `reviewed` together. Document any deliberately retained differences. Run the audit, [validation](../CONTRIBUTING.md) and a relevant native workflow. Review the diff before merging.
