"use client";
import { useEffect, useRef, useState } from "react";

/** The tuxedo cat. Its eyes follow the pointer, and it squints happily when stroked. */
export default function Kitty({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null), [happy, setHappy] = useState(false);
  useEffect(() => {
    const look = (e: PointerEvent) => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, far = Math.hypot(x, y) + 60;
      el.style.setProperty("--x", (x / far).toFixed(3)); el.style.setProperty("--y", (y / far).toFixed(3));
    };
    addEventListener("pointermove", look, { passive: true });
    return () => removeEventListener("pointermove", look);
  }, []);
  return (
    <span ref={ref} aria-hidden="true" className={`kitty ${className}`} onPointerEnter={() => setHappy(true)} onPointerLeave={() => setHappy(false)}>
      <img src="/cursor/cat.png" alt="" width={192} height={192} />
      <svg viewBox="-30 -44 540 540">{[162, 318].map((x) => happy
        ? <path key={x} d={`M${x - 40} 274q40-54 80 0`} fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round" />
        : <g key={x}><ellipse cx={x} cy="262" rx="50" ry="51" fill="#17131a" /><ellipse cx={x} cy="262" rx="43" ry="44" fill="#f3c22c" /><g className="pupil"><ellipse cx={x} cy="262" rx="26" ry="34" fill="#17131a" /><circle cx={x + 9} cy="246" r="11" fill="#fff" /></g></g>)}</svg>
    </span>
  );
}

/** The cat saying one short thing at the top of a page. */
export const Hello = ({ say }: { say: string }) => <p className="hello"><Kitty /><span>{say}</span></p>;
