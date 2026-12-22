"use strict";

const { existsSync } = require("node:fs");
const path = require("node:path");

module.exports = function resumeAliases (src, profile = "example") {
  if (!/^[a-zA-Z0-9_-]+$/.test(profile)) {
    throw new Error("RESUME_PROFILE must contain only letters, digits, underscores or hyphens");
  }
  const resume = path.join(src, "conf", `resume.${profile}.js`);
  if (!existsSync(resume)) throw new Error(`Resume profile not found: ${resume}`);

  const aliases = { "@resume": resume };
  for (const locale of ["zh-CN", "en-US"]) {
    const file = path.join(src, "i18n", `${locale}.${profile}.js`);
    aliases[`@resume-${locale}`] = existsSync(file) ? file : path.join(src, "i18n", "empty.js");
  }
  return aliases;
};
