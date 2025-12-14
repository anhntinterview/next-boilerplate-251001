import { Slot as SlotPrimitive } from "radix-ui";
import { cn } from "@/lib/cn";

export function Skeleton({
  asChild,
  className,
  ...props
}: { asChild?: boolean } & React.ComponentPropsWithoutRef<"span">) {
  const Comp = asChild ? SlotPrimitive.Slot : "span";

  return (
    <Comp
      className={cn("block animate-pulse rounded-md bg-neutral", className)}
      {...props}
    />
  );
}
