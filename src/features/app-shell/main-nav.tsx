import * as React from "react";
import { cva } from "class-variance-authority";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Button } from "@/components/button";
import { Separator } from "@/components/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/sheet";
import { BodyText } from "@/components/typography";
import { PeopleOutline } from "@/icons/people-outline";
import { PersonAdd } from "@/icons/person-add";
import { Search } from "@/icons/search";
import { TeamDashboard } from "@/icons/team-dashboard";

const navItemVariants = cva(
  "flex items-center gap-2 rounded-md p-3 ring-offset-white-primary focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 focus:outline-hidden",
  {
    variants: {
      disabled: {
        true: "pointer-events-none opacity-50",
      },
      active: {
        true: "border-highlight-primary bg-neutral",
        false: "hover:bg-white-secondary",
      },
    },
  },
);

function useMatch(href: string) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const itemPath = href.split("?")[0];
  // Do the base pathnames match?
  if (itemPath !== pathname) {
    return false;
  }
  const itemSearchParams = new URLSearchParams(href.split("?")[1]);
  // Match on the same `type` URL param
  return searchParams.get("type") === itemSearchParams.get("type");
}

function NavItem(props: {
  href: string;
  icon: React.ElementType;
  label: React.ReactNode;
  disabled?: boolean;
  onClick: () => void;
  prefetch?: boolean;
}) {
  const isActive = useMatch(props.href);
  const Icon = props.icon;

  return (
    <Link
      href={props.href}
      className={navItemVariants({
        disabled: props.disabled,
        active: isActive,
      })}
      tabIndex={props.disabled ? -1 : undefined}
      aria-disabled={props.disabled}
      aria-current={isActive ? "page" : undefined}
      onClick={props.onClick}
      prefetch={props.prefetch}
    >
      <Icon className="size-4 text-neutral-primary" />
      <BodyText size="sm" bold={isActive}>
        {props.label}
      </BodyText>
    </Link>
  );
}

function MainNavSheetContent(props: { onClose: () => void }) {
  const t = useTranslations("MainNav");

  return (
    <div className="flex grow flex-col gap-6 overflow-y-auto">
      <div className="flex flex-col gap-2 p-1">
        <nav className="space-y-2 p-1">
          <NavItem
            href="/"
            icon={TeamDashboard}
            label={t("dashboard")}
            onClick={props.onClose}
          />
          <Separator className="my-2" />
          <NavItem
            href={`/`}
            icon={PeopleOutline}
            label={t("allLeads")}
            onClick={props.onClose}
          />
          <NavItem
            href={`/`}
            icon={PeopleOutline}
            label={t("allEnquiries")}
            onClick={props.onClose}
          />
          <NavItem
            href="/customers"
            icon={PeopleOutline}
            label={t("allCustomers")}
            onClick={props.onClose}
            prefetch={true}
          />
          <NavItem
            href={`/`}
            icon={PeopleOutline}
            label={t("myLeads")}
            onClick={props.onClose}
          />
          <NavItem
            href={`/`}
            icon={PeopleOutline}
            label={t("myEnquiries")}
            onClick={props.onClose}
          />
          <NavItem
            href="/reports"
            icon={PeopleOutline}
            label={t("reports")}
            onClick={props.onClose}
          />
          <Separator className="my-2" />
          <NavItem
            href="/settings"
            icon={PeopleOutline}
            label={t("settings")}
            disabled
            onClick={props.onClose}
          />
          <NavItem
            href="/support"
            icon={PeopleOutline}
            label={t("support")}
            onClick={props.onClose}
          />
        </nav>
        <div className="space-y-2 p-1">
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            asChild
            onClick={props.onClose}
          >
            <Link href="/search" prefetch={true}>
              <Search />
              {t("findCustomer")}
            </Link>
          </Button>

          <Button
            variant="primary"
            size="lg"
            className="w-full"
            asChild
            onClick={props.onClose}
          >
            <Link href="/customers/create">
              <PersonAdd />
              {t("newCustomer")}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

export function MainNav(props: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const t = useTranslations("MainNav");

  return (
    <Sheet open={props.open} onOpenChange={props.onOpenChange}>
      <SheetContent
        className="overflow-hidden"
        side="left"
        closeIconLabel={t("close")}
      >
        <SheetHeader>
          <SheetTitle>{t("menu")}</SheetTitle>
        </SheetHeader>

        <React.Suspense>
          <MainNavSheetContent onClose={() => props.onOpenChange(false)} />
        </React.Suspense>
      </SheetContent>
    </Sheet>
  );
}
