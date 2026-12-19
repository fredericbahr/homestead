import type { LanguageProp } from "@i18n/ui.ts";
import { getTranslatedPath, getTranslations, translate } from "@i18n/utils.ts";
import { type Project, projects } from "@lib/projects.ts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs.tsx";
import { ProjectTile } from "./project-tile.tsx";

interface ProjectTabsProps extends LanguageProp {}

export const ProjectTabs = ({ lang }: ProjectTabsProps) => {
  const t = getTranslations(lang);
  const translatePath = getTranslatedPath(lang);

  return (
    <Tabs className="w-full [counter-reset:projects]" defaultValue="selection">
      <TabsList className="mx-auto w-100 max-w-full" variant="line">
        <TabsTrigger asChild className="min-w-0" value="selection2">
          <span />
        </TabsTrigger>
        <TabsTrigger value="selection">{t("projects.tab").toUpperCase()}</TabsTrigger>
        <TabsTrigger asChild className="min-w-0" value="selection3">
          <span />
        </TabsTrigger>
        <TabsTrigger asChild className="min-w-0" value="selection4">
          <span />
        </TabsTrigger>
      </TabsList>
      <TabsContent className="mt-8" value="selection">
        <div className="grid grid-cols-1 grid-rows-6 md:grid-cols-4 lg:grid-rows-2">
          {projects.map((project: Project | null, index: number) => (
            <div className="[counter-increment:projects]" key={project?.url ?? `placeholder-${index}`}>
              {project ? (
                <ProjectTile
                  backgroundType={project.backgroundType}
                  lang={lang}
                  links={project.links}
                  title={translate(project.title, lang)}
                  url={translatePath(project.url)}
                />
              ) : (
                <div className="project-tile-placeholder hidden lg:block" />
              )}
            </div>
          ))}
        </div>
      </TabsContent>
    </Tabs>
  );
};
