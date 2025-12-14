import { useTranslations } from "next-intl";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./breadcrumb";
import { Separator } from "./separator";

export function AppBreadcrumbs(props: { page?: React.ReactNode }) {
  const t = useTranslations("Breadcrumbs");

  return (
    <Breadcrumb className="dark">
      <BreadcrumbList className="flex flex-nowrap">
        {props.page ? (
          <>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">{t("home")}</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem className="min-w-0">
              <BreadcrumbPage className="truncate">{props.page}</BreadcrumbPage>
            </BreadcrumbItem>
          </>
        ) : (
          <BreadcrumbItem>
            <BreadcrumbPage>{t("home")}</BreadcrumbPage>
          </BreadcrumbItem>
        )}
      </BreadcrumbList>
      <Separator className="absolute inset-x-0" />
    </Breadcrumb>
  );
}
