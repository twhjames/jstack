import { defineConfig } from "@playwright/test";

// Use the installed Chrome on a laptop or GitHub's Ubuntu runner.
const local = "http://127.0.0.1:4173/";
export default defineConfig({
  forbidOnly: Boolean(process.env.CI),
  testDir: "../../tests",
  testMatch: "docs.spec.mjs",
  use: {
    baseURL: process.env.DOCS_URL || local,
    channel: "chrome",
  },
  webServer: process.env.DOCS_URL ? undefined : {
    command: "python3 -m http.server 4173 --bind 127.0.0.1 --directory ../../dist",
    url: local,
    stderr: "ignore",
  },
});
