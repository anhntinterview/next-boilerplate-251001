import type { SVGProps } from "react";

export function CheckFilled(props: SVGProps<SVGSVGElement>) {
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
        d="M24 0H0V24H24V0ZM4.11739 11.4671L8.57795 15.8759L19.8606 4.04164L22.2221 6.25154L8.57795 20.0416L2.22207 13.6178L4.11739 11.4671Z"
        fill="currentColor"
      />
    </svg>
  );
}
