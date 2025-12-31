"use client";

import * as React from "react";
import { faker } from "@faker-js/faker";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { Badge } from "@/components/badge";
import { IconButton } from "@/components/icon-button";
import { Popover, PopoverTrigger } from "@/components/popover";
import { Separator } from "@/components/separator";
import { BodyText, Caption } from "@/components/typography";
import { Apps } from "@/icons/apps";
import { Menu } from "@/icons/menu";
import { Auth0Avatar } from "./auth0-avatar";
import { MainNav } from "./main-nav";

const sampleUser = {
  name: faker.person.fullName(),
  picture: faker.image.avatar(),
};

function UserAvatarButton() {
  const t = useTranslations("AppHeader");
  const [open, setOpen] = React.useState(false);
  return (
    <Popover open={open} onOpenChange={() => setOpen(!open)}>
      <PopoverTrigger asChild>
        <IconButton variant="ghost" aria-label={t("profile")}>
          <Auth0Avatar name={sampleUser.name} picture={sampleUser.picture} />
        </IconButton>
      </PopoverTrigger>
    </Popover>
  );
}

export function AppHeader() {
  const t = useTranslations("AppHeader");
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <header className="sticky top-0 z-10 w-full p-5 shadow-sm xl:px-20">
        <div className="m-auto flex max-w-[1600px] items-center gap-4">
          <IconButton
            variant="outline"
            aria-label={t("menu")}
            onClick={() => setOpen(true)}
          >
            <Menu />
          </IconButton>

          <section className="flex min-w-0">
            <BodyText size="lg" bold className="truncate" asChild>
              <Link href="/">{t("title")}</Link>
            </BodyText>

            <Separator
              orientation="vertical"
              className="mx-5 h-3 self-center"
            />

            <span className="flex items-center gap-1">
              <Caption className="hidden md:block">{t("poweredBy")}</Caption>
              <Separator orientation="vertical" className="mx-1" />
              <Badge variant="filled" severity="default">
                SSR Engineering
              </Badge>
            </span>
          </section>

          <section className="flex gap-2">
            <IconButton variant="ghost" aria-label={t("apps")}>
              <Apps />
            </IconButton>

            <UserAvatarButton />
          </section>
        </div>

        <MainNav open={open} onOpenChange={() => setOpen(false)} />
      </header>
    </>
  );
}
