import { fileURLToPath } from "node:url";
import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config.mjs";

export default mergeConfig(viteConfig, defineConfig({
  test: {
    alias: { "@resume": fileURLToPath(new URL("./src/conf/resume.example.js", import.meta.url)) },
    environment: "jsdom",
    include: ["test/unit/specs/**/*.spec.js"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.{js,vue}"],
      exclude: ["src/main.js", "src/conf/resume.js"],
      reportsDirectory: "test/unit/coverage",
      reporter: ["lcov", "text"],
    },
  },
}));
