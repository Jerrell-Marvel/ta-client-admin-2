import { SVGProps } from "react";

export const SearchIcon = (props: JSX.IntrinsicAttributes & SVGProps<SVGSVGElement>) => {
  return (
    <svg
      fill="none"
      height="24"
      viewBox="0 0 24 24"
      width="24"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <line
        stroke="white"
        strokeLinecap="round"
        strokeWidth="2"
        x1="12"
        x2="12"
        y1="5"
        y2="19"
      />
      <line
        stroke="white"
        strokeLinecap="round"
        strokeWidth="2"
        x1="5"
        x2="19"
        y1="12"
        y2="12"
      />
    </svg>
  );
};
