"use client";

import * as React from "react";
import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";
import {
  Direction as DirectionPrimitive,
  Dialog as SheetPrimitive,
  Slot as SlotPrimitive,
} from "radix-ui";
import { Close } from "@/icons/close";
import { cn } from "@/lib/cn";
import { headingVariants } from "./typography";

export const Sheet = SheetPrimitive.Root;

export const SheetTrigger = SheetPrimitive.Trigger;

export const SheetClose = SheetPrimitive.Close;

export const SheetPortal = SheetPrimitive.Portal;

export function SheetOverlay({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof SheetPrimitive.Overlay>) {
  return (
    <SheetPrimitive.Overlay
      className={cn(
        "fixed inset-0 z-50 bg-black/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0",
        className,
      )}
      {...props}
    />
  );
}

const sheetVariants = cva(
  "fixed z-50 gap-4 border-neutral-primary bg-white-primary p-4 shadow-lg transition ease-in-out data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:animate-in data-[state=open]:duration-500 md:p-6",
  {
    variants: {
      side: {
        top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
        bottom:
          "inset-x-0 bottom-0 flex max-h-screen flex-col rounded-t-xl border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
        left: "inset-y-0 left-0 flex size-full w-full flex-col gap-6 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm lg:rounded-r-xl",
        right:
          "inset-y-0 right-0 flex size-full w-full flex-col gap-6 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm lg:rounded-l-xl",
      },
    },
    defaultVariants: {
      side: "right",
    },
  },
);

type Side = NonNullable<VariantProps<typeof sheetVariants>["side"]>;

const sides: Record<
  ReturnType<typeof DirectionPrimitive.useDirection>,
  Record<Side, Side>
> = {
  ltr: { left: "left", right: "right", top: "top", bottom: "bottom" },
  rtl: { left: "right", right: "left", top: "top", bottom: "bottom" },
};

interface SheetContentProps
  extends React.ComponentPropsWithRef<typeof SheetPrimitive.Content>,
    VariantProps<typeof sheetVariants> {
  closeIconLabel: string;
}

export function SheetContent({
  side = "right",
  closeIconLabel,
  className,
  children,
  ...props
}: SheetContentProps) {
  const dir = DirectionPrimitive.useDirection();

  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content
        className={cn(
          sheetVariants({ side: sides[dir][side || "right"] }),
          className,
        )}
        aria-describedby={undefined}
        {...props}
      >
        {children}
        <SheetPrimitive.Close className="absolute end-5 top-5 rounded-full opacity-70 ring-offset-white-primary transition-opacity hover:opacity-100 focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none data-[state=open]:bg-white-secondary md:end-7 md:top-7">
          <Close className="size-4 text-neutral-secondary" />
          <span className="sr-only">{closeIconLabel}</span>
        </SheetPrimitive.Close>
      </SheetPrimitive.Content>
    </SheetPortal>
  );
}

export const SheetHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("flex flex-col space-y-2 text-start", className)}
    {...props}
  />
);
SheetHeader.displayName = "SheetHeader";

export const SheetFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      className,
    )}
    {...props}
  />
);
SheetFooter.displayName = "SheetFooter";

export function SheetTitle({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      className={cn(headingVariants({ level: 5 }), className)}
      {...props}
    />
  );
}

export function SheetDescription({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      className={cn("text-sm text-neutral-secondary", className)}
      {...props}
    />
  );
}

export function SheetScrollArea({
  asChild,
  className,
  ...props
}: React.ComponentPropsWithRef<"div"> & { asChild?: boolean }) {
  const Comp = asChild ? SlotPrimitive.Slot : "div";

  return (
    <Comp
      className={cn("flex grow flex-col gap-6 overflow-y-auto p-1", className)}
      {...props}
    />
  );
}
