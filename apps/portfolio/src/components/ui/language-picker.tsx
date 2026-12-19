import { Button } from "@components/ui/button.tsx";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@components/ui/dropdown-menu.tsx";
import { type LanguageProp, type Localized, languageChoiceStorageKey, languages, locales } from "@i18n/ui.ts";
import { getTranslations } from "@i18n/utils.ts";

export interface LanguagePickerProps extends LanguageProp {
  /** the current page's path in every language */
  paths: Localized;
}

function rememberChoice() {
  sessionStorage.setItem(languageChoiceStorageKey, "true");
}

export function LanguagePicker({ lang, paths }: LanguagePickerProps) {
  const t = getTranslations(lang);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button className="hover:cursor-pointer" size="icon" variant="outline">
          <i className="ph ph-translate" />
          <span className="sr-only">{t("language.select")}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-3xs dark:bg-gray-800">
        {locales.map((l) => (
          <DropdownMenuItem asChild className="hover:cursor-pointer hover:dark:bg-gray-700" key={l}>
            {/* data-no-swup: the header and footer live outside swup's container and must re-render in the new language */}
            <a
              aria-current={l === lang ? "true" : undefined}
              data-no-swup
              href={paths[l]}
              hrefLang={l}
              lang={l}
              onClick={rememberChoice}
            >
              <span className="w-6 font-semibold uppercase">{l}</span>
              {languages[l]}
              {l === lang && <i className="ph ph-check ml-auto" />}
            </a>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
