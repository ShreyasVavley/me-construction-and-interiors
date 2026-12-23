"use client";

export function BrandLogo({
  variant = "full",
  theme = "navy",
  height = 36,
  className = "",
}: {
  variant?: "full" | "mark" | "badge";
  theme?: "navy" | "white";
  height?: number;
  className?: string;
}) {
  if (variant === "badge") {
    return (
      <img
        src="/brand/ME-Favicon.svg"
        alt="ME Construction & Interiors"
        width={height}
        height={height}
        style={{ width: height, height }}
        className={`shrink-0 rounded-xl object-contain ${className}`}
      />
    );
  }

  const src =
    variant === "mark"
      ? theme === "white"
        ? "/brand/ME-Mark-White.svg"
        : "/brand/ME-Mark-Navy.svg"
      : theme === "white"
      ? "/brand/ME-Logo-White.svg"
      : "/brand/ME-Logo-Navy.svg";

  return (
    <img
      src={src}
      alt="ME Construction & Interiors"
      style={{ height }}
      className={`w-auto shrink-0 object-contain select-none ${className}`}
    />
  );
}
