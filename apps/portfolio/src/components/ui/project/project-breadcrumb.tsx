import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@components/ui/breadcrumb.tsx";
import type { LanguageProp } from "@i18n/ui.ts";
import { getTranslatedPath, getTranslations } from "@i18n/utils.ts";

export interface ProjectBreadcrumbProps extends LanguageProp {
  projectTitle: string;
}

export function ProjectBreadcrumb({ projectTitle, lang }: ProjectBreadcrumbProps) {
  const t = getTranslations(lang);
  const translatePath = getTranslatedPath(lang);

  return (
    <Breadcrumb aria-label={t("projects.breadcrumb.label")}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href={translatePath("/#projects")}>{t("projects.breadcrumb.home")}</BreadcrumbLink>
          <BreadcrumbSeparator />
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>{projectTitle}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
