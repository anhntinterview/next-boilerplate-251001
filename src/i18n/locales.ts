import { arSA, enGB, enUS, frCA, pl, vi } from "date-fns/locale";

// List of all locales supported by SalesHub
export const supportedLocales = {
  ar: arSA,
  en: enGB,
  "en-US": enUS,
  "en-GB": enGB,
  "fr-CA": frCA,
  pl: pl,
  vi: vi,
};
export type SupportedLocale = keyof typeof supportedLocales;

export const supportedLocalesKeys = Object.keys(supportedLocales);

// Locale used only when it is impossible to determine user locale (e.g PW tests)
export const fallBackLocale: SupportedLocale = "en-GB";

// Name of cookie that stores current locale
export const localeCookieName = "locale";
