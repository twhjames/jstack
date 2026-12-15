import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, posix } from "node:path";
import MarkdownIt from "markdown-it";
import { favicon, home, icon, layout, repo } from "./layout.mjs";

const base = join(import.meta.dirname, "../..");
const out = join(base, "dist");
const read = path => readFileSync(join(base, path), "utf8");
const list = dir => readdirSync(join(base, dir)).sort();
const entry = (file, url, title, parent) => ({ file, url, title, parent });
const guides = list("docs/guide").filter(f => f.endsWith(".md")).map(name => {
  const file = "docs/guide/"+name;
  const [,number,slug] = name.match(/^(\d\d)-(.+)\.md$/);
  return { ...entry(file, "guide/"+slug+"/", read(file).split("\n")[0].slice(2)), number };
});
const agents = ["Codex","Claude-Code","Cursor"].map(name =>
  entry("docs/harness/"+name+".md", "agents/"+name.toLowerCase()+"/", name.replace("-", " ")));
const groups = {
  "How-to guides": guides,
  "Agents": [...agents, entry("docs/reference/updates-and-removal.md","updates-and-removal/","Updates and removal")],
  "Reference": [
    entry("docs/reference/skills.md","skills/","Skills"),
    entry("docs/reference/playbooks.md","playbooks/","Playbooks"),
    entry("skills/jstack-mode/references/principles.md","principles/","Principles"),
    entry("automations/benny/README.md","benny/","Benny"),
    entry("upstream/upstream.md","upstream/","Upstream review"),
    entry("NOTICE.md","credits/","Credits"),
  ],
};
const skills = list("skills").filter(name => existsSync(join(base,"skills",name,"SKILL.md")))
  .map(name => entry("skills/"+name+"/SKILL.md", "skills/"+name+"/", name, "skills/"));
