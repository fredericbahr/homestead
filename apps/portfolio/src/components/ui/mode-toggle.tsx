import { Button } from "@components/ui/button.tsx";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@components/ui/dropdown-menu.tsx";
import type { LanguageProp } from "@i18n/ui.ts";
import { getTranslations } from "@i18n/utils.ts";
import { useEffect, useState } from "react";

export type Theme = "light" | "dark" | "system";

export interface ModeToggleProps extends LanguageProp {}

export function ModeToggle({ lang }: ModeToggleProps) {
  const t = getTranslations(lang);
  const [theme, setThemeState] = useState<"light" | "dark" | "system">("light");

  useEffect(() => {
    const isDarkMode: boolean = document.documentElement.classList.contains("dark");
    setThemeState(isDarkMode ? "dark" : "light");
  }, []);

  useEffect(() => {
    const prefersDark: boolean = window.matchMedia("(prefers-color-scheme: dark)").matches;

    const isDark: boolean = theme === "dark" || (theme === "system" && prefersDark);

    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button className="hover:cursor-pointer" size="icon" variant="outline">
          <i className="ph ph-sun rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <i className="ph ph-moon absolute rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">{t("theme.select")}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-3xs dark:bg-gray-800">
        <DropdownMenuCheckboxItem
          checked={theme === "light"}
          className="hover:cursor-pointer hover:dark:bg-gray-700"
          onClick={() => setThemeState("light")}
        >
          <i className="ph ph-sun" />
          {t("theme.light")}
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={theme === "dark"}
          className="hover:cursor-pointer hover:dark:bg-gray-700"
          onClick={() => setThemeState("dark")}
        >
          <i className="ph ph-moon" />
          {t("theme.dark")}
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem
          checked={theme === "system"}
          className="hover:cursor-pointer hover:dark:bg-gray-700"
          onClick={() => setThemeState("system")}
        >
          <i className="ph ph-laptop" />
          {t("theme.system")}
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
