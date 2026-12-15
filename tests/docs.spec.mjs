import { test, expect } from "@playwright/test";

const retryPrompt = " Fix the duplicate charge. Simulate a timeout after the first\nsuccessful payment. Show that retrying leaves exactly one charge.";

test("a reader can follow a retry through the router and copy a runnable Claude prompt", async ({page, context}) => {
  // Clipboard belongs to this isolated browser context.
  await context.grantPermissions(["clipboard-read","clipboard-write"]);
  await page.goto("./");
  await page.getByRole("main").getByRole("link", {name:"Choose a workflow",exact:true}).click();
  await page.getByRole("figure").getByRole("link", {name:/Stop duplicate/}).click();
  await expect(page.getByRole("heading",{name:"Fix the defect"})).toBeInViewport();
  const sample = page.locator(".snippet").filter({hasText:"Fix the duplicate charge"});
  for (const [agent, command] of [["Claude Code","/jstack-mode"],["Claude Code plugin","/jstack:jstack-mode"],["Codex","$jstack-mode"]]) {
    await sample.getByRole("combobox").selectOption({label:agent});
    await sample.getByRole("button").click();
    const prompt = await page.evaluate(() => navigator.clipboard.readText());
    expect(prompt).toBe(command + retryPrompt);
  }
});

test("a rejected copy preserves the clipboard, selects the prompt and allows retry", async ({page, context}) => {
  await context.grantPermissions(["clipboard-read","clipboard-write"]);
  await page.goto("./guide/choose-a-workflow/");
  const example = page.locator(".snippet").filter({hasText:"Fix the duplicate charge"});
  const copy = example.getByRole("button");
  const expected = "$jstack-mode" + retryPrompt;
  await example.getByRole("combobox").selectOption({label:"Codex"});
  // Reject one request at the browser boundary. The retry uses the real clipboard.
  await page.evaluate(async () => {
    const clipboard = navigator.clipboard;
    await clipboard.writeText("Previous note");
    Object.defineProperty(clipboard, "writeText", {
      configurable: true,
      value: async () => {
        delete clipboard.writeText;
        throw new DOMException("Clipboard unavailable", "NotAllowedError");
      },
    });
  });
  await copy.click();
  await expect(copy).toHaveText("Copy selection");
  expect(await page.evaluate(() => window.getSelection().toString())).toBe(expected);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("Previous note");
  await copy.click();
  await expect(copy).toHaveText("Copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(expected);
});

test("keyboard search leads to the independent tariff example and named skills", async ({page}) => {
  await page.goto("./agents/claude-code/");
  await page.keyboard.press("Control+k");
  await page.getByRole("searchbox").fill("prove the test can fail");
  const found = page.getByRole("dialog").getByRole("link",{name:/Verify a change/});
  await expect(found).toBeVisible();
  await page.keyboard.press("ArrowDown");
  await expect(found).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading",{name:"Prove the test can fail"})).toBeInViewport();
  await expect(page.locator("pre").filter({hasText:"check_output"})).toContainText("(499, 275), (500, 275), (501, 550)");
  await page.keyboard.press("/");
  await page.getByRole("searchbox").fill("/jstack:jstack-review");
  await expect(page.getByRole("dialog").getByRole("link").first()).toContainText("jstack-review");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/skills\/jstack-review\/$/);
});

test("phone navigation works in both themes and remembers an override", async ({page}) => {
  await page.setViewportSize({width:360,height:740});
  await page.emulateMedia({colorScheme:"dark"});
  await page.goto("./");
  const canvas = page.locator("html");
  await expect(canvas).toHaveCSS("background-color","rgb(16, 22, 23)");
  await page.getByTitle("Light theme").click();
  await page.getByRole("button",{name:"Open navigation"}).click();
  await page.getByRole("navigation").getByRole("link",{name:"Claude Code"}).click();
  await expect(page.getByRole("heading",{level:1})).toHaveText("Claude Code");
  await expect(canvas).toHaveCSS("background-color","rgb(255, 255, 255)");
  await expect(page.getByRole("navigation")).toBeHidden();
  await expect(page.getByRole("button",{name:"Search docs"})).toBeVisible();
  const command = page.locator(".snippet").filter({hasText:"realpath .claude/skills/jstack-mode/SKILL.md"});
  await command.getByRole("button").focus();
  await page.keyboard.press("Tab");
  await page.keyboard.press("ArrowRight");
  await expect.poll(() => command.locator("pre").evaluate(element => element.scrollLeft)).toBeGreaterThan(0);
  await page.getByTitle("System theme").click();
  await expect(canvas).toHaveCSS("background-color","rgb(16, 22, 23)");
  await page.emulateMedia({colorScheme:"light"});
  await expect(canvas).toHaveCSS("background-color","rgb(255, 255, 255)");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});
