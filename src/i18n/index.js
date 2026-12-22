import { createI18n } from "vue-i18n";
import zhCN from "./zh-CN.js";
import enUS from "./en-US.js";

const defaultLocale = "zh-CN";
export const localeNames = { "zh-CN": "中文", "en-US": "English" };
export const messages = { "zh-CN": zhCN, "en-US": enUS };

export function resolveLocale (language = defaultLocale) {
  try {
    return new Intl.Locale(language).language === "en" ? "en-US" : defaultLocale;
  } catch {
    return defaultLocale;
  }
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
