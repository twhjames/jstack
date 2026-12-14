import { test } from "node:test";
import { parse } from "yaml";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, mkdirSync, readFileSync, readdirSync, realpathSync, rmSync, symlinkSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { buildNative, nativeRoot } from "../scripts/native.mjs";
import { changes, compare, root, snapshot } from "../scripts/upstream.mjs";

function temp(t) {
  const d = mkdtempSync(join(tmpdir(), "joint stack "));
  t.after(() => rmSync(d, { force: true, recursive: true }));
  return d;
}
const command = (cmd, args, opts={}) => execFileSync(cmd, args, { encoding:"utf8", stdio:"pipe", ...opts });
const install = (...args) => command(process.execPath, [join(root, "scripts/install.mjs"), ...args]);

const hosts = [["codex",".agents"], ["claude",".claude"], ["cursor",".cursor"]];
for (const [host, subdir] of hosts) {
  test(host + " installation links the router, expands to direct skills and removes only its own links", t => {
    const d = temp(t);
    const dest = join(d,subdir,"skills");
    const first = install(host, d);
    assert(first.includes(host === "codex" ? "$jstack-mode help" : "/jstack-mode help"));
    install(host, d);
    assert.deepEqual(readdirSync(dest), ["jstack-mode"]);
    const router = realpathSync(join(dest, "jstack-mode"));
    const collection = host === "codex" ? root : join(root, ".jstack-native");
    assert.equal(router, realpathSync(join(collection, "skills/jstack-mode")));
    assert(existsSync(join(router, "../principle-prove-it-works/SKILL.md")));
    assert(existsSync(join(router, "playbooks/bug-fix.md")));
    install(host, d, "--all");
    const names = readdirSync(join(root, "skills")).filter(n => !n.startsWith("."));
    assert.deepEqual(readdirSync(dest).sort(), names.sort()); // No dormant jobs in the command list.
    for (const name of names) {
      assert.equal(realpathSync(join(dest,name)), realpathSync(join(collection,"skills",name)));
      const source = readFileSync(join(root,"skills",name,"SKILL.md"), "utf8");
      const installed = readFileSync(join(dest,name,"SKILL.md"), "utf8");
      if (host === "codex") {
        assert.equal(installed, source);
        assert.equal(parse(readFileSync(join(dest,name,"agents/openai.yaml"), "utf8")).policy.allow_implicit_invocation, false);
      } else {
        assert(!existsSync(join(dest, name, "agents/openai.yaml")), name);
        assert.equal(parse(installed.split("---")[1])["disable-model-invocation"], true);
        assert.equal(installed.replace("disable-model-invocation: true\n",""), source);
      }
    }
    for (const skill of ["architect","grill-me","grill-with-docs","jstack-review","jstack-help","jstack-setup","jstack-upstream","interrogate"])
      assert(existsSync(join(dest,skill,"SKILL.md")), skill);
    for (const dep of ["grilling","domain-modeling"])
      assert(existsSync(join(realpathSync(join(dest,"grill-with-docs")), "..", dep, "SKILL.md")));
    mkdirSync(join(dest,"personal"));
    install(host, d, "--all","--remove");
    assert.deepEqual(readdirSync(dest), ["personal"]);
  });
}
test("Codex and Claude Code can use the same project and uninstall independently", t => {
  const project = temp(t);
  const codex = join(project, ".agents/skills");
  const claude = join(project, ".claude/skills");
  install("claude", project, "--all");
  install("codex", project, "--all");
  assert.deepEqual(readdirSync(codex).sort(), readdirSync(claude).sort());
  for (const name of readdirSync(codex)) {
    const read = base => readFileSync(join(base, name, "SKILL.md"), "utf8");
    assert.equal(read(claude).replace("disable-model-invocation: true\n", ""), read(codex), name);
  }
  install("codex", project, "--all", "--remove");
  assert(existsSync(join(claude, "jstack-mode/SKILL.md")));
  install("codex", project);
  install("claude", project, "--all", "--remove");
  assert(existsSync(join(codex, "jstack-mode/SKILL.md")));
});

