const $ = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
const doc = document.documentElement;
function remember(key, value) {
  try { localStorage.setItem("jstack."+key, value); } catch {}
}
function appearance(mode) {
  doc.dataset.theme = mode;
  all("[data-mode]").forEach(button => {
    button.setAttribute("aria-pressed",button.dataset.mode === mode);
  });
}
appearance(doc.dataset.theme || "system");
all("[data-mode]").forEach(button => button.onclick = () => {
  appearance(button.dataset.mode);
  remember("theme",button.dataset.mode);
});

const menu = $("#menu");
function navigation(open) {
  doc.classList.toggle("open",open);
  menu.setAttribute("aria-expanded",open);
  menu.setAttribute("aria-label",open ? "Close navigation" : "Open navigation");
  $("main").inert = open;
  if (open) $("#navigation a").focus();
}
menu.onclick = () => navigation(!doc.classList.contains("open"));
$("#veil").onclick = () => navigation(false);
$("#navigation").onclick = event => { if (event.target.closest("a")) navigation(false); };
matchMedia("(max-width: 850px)").onchange = () => navigation(false);

function prompts(prefix) {
  all(".snippet select").forEach(select => {
    select.value = prefix;
    const skill = select.closest(".snippet").querySelector("b");
    skill.textContent = prefix + skill.dataset.skill + " ";
  });
}
try { prompts(localStorage.getItem("jstack.prompt") || "$"); } catch {}
all(".snippet select").forEach(select => select.onchange = () => {
  prompts(select.value);
  remember("prompt",select.value);
});
all(".snippet button").forEach(button => button.onclick = async () => {
  const code = button.closest(".snippet").querySelector("code");
  const feedback = button.querySelector("span");
  feedback.setAttribute("role","status");
  try {
    await navigator.clipboard.writeText(code.textContent);
    feedback.textContent = "Copied";
  } catch {
    getSelection().selectAllChildren(code);
    feedback.textContent = "Copy selection";
  }
  setTimeout(() => feedback.textContent = "Copy",2000);
});

const dialog = $("dialog"), input = $("#search"), results = $("#results");
const find = $("#find");
let index;
function search() {
  if (!index) return;
  const term = input.value.toLowerCase().trim().replace(/^(?:\$|\/(?:jstack:)?)/,"");
  const words = term.split(/\s+/);
  const hits = [];
  for (const item of index) {
    const title = item.title.toLowerCase();
    const heading = item.sections.find(([name]) => name.toLowerCase().includes(term));
    const score = !term ? 1 : title === term ? 10 : title.startsWith(term) ? 9 :
      title.includes(term) ? 8 : heading ? 6 : item.text.toLowerCase().includes(term) ? 4 :
      words.every(w => item.text.toLowerCase().includes(w)) ? 1 : 0;
    if (score) hits.push({...item,score, target: score === 6 ? heading : null});
  }
  results.replaceChildren();
  $("#search-label").textContent = !term ? "Getting started" : hits.length ? "Top results" : "No matches. Try a skill name or a shorter phrase.";
  for (const hit of hits.sort((a,b)=>b.score-a.score).slice(0,term ? 12 : 6)) {
    const link = document.createElement("a");
    link.href = doc.dataset.root + hit.url + (hit.target ? "#"+hit.target[1] : "");
    link.textContent = hit.title + (hit.target ? " › "+hit.target[0] : "");
    const group = document.createElement("small");
    group.textContent = hit.group;
    link.append(group);
    results.append(link);
  }
  results.scrollTop = 0;
}
if (!/Mac|iPhone|iPad/.test(navigator.platform)) $("kbd").textContent = "Ctrl K";
find.onclick = async () => {
  navigation(false);
  dialog.showModal();
  input.focus();
  input.select();
  if (!index) {
    $("#search-label").textContent = "Loading search…";
    try {
      const response = await fetch(doc.dataset.root+"search.json");
      index = await response.json();
    } catch {
      $("#search-label").textContent = "Couldn’t load search. Close and reopen to retry.";
      return;
    }
  }
  search();
};
input.oninput = search;
dialog.onclick = e => { if (e.target.closest("button,a") || e.target === dialog) dialog.close(); };
document.addEventListener("keydown", event => {
  if (dialog.open) {
    if (event.key === "Enter" && event.target === input) results.firstChild?.click();
    if (["ArrowDown","ArrowUp"].includes(event.key)) {
      event.preventDefault();
      const list = [input,...results.children];
      list.at((list.indexOf(event.target)+(event.key === "ArrowDown" ? 1 : -1))%list.length).focus();
    }
  } else if (((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") || event.key === "/") {
    event.preventDefault();
    find.click();
  } else if (event.key === "Escape" && doc.classList.contains("open")) {
    navigation(false);
    menu.focus();
  }
});

// Give keyboard users a way to scroll wide samples without extra stops on desktop.
const overflow = new ResizeObserver(entries => {
  for (const {target} of entries) {
    if (target.scrollWidth > target.clientWidth) target.tabIndex = 0;
    else target.removeAttribute("tabindex");
  }
});
all("pre, .table").forEach(element => overflow.observe(element));

const outline = [...all("aside a")];
if (outline.length) {
  function highlight() {
    const current = outline.findLast(a => document.getElementById(a.hash.slice(1))?.getBoundingClientRect().top <= 125);
    for (const a of outline) a.classList.toggle("current",a === current);
  }
  document.addEventListener("scroll",highlight,{passive:true});
  highlight();
}
