import { useTranslations } from "next-intl";
import { Separator } from "@/components/separator";
import { TextLink } from "@/components/text-link";
import { Caption } from "@/components/typography";

export function AppFooter() {
  const t = useTranslations("AppFooter");

  return (
    <footer className="w-full bg-white-primary p-5 shadow-sm xl:px-20">
      <div className="m-auto flex max-w-[1600px] flex-col justify-between gap-4 md:flex-row md:items-center">
        {/* logo */}
        <div className="grow">TỚ BÁN VỚ</div>

        <Caption className="flex flex-wrap items-center gap-4">
          <Separator orientation="vertical" className="h-4" />

          <TextLink
            href="https://ssrengineering.tech"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            {t("privacyPolicy")}
          </TextLink>

          <Separator orientation="vertical" className="hidden h-4 sm:block" />

          <span>
            {t("copyright", { year: new Date().getFullYear().toString() })}
          </span>
        </Caption>
      </div>
    </footer>
  );
}
