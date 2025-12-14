"use client";

import * as React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NextIntlClientProvider, type AbstractIntlMessages } from "next-intl";
import { Direction } from "radix-ui";
import { TooltipProvider } from "@/components/tooltip";

export function Providers(
  props: React.PropsWithChildren<{
    dir: "rtl" | "ltr";
    messages: AbstractIntlMessages;
    locale: string;
    // token: string;
    environment: "dev" | "stage" | "prod";
    // enterpriseId: string;
    // storeId: string;
    // configuredUcpTemplates: { [key: string]: string };
  }>,
) {
  const [queryClient] = React.useState(
    new QueryClient({ defaultOptions: { queries: { retry: false } } }),
  );

  return (
    <NextIntlClientProvider
      locale={props.locale}
      messages={props.messages}
      timeZone={Intl.DateTimeFormat().resolvedOptions().timeZone}
      now={new Date()}
    >
      <QueryClientProvider client={queryClient}>
        <Direction.DirectionProvider dir={props.dir}>
          <TooltipProvider>{props.children}</TooltipProvider>
        </Direction.DirectionProvider>
      </QueryClientProvider>
    </NextIntlClientProvider>
  );
}
