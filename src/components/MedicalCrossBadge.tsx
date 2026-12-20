import React from "react";

interface MedicalCrossBadgeProps {
  size?: "sm" | "md" | "lg";
}

export function MedicalCrossBadge({ size = "md" }: MedicalCrossBadgeProps) {
  const boxClasses =
    size === "sm"
      ? "h-8 w-8 rounded-lg"
      : size === "lg"
        ? "h-12 w-12 rounded-2xl"
        : "h-10 w-10 rounded-xl";

  const crossSize =
    size === "sm" ? "h-4 w-4" : size === "lg" ? "h-6 w-6" : "h-5 w-5";

  return (
    <div
      className={`${boxClasses} relative flex shrink-0 items-center justify-center bg-[#0F766E] shadow-sm ring-1 ring-teal-950/10`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        className={`${crossSize} text-white`}
        fill="none"
      >
        <path
          d="M9.5 3.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6h6a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-6v6a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-6h-6a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h6v-6Z"
          fill="#ffffff"
        />
        <circle cx="12" cy="12" r="2.1" fill="#DC2626" />
      </svg>
    </div>
  );
}
