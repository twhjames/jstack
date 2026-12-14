// Export the field guide as GitHub Wiki Markdown. No Git or network access.
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, posix } from "node:path";

const [repo, destination, ref = "main", ...extra] = process.argv.slice(2);
if (!/^[\w-]+\/[\w-][\w.-]*$/.test(repo ?? "") || !destination ||
    !/^[\w-][\w.-]*$/.test(ref) || extra.length) {
  console.error("Usage: node scripts/wiki.mjs OWNER/REPO NEW_DIRECTORY [BRANCH_OR_TAG_OR_SHA]");
  process.exit(2);
}
const root = join(import.meta.dirname, "..");
const base = "https://github.com/" + repo;
const sections = {
  "How-to guides": [
    ["Home", "docs/README.md"],
    ["First run", "docs/guide/01-first-run.md"],
    ["Choose a workflow", "docs/guide/02-choose-a-workflow.md"],
    ["Understand the code", "docs/guide/03-understand-the-code.md"],
    ["Design a feature", "docs/guide/04-design-a-feature.md"],
    ["Fix a bug", "docs/guide/05-fix-a-bug.md"],
    ["Verify a change", "docs/guide/06-verify-a-change.md"],
    ["Review and ship", "docs/guide/07-review-and-ship.md"],
    ["Run autonomously", "docs/guide/08-run-autonomously.md"],
    ["Improve the stack", "docs/guide/09-improve-the-stack.md"],
    ["Recipes and pitfalls", "docs/guide/10-recipes-and-pitfalls.md"],
  ],
  "Agent reference": [
    ["Codex", "docs/harness/Codex.md"],
    ["Claude Code", "docs/harness/Claude-Code.md"],
    ["Cursor", "docs/harness/Cursor.md", "Cursor (optional)"],
    ["Updates and removal", "docs/reference/updates-and-removal.md"],
  ],
  Resources: [
    ["Skills", "docs/reference/skills.md"],
    ["Playbooks", "docs/reference/playbooks.md"],
    ["Principles", "skills/jstack-mode/references/principles.md"],
    ["Benny", "automations/benny/README.md"],
    ["Review upstream changes", "upstream/upstream.md"],
    ["Attribution", "NOTICE.md"],
  ],
};
const slug = title => title.replaceAll(" ", "-");
const pages = new Map(Object.values(sections).flat().map(([title, path]) => [path, slug(title)]));
const link = (title, label = title) => `[${label}](${base}/wiki/${slug(title)})`;

function render(path) {
  // GitHub supplies the title and sidebar. Preserve code examples verbatim.
  let source = readFileSync(join(root, path), "utf8").replace(/^# [^\n]+\n+/, "");
  if (!path.startsWith("docs/guide/")) source = source.replace(/^\[Guide home\][^\n]+\n+/, "");
  if (pages.get(path) === "Principles") {
    source = source.replace(/^Read the linked leaf.*$/m, "").trimStart()
      .replace(/^\*\*([^*]+)\*\*$/gm, "## $1");
    source = "Name a principle to steer a run. For example, “Attack the Premise. Both fixes assume the receipt is written before the retry. Can we prove that?”\n\n" + source;
  }
  let fenced = false;
  return source.split("\n").map(line => {
    if (line.startsWith("```")) fenced = !fenced;
    if (fenced) return line;
    return line.replace(/\]\(([^)\s]+)\)/g, (original, url) => {
      if (/^(?:https?:\/\/|mailto:|#)/.test(url)) return original;
      const [file, anchor] = url.split("#");
      const target = posix.join(posix.dirname(path), file);
      if (target.startsWith("../") || !statSync(join(root, target)).isFile()) {
        throw Error(`Broken link in ${path}: ${url}`);
      }
      const href = pages.has(target) ? "wiki/" + pages.get(target) : "blob/" + ref + "/" + target;
      return `](${base}/${href}${anchor ? "#" + anchor : ""})`;
    });
  }).join("\n");
}

const files = new Map();
for (const [path, name] of pages) files.set(name, render(path));
files.set("_Sidebar", Object.entries(sections).map(([group, items]) =>
  `**${group}**\n\n` + items.map(([title, path, label = title]) => {
    // Keep wiki URLs stable when a chapter changes position.
    const chapter = path.match(/^docs\/guide\/(\d+)-/);
    return "- " + link(title, chapter ? `${chapter[1]} · ${title}` : label);
  }).join("\n")
).join("\n\n") + "\n");
files.set("_Footer", `**[jstack](${base})**　·　${link("Home")}　·　${link("Codex")}　·　${link("Claude Code")}　·　${link("Attribution")}\n`);

// Require a new folder so a preview cannot overwrite a wiki checkout.
mkdirSync(destination);
for (const [name, text] of files) writeFileSync(join(destination, name + ".md"), text);
console.log(`Exported ${pages.size} wiki pages, sidebar and footer to ${destination}`);
