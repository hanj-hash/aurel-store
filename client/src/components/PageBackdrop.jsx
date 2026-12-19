export default function PageBackdrop() {
  return (
    <div
      className="no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-gradient-to-b from-ivory via-sand/30 to-blush/20"
      aria-hidden="true"
    >
      {/* Top-right warm butter arch */}
      <div className="absolute -right-20 top-16 h-80 w-72 rounded-bl-[7rem] rounded-tl-[4rem] bg-butter/40" />

      {/* Left-side organic blush pebble */}
      <div className="float-slower absolute -left-24 top-1/3 h-72 w-72 shape-pebble bg-blush/50" />

      {/* Delicate gold outline ring */}
      <div className="float-slow absolute right-[8%] top-[44%] h-40 w-40 rounded-full border-2 border-gold/30" />

      {/* Lower-right soft sage leaf */}
      <div className="float-slower absolute -right-12 bottom-16 h-64 w-64 shape-leaf bg-sage/15" />

      {/* Subtle terracotta accent dot */}
      <div className="float-slow absolute left-[10%] bottom-[18%] h-12 w-12 rounded-full bg-terracotta/15" />
    </div>
  );
}
