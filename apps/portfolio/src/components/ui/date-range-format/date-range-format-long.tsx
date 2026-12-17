import type { LanguageProp } from "@i18n/ui.ts";
import { cn } from "@lib/utils.ts";
import { formatDateRange } from "./format-date-range.ts";

interface DateRangeFormatLongProps extends LanguageProp {
  className?: string;
  endDate: string;
  startDate: string;
}

export const DateRangeFormatLong = ({ startDate, endDate, lang, className }: DateRangeFormatLongProps) => (
  <span className={cn("text-balance font-normal text-sm md:text-lg", className)}>
    {formatDateRange(startDate, endDate, "MMM yyyy", lang)}
  </span>
);
