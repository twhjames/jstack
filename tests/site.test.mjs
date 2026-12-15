import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

test("the field guide is navigable under a Pages subdirectory, down to each section and source", () => {
  const cwd = join(import.meta.dirname,"..");
  execFileSync(process.execPath,["scripts/site/build.mjs"],{cwd});
  const dist = join(cwd,"dist");
  const site = new URL("https://example.org/jstack/");
  const files = readdirSync(dist,{recursive:true,withFileTypes:true}).filter(f => f.isFile());
  const pages = new Map();
  for (const file of files) {
    const path = join(file.parentPath,file.name);
    const route = path.slice(dist.length+1).replaceAll("\\","/").replace(/index\.html$/,"");
    pages.set(new URL(route,site).href, file.name === "index.html" ? readFileSync(path,"utf8") : "");
  }
  const html = route => pages.get(new URL(route,site).href);
  for (const [url,body] of pages) {
    if (!body) continue;
    assert.equal(body.match(/<h1[ >]/g)?.length,1,url);
    for (const [,href] of body.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const dest = new URL(href,url);
      if (dest.origin !== site.origin) continue;
      const fragment = dest.hash;
      dest.hash = "";
      const target = pages.get(dest.href);
      assert.notEqual(target,undefined,url+" -> "+href);
      if (fragment) assert(target.includes('id="'+decodeURIComponent(fragment.slice(1))+'"'),url+" -> "+href);
    }
  }
  const home = html("");
  for (const file of readdirSync(join(cwd,"docs/guide")).filter(f=>f.endsWith(".md"))) {
    const path = "guide/"+file.slice(3,-3)+"/";
    assert(home.includes('href="'+path+'"') && home.includes('href="./'+path+'"'), file);
    assert(html(path).includes("Guide "+file.slice(0,2)+" of "));
  }
  for (const name of readdirSync(join(cwd,"skills")).filter(n=>!n.startsWith(".")))
    assert(html("skills/"+name+"/").includes("/blob/main/skills/"+name+"/SKILL.md"),name);
  for (const name of readdirSync(join(cwd,"skills/jstack-mode/playbooks")).filter(n=>n.endsWith(".md")))
    assert(html("playbooks/"+name.slice(0,-3)+"/").includes("/blob/main/skills/jstack-mode/playbooks/"+name),name);
  assert(home.includes("/blob/main/tests/validation.md"));
  assert(home.includes("/blob/main/upstream/inventory.md"));
  assert(html("guide/review-and-ship/").includes("https://code.claude.com/docs/en/code-review-local"));
  assert(html("guide/review-and-ship/").includes('href="../../skills/jstack-review/"'));
  assert(html("guide/choose-a-workflow/").includes('href="../../guide/understand-the-code/"'));
});
