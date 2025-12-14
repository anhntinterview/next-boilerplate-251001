import { useTranslations } from "next-intl";
// import { useRouter } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/select";
import { Skeleton } from "@/components/skeleton";
import { SupportedLocale } from "@/i18n/locales";
import { useLocale } from "@/i18n/use-locale";

export function LanguagePicker(props: {
  isPending: boolean;
  isError: boolean;
  languages?: Array<SupportedLocale>;
}) {
  const t = useTranslations("UserProfile");
  const locacle = useLocale();
  //   const router = useRouter();

  if (props.isPending) {
    return <Skeleton className="h-10" />;
  }

  if (props.isError) {
    return null;
  }

  const translationLanguage: Record<SupportedLocale, string> = {
    en: t("en"),
    "en-GB": t("enGB"),
    "en-US": t("enUS"),
    "fr-CA": t("frCA"),
    ar: t("ar"),
    pl: t("pl"),
    vi: t("vi"),
  };

  return (
    <Select
      value={locacle.code}
      // onValueChange={async (value?: SupportedLocale) => {
      //     await saveLocaleAsCookie(value);
      //     router.refresh();
      // }}
    >
      <SelectTrigger>
        <SelectValue placeholder={t("languages")} />
      </SelectTrigger>
      <SelectContent>
        {props.languages &&
          props.languages.map((item: SupportedLocale) => (
            <SelectItem value={item} key={item}>
              {translationLanguage[item]}
            </SelectItem>
          ))}
      </SelectContent>
    </Select>
  );
}
