import type { SVGProps } from "react";

export function FileExport(props: SVGProps<SVGSVGElement>) {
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
      <path
        d="M5.05 22.375L3.65 20.95L6.6 18H4.35V16H10V21.65H8V19.425L5.05 22.375ZM12 22V20H18V9H13V4H6V14H4V4C4 3.45 4.19583 2.97917 4.5875 2.5875C4.97917 2.19583 5.45 2 6 2H14L20 8V20C20 20.55 19.8042 21.0208 19.4125 21.4125C19.0208 21.8042 18.55 22 18 22H12Z"
        fill="currentColor"
      />
    </svg>
  );
}
