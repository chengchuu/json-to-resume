import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config.mjs";

export default mergeConfig(viteConfig({ mode: "test" }), defineConfig({
  test: {
    environment: "jsdom",
    include: ["test/unit/specs/**/*.spec.js"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.{js,vue}"],
      exclude: ["src/main.js", "src/conf/resume*.js", "src/i18n/*.*.js"],
      reportsDirectory: "test/unit/coverage",
      reporter: ["lcov", "text"],
    },
  },
}));
