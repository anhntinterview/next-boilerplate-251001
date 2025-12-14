import * as React from "react";
import Link from "next/link";
import { Slot as SlotPrimitive } from "radix-ui";
import { ChevronRight } from "@/icons/chevron-right";
import { MoreHoriz } from "@/icons/more-horiz";
import { cn } from "@/lib/cn";

export function Breadcrumb({
  ...props
}: React.ComponentPropsWithRef<"nav"> & {
  separator?: React.ReactNode;
}) {
  return <nav aria-label="breadcrumb" {...props} />;
}

export function BreadcrumbList({
  className,
  ...props
}: React.ComponentPropsWithRef<"ol">) {
  return (
    <ol
      className={cn(
        "inline-flex flex-wrap items-center gap-1.5 py-2 text-sm break-words text-neutral-secondary sm:gap-2.5",
        className,
      )}
      {...props}
    />
  );
}

export function BreadcrumbItem({
  className,
  ...props
}: React.ComponentPropsWithRef<"li">) {
  return (
    <li
      className={cn("inline-flex items-center gap-1.5", className)}
      {...props}
    />
  );
}

export function BreadcrumbLink({
  asChild,
  className,
  ...props
}: React.ComponentPropsWithRef<typeof Link> & {
  asChild?: boolean;
}) {
  const Comp = asChild ? SlotPrimitive.Slot : Link;

  return (
    <Comp
      className={cn("transition-colors hover:text-neutral-primary", className)}
      {...props}
    />
  );
}

export function BreadcrumbPage({
  className,
  ...props
}: React.ComponentPropsWithRef<"span">) {
  return (
    <span
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn("font-normal text-neutral-primary", className)}
      {...props}
    />
  );
}

export const BreadcrumbSeparator = ({
  children,
  className,
  ...props
}: React.ComponentProps<"li">) => (
  <li
    role="presentation"
    aria-hidden="true"
    className={cn("[&>svg]:size-3.5", className)}
    {...props}
  >
    {children ?? <ChevronRight className="size-4 text-neutral-primary" />}
  </li>
);

export const BreadcrumbEllipsis = ({
  className,
  label,
  ...props
}: React.ComponentProps<"span"> & { label: string }) => (
  <span
    role="presentation"
    aria-hidden="true"
    className={cn("flex items-center justify-center", className)}
    {...props}
  >
    <MoreHoriz className="size-4 text-neutral-primary" />
    <span className="sr-only">{label}</span>
  </span>
);
