import { useTranslations } from "next-intl";
import Link from "next/link";
import { Background } from "@/components/background";
import { Badge } from "@/components/badge";
import { Separator } from "@/components/separator";
import { BodyText, Caption } from "@/components/typography";
import { AccountCircle } from "@/icons/account-circle";
import { CalendarToday } from "@/icons/calendar-today";
import { Logout } from "@/icons/logout";
import { Notifications } from "@/icons/notifications";
import { cn } from "@/lib/cn";
import { Auth0Avatar } from "./auth0-avatar";
import { LanguagePicker } from "./language-picker";

function ProfileMenuItem(props: {
  href: string;
  icon: React.ElementType;
  label: React.ReactNode;
  disabled?: boolean;
  asAnchor?: boolean;
  countItem?: number;
  onClick?: () => void;
}) {
  const Icon = props.icon;
  const Comp = props.asAnchor ? "a" : Link;

  return (
    <Comp
      href={props.href}
      className={cn(
        "flex items-center justify-between rounded-md p-1.5 hover:bg-white-secondary",
        props.disabled && "pointer-events-none opacity-50",
      )}
      tabIndex={props.disabled ? -1 : undefined}
      aria-disabled={props.disabled}
      onClick={props.onClick}
    >
      <div className="flex items-center gap-2">
        <Icon className="size-4 text-neutral-primary" />
        <BodyText size="sm" className="text-neutral-primary">
          {props.label}
        </BodyText>
      </div>

      {props.countItem != undefined && (
        <BodyText size="sm" className="text-destructive-primary">
          {props.countItem}
        </BodyText>
      )}
    </Comp>
  );
}

type UserProfileProps = {
  name?: string;
  picture?: string;
  email?: string;
  onOpenChange: (open: boolean) => void;
};

function UserProfileContent(props: UserProfileProps) {
  const t = useTranslations("UserProfile");

  return (
    <>
      <Background className="flex flex-col items-center gap-4 px-4 py-8">
        <Auth0Avatar name={props.name} picture={props.picture} />

        <div className="space-y-1">
          {props.name && (
            <BodyText size="lg" className="text-center text-on-image">
              {props.name}
            </BodyText>
          )}
          {props.email && (
            <Caption className="text-center text-on-image">
              {props.email}
            </Caption>
          )}
        </div>
        <Badge variant="filled" severity="secondary">
          Administrator
        </Badge>
      </Background>

      <nav className="flex flex-col gap-2 bg-white-primary p-6">
        <ProfileMenuItem
          href="/"
          disabled
          icon={AccountCircle}
          label={t("profile")}
          onClick={() => props.onOpenChange(false)}
        />
        <ProfileMenuItem
          href="/diary"
          icon={CalendarToday}
          label={t("diary")}
          onClick={() => props.onOpenChange(false)}
        />

        <ProfileMenuItem
          href="/notifications"
          icon={Notifications}
          label={t("notifications")}
          onClick={() => props.onOpenChange(false)}
          countItem={0}
        />

        {/* Logout needs to render as a normal <a> element */}
        <ProfileMenuItem
          href="/auth/logout"
          icon={Logout}
          label={t("logout")}
          asAnchor
        />
      </nav>

      <Separator />

      <div className="flex flex-col gap-6 bg-white-primary p-6">
        <LanguagePicker
          isPending={false}
          isError={false}
          languages={["en", "vi"]}
        />
      </div>
    </>
  );
}
