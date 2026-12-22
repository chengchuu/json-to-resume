"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const resumeAliases = require("../../config/resume-profile");

test("selects only matching profile files and never substitutes example translations", async t => {
  const src = fs.mkdtempSync(path.join(os.tmpdir(), "resume-profile-"));
  t.after(() => fs.rmSync(src, { recursive: true, force: true }));
  fs.mkdirSync(path.join(src, "conf"));
  fs.mkdirSync(path.join(src, "i18n"));
  for (const file of ["conf/resume.example", "i18n/en-US.example", "conf/resume.other", "i18n/zh-CN.other"]) {
    fs.writeFileSync(path.join(src, file + ".js"), `export default "${file}";`);
  }
  fs.writeFileSync(path.join(src, "i18n/empty.js"), "export default null;");
  assert.equal(resumeAliases(src)["@resume"], path.join(src, "conf/resume.example.js"));
  const entry = path.join(src, "entry.js");
  fs.writeFileSync(entry, [
    'import source from "@resume";',
    'import en from "@resume-en-US";',
    'import zh from "@resume-zh-CN";',
    "console.log(source, en, zh);",
  ].join("\n"));
  const { build } = await import("vite");
  const { output } = await build({
    configFile: false,
    root: src,
    logLevel: "silent",
    resolve: { alias: resumeAliases(src, "other") },
    build: { write: false, rolldownOptions: { input: entry } },
  });
  assert.match(output[0].code, /resume\.other/);
  assert.match(output[0].code, /zh-CN\.other/);
  assert.doesNotMatch(output[0].code, /example/);
});

test("rejects missing profiles and invalid file suffixes", () => {
  assert.throws(() => resumeAliases(__dirname, "missing"), /Resume profile not found/);
  for (const profile of ["../other", "a/b", "bad.name", ""]) {
    assert.throws(() => resumeAliases(__dirname, profile), /RESUME_PROFILE/);
  }
});