test("both installs the router or all skills, while leaving Cursor and other skills alone", t => {
  const project = temp(t);
  const codex = join(project, ".agents/skills");
  const claude = join(project, ".claude/skills");
  const result = install("both", project);
  assert(result.includes("$jstack-mode help") && result.includes("/jstack-mode help"));
  for (const dir of [codex, claude]) assert.deepEqual(readdirSync(dir), ["jstack-mode"]);
  install("both", project, "--all");
  install("both", project, "--all");
  const expected = readdirSync(join(root, "skills")).filter(n => !n.startsWith(".")).sort();
  for (const dir of [codex, claude]) {
    assert.deepEqual(readdirSync(dir).sort(), expected);
    mkdirSync(join(dir, "personal"));
  }
  assert.equal(realpathSync(join(codex, "jstack-mode")), join(root, "skills/jstack-mode"));
  assert.equal(realpathSync(join(claude, "jstack-mode")), join(nativeRoot, "skills/jstack-mode"));
  install("claude", project, "--remove");
  assert(existsSync(join(codex, "jstack-mode/SKILL.md")));
  install("both", project, "--all", "--remove");
  for (const dir of [codex, claude]) assert.deepEqual(readdirSync(dir), ["personal"]);
  assert(!existsSync(join(project, ".cursor")));
});

test("both preflights conflicts and shared skill directories before changing links", t => {
  for (const [conflict, other] of [[".claude", ".agents"], [".agents", ".claude"]]) {
    const project = temp(t);
    const dest = join(project, conflict, "skills");
    mkdirSync(join(dest, "why"), {recursive:true});
    assert.throws(() => install("both", project, "--all"), /Existing skill/);
    assert(!existsSync(join(project, other)));
    assert.deepEqual(readdirSync(dest), ["why"]);
  }
  const project = temp(t);
  mkdirSync(join(project, ".agents/skills"), {recursive:true});
  mkdirSync(join(project, ".claude"));
  symlinkSync(join(project, ".agents/skills"), join(project, ".claude/skills"), "dir");
  assert.throws(() => install("both", project), /separate skill directories/);
  assert(!existsSync(join(project, ".agents/skills/jstack-mode")));
});

test("the plugin keeps skill tools and working links without repository maintenance files", () => {
  buildNative();
  for (const name of [".github", "scripts", "tests", "upstream", "package.json", "package-lock.json", "CONTRIBUTING.md"])
    assert(!existsSync(join(nativeRoot, name)), name);
  const guide = readFileSync(join(nativeRoot, "docs/reference/updates-and-removal.md"), "utf8");
  for (const path of ["upstream/inventory.md", "upstream/upstream.md", "tests/validation.md"])
    assert(guide.includes(`](https://github.com/twhjames/jstack/blob/main/${path})`), path);
  for (const path of ["scripts/upstream.mjs", "upstream/sources.json"])
    assert.deepEqual(readFileSync(join(nativeRoot, "skills/jstack-upstream", path)), readFileSync(join(root, path)));
  for (const name of readdirSync(nativeRoot, {recursive:true}).filter(x => x.endsWith(".md"))) {
    const text = readFileSync(join(nativeRoot,name), "utf8").replace(/^```[^\n]*\n[\s\S]*?^```[ \t]*$/gm, "");
    for (const [,link] of text.matchAll(/\]\(([^\s)]+)\)/g)) {
      if (/^(?:[a-z]+:|#)/i.test(link)) continue;
      const dest = join(dirname(name), decodeURIComponent(link.split("#")[0]));
      assert(!dest.startsWith("..") && existsSync(join(nativeRoot, dest)), name + " -> " + link);
    }
  }
});

