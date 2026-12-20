import { defineConfig, devices } from "@playwright/test";

const mode = process.env.E2E_MODE || "dev";
const port = mode === "dev" ? process.env.PORT || 8081 : 8081;
const baseURL = `http://127.0.0.1:${port}/` + (mode === "pages" ? "json-to-resume/" : "");
const commands = {
  dev: "npm run dev -- --no-open",
  preview: "npm run preview",
  pages: "npm run preview:pages",
};

export default defineConfig({
  testDir: "./test/e2e/specs",
  reporter: "list",
  use: {
    baseURL,
    trace: "retain-on-failure",
  },
  webServer: {
    command: commands[mode],
    env: { RESUME_PROFILE: "example" },
    url: baseURL,
    reuseExistingServer: false,
    timeout: 120000,
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
