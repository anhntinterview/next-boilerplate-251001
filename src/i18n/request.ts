import { getRequestConfig } from "next-intl/server";
import { cookies } from "next/headers";
import type messages from "../messages/en.json";
import {
  fallBackLocale,
  localeCookieName,
  type SupportedLocale,
} from "./locales";

async function loadMessages(locale: SupportedLocale) {
  switch (locale) {
    case "fr-CA":
      return {
        // Override English ('en') with a 'demo' French-Canadian ('fr-ca') locale to showcase specific views in 'fr-ca'
        // while enabling testing of other views in the same locale, avoiding the need to maintain separate files.
        ...(await import("@/messages/en.json")).default,
      };
    case "en":
    case "ar":
    case "pl":
    case "vi":
    case "en-US":
    case "en-GB":
      return (await import("@/messages/en.json")).default;
  }
}

export default getRequestConfig(async () => {
  // Avoid adding any extra logic based on fetch data due to performance reasons
  // This function is triggered by each "getLocale" call on server side
  const locale =
    ((await cookies()).get(localeCookieName)?.value as SupportedLocale) ||
    fallBackLocale;

  return {
    locale,
    /**
     * Cast to one message type to suppress TypeScript error to support multiple message types.
     * Extending global.d.ts could accommodate additional types, but this approach lacks scalability
     */
    messages: (await loadMessages(locale)) as typeof messages,
  };
});
