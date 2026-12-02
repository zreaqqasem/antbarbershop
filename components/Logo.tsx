const BLADE =
  "M95.5 1C100 9 107.5 20 112 28.5L116 35.5C119 40 125 45 129.6 53.2L128.3 54C124.5 47.5 118 43 112 42L108 35.5C103.5 28 97.5 13 95.5 1Z";

export function Scissors({ color = "#C9A227" }: { color?: string }) {
  return (
    <g>
      <path d={BLADE} fill={color} />
      <path d={BLADE} fill={color} transform="matrix(-1 0 0 1 224 0)" />
      <ellipse
        cx="131.5"
        cy="59.5"
        rx="4.6"
        ry="7"
        fill="none"
        stroke={color}
        strokeWidth="1.3"
        transform="rotate(-15 131.5 59.5)"
      />
      <ellipse
        cx="92.5"
        cy="59.5"
        rx="4.6"
        ry="7"
        fill="none"
        stroke={color}
        strokeWidth="1.3"
        transform="rotate(15 92.5 59.5)"
      />
    </g>
  );
}

/** A&T Barber Shop lockup: gold scissors between A and T, wordmark underneath. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 224 100"
      role="img"
      aria-label="A&T Barber Shop"
      className={className}
      fill="currentColor"
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <Scissors />
      <text x="78" y="39.5" textAnchor="middle" fontSize="22" fontWeight="800">
        A
      </text>
      <text x="146" y="39.5" textAnchor="middle" fontSize="22" fontWeight="800">
        T
      </text>
      <text x="2" y="98" fontSize="16.5" fontWeight="300" textLength="220" lengthAdjust="spacing">
        BARBER SHOP
      </text>
    </svg>
  );
}
