import { useLocale as useNextIntlLocale } from "next-intl";
import { supportedLocales, type SupportedLocale } from "./locales";

/**
 * Gets `next-intl` string locale and returns it with corresponding `date-fns` locale object.
 */
export function useLocale() {
  const code = useNextIntlLocale() as SupportedLocale; // At this point, we should not receive any locale outside the supported locale range.
  const locale = supportedLocales?.[code];
  return { code, locale };
}