test("renamed commands migrate only links from this checkout after validation", t => {
  for (const [host, subdir] of hosts) {
    const d = temp(t), dest = join(d, subdir, "skills");
    const oldRoot = host === "codex" ? root : join(root, ".jstack-native");
    mkdirSync(dest, {recursive:true});
    // The old source folders may already be gone when the installer is rerun.
    for (const old of ["james-mode", "james-help", "setup-jstack", "code-review"])
      symlinkSync(join(oldRoot, "skills", old), join(dest, old));
    mkdirSync(join(dest, "jstack-help"));
    const before = readdirSync(dest).sort();
    assert.throws(() => install(host, d, "--all"), /Existing skill/);
    assert.deepEqual(readdirSync(dest).sort(), before);
    rmSync(join(dest, "jstack-help"), {recursive:true});
    install(host, d, "--all");
    assert.deepEqual(readdirSync(dest).sort(), readdirSync(join(root,"skills")).sort());
    assert(existsSync(join(dest, "jstack-mode/SKILL.md")));
    assert(existsSync(join(dest, "jstack-help/SKILL.md")));
    assert(existsSync(join(dest, "jstack-setup/SKILL.md")));
    assert(existsSync(join(dest, "jstack-review/SKILL.md")));
    assert(!readdirSync(dest).includes("code-review"));
    assert(existsSync(join(oldRoot, "agents/jstack-agent.md")));
    // A separately installed skill with a former name belongs to its owner.
    mkdirSync(join(dest, "jstack"));
    symlinkSync(join(d, "elsewhere"), join(dest, "james-help"));
    symlinkSync(join(d, "elsewhere", "code-review"), join(dest, "code-review"));
    install(host, d, "--all");
    assert(readdirSync(dest).includes("code-review"));
    install(host, d, "--all", "--remove");
    assert.deepEqual(readdirSync(dest).sort(), ["code-review", "james-help", "jstack"]);
    const compact = temp(t), target = join(compact, subdir, "skills");
    mkdirSync(target, {recursive:true});
    symlinkSync(join(oldRoot, "skills/jstack"), join(target, "jstack"));
    symlinkSync(join(oldRoot, "skills/james-mode"), join(target, "james-mode"));
    install(host, compact);
    assert.deepEqual(readdirSync(target), ["jstack-mode"]);
    install(host, compact, "--remove");
    assert.deepEqual(readdirSync(target), []);
  }
});

