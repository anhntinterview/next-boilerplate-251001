import type { SVGProps } from "react";

export function RegistrationPlate(props: SVGProps<SVGSVGElement>) {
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
        d="M20 3.99988H4C2.8954 3.99988 2 4.89528 2 5.99988V17.9999C2 19.1045 2.8954 19.9999 4 19.9999H20C21.1046 19.9999 22 19.1045 22 17.9999V5.99988C22 4.89528 21.1046 3.99988 20 3.99988ZM20 17.9999H9V5.99988H20V17.9999Z"
        fill="currentColor"
      />
    </svg>
  );
}
