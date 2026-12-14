import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, resolve, relative } from "node:path";
import { parse } from "yaml";
import { adapters } from "./native.mjs";
import { root, sources, rows, blobId } from "./upstream.mjs";

process.chdir(root);
const read = p => readFileSync(p, "utf8");
const children = p => readdirSync(p).filter(n => !n.startsWith(".") && n !== "node_modules");
const names = new Set(children("skills"));
const router = "skills/jstack-mode";
const playbooks = children(router + "/playbooks").map(p => p.replace(/\.md$/, ""));
const routes = read(router + "/SKILL.md").split("## Playbooks\n")[1].split("## Subagents")[0];
const declared = Array.from(routes.matchAll(/`([a-z-]+)`/g), m => m[1]);
assert.deepEqual(declared.sort(), playbooks.sort(), "playbook list differs from router");
// Catch stale directories even when every remaining link still resolves.
const skillLinks = read("docs/reference/skills.md").matchAll(/\]\(\.\.\/\.\.\/skills\/([a-z0-9-]+)\/SKILL\.md\)/g);
const playbookLinks = read("docs/reference/playbooks.md").matchAll(/\]\(\.\.\/\.\.\/skills\/jstack-mode\/playbooks\/([a-z0-9-]+)\.md\)/g);
const specialists = list => [...list].filter(n => !n.startsWith("principle-")).sort();
assert.deepEqual(specialists(Array.from(skillLinks, m => m[1])), specialists(names), "update the skill directory");
const help = read("skills/jstack-help/SKILL.md");
for (const skill of specialists(names)) {
  assert(skill === "jstack-help" || help.includes(`](../${skill}/SKILL.md)`), "update jstack-help for " + skill);
}
assert.deepEqual(Array.from(playbookLinks, m => m[1]).sort(), playbooks, "update the playbook directory");
const index = read(router + "/references/principles.md");
const workflows = "automations/benny/skills";
const jobs = children(workflows);
for (const [base, entries] of [["skills", names], [workflows, jobs]]) for (const name of entries) {
  const file = join(base, name, "SKILL.md");
  const [, yaml, body] = read(file).split(/^---\r?$/m);
  const meta = parse(yaml);
  assert.equal(meta.name, name, file);
  assert(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) && name.length <= 64 && body.trim(), file);
  assert(meta.description.trim() && meta.description.length <= 1024, file);
  assert(Object.keys(meta).every(k => ["name","description","metadata","license","compatibility","allowed-tools"].includes(k)), file);
  assert(Object.values(meta.metadata ?? {}).every(v => typeof v === "string"), file);
  assert((meta.compatibility ?? "").length <= 500, file);
  if (name.startsWith("principle-")) assert(index.includes("/" + name + "/SKILL.md"), name);
  if (base === workflows) {
    assert(!names.has(name) && meta.metadata?.activation === "explicit", file);
  } else {
    const ui = parse(read(join(dirname(file), "agents/openai.yaml")));
    assert(ui.interface?.display_name && ui.policy?.allow_implicit_invocation === false, file);
  }
}
function* walk(dir) {
  for (const n of children(dir)) {
    const p = join(dir,n);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (p.endsWith(".md")) yield p;
  }
}

