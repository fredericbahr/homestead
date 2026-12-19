import type { LanguageProp } from "@i18n/ui.ts";
import { cn } from "@lib/utils.ts";
import { formatDateRange } from "./format-date-range.ts";

interface DateRangeFormatShortProps extends LanguageProp {
  className?: string;
  endDate: string;
  startDate: string;
}

export const DateRangeFormatShort = ({ startDate, endDate, lang, className }: DateRangeFormatShortProps) => (
  <span className={cn("text-balance font-normal text-xs md:text-lg", className)}>
    {formatDateRange(startDate, endDate, "MMM yy", lang)}
  </span>
);
