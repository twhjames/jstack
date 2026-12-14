import { createHash } from "node:crypto";
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

export const root = join(import.meta.dirname, "..");
export const sources = JSON.parse(readFileSync(join(root, "upstream/sources.json")));
export const header = "mode\tblob\tpath\tlocal";
const sha = /^[a-f0-9]{40}$/;

export function rows(name) {
  const [first, ...data] = readFileSync(join(root, "upstream", name + ".tsv"), "utf8").trimEnd().split("\n");
  if (first !== header) throw Error("Bad index header");
  return data.map(line => {
    const [mode, blob, path, local, extra] = line.split("\t");
    if (!sha.test(blob) || !/^100(644|755)$/.test(mode) || extra !== undefined ||
        ![path, local].every(p => p && !p.startsWith("/") && !p.split("/").includes("..")))
      throw Error("Malformed index entry " + JSON.stringify(line));
    return { mode, blob, path, local };
  });
}

function git(dir, ...args) {
  return execFileSync("git", ["-c", "core.hooksPath=/dev/null", "-C", dir, ...args], {
    env: { ...process.env, GIT_TERMINAL_PROMPT: "0", GIT_LITERAL_PATHSPECS: "1" },
    maxBuffer: 32 * 1024 * 1024,
    timeout: 120000,
  });
}

// Only inspect Git objects. No checkout, builds, hooks, or execution of fetched code.
export function snapshot(dir, rev, scope) {
  if (!sha.test(rev)) throw Error("A full commit ID is required");
  const tree = git(dir, "ls-tree", "-rz", rev, "--", ...scope).toString();
  const result = new Map();
  for (const entry of tree.split("\0").slice(0, -1)) {
    const match = /^(100644|100755) blob ([a-f0-9]{40})\t([^\t\r\n]+)$/.exec(entry);
    if (!match || match[3].includes("\uFFFD")) throw Error("Review unsupported path or mode " + JSON.stringify(entry));
    result.set(match[3], { mode: match[1], blob: match[2] });
  }
  return result;
}

export function changes(before, after) {
  const out = [];
  for (const path of new Set([...before.keys(), ...after.keys()])) {
    const a = before.get(path), b = after.get(path);
    if (a?.blob !== b?.blob || a?.mode !== b?.mode)
      out.push([!a ? "A" : !b ? "D" : "M", path]);
  }
  return out;
}

export function compare(dir, file, base, local, incoming) {
  const files = { base, local, incoming };
  const report = [JSON.stringify(file)];
  for (const [label, side] of Object.entries(files)) {
    report.push(`${label} ${side?.mode ?? "absent"}`);
    if (side) writeFileSync(join(dir, label), side.data, { mode: 0o600 });
  }
  for (const label of ["local", "incoming"]) {
    report.push("base -> " + label);
    if (!base && !files[label]) continue;
    const diff = spawnSync("git", ["diff", "--no-index", "--no-ext-diff", "--no-textconv", "--",
      base ? "base" : "/dev/null", files[label] ? label : "/dev/null"], { cwd: dir, encoding: "utf8", maxBuffer: 16000000 });
    if (![0, 1].includes(diff.status)) throw diff.error ?? Error(diff.stderr);
    report.push(diff.stdout || "(same bytes)");
  }
  return report.join("\n");
}

export function blobId(bytes) {
  return createHash("sha1").update("blob " + bytes.length + "\0").update(bytes).digest("hex");
}

function localChanges(name) {
  for (const {mode, blob, path, local} of rows(name)) {
    if (local === "-") continue;
    const file = join(root, local);
    if (!existsSync(file)) console.log("missing", path, "->", local);
    else if (blobId(readFileSync(file)) !== blob || (statSync(file).mode & 0o111 ? "100755" : "100644") !== mode)
      console.log("adapted", path, "->", local);
  }
}

function run(command, name, path, candidate) {
  if (command !== "check" && !existsSync(join(root, "upstream", name + ".tsv")))
    throw Error("Use the jstack source checkout for " + command + ". The standalone plugin supports check.");
  if (command === "local") return localChanges(name);
  const source = sources[name];
  const url = "https://github.com/" + source.repo + ".git";
  const dir = mkdtempSync(join(tmpdir(), "jstack-review-"));
  try {
    const head = candidate ?? (command === "audit" ? source.imported :
      git(dir, "ls-remote", "--exit-code", url, "refs/heads/" + source.branch).toString().split("\t")[0]);
    if (!sha.test(head)) throw Error("Invalid candidate SHA");
    if (command !== "index") console.log(`${name} ${head} (reviewed ${source.reviewed})`);
    if (command === "check" && head === source.reviewed) return;
    git(dir, "init", "--quiet", "--bare", "--template=");
    git(dir, "remote", "add", "origin", url);
    const get = rev => {
      if (!sha.test(rev)) throw Error("Invalid revision");
      git(dir, "fetch", "--quiet", "--no-tags", "--depth=1", "--filter=blob:none", "origin", rev);
      return snapshot(dir, rev, source.scope);
    };
    const incoming = get(head);
    const index = command === "check" ? null : new Map(rows(name).map(r => [r.path, r]));
    if (command === "index") {
      console.log(header);
      for (const [p, {mode, blob}] of incoming)
        console.log([mode, blob, p, index.get(p)?.local ?? "-"].join("\t"));
      return;
    }
    if (command === "review") {
      const base = head === source.imported ? incoming : get(source.imported);
      if (!base.has(path) && !incoming.has(path)) throw Error("Path absent from both source revisions");
      const dest = index.get(path)?.local;
      const file = dest && dest !== "-" ? join(root, dest) : null;
      const local = file && existsSync(file) ? {
        mode: statSync(file).mode & 0o111 ? "100755" : "100644", data: readFileSync(file)
      } : null;
      const blob = entry => entry && { ...entry, data: git(dir, "cat-file", "blob", entry.blob) };
      console.log("local path", dest ?? "(unmapped)");
      console.log(compare(dir, path, blob(base.get(path)), local, blob(incoming.get(path))));
      return;
    }
    const before = command === "audit" ? index : get(source.reviewed);
    const list = changes(before, incoming);
    console.log(list.length, command === "audit" ? "index discrepancies" : (list.length === 1 ? "path" : "paths") + " awaiting review");
    for (const [action, p] of list) console.log(action, JSON.stringify(p), incoming.get(p)?.blob ?? "-");
    if (list.length) process.exitCode ||= 1;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

if (process.argv[1] && existsSync(process.argv[1]) && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  const [command, id, path, candidate, ...extra] = process.argv.slice(2);
  const valid = ["check", "audit", "local"].includes(command) ? !path :
    command === "index" ? id && sha.test(path) && !candidate :
    command === "review" && id && path && (!candidate || sha.test(candidate));
  if (!valid || (id !== undefined && !Object.hasOwn(sources, id)) || extra.length)
    throw Error("Usage: upstream.mjs check|audit|local [ID] OR review ID SOURCE_PATH [FULL_SHA] OR index ID FULL_SHA");
  for (const name of id ? [id] : Object.keys(sources)) {
    try { run(command, name, path, command === "index" ? path : candidate); }
    catch (e) { console.error(name, e.message); process.exitCode = 2; }
  }
}
