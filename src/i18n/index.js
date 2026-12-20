import { createI18n } from "vue-i18n";
import zhCN from "./zh-CN.js";
import zhTW from "./zh-TW.js";
import enUS from "./en-US.js";

const defaultLocale = "zh-CN";
export const messages = { "zh-CN": zhCN, "zh-TW": zhTW, "en-US": enUS };

export function resolveLocale (language = defaultLocale) {
  let locale;
  try {
    locale = new Intl.Locale(language);
  } catch {
    return defaultLocale;
  }
  if (Object.hasOwn(messages, locale.baseName)) return locale.baseName;
  if (locale.language === "en") return "en-US";
  if (locale.language === "zh" && locale.maximize().script === "Hant") return "zh-TW";
  return defaultLocale;
}

export function formatMonth (date, t) {
  if (date === null) return t("dates.present");
  if (!date) return "";
  const [year, month] = date.split("-");
  return t("dates.month", { year, month: Number(month) });
}

export function createResumeI18n (language) {
  return createI18n({
    legacy: false,
    globalInjection: true,
    locale: resolveLocale(language),
    fallbackLocale: defaultLocale,
    messages,
  });
}
