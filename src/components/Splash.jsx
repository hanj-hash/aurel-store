import { useEffect, useRef, useState } from "react";
import LogoMark from "./LogoMark";
import { playSplashChime } from "../utils/sound";

export default function Splash() {
  const [phase, setPhase] = useState("show");
  const playedRef = useRef(false);

  useEffect(() => {
    const t1 = setTimeout(() => {
      if (!playedRef.current) {
        playedRef.current = true;
        playSplashChime({ onlyIfUnlocked: true });
      }
      setPhase("lift");
    }, 2400);
    const t2 = setTimeout(() => setPhase("gone"), 3300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      onClick={() => {
        if (!playedRef.current) {
          playedRef.current = true;
          playSplashChime();
        }
        setPhase("lift");
      }}
      className={`fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-sand text-charcoal transition-transform duration-[900ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === "lift" ? "-translate-y-full rounded-b-[45%]" : ""
      }`}
      aria-label="Welcome to Aurel"
    >
      {/* Subtle kolagi background shapes */}
      <div className="float-slow pointer-events-none absolute left-[10%] top-[16%] h-28 w-20 rounded-t-full rounded-b-2xl border-2 border-gold/50" />
      <div className="float-slower pointer-events-none absolute bottom-[14%] right-[12%] h-32 w-32 shape-pebble bg-blush/80" />
      <div className="float-slow pointer-events-none absolute right-[20%] top-[22%] h-5 w-5 rounded-full bg-gold/80" />
      <div className="float-slower pointer-events-none absolute bottom-[26%] left-[18%] h-14 w-14 shape-leaf bg-sage/35" />

      <LogoMark size={84} animate />
      <div className="mt-5 flex pl-[0.3em] font-display text-5xl tracking-[0.3em]">
        {"AUREL".split("").map((ch, i) => (
          <span key={i} className="drop" style={{ animationDelay: `${650 + i * 100}ms` }}>
            {ch}
          </span>
        ))}
      </div>
      <p
        className="rise mt-3 text-xs uppercase tracking-[0.35em] text-warmgrey"
        style={{ animationDelay: "1450ms" }}
      >
        Home &amp; Living
      </p>
      <span
        className="rise mt-10 text-[10px] uppercase tracking-[0.3em] text-warmgrey/70"
        style={{ animationDelay: "1650ms" }}
      >
        Tap anywhere to enter
      </span>
    </div>
  );
}
