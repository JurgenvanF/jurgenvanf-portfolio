// The JF monogram: an italic serif on a ring, with a warm accent dot.
// The same drawing is used for the favicon (public/favicon.svg).
export default function Logo({ size = 46, className }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false"
    >
      <circle
        cx="60"
        cy="60"
        r="50"
        fill="var(--color-bg-navbar)"
        stroke="var(--color-brand)"
        strokeWidth="6"
      />
      <text
        x="60"
        y="77"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="48"
        fontStyle="italic"
        fontWeight="700"
        fill="var(--color-brand)"
      >
        JF
      </text>
      <circle cx="97" cy="97" r="8" fill="var(--color-accent-warm)" />
    </svg>
  );
}
