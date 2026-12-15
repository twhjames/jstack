# First run

[Guide home](../README.md)　/　**Chapter 01 of 10**

Link jstack to a project and check that your agent can trace a real input without editing code. If you switch between Codex and Claude Code, choose **Both** once. If you prefer the [Claude Code plugin](../harness/Claude-Code.md#use-the-plugin), skip linking.

The installer supports Codex, Claude Code and Cursor. For other coding agents, see [Adapt jstack for another agent](09-improve-the-stack.md#adapt-jstack-for-another-agent).

## 1. Link the skills

You’ll need Node.js 22.18 or later and a filesystem that supports symbolic links. You can skip `npm install`. If you already have jstack, open a terminal in its source directory. Otherwise, get a copy with Git.

```sh
git clone https://github.com/twhjames/jstack.git
cd jstack
```

Run **one** command below. Replace `/path/to/project` with an existing project directory, or use `"$HOME"` to make the skills available across your projects.

**Both** · Codex and Claude Code

```sh
node scripts/install.mjs both /path/to/project --all
```

**Codex only**

```sh
node scripts/install.mjs codex /path/to/project --all
```

**Claude Code only**

```sh
node scripts/install.mjs claude /path/to/project --all
```

**Cursor** · optional

```sh
node scripts/install.mjs cursor /path/to/project --all
```

The [installer](../../scripts/install.mjs) creates links back to the jstack directory, so keep it in place. With `both`, each agent gets separate links and you can switch without reinstalling.

**Only want the router?** Omit `--all`. You can still ask `jstack-mode` to use a specialist by name.

### What belongs where

| Scope | Set it up here |
| --- | --- |
| Each laptop | Keep a local checkout of jstack. For personal use with both agents, use **Both** above with `"$HOME"`. Repeat on a new machine because the links point to local paths. |
| Each application | Keep test dependencies, lockfiles, fixtures and verification commands in the application repository. Let Codex, Claude Code and CI run the same checks. |
| A particular task | Enable the browser, simulator or optional design tool the task needs. First check what the project already uses. |

You can start a feature without installing a browser skill. See [optional tools](../reference/skills.md#optional-tools) and [how to choose a check](06-verify-a-change.md#choose-the-check).

## 2. Check one answer

Open a new agent session in the target project. Send the prompt with your agent’s command at the start. Cursor uses the same prefix as linked Claude Code.

**Codex** `$jstack-mode`　·　**Claude Code** `/jstack-mode`

```text
Trace one rejected input from the entry point to the error.
Cite the files. No edits.
```

Follow the cited files from the input to the error. The explanation should match the code, and the project should be unchanged.

## 3. Try one skill directly

If you installed with `--all`, try a design question.

**Codex** `$architect`　·　**Claude Code** `/architect`

```text
Compare two ways to handle that rejected input.
Recommend one and explain the tradeoff. No implementation.
```

Expect a recommendation and no edits. For help choosing a skill, try `$jstack-help` in Codex or `/jstack-help` in linked Claude Code.

## If a command is missing

| Symptom | What to check |
| --- | --- |
| No jstack commands appear | Check the link for [Codex](../harness/Codex.md), [Claude Code](../harness/Claude-Code.md) or [Cursor](../harness/Cursor.md) in the same project you opened. |
| Only `jstack-mode` appears | You have the router alone. Use `$jstack-mode help` or `/jstack-mode help`, or rerun the installer with `--all` for direct commands. |
| The installer reports an existing skill | Inspect the reported path before changing anything. A conflict in either destination stops a combined installation before it changes any links. |

For an existing installation, see [updates and removal](../reference/updates-and-removal.md).

[← Guide home](../README.md)　·　[02 · Choose a workflow →](02-choose-a-workflow.md)
