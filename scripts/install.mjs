// Link to one checkout, following mattpocock/skills' link-skills layout.
// Validate all requested destinations before building or changing any links.
import { lstatSync, mkdirSync, readdirSync, readlinkSync, realpathSync, symlinkSync, unlinkSync } from "node:fs";
import { join, resolve } from "node:path";
import { adapters, buildNative, nativeRoot, requireSource } from "./native.mjs";

requireSource();

const [host, root, ...options] = process.argv.slice(2);
const hosts = host === "both" ? ["codex", "claude"] : [host];
if (!hosts.every(name => Object.hasOwn(adapters, name)) || !root || root.startsWith("-") ||
    options.some(x => !["--all", "--remove"].includes(x))) {
  console.error("Usage: node scripts/install.mjs codex|claude|both|cursor PROJECT_OR_HOME [--all] [--remove]");
  process.exit(2);
}
const project = realpathSync(root);
const src = realpathSync(join(import.meta.dirname, "../skills"));
const remove = options.includes("--remove");
const names = options.includes("--all")
  ? readdirSync(src).filter(n => lstatSync(join(src, n, "SKILL.md"), { throwIfNoEntry: false })?.isFile())
  : ["jstack-mode"];
const formerNames = {
  "jstack": "jstack-mode",
  "james-mode": "jstack-mode",
  "james-help": "jstack-help",
  "setup-jstack": "jstack-setup",
  "code-review": "jstack-review",
};

// The two agents require different metadata, even when their directories are symlinks.
function skillDirectory(relative) {
  let dir = project;
  for (const part of relative.split("/")) {
    dir = join(dir, part);
    const entry = lstatSync(dir, { throwIfNoEntry: false });
    if (entry?.isSymbolicLink()) dir = realpathSync(dir);
    else if (entry && !entry.isDirectory()) throw Error("Expected a directory: " + dir);
  }
  return dir;
}

function plan(name) {
  const { skillsDirectory, commandPrefix, plugin } = adapters[name];
  const linked = plugin ? join(nativeRoot, "skills") : src;
  const dest = skillDirectory(skillsDirectory);
  // Compare link targets without following retired or dangling links.
  const owned = (target, skill) => target === join(src, skill) || target === join(linked, skill);
  const pending = [];
  for (const skill of names) {
    const from = join(linked, skill);
    const to = join(dest, skill);
    const entry = lstatSync(to, { throwIfNoEntry: false });
    if (!entry) {
      if (!remove) pending.push({ from, to, replace: false });
      continue;
    }
    const current = entry.isSymbolicLink() && resolve(dest, readlinkSync(to));
    if (!owned(current, skill)) {
      if (remove) continue;
      console.error("Existing skill, nothing changed:", to);
      process.exit(1);
    }
    if (remove || current !== from) pending.push({ from, to, replace: true });
  }
  const retired = [];
  for (const [old, current] of Object.entries(formerNames)) {
    if (!names.includes(current)) continue;
    const path = join(dest, old);
    if (!lstatSync(path, { throwIfNoEntry: false })?.isSymbolicLink()) continue;
    if (owned(resolve(dest, readlinkSync(path)), old)) retired.push(path);
  }
  return { dest, commandPrefix, plugin, pending, retired };
}

const plans = hosts.map(plan);
if (new Set(plans.map(p => p.dest)).size !== plans.length) {
  console.error("Codex and Claude Code need separate skill directories. Nothing changed.");
  process.exit(1);
}
if (!remove) {
  if (plans.some(p => p.plugin)) buildNative();
  for (const { dest } of plans) mkdirSync(dest, { recursive: true });
}
for (const { dest, commandPrefix, pending, retired } of plans) {
  for (const { from, to, replace } of pending) {
    if (replace) unlinkSync(to);
    if (!remove) symlinkSync(from, to, "dir");
  }
  for (const path of retired) unlinkSync(path);
  if (retired.length) console.log(`Removed ${retired.length} former skill link(s) in ${dest}`);
  console.log(`${remove ? "Removed" : "Linked"} ${pending.length} skill(s) in ${dest}`);
  if (!remove) console.log(`Open a new session and try ${commandPrefix}jstack-mode help`);
}
