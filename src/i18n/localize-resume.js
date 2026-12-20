import { resolveLocale } from "./index.js";
import zhCN from "@resume-zh-CN";
import enUS from "@resume-en-US";

const translations = { "zh-CN": zhCN, "en-US": enUS };
const textFields = new Set([
  "title", "pageAndFileName", "label", "value", "valueHtml", "name", "text",
  "department", "position", "description", "descriptionHtml", "linkContent",
]);

function translateFields (source, translation, path) {
  const result = { ...source };
  for (const [key, value] of Object.entries(source)) {
    const translated = Object.hasOwn(translation, key) ? translation[key] : undefined;
    if (Array.isArray(value)) {
      result[key] = translateItems(value, translated, path + key);
    } else if (textFields.has(key) && typeof translated === "string") {
      result[key] = translated;
    }
  }
  return result;
}

function translateItems (items, translations = {}, path) {
  const ids = new Set();
  const result = items.map(item => {
    const { id } = item;
    if (typeof id !== "string" || !id.trim()) throw new Error(`Missing ID in ${path}`);
    if (ids.has(id)) throw new Error(`Duplicate ID in ${path}: ${id}`);
    ids.add(id);
    const fields = Object.hasOwn(translations, id) ? translations[id] : {};
    return translateFields(item, fields, `${path}.${id}.`);
  });
  if (import.meta.env.DEV) {
    for (const id of Object.keys(translations)) {
      if (!ids.has(id)) console.warn(`Unknown translation ID: ${path}.${id}`);
    }
  }
  return result;
}

export function localizeResume (source, locale = source.locale, dictionaries = translations) {
  const language = resolveLocale(locale);
  const original = language === resolveLocale(source.defaultLocale);
  const translation = original ? {} : dictionaries[language];
  if (!translation && import.meta.env.DEV) {
    console.warn(`Missing ${language} resume translation. Using original text.`);
  }

  const result = translateFields(source, translation ?? {}, "");
  // Both columns share one ID namespace so fields can move between them.
  const { left, right } = source.personInfo;
  const info = translateItems([...left, ...right], translation?.personInfo, "personInfo");
  result.personInfo = { left: info.slice(0, left.length), right: info.slice(left.length) };
  return result;
}