test("Benny ships offline with no write grants and a synthetic untrusted reply", () => {
  const yaml = name => parse(readFileSync(join(root,"automations/benny/templates",name + ".example.yaml"), "utf8"));
  const config = yaml("configuration"), fixture = yaml("fixture");
  for (const example of [config,fixture]) {
    assert.equal(example.execution.mode, "dry-run");
    assert.deepEqual(example.execution.allowed_actions, []);
  }
  assert.equal(config.slack.allow_source_root_posts, false);
  assert.equal(config.slack.allow_worker_slack_writes, false);
  assert.equal(config.repository.draft_only, true);
  assert.equal(fixture.trigger.message_ts, fixture.thread.root_ts);
  const reply = fixture.thread.replies.find(r => r.text.trimEnd().endsWith(config.verdict_markers.bug));
  assert(reply && reply.author_id !== fixture.slack.triage_identity_user_id);
  assert.equal(fixture.delivery.verdict_receipt, null);
});
test("unsupported hosts and unknown options leave the project untouched", t => {
  const d = temp(t);
  assert.throws(() => install("other", d), /Usage:/);
  assert.throws(() => install("codex", d, "--unknown"), /Usage:/);
  assert.deepEqual(readdirSync(d), []);
});
test("a late collision on any host leaves every existing entry untouched", t => {
  for (const [host, subdir] of hosts) {
    const d = temp(t), dest = join(d, subdir, "skills");
    mkdirSync(join(dest, "why"), {recursive:true});
    writeFileSync(join(dest, "why/keep"), "mine");
    symlinkSync("unavailable", join(dest, "wizard"));
    assert.throws(() => install(host, d, "--all"), /Existing skill/);
    assert.deepEqual(readdirSync(dest).sort(), ["why","wizard"]);
    install(host, d, "--all", "--remove");
    assert.deepEqual(readdirSync(dest).sort(), ["why","wizard"]);
    assert.equal(readFileSync(join(dest,"why/keep"), "utf8"), "mine");
  }
});
test("audit log keeps rows intact and quotes spreadsheet operators", t => {
  const path = join(temp(t), "private", "decisions.tsv");
  const log = join(root, "skills/show-me-your-work/scripts/log.sh");
  for (const v of ["=A1", "+1", "@cell", "-1"]) command(log,[path,"verify",v,"a\tb","c\nd","ok"]);
  const [header,...rows] = readFileSync(path,"utf8").trim().split("\n");
  assert.equal(header, readFileSync(join(root,"skills/show-me-your-work/references/decision-log-template.tsv"),"utf8").trim());
  assert.equal(rows.length,4);
  for (const row of rows) {
    const cells = row.split("\t");
    assert.equal(cells.length,6);
    assert(cells[2].startsWith("'"));
    assert.deepEqual(cells.slice(3), ["a b","c d","ok"]);
  }
});
test("shell entry points parse and the interaction template returns captured observations", () => {
  const scripts = ["wizard/template.sh","diagnosing-bugs/scripts/hitl-loop.template.sh","jstack-mode/scripts/worktree-audit.sh","show-me-your-work/scripts/log.sh","statechart/scripts/statechart"];
  for (const p of scripts) command("bash",["-n",join(root,"skills",p)]);
  const out = command("bash",[join(root,"skills",scripts[1])],{input:"\ny\noffline\n"});
  assert.match(out,/ERRORED=y\nERROR_MSG=offline/);
});
test("worktree helper reports an invalid base and leaves a clean repo alone", t => {
  const d = temp(t), helper = join(root,"skills/jstack-mode/scripts/worktree-audit.sh");
  command("git", ["init","-q",d]);
  command("git", ["-C",d,"-c","user.name=Fixture","-c","user.email=test@example.invalid","-c","commit.gpgsign=false","-c","core.hooksPath=/dev/null","commit","--allow-empty","-qm","base"]);
  // On Linux, gh can create ~/.local/state/gh/device-id during the PR lookup.
  // Keep CLI state outside the worktree whose cleanliness we are testing.
  const env = { ...process.env, HOME:temp(t), PATH:"/usr/bin:/bin" };
  const invalid = spawnSync(helper,["-b","unknown",d],{env,encoding:"utf8"});
  assert.equal(invalid.status,1);
  assert.match(invalid.stderr,/base ref not found/);
  assert.match(command(helper, ["-b","HEAD",d],{env}), /LAST_CHAT\tBUCKET\tWORKTREE/);
  assert.equal(command("git", ["-C",d,"status","--porcelain"]), "");
});
test("upstream check scopes real trees, detects edits, modes, additions and deletions without running files", t => {
  const d = temp(t);
  const git = (...args) => command("git", ["-C", d, "-c", "core.hooksPath=/dev/null","-c","user.name=Fixture","-c","user.email=test@example.invalid", "-c","commit.gpgsign=false",...args]).trim();
  const tree = () => {
    git("add", "-A");
    git("commit","-qm","revision");
    return snapshot(d,git("rev-parse","HEAD"),["pstack"]);
  };
  git("init","-q");
  mkdirSync(join(d, "pstack"));
  for (const p of ["pstack/removed","pstack/edited","pstack/mode","unrelated"])
    writeFileSync(join(d,p),"original");
  const base = tree();
  writeFileSync(join(d,"unrelated"),"ignored");
  assert.deepEqual(changes(base,tree()),[]);
  rmSync(join(d,"pstack/removed"));
  writeFileSync(join(d,"pstack/edited"),"incoming");
  writeFileSync(join(d,"pstack/danger.sh"),"#!/bin/sh\ntouch executed\n",{mode:0o755});
  git("add","-A");
  git("update-index","--chmod=+x","pstack/mode");
  git("commit","-qm","candidate");
  const next = snapshot(d,git("rev-parse","HEAD"),["pstack"]);
  assert.deepEqual(changes(base,next).sort(),[["A","pstack/danger.sh"],["D","pstack/removed"],["M","pstack/edited"],["M","pstack/mode"]]);
  assert(!existsSync(join(d,"executed")));
});
test("standalone upstream check distinguishes clean, changed and unavailable without an index", t => {
  const d = temp(t);
  const repo = join(d, "fixture");
  const git = (...args) => command("git", ["-C",repo,"-c","core.hooksPath=/dev/null","-c","user.name=Fixture",
    "-c","user.email=test@example.invalid","-c","commit.gpgsign=false",...args]).trim();
  mkdirSync(repo);
  git("init", "-q", "-b", "main");
  git("commit", "--allow-empty", "-qm", "base");
  const reviewed = git("rev-parse", "HEAD");
  buildNative();
  const skill = join(d, "standalone", "skills", "jstack-upstream");
  cpSync(join(nativeRoot, "skills/jstack-upstream"), skill, {recursive:true});
  const script = join(skill, "scripts/upstream.mjs");
  const pins = join(skill, "upstream/sources.json");
  const config = { matt: { repo:"example/fixture", branch:"main", reviewed, imported:reviewed, scope:[] } };
  writeFileSync(pins, JSON.stringify(config));
  // Only this local repository is reachable, even when a test fails.
  const env = { ...process.env, GIT_ALLOW_PROTOCOL:"file", GIT_CONFIG_COUNT:"1",
    GIT_CONFIG_KEY_0:"url." + repo + ".insteadOf", GIT_CONFIG_VALUE_0:"https://github.com/example/fixture.git" };
  const run = (...args) => spawnSync(process.execPath, [script, ...args], {cwd:skill, env, encoding:"utf8"});
  const clean = run("check");
  assert.equal(clean.status, 0, clean.stderr);
  assert(clean.stdout.includes(reviewed));
  writeFileSync(join(repo, "guide.md"), "new");
  git("add", "guide.md");
  git("commit", "-qm", "change");
  const changed = run("check", "matt");
  assert.equal(changed.status, 1, changed.stderr);
  assert.match(changed.stdout, /A "guide.md"/);
  assert.equal(readFileSync(pins,"utf8"), JSON.stringify(config));
  assert.match(run("review","matt","guide.md").stderr, /source checkout/);
  config.matt.branch = "unavailable";
  writeFileSync(pins, JSON.stringify(config));
  assert.equal(run("check").status, 2);
});

