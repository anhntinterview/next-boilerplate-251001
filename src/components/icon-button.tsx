import { cva, VariantProps } from "class-variance-authority";
import { Slot as SlotPrimitive } from "radix-ui";
import { cn } from "@/lib/cn";

export const iconButtonVariants = cva(
  `inline-flex shrink-0 items-center justify-center rounded-full whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white-primary focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50 [&>svg]:size-4`,
  {
    variants: {
      variant: {
        primary: `bg-brand-primary text-on-brand-primary hover:bg-brand-primary-hover`,
        secondary: "bg-neutral text-on-neutral-primary hover:bg-neutral-hover",
        outline:
          "border border-neutral-primary bg-transparent text-on-neutral-primary hover:bg-neutral",
        ghost: "bg-transparent text-on-neutral-primary hover:bg-neutral",
        destructive:
          "border border-destructive-primary bg-transparent text-destructive-primary hover:bg-destructive-soft-hover",
      },
      size: {
        sm: "size-[36px]",
        lg: "size-[44px]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "lg",
    },
  },
);

export interface IconButtonProps
  extends React.ComponentPropsWithoutRef<"button">,
    VariantProps<typeof iconButtonVariants> {
  asChild?: boolean;
}

export function IconButton({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: IconButtonProps) {
  const Comp = asChild ? SlotPrimitive.Slot : "button";
  return (
    <Comp
      className={cn(iconButtonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
