import type { SVGProps } from "react";

export function BatteryFull(props: SVGProps<SVGSVGElement>) {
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
        d="M16 20H8V6H16M16.7 4H15V2H9V4H7.3C6.6 4 6 4.6 6 5.3V20.6C6 21.4 6.6 22 7.3 22H16.6C17.3 22 17.9 21.4 17.9 20.7V5.3C18 4.6 17.4 4 16.7 4ZM15 16H9V19H15V16ZM15 7H9V10H15V7ZM15 11.5H9V14.5H15V11.5Z"
        fill="currentColor"
      />
    </svg>
  );
}
