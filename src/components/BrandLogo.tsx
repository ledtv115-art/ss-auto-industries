import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
}

export function BrandLogo({ variant = "dark", compact = false }: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Precision geometric gear + SS monogram mark */}
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-navy-900 border border-steel-400/30 shadow-sm overflow-hidden">
        <svg
          viewBox="0 0 40 40"
          className="h-9 w-9"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Outer stylized machined gear ring */}
          <path
            d="M20 4L22.2 6.8L25.7 5.8L26.8 9.2L30.4 9.6L30.2 13.2L33.4 14.9L31.9 18.2L34.2 21L31.7 23.6L32.8 27.1L29.4 28.4L29 32L25.4 31.8L23.7 35L20.4 33.6L17.6 35.8L15 33.3L11.5 34.4L10.2 31L6.6 30.6L6.8 27L3.6 25.3L5.1 22L2.8 19.2L5.3 16.6L4.2 13.1L7.6 11.8L8 8.2L11.6 8.4L13.3 5.2L16.6 6.6L20 4Z"
            stroke={isLight ? "#8291A9" : "#CDD5E1"}
            strokeOpacity="0.4"
            strokeWidth="1.2"
          />
          {/* Inner precision ring */}
          <circle
            cx="20"
            cy="20"
            r="11.5"
            stroke="#E86A17"
            strokeWidth="1.6"
          />
          {/* Crisp industrial SS text */}
          <text
            x="20"
            y="24.2"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11.5"
            fontWeight="800"
            fontFamily="var(--font-barlow), system-ui, sans-serif"
            letterSpacing="0.5"
          >
            SS
          </text>
        </svg>
      </div>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display text-xl font-bold uppercase tracking-wide ${
              isLight ? "text-navy-900" : "text-white"
            }`}
          >
            SS Auto{" "}
            <span className="text-accent-500">Industries</span>
          </span>
          <span
            className={`font-mono text-[9.5px] uppercase tracking-[0.22em] mt-1 ${
              isLight ? "text-steel-600" : "text-steel-300"
            }`}
          >
            Ludhiana · Tractor Parts
          </span>
        </div>
      )}
    </div>
  );
}
