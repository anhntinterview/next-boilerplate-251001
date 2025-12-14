import { getLocale } from "next-intl/server";
import localFont from "next/font/local";

const inter = localFont({ src: "./../fonts/inter.woff2", weight: "100 900" });

export default async function RootLayout(props: { children: React.ReactNode }) {
  if (
    process.env.NEXT_RUNTIME === "nodejs" &&
    process.env.MOCKS_ENABLED === "true"
  ) {
    console.log("Starting MSW server");
    try {
      const { server } = await import("@/mocks/node");
      server.listen({ onUnhandledRequest: "error" });
    } catch (err) {
      console.error("Failed to start MSW server", err);
    }
  }

  const locale = await getLocale();

  return <html lang={locale}> </html>;
}
