import React from 'react';

/**
 * 1. SimplePaySymbol
 * Clean vector two-arrow S-style payment flow symbol.
 * Top arrow: #171717 (left pointing)
 * Bottom arrow: #2DB99D (right pointing)
 */
export function SimplePaySymbol({ className = "w-8 h-8", style = {} }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      {/* Top Arrow (#171717) - Pointing Left */}
      <path
        d="M 10 30 L 32 12 L 32 22 L 68 22 C 82 22 88 28 88 40 C 88 46 78 46 78 40 C 78 33 75 30 68 30 L 32 30 L 32 48 Z"
        fill="#171717"
      />
      {/* Bottom Arrow (#2DB99D) - Pointing Right */}
      <path
        d="M 90 70 L 68 88 L 68 78 L 32 78 C 18 78 12 72 12 60 C 12 54 22 54 22 60 C 22 67 25 70 32 70 L 68 70 L 68 52 Z"
        fill="#2DB99D"
      />
    </svg>
  );
}

/**
 * 2. SimplePayLogo (FULL LOGO)
 * Symbol beside the bold "SimplePay" wordmark in #171717.
 */
export function SimplePayLogo({ className = "h-8", showWordmark = true, wordmarkClass = "text-xl" }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <SimplePaySymbol className="h-full w-auto aspect-square shrink-0" />
      {showWordmark && (
        <span className={`font-extrabold text-[#171717] tracking-tight ${wordmarkClass}`}>
          SimplePay
        </span>
      )}
    </div>
  );
}

/**
 * 3. SimplePayAppIcon (APP ICON)
 * S-style symbol inside a clean square with rounded corners and #F7F6F3 or white background.
 */
export function SimplePayAppIcon({ size = 48, bg = "#F7F6F3", variant = "square" }) {
  const borderRadius = variant === "circle" ? "50%" : "22%";
  return (
    <div
      className="flex items-center justify-center shadow-sm shrink-0 border border-[#E5E7EB]"
      style={{
        width: size,
        height: size,
        backgroundColor: bg,
        borderRadius: borderRadius
      }}
    >
      <SimplePaySymbol style={{ width: size * 0.65, height: size * 0.65 }} />
    </div>
  );
}

export default SimplePayLogo;
