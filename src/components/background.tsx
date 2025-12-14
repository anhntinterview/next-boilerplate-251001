import { cn } from "@/lib/cn";

export function Background({
  className,
  ...props
}: React.ComponentPropsWithRef<"div">) {
  return (
    <div
      className={
        (cn(`bg-linear-to-br from-(--carbon-default) to-(--slate-default)`),
        className)
      }
      {...props}
    />
  );
}
