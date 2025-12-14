import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

export function TextLink({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof Link>) {
  return (
    <Link
      className={cn(
        "text-link hover:text-link-hover hover:underline hover:underline-offset-2",
        className,
      )}
      {...props}
    />
  );
}
