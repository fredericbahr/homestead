import { cn } from "@lib/utils.ts";
import { CaretRightIcon, DotsThreeIcon } from "@phosphor-icons/react";
import { Slot } from "radix-ui";
import type * as React from "react";

/** The trail needs a label in the language of the page. */
function Breadcrumb({ className, ...props }: React.ComponentProps<"nav"> & { "aria-label": string }) {
  return <nav className={cn(className)} data-slot="breadcrumb" {...props} />;
}

function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      className={cn("wrap-break-word flex flex-wrap items-center gap-1.5 text-muted-foreground text-sm", className)}
      data-slot="breadcrumb-list"
      {...props}
    />
  );
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li className={cn("inline-flex items-center gap-1", className)} data-slot="breadcrumb-item" {...props} />;
}

function BreadcrumbLink({
  asChild,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean;
}) {
  const Comp = asChild ? Slot.Root : "a";

  return (
    <Comp
      className={cn(
        "rounded-sm py-1 text-primary underline underline-offset-4 outline-none transition-colors hover:no-underline focus-visible:ring-2 focus-visible:ring-primary",
        className
      )}
      data-slot="breadcrumb-link"
      {...props}
    />
  );
}

function BreadcrumbPage({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-current="page"
      className={cn("font-normal text-foreground", className)}
      data-slot="breadcrumb-page"
      {...props}
    />
  );
}

/** Goes inside a BreadcrumbItem, so the list only contains real items. */
function BreadcrumbSeparator({ children, className, ...props }: React.ComponentProps<"span">) {
  return (
    <span aria-hidden="true" className={cn("[&>svg]:size-3.5", className)} data-slot="breadcrumb-separator" {...props}>
      {children ?? <CaretRightIcon />}
    </span>
  );
}

function BreadcrumbEllipsis({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      className={cn("flex size-5 items-center justify-center [&>svg]:size-4", className)}
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      {...props}
    >
      <DotsThreeIcon />
      <span className="sr-only">More</span>
    </span>
  );
}

export {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
};
