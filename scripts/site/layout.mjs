// Static navigation and page chrome. All links work below a project subdirectory.
export const repo = "https://github.com/twhjames/jstack";

const paths = {
  home: "M3 10l9-7 9 7v10H15v-7H9v7H3z",
  search: "M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0zM16 16l5 5",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "M5 5l14 14M19 5 5 19",
  arrow: "M4 12h16m-7-7 7 7-7 7",
  external: "M6 18 18 6M6 6h12v12",
  light: "M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
  dark: "M20.5 14a9 9 0 0 1-10.6-10.6A9 9 0 1 0 20.5 14z",
  system: "M3 4h18v13H3zM9 21h6m-3-4v4",
  copy: "M9 9h11v12H9zM5 15H3V3h11v2",
  codex: "M3 5h18v14H3zM7 9l3 3-3 3m6 0h4",
  "claude-code": "M12 2v20M2 12h20M5 5l14 14M19 5 5 19M8 3l8 18M3 16l18-8M3 8l18 8M8 21l8-18",
  cursor: "M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10M12 2v10",
};
export const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[name]}"/></svg>`;
const mark = `<svg aria-hidden="true" viewBox="0 0 32 32" class="mark">
  <path fill="currentColor" d="M16 17 31 24 16 31 1 24z"/>
  <path fill="#15ab89" d="M16 9 31 16 16 23 1 16z"/>
  <path fill="#53deb5" d="M16 1 31 8 16 15 1 8z"/></svg>`;