test("three-way report keeps local and upstream edits distinct, including absent files", t => {
  const side = data => ({data,mode:"100644"});
  const out = compare(temp(t), "doc.md", side("before"), side("local edit"), side("remote edit"));
  assert.match(out,/base -> local[\s\S]*-before[\s\S]*\+local edit[\s\S]*base -> incoming[\s\S]*-before[\s\S]*\+remote edit/);
  assert.match(compare(temp(t),"new",null,null,side("new")),/\+new/);
  assert.match(compare(temp(t),"removed",side("gone"),null,null),/-gone/);
});

test("wiki export links pages to each other and skills to the requested revision", t => {
  const dir = join(temp(t), "wiki");
  const args = [join(root, "scripts/wiki.mjs"), "example/jstack", dir, "v1"];
  command(process.execPath, args);
  const read = name => readFileSync(join(dir, name + ".md"), "utf8");
  const sidebar = read("_Sidebar");
  for (const file of readdirSync(dir).filter(name => !name.startsWith("_"))) {
    assert(sidebar.includes("/wiki/" + file.slice(0, -3) + ")"), file);
  }
  assert(read("Home").includes("https://github.com/example/jstack/wiki/First-run"));
  assert(read("Home").includes("https://github.com/example/jstack/wiki/Review-upstream-changes"));
  assert(read("Home").includes("https://github.com/example/jstack/blob/v1/upstream/inventory.md"));
  assert(read("Home").includes("https://github.com/example/jstack/blob/v1/tests/validation.md"));
  const chapters = text => [...text.matchAll(/\[(\d\d · [^\]]+)\]\(([^)]+)\)/g)].map(m => m[0]);
  assert.deepEqual(chapters(sidebar), chapters(read("Home")));
  assert.equal(chapters(sidebar).length, readdirSync(join(root, "docs/guide")).filter(file => file.endsWith(".md")).length);
  const routing = read("Choose-a-workflow");
  assert(routing.includes("Chapter 02 of 10"));
  assert.match(routing, /```mermaid\nflowchart TB[\s\S]+?\n```/);
  assert(routing.includes("/wiki/Understand-the-code"));
  assert(read("Skills").includes("https://github.com/example/jstack/blob/v1/skills/tdd/SKILL.md"));
  assert(read("Review-and-ship").includes("https://github.com/example/jstack/blob/v1/skills/jstack-review/SKILL.md"));
  assert(read("Review-and-ship").includes("https://code.claude.com/docs/en/code-review-local"));
  assert(read("_Footer").includes("/wiki/Home"));
  assert.throws(() => command(process.execPath, args), /EEXIST/);
});
