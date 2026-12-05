/* ============================================================
   DOT GRID
   Decorative block of light-blue dots (hidden on phones).
   `accent` marks the bottom-right dot in solid blue. Place it
   with `className` inside a relatively positioned parent.
============================================================ */

export default function DotGrid({ cols, rows, gap = 23, accent = false, className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute hidden md:block ${className}`}
      style={{
        width: cols * gap,
        height: rows * gap,
        backgroundImage: "radial-gradient(rgba(143, 180, 242, 0.8) 1.6px, transparent 1.8px)",
        backgroundSize: `${gap}px ${gap}px`,
      }}
    >
      {accent && (
        <span
          className="absolute h-[7px] w-[7px] rounded-full bg-[#1662f0]"
          style={{ right: gap / 2 - 3.5, bottom: gap / 2 - 3.5 }}
        />
      )}
    </span>
  );
}
