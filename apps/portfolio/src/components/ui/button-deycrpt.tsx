import { cn } from "@lib/utils.ts";
import { useEffect } from "react";
import { useDencrypt } from "use-dencrypt-effect";

interface DencryptButtonProps {
  className?: string;
  label: string;
  onClick?: () => void;
}

export const DencryptButton = ({ label, className, onClick }: DencryptButtonProps) => {
  const [dencryptText, dencrypt] = useDencrypt(label);

  useEffect(() => {
    dencrypt(label);
  }, [label, dencrypt]);

  return (
    <button
      className={cn(
        // Base Styles
        "group relative overflow-hidden px-6 py-2 font-medium text-lg transition-colors duration-300 md:px-8 md:py-3",
        "bg-primary text-primary-foreground hover:cursor-pointer hover:text-white hover:dark:text-black",

        // BEFORE Element: Bottom-Left Corner
        "before:absolute before:-bottom-2.5 before:-left-2.5 before:z-30 before:content-['']",
        "before:h-5 before:w-5 before:rotate-45 before:bg-background",

        // AFTER Element: Top-Right Corner
        "after:absolute after:-top-2.5 after:-right-2.5 after:z-30 after:content-['']",
        "after:h-5 after:w-5 after:rotate-45 after:bg-background",

        className
      )}
      onClick={onClick}
      onMouseEnter={() => dencrypt(label)}
      onMouseLeave={() => dencrypt(label)}
      type="button"
    >
      <span className="relative z-20">{dencryptText}</span>

      {/* The Slide-in Background Effect */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -left-full z-10 h-full w-full bg-zinc-800 text-white transition-all duration-300 group-hover:left-0 dark:bg-white"
      />
    </button>
  );
};
