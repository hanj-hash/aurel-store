export default function LogoMark({
  size = 32,
  animate = false,
  variant = "light",
  className = "",
}) {
  const pop = (ms) =>
    animate ? { className: "rise", style: { animationDelay: `${ms}ms` } } : {};

  // High-contrast, clearly visible palette for light (ivory/sand) vs dark (olive) surfaces
  const palette =
    variant === "dark"
      ? {
          arch: "#E8DFD0", // sand
          leaf: "#EBD3C8", // blush
          base: "#8A9A82", // sage
          dot: "#C9A24B", // gold
        }
      : {
          arch: "#5E6B4F", // olive
          leaf: "#B97A5E", // terracotta
          base: "#8A9A82", // sage
          dot: "#C9A24B", // gold
        };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Left tall arch pillar (forms the left leg of A) */}
      <path
        d="M6 30V16C6 10.477 10.477 6 16 6V30H6Z"
        fill={palette.arch}
        {...pop(120)}
      />
      {/* Top-right botanical leaf / collage cutout (forms the right shoulder) */}
      <path
        d="M18 11C24.627 11 30 16.373 30 23H22C19.791 23 18 21.209 18 19V11Z"
        fill={palette.leaf}
        {...pop(320)}
      />
      {/* Bottom-right soft rounded block (grounds the A base) */}
      <rect
        x="18"
        y="25"
        width="12"
        height="5"
        rx="2.5"
        fill={palette.base}
        {...pop(480)}
      />
      {/* Minimal gold sun dot */}
      <circle cx="25" cy="7.5" r="2.75" fill={palette.dot} {...pop(640)} />
    </svg>
  );
}
