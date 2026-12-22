"use client";

export function BrandLogo({
  size = 44,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="ME Construction And Interiors Logo"
    >
      {/* Circular white badge with navy ring */}
      <circle cx="60" cy="60" r="57" fill="#FFFFFF" stroke="#123061" strokeWidth="3" />
      <circle cx="60" cy="60" r="51" stroke="#E7E2DA" strokeWidth="1" />

      {/* Hanging pendant light */}
      <line x1="60" y1="16" x2="60" y2="28" stroke="#123061" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M51 33C51 28.5 55 26 60 26C65 26 69 28.5 69 33H51Z" fill="#123061" />
      <circle cx="60" cy="34.5" r="2.5" fill="#C5A059" />

      {/* Wall frame/shelf left */}
      <rect x="27" y="34" width="16" height="18" rx="1.5" stroke="#123061" strokeWidth="2.2" fill="#F4F1EC" />
      <line x1="30" y1="41" x2="40" y2="41" stroke="#123061" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="30" y1="46" x2="37" y2="46" stroke="#C5A059" strokeWidth="1.6" strokeLinecap="round" />

      {/* Navy sofa center-bottom */}
      <rect x="33" y="54" width="38" height="14" rx="4" fill="#123061" />
      <rect x="29" y="58" width="8" height="13" rx="3" fill="#0B1F40" />
      <rect x="67" y="58" width="8" height="13" rx="3" fill="#0B1F40" />
      <rect x="36" y="64" width="32" height="7" rx="2" fill="#1B4282" />
      <line x1="35" y1="71" x2="35" y2="75" stroke="#123061" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="69" y1="71" x2="69" y2="75" stroke="#123061" strokeWidth="2.4" strokeLinecap="round" />

      {/* Red accent floor lamp right */}
      <line x1="86" y1="45" x2="86" y2="74" stroke="#D63B2F" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="80" y1="74" x2="92" y2="74" stroke="#D63B2F" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M79 45L82 34H90L93 45H79Z" fill="#D63B2F" />

      {/* Wordmark */}
      <text
        x="60"
        y="90"
        textAnchor="middle"
        fill="#123061"
        fontSize="11.5"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
        letterSpacing="0.8"
      >
        ME
      </text>
      <text
        x="60"
        y="99"
        textAnchor="middle"
        fill="#5E6673"
        fontSize="5.2"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
        letterSpacing="0.7"
      >
        CONSTRUCTION &amp; INTERIORS
      </text>
    </svg>
  );
}
