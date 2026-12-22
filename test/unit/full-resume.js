import example from "@/conf/resume.example.js";

// Exercise all sections regardless of which ones the public demo displays.
const resume = structuredClone(example);
for (const section of Object.values(resume)) {
  if (section?.items) section.enabled = true;
}

export default resume;
