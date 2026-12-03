type RecordProps = {
  label: string;
  title?: string;
  subtitle?: string;
  className?: string;
  labelText?: "light" | "dark";
};

/** A vinyl record drawn in SVG. The label color identifies the roast. */
export function Record({
  label,
  title,
  subtitle,
  className,
  labelText = "light",
}: RecordProps) {
  const grooves = Array.from({ length: 9 }, (_, i) => 92 - i * 6);
  const ink = labelText === "light" ? "#e8ece1" : "#2b1a30";
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label={title ? `Record label: ${title}` : "Record"}
    >
      <circle cx="100" cy="100" r="99" fill="#2b1a30" />
      {grooves.map((r) => (
        <circle
          key={r}
          cx="100"
          cy="100"
          r={r}
          fill="none"
          stroke="#e8ece1"
          strokeOpacity="0.08"
          strokeWidth="1"
        />
      ))}
      <path
        d="M100 8 A92 92 0 0 1 178 60"
        fill="none"
        stroke="#e8ece1"
        strokeOpacity="0.18"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="100" cy="100" r="36" fill={label} />
      {title && (
        <text
          x="100"
          y="94"
          textAnchor="middle"
          fill={ink}
          fontSize="9"
          fontWeight="800"
          style={{ fontVariationSettings: '"wdth" 110' }}
        >
          {title}
        </text>
      )}
      {subtitle && (
        <text
          x="100"
          y="117"
          textAnchor="middle"
          fill={ink}
          fontSize="6.5"
          opacity="0.85"
        >
          {subtitle}
        </text>
      )}
      <circle cx="100" cy="100" r="3.5" fill="#e8ece1" />
    </svg>
  );
}
