import type { SVGProps } from "react";

export function ExternalLink(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M10.6669 10.6667H1.33358V1.33333H6.00024V0H1.33358C0.593578 0 0.000244141 0.6 0.000244141 1.33333V10.6667C0.000244141 11.4 0.593578 12 1.33358 12H10.6669C11.4002 12 12.0002 11.4 12.0002 10.6667V6H10.6669V10.6667ZM7.33358 0V1.33333H9.72691L3.17358 7.88667L4.11358 8.82667L10.6669 2.27333V4.66667H12.0002V0H7.33358Z"
        fill="currentColor"
      />
    </svg>
  );
}
