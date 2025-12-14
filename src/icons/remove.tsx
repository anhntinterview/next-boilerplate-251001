import type { SVGProps } from "react";

export function Remove(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path d="m19 11v2h-14v-2z" fill="currentColor" />
    </svg>
  );
}
