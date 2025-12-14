import { cva, VariantProps } from "class-variance-authority";
import { Slot as SlotPrimitive } from "radix-ui";
import { cn } from "@/lib/cn";

export const headingVariants = cva(
  "text-neutral-primary capitalize not-italic",
  {
    variants: {
      level: {
        1: "text-3xl/10 font-semibold tracking-normal lg:text-4xl/[48px] 2xl:text-5xl/[56px]",
        2: "text-2xl/8 font-normal tracking-wide lg:text-3xl/10 2xl:text-4xl/10",
        3: "text-xl/8 font-normal tracking-normal lg:text-2xl/10 2xl:text-3xl/10",
        4: "text-lg/6 font-semibold tracking-normal lg:text-xl/6 2xl:text-2xl/8",
        5: "text-base/6 font-semibold tracking-normal lg:text-lg/6 2xl:text-xl/6",
      },
      gutterBottom: {
        true: "pb-4",
      },
    },
  },
);

type HeadingVariants = VariantProps<typeof headingVariants>;

interface HeadingProps
  extends React.ComponentPropsWithoutRef<"h1">,
    Omit<HeadingVariants, "level">,
    Required<Pick<HeadingVariants, "level">> {
  asChild?: boolean;
}

export function Heading({
  level,
  asChild,
  gutterBottom,
  className,
  ...props
}: HeadingProps) {
  const Comp = asChild
    ? SlotPrimitive.Slot
    : ["h1", "h2", "h3", "h4", "h5"][(level || 1) - 1]!;

  return (
    <Comp
      className={cn(headingVariants({ level, gutterBottom }), className)}
      {...props}
    />
  );
}

export const bodyTextVariants = cva(
  `tracking-normal text-neutral-secondary not-italic`,
  {
    variants: {
      size: {
        xs: "text-xs",
        sm: "text-sm",
        lg: "text-base",
      },
      bold: {
        true: "font-medium",
        false: "font-normal",
      },
      gutterBottom: {
        true: "pb-4",
      },
    },
  },
);

interface BodyTextProps
  extends React.ComponentPropsWithRef<"p">,
    VariantProps<typeof bodyTextVariants> {
  asChild?: boolean;
}

export function BodyText({
  size = "lg",
  bold,
  gutterBottom,
  asChild,
  className,
  ...props
}: BodyTextProps) {
  const Comp = asChild ? SlotPrimitive.Slot : "p";

  return (
    <Comp
      className={cn(bodyTextVariants({ size, bold, gutterBottom }), className)}
      {...props}
    />
  );
}

export const captionVariants = cva(
  "text-xs font-normal tracking-normal text-neutral-secondary not-italic",
  {
    variants: {
      gutterBottom: {
        true: "pb-4",
      },
    },
  },
);

interface CaptionProps
  extends React.ComponentPropsWithoutRef<"div">,
    VariantProps<typeof captionVariants> {
  asChild?: boolean;
}

export function Caption({
  asChild,
  gutterBottom,
  className,
  ...props
}: CaptionProps) {
  const Comp = asChild ? SlotPrimitive.Slot : "div";

  return (
    <Comp
      className={cn(captionVariants({ gutterBottom }), className)}
      {...props}
    />
  );
}
