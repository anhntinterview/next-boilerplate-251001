import type * as React from "react";
import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";
import { Slot as SlotPrimitive } from "radix-ui";
import { cn } from "@/lib/cn";

const badgeVariants = cva(
  "inline-flex min-h-6 items-center gap-0.5 rounded-xl px-2.5 py-0.5 text-xs/3 font-normal transition-colors focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 focus:outline-hidden [&>svg]:size-3 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        outline: "border",
        filled: "",
      },
      severity: {
        default: "",
        secondary: "",
        destructive: "",
        warning: "",
        success: "",
        white: "",
      },
    },
    compoundVariants: [
      {
        variant: "outline",
        severity: "default",
        className:
          "border-highlight-primary bg-transparent text-neutral-primary",
      },
      {
        variant: "outline",
        severity: "secondary",
        className: "border-neutral-primary bg-transparent text-neutral-primary",
      },

      {
        variant: "outline",
        severity: "success",
        className: "border-success-primary bg-transparent text-success-primary",
      },
      {
        variant: "outline",
        severity: "warning",
        className: "border-warning-primary bg-transparent text-warning-primary",
      },

      {
        variant: "outline",
        severity: "destructive",
        className:
          "border-destructive-primary bg-transparent text-destructive-primary",
      },
      {
        variant: "outline",
        severity: "white",
        className: "border-white-primary bg-transparent text-on-brand-primary",
      },
      {
        variant: "filled",
        severity: "default",
        className: "bg-brand-primary text-on-brand-primary",
      },
      {
        variant: "filled",
        severity: "secondary",
        className: "bg-neutral text-on-neutral-primary",
      },
      {
        variant: "filled",
        severity: "success",
        className: "bg-success-primary text-on-success-primary",
      },
      {
        variant: "filled",
        severity: "warning",
        className: "bg-warning-primary text-on-warning-primary",
      },
      {
        variant: "filled",
        severity: "destructive",
        className: "bg-destructive-primary text-on-destructive-primary",
      },
      /*
       * @note The white severity level is defined in the Figma design system,
       *       but currently lacks specific styling for dark mode.
       *       Consult the design team for clarification if dark mode support is required.
       */
      {
        variant: "filled",
        severity: "white",
        className: "bg-white-primary text-neutral-primary",
      },
    ],
    defaultVariants: {
      variant: "filled",
      severity: "default",
    },
  },
);

export interface BadgeProps
  extends React.ComponentPropsWithoutRef<"div">,
    VariantProps<typeof badgeVariants> {
  asChild?: boolean;
}

export function Badge({
  asChild,
  className,
  variant,
  severity,
  ...props
}: BadgeProps) {
  const Comp = asChild ? SlotPrimitive.Slot : "div";
  return (
    <Comp
      className={cn(badgeVariants({ variant, severity }), className)}
      {...props}
    />
  );
}