// An explorable map of the three layers. The labels are links, including by keyboard.
function stack(guide, playbookCount, skillCount) {
  return `<svg class="stack" viewBox="0 0 375 252" role="group" aria-label="Explore how jstack works">
  <defs>
    <linearGradient id="plate" x2="1" y2=".65">
      <stop stop-color="#abf6dc"/><stop offset="1" stop-color="#22bf9b"/>
    </linearGradient>
    <path id="face" d="M29 64Q25 61 30 58L120 14Q126 11 132 14L222 58Q228 61 222 64L132 109Q126 112 120 109Z"/>
    <path id="edge" d="M27 61v9q0 3 4 5l89 44q6 3 12 0l90-44q3-2 3-5v-9l-99 48z"/>
  </defs>
  <path d="M27 22v161M126 0v251M225 22v161M5 73 155 0M5 156l161 80M201 0 9 94M44 0l193 95M56 238l184-91" class="wire"/>
  ${[[2,"skills/",skillCount+" skills"],[1,"playbooks/",playbookCount+" playbooks"],[0,guide,"Router"]].map(([i,url,label]) => `
  <a aria-label="${label}" href="${url}" transform="translate(0 ${i*54+4})">
    <use href="#edge" fill="${["#099d80","#097563","#154e49"][i]}"/>
    <use href="#face" fill="${["url(#plate)","#36c3a2","#16917c"][i]}" stroke="#a7f3dc"/>
    <use href="#face" transform="translate(15 7.4) scale(.88)" fill="none" stroke="#edfff9" stroke-opacity=".6"/>
    ${i ? "" : '<g fill="none" stroke="#075d51" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="m99 58 27-13 27 13-27 13zm0 8 27 13 27-13"/></g>'}
    <path d="M206 62h28l14-14h13" fill="none" stroke="currentColor"/>
    <circle cx="206" cy="62" r="3.6" fill="#e2fff7" stroke="#086556"/>
    <text x="268" y="52">${label}</text>
  </a>`).join("")}</svg>`;
}

export function home({ guides, agents, counts, render, source, escape }) {
  const section = title => source.split("## "+title+"\n")[1].split("\n## ")[0];
  const [first, second] = guides;
  const tasks = section("How-to guides").trim().split("\n").slice(2).map(line => line.split("|")[2].trim());
  const refs = section("Agent reference").trim().split("\n");
  return `<div class="hero">
    <div><h1>jstack field guide</h1>
    <p>Use the same skills and playbooks for agentic engineering in Codex and Claude Code.</p>
    <div class="actions"><a class="primary" href="${first.url}">First run ${icon("arrow")}</a>
    <a href="${second.url}">Choose a workflow</a></div></div>
    ${stack(second.url, counts.playbooks, counts.skills)}
  </div>
  <h2 id="agent-reference">Agent reference</h2>
  <div class="cards">${agents.map(({url, title}, i) => `<a href="${url}">
    <span class="badge ${url.split("/")[1]}">${icon(url.split("/")[1])}</span>${icon("arrow")}
    <strong>${title}</strong><span>${escape(refs[i].split(" · ")[1])}</span></a>`).join("")}</div>
  <h2 id="how-to-guides">How-to guides</h2>
  <div class="chapters">${guides.map(({url, title, number}, i) => `<a href="${url}">
    <span class="num">${number}</span><div><strong>${escape(title)}</strong><span>${escape(tasks[i])}</span></div></a>`).join("")}</div>
  <div class="prose">${render("## Try one task\n"+section("Try one task"))}
    <h2 id="make-it-yours">Make it yours</h2>
    ${render(source.split("\n\n")[1]+"\n\n"+section("Make it yours")+"\n\n## Resources\n"+section("Resources"))}
    ${render(refs.at(-1).slice(2))}</div>`;
}

export function layout({ page, root, title, content, groups, headings, escape }) {
  const active = page.parent || page.url;
  const navLink = ({url, title, number}) => `<a href="${root+url}" ${url === active ? 'aria-current="page"' : ""}>
    ${number ? `<span class="num">${number}</span>` : !url ? icon("home") : ""}${escape(title)}</a>`;
  const outline = headings.filter(h => h.level === 2);
  return `<!doctype html>
<html lang="en" data-root="${root}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(title)} · jstack docs</title>
<script>try { document.documentElement.dataset.theme = localStorage.getItem("jstack.theme") || "system" } catch {}</script>
<link rel="icon" href="${root}mark.svg">
<link rel="preload" href="${root}inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}style.css">
<script defer src="${root}ui.js"></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header><div class="bar">
  <button id="menu" aria-controls="navigation" aria-expanded="false" aria-label="Open navigation">${icon("menu")}</button>
  <a class="brand" href="${root}">${mark}jstack<span>Docs</span></a>
  <button id="find" aria-keyshortcuts="Meta+k Control+k">${icon("search")}<span>Search docs</span><kbd aria-hidden="true">⌘ K</kbd></button>
  <a class="github" href="${repo}">GitHub ${icon("external")}</a>
  <div class="themes" role="group" aria-label="Appearance">
    ${["light","dark","system"].map(name=>`<button title="${name[0].toUpperCase()+name.slice(1)} theme" data-mode="${name}">${icon(name)}</button>`).join("")}
  </div>
</div></header>
<div class="shell">
  <div id="veil"></div>
  <nav id="navigation" aria-label="Documentation">
    ${navLink({url:"",title:"Overview"})}
    ${Object.entries(groups).map(([label, items])=>`<h2>${label}</h2>${items.map(navLink).join("")}`).join("")}
    <a class="mobile" href="${repo}">GitHub ${icon("external")}</a>
  </nav>
  <main id="main" tabindex="-1" class="${page.url ? "article" : "overview"}">
    <article>${content}
      <footer><a href="${repo}/blob/main/${page.file}">View source ${icon("external")}</a>
        <a href="${repo}/issues/new">Suggest a change ${icon("external")}</a></footer>
    </article>
    ${page.url && outline.length > 1 ? `<aside><strong>On this page</strong>${outline.map(h=>`<a href="#${h.id}">${escape(h.label)}</a>`).join("")}</aside>` : ""}
  </main>
</div>
<dialog aria-labelledby="search-label">
  <div class="query">${icon("search")}<input aria-label="Search docs" id="search" placeholder="Search guides, skills and playbooks…" autocomplete="off" type="search">
    <button aria-label="Close search">${icon("close")}</button></div>
  <p id="search-label" role="status">Search the field guide</p><div id="results"></div>
</dialog>
</body></html>`;
}

export const favicon = mark.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" color="#097461" ');
