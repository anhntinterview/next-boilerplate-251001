import * as React from "react";
import { useTranslations } from "next-intl";
import { AppBreadcrumbs } from "@/components/app-breadcrumbs";
import { MainHeader } from "@/components/main-header";
import { TeamDashboard } from "@/icons/team-dashboard";

function Layout(props: React.PropsWithChildren<{ name: string }>) {
  const t = useTranslations("Dashboard");

  return (
    <>
      <AppBreadcrumbs />

      <MainHeader
        className="dark"
        icon={<TeamDashboard className="size-6 text-neutral-primary" />}
        title={t("dashboard")}
        body={
          props.name
            ? t.rich("greetingName", {
                name: props.name,
                b: (chunks: React.ReactNode) => (
                  <span className="font-bold">{chunks}</span>
                ),
              })
            : t("greeting")
        }
      />

      {props.children}
    </>
  );
}

export default function LandingPage() {
  return <h1>Hello World1</h1>;
}
