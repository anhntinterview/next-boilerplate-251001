import type { Metadata } from "next";
import { getLocale, getMessages } from "next-intl/server";
import localFont from "next/font/local";
import "./globals.css";
import { Toaster } from "@/components/toaster";
import { Providers } from "./provider";

const inter = localFont({ src: "./../fonts/inter.woff2", weight: "100 900" });
export const metadata: Metadata = {
  title: "TỚ BÁN VỚ",
  description: "SSR Engieerning",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const dir = locale === "ar" ? "rtl" : "ltr";
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${inter.className} scroll-smooth bg-white-secondary`}
    >
      <body className="relative flex min-h-screen flex-col">
        <Providers
          dir={dir}
          messages={messages}
          locale={locale}
          environment="dev"
          // enterpriseId={enterpriseId}
          // storeId={storeId}
          // configuredUcpTemplates={configuredUcpTemplates}
        >
          {children}
          <Toaster position={dir === "rtl" ? "bottom-left" : "bottom-right"} />
        </Providers>
      </body>
    </html>
  );
}
