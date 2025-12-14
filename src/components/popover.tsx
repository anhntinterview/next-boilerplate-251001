"use client";

import * as React from "react";
import { Popover as PopoverPrimitive } from "radix-ui";
import { cn } from "@/lib/cn";
import type { ButtonProps } from "./button";
import { Button } from "./button";
import { Separator } from "./separator";

export const Popover = PopoverPrimitive.Root;

export const PopoverTrigger = PopoverPrimitive.Trigger;

export const PopoverClose = PopoverPrimitive.Close;

export function PopoverContent({
  className,
  align = "center",
  sideOffset = 4,
  ...props
}: React.ComponentPropsWithRef<typeof PopoverPrimitive.Content>) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "z-50 w-72 rounded-xl border border-neutral-primary bg-white-primary p-4 text-neutral-primary shadow-md outline-hidden data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
          className,
        )}
        {...props}
      />
    </PopoverPrimitive.Portal>
  );
}

export function PopoverItem({ className, ...props }: ButtonProps) {
  return (
    <Button
      className={cn(
        "my-1 w-full justify-start rounded-lg font-normal hover:bg-white-secondary [&>svg]:me-1",
        className,
      )}
      size="sm"
      variant="ghost"
      {...props}
    />
  );
}

export function PopoverSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return <Separator className={cn("my-2", className)} {...props} />;
}

export function PopoverAction({ className, ...props }: ButtonProps) {
  return (
    <Button
      className={cn("mt-4 mb-1 w-full", className)}
      variant="secondary"
      {...props}
    />
  );
}
