import { validRepository, visibleContribution } from "./contributions.js";
import { localizeResume } from "../i18n/localize-resume.js";

function enabled (item) {
  return item.enabled !== false;
}

function visibleItems (section) {
  if (!enabled(section)) return [];
  return section.items.filter(enabled).map(item => {
    const visible = { ...item };
    for (const key of ["tags", "products", "details", "highlights"]) {
      if (item[key]) visible[key] = item[key].filter(enabled);
    }
    if (item.contributions) visible.contributions = item.contributions.filter(visibleContribution);
    return visible;
  });
}

export function resolveResume (source, locale) {
  const resume = localizeResume(source, locale);
  const { personInfo } = resume;
  const left = personInfo.left.filter(enabled);
  const right = personInfo.right.filter(enabled);
  resume.personInfo = enabled(personInfo) && (left.length || right.length) ? { left, right } : null;

  for (const key of ["companies", "projects", "individualProjects", "skills", "writingAndSpeaking"]) {
    resume[key] = visibleItems(resume[key]);
  }
  resume.openSourceContributions = visibleItems(resume.openSourceContributions ?? { items: [] })
    .filter(group => validRepository(group.repository) && group.contributions?.length);
  resume.others = resume.others?.enabled === true ? visibleItems(resume.others) : [];
  return resume;
}
