import type { SVGProps } from "react";

export function TBVArrowCircleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={64}
      height={64}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <clipPath id="circleClip">
          <circle cx="32" cy="32" r="30" />
        </clipPath>
      </defs>

      {/* Background circle */}
      <circle cx="32" cy="32" r="30" fill="#d88a97" />

      {/* Arrow clipped to circle */}
      <g clipPath="url(#circleClip)">
        {/* Arrow shaft */}
        <line
          x1="0"
          y1="32"
          x2="40"
          y2="32"
          stroke="#ffffff"
          strokeWidth={4}
          strokeLinecap="round"
        />

        {/* Arrow head */}
        <polyline
          points="32,24 40,32 32,40"
          fill="none"
          stroke="#ffffff"
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

export default TBVArrowCircleIcon;
