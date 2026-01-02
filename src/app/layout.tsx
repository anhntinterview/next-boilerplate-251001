import { getLocale } from "next-intl/server";
import { nominee } from "./font";
import "./global.css";

// import { getCurrentUser } from "@/lib/auth";
// import { AuthProvider } from "./(auth)/auth-context";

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

  // const user = await getCurrentUser();

  return (
    <html className={nominee.variable} lang={locale}>
      {/* <AuthProvider initialUser={user}> */}
      <body>{props.children}</body>
      {/* </AuthProvider> */}
    </html>
  );
}
