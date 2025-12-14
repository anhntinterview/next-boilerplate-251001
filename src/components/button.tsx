import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot as SlotPrimitive } from "radix-ui";
import { cn } from "@/lib/cn";

export const buttonVariants = cva(
  `inline-flex items-center justify-center rounded-full whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white-primary focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0`,
  {
    variants: {
      variant: {
        primary: `bg-brand-primary text-on-brand-primary hover:bg-brand-primary-hover`,
        secondary: `bg-neutral text-on-neutral-primary hover:bg-neutral-hover`,
        outline: `border border-neutral-primary bg-transparent text-on-neutral-primary hover:bg-neutral`,
        ghost: `bg-transparent text-on-neutral-primary hover:bg-neutral`,
        destructive: `border border-destructive-primary bg-transparent text-destructive-primary hover:bg-destructive-soft-hover`,
        white: `border border-on-image bg-transparent text-on-image hover:bg-black/50 focus-visible:ring-offset-(--carbon-default)`,
      },
      size: {
        sm: `min-h-[36px] min-w-[36px] gap-2 px-3 py-[6px] text-sm leading-normal font-medium tracking-normal`,
        lg: `min-h-[44px] min-w-[44px] gap-2 px-4 py-[10px] text-base font-medium tracking-normal`,
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "lg",
    },
  },
);

export interface ButtonProps
  extends React.ComponentPropsWithRef<"button">,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? SlotPrimitive.Slot : "button";
  return (
    <Comp
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