const dir = "skills/jstack-mode/playbooks";
const playbooks = list(dir).filter(name => name.endsWith(".md")).map(name =>
  entry(dir+"/"+name, "playbooks/"+name.slice(0,-3)+"/", read(dir+"/"+name).split("\n")[0].replace(/^#+ /,""), "playbooks/"));
const pages = [entry("docs/README.md","","jstack field guide"), ...Object.values(groups).flat(), ...skills, ...playbooks];
const routes = new Map(pages.map(p => [p.file, p.url]));
const counts = { skills: skills.length, playbooks: playbooks.length };
const md = new MarkdownIt();
const escape = md.utils.escapeHtml;
const slug = text => text.toLowerCase().replace(/[^\p{Letter}\p{Number} _-]/gu,"").replaceAll(" ","-");

// Keep the GitHub diagram as the source. Each route links to its worked example.
function diagram(text) {
  const labels = [...text.matchAll(/"([^"]+)"/g)].map(m => escape(m[1].replace(/<\/?b>/g,"")).replace("&lt;br/&gt;","<br>"));
  if (labels.length !== 8) throw Error("Review the workflow diagram layout");
  const anchors = ["investigate-without-editing","fix-the-defect","add-a-new-rule"];
  return `<figure aria-label="${escape(text.match(/accTitle: (.+)/)[1])}"><strong>${labels[0]}</strong>
    <div>${anchors.map((id,i)=>`<a href="#${id}">${labels[i+1]}<span>${labels[i+4]}</span></a>`).join("")}</div>
    <strong>${labels[7]}</strong></figure>`;
}

md.renderer.rules.fence = (tokens, i) => {
  const {info,content} = tokens[i];
  if (info === "mermaid" && content.includes("How jstack-mode routes")) return diagram(content);
  const [language,skill] = info.split(" ");
  const prompt = language === "jstack-prompt" && /^[a-z0-9-]+$/.test(skill);
  const label = prompt ? `<select aria-label="Prompt format"><option value="$">Codex</option>
    <option value="/">Claude Code</option><option value="/jstack:">Claude Code plugin</option></select>` : escape(language || "text");
  return `<div class="snippet"><div>${label}<button aria-label="Copy code">${icon("copy")}<span>Copy</span></button></div>
    <pre><code>${prompt ? `<b data-skill="${skill}">$${skill} </b>` : ""}${escape(content.trimEnd())}</code></pre></div>`;
};

md.renderer.rules.link_open = (tokens, i, opts, env, renderer) => {
  const link = tokens[i];
  const href = link.attrGet("href");
  if (!/^(?:https?:|mailto:|#)/i.test(href)) {
    const [file,hash] = href.split("#");
    const target = posix.join(posix.dirname(env.file), decodeURIComponent(file));
    if (target.startsWith("../") || !existsSync(join(base,target))) throw Error(env.file+" invalid link "+href);
    const dest = routes.has(target) ? env.root+routes.get(target) : repo+"/blob/main/"+target;
    link.attrSet("href",dest+(hash ? "#"+hash : ""));
  }
  return renderer.renderToken(tokens,i,opts);
};
md.renderer.rules.heading_open = (tokens,i,opts,env,renderer) => {
  if (tokens[i].tag === "h1") tokens[i].tag = tokens[i+2].tag = "h2";
  const label = tokens[i+1].children.map(t=>t.content).join("");
  const prefix = slug(label);
  let id = prefix;
  for (let j=1; env.headings.some(h=>h.id===id); j++) id=prefix+"-"+j;
  env.headings.push({id,label,level:Number(tokens[i].tag.slice(1))});
  tokens[i].attrSet("id",id);
  return renderer.renderToken(tokens,i,opts);
};
md.renderer.rules.table_open = () => '<div class="table"><table>';
md.renderer.rules.table_close = () => "</table></div>\n";

const search = [];
function build(page) {
  const {file,url,parent} = page;
  const root = "../".repeat(url.split("/").length-1) || "./";
  const headings = [];
  const source = read(file).replace(/^---\n[\s\S]*?\n---\n/,"").trim();
  const render = text => md.render(text.replace(/^\*\*Codex\*\* `\$([\w-]+)`\s*·\s*\*\*Claude Code\*\* `\/\1`\n\n```text$/gm,
    "```jstack-prompt $1"), {file,root,headings});
  const group = parent ? parent === "skills/" ? "Skills" : "Playbooks" :
    Object.keys(groups).find(k => groups[k].includes(page)) || "Overview";
  const title = parent === "skills/" ? page.title : source.match(/^# (.+)$/m)?.[1] || page.title;
  let content;
  if (!url) content = home({ guides, agents, counts, source, render, escape });
  else {
    let body = source.replace(/^# [^\n]+\n*/m,"").replace(/^\[Guide home\].*\n*/,"").replace(/^\[← .*$/m,"");
    if (parent === "playbooks/") body = body.replace(/^### [^\n]+\n*/,"");
    if (url === "principles/") body = body.replace(/^\*\*([^*]+)\*\*$/gm,"## $1");
    const index = guides.indexOf(page);
    const neighbor = (item,label) => `<a href="${root+(item?.url || "")}"><small>${label}</small>${escape(item?.title || "Overview")}</a>`;
    content = `<div class="crumb"><a href="${root+(parent || "")}">${parent ? group : "Overview"}</a>
      <span>/</span>${page.number ? "Guide "+page.number+" of "+guides.length : parent ? "Agent instructions" : group}</div>
      <div class="prose"><h1>${escape(title)}</h1>${render(body)}</div>
      ${index < 0 ? "" : `<div class="neighbors">${neighbor(guides[index-1],"← Previous")}${neighbor(guides[index+1],"Next →")}</div>`}`;
  }
  const html = layout({page, root, title, content, groups, headings, escape});
  mkdirSync(join(out,url),{recursive:true});
  writeFileSync(join(out,url,"index.html"),html);
  search.push({title,group,url,sections:headings.map(h=>[h.label,h.id]),text:source.replace(/\]\([^)]+\)|[`*#]/g,"").replace(/\s+/g," ")});
}

rmSync(out,{recursive:true,force:true});
for (const page of pages) build(page);
for (const asset of ["style.css","ui.js"]) copyFileSync(join(import.meta.dirname,asset),join(out,asset));
const font = join(base,"node_modules/@fontsource-variable/inter");
copyFileSync(join(font,"files/inter-latin-wght-normal.woff2"),join(out,"inter.woff2"));
copyFileSync(join(font,"LICENSE"),join(out,"inter-license.txt"));
writeFileSync(join(out,"mark.svg"),favicon);
writeFileSync(join(out,"search.json"),JSON.stringify(search));
console.log("Built "+pages.length+" pages in dist/");