function need(file, target) {
  assert(!relative(root, resolve(target)).startsWith("..") && existsSync(target), file + " -> " + target);
}
const knownExternal = new Set(["loop", "name", "settings", "tmp"]);
for (const file of [...walk("skills"), ...walk("automations"), ...walk("agents"), ...walk("docs"), ...walk("tests"), ...walk("upstream"), ...children(".").filter(f => f.endsWith(".md"))]) {
  const s = read(file).replace(/^```[^\n]*\n[\s\S]*?^```[ \t]*$/gm, "");
  for (const [, link] of s.matchAll(/\]\(([^\s)]+)\)/g)) {
    if (!/^(?:[a-z]+:|#)/i.test(link)) need(file, join(dirname(file), decodeURIComponent(link.split("#")[0])));
  }
  if (!file.startsWith("skills/") && !file.startsWith("agents/")) continue;
  const skill = file.split("/").slice(0,2).join("/");
  for (const [, path] of s.matchAll(/`((?:scripts|references|playbooks)\/[A-Za-z0-9._/-]+)/g)) need(file, join(skill, path));
  for (const [, name] of s.matchAll(/`\/([a-z][a-z0-9-]*)(?=[` ])/g)) {
    if (!knownExternal.has(name)) need(file, "skills/" + name + "/SKILL.md");
  }
  for (const [, name, principle] of s.matchAll(/\*\*([a-z-]+)\*\* (principle )?skills?\b/g)) {
    if (!["model-invoked","user-invoked","name"].includes(name))
      need(file, "skills/" + (principle ? "principle-" : "") + name + "/SKILL.md");
  }
  if ([router + "/SKILL.md",router + "/references/specialists.md"].includes(file))
    for (const [, name] of s.matchAll(/\*\*([a-z-]+)\*\*/g)) assert(names.has(name), file + ": " + name);
}
const manifest = JSON.parse(read("package.json"));
for (const [host, { skillsDirectory, commandPrefix, plugin }] of Object.entries(adapters)) {
  assert(/^\.[a-z]+\/skills$/.test(skillsDirectory) && ["$", "/"].includes(commandPrefix), host);
  if (!plugin) continue;
  // Codex infers a plugin namespace if it finds either manifest above a linked skill.
  assert(!existsSync(`.${host}-plugin/plugin.json`), "keep plugin manifests outside the portable tree");
  for (const key of ["name", "version", "license"]) assert.equal(plugin[key], manifest[key]);
  for (const key of ["skills", "agents"]) assert.equal(resolve(plugin[key] ?? key), resolve(key));
}
for (const role of children("agents")) assert.equal(parse(read("agents/" + role).split("---")[1]).name + ".md", role);
for (const workflow of children(".github/workflows")) assert(parse(read(".github/workflows/" + workflow)).jobs);
const reviews = read("upstream/reviews.tsv").trim().split("\n").slice(1).map(l => l.split("\t"));
for (const [id, sha, decision, scope, reason] of reviews) {
  assert(Object.hasOwn(sources,id) && /^[a-f0-9]{40}$/.test(sha) && ["adopt","adapt","reject","defer"].includes(decision) && scope && reason);
}
const mapped = new Set();
const localSkills = new Set(read("upstream/inventory.md").split("\n").filter(line => line.startsWith("| local | ")).flatMap(line => line.split("|")[2].trim().split(" ")));
for (const [id, source] of Object.entries(sources)) {
  assert(/^[a-f0-9]{40}$/.test(source.imported));
  assert(reviews.some(([k,sha,d]) => k === id && sha === source.reviewed && d !== "defer"), "unrecorded review " + id);
  const files = rows(id);
  assert.equal(new Set(files.map(f => f.path)).size, files.length);
  const upstreamSkills = files.filter(r => /^(?:pstack\/)?(?:automations\/benny\/)?skills\/.+\/SKILL\.md$/.test(r.path));
  const decisions = new Map();
  for (const line of read("upstream/inventory.md").split("\n").filter(l => l.startsWith("| " + id + " |"))) {
    const [, , group, decision, reason] = line.split("|").map(x => x.trim());
    assert(["preserve","adapt","consolidate","optional","exclude"].includes(decision) && reason, line);
    for (const n of group.split(" ")) {
      const matches = upstreamSkills.filter(r => {
        const skill = r.path.split("/").at(-2);
        return n === "principle-*" ? skill.startsWith("principle-") : skill === n;
      });
      assert(matches.length, "unknown source skill " + n);
      for (const r of matches) {
        assert(!decisions.has(r.path), "duplicate decision " + r.path);
        decisions.set(r.path, decision);
        if (["adapt","preserve"].includes(decision)) assert(r.local.endsWith("/SKILL.md"), r.path);
        if (["exclude","optional"].includes(decision)) assert.equal(r.local, "-", r.path);
      }
    }
  }
  for (const row of upstreamSkills) assert(decisions.has(row.path), "missing disposition " + row.path);
  for (const row of files.filter(r => r.local !== "-")) {
    need(row.path, row.local);
    mapped.add(row.local);
    assert.equal(statSync(row.local).mode & 0o111 ? "100755" : "100644", row.mode, row.local);
    if (row.path.endsWith("LICENSE")) {
      const bytes = readFileSync(row.local);
      const hash = blobId(bytes);
      assert.equal(hash, row.blob, "upstream license changed");
    }
  }
  console.log(id, files.length, "indexed files,", decisions.size, "source skills accounted for");
}
for (const name of names) assert(localSkills.has(name) || mapped.has(`skills/${name}/SKILL.md`), "missing provenance " + name);
for (const job of jobs) assert(mapped.has(join(workflows, job, "SKILL.md")), "missing source for " + job);
console.log(names.size, "skills,", jobs.length, "dormant automation skills,", playbooks.length, "playbooks, references, packages and notices checked");
