"use client";
import { useEffect, useRef } from "react";

/** A cat's head that watches the cursor. The fur is a picture, so it can be dyed. The eyes are drawn over it, so they can move. */
export default function Cat({ fur }: { fur: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = ref.current!, now = { x: 0, y: 0 }, to = { x: 0, y: 0 };
    let frame = 0;
    const draw = () => {
      now.x += (to.x - now.x) * 0.2; now.y += (to.y - now.y) * 0.2;
      el.style.setProperty("--x", now.x.toFixed(3)); el.style.setProperty("--y", now.y.toFixed(3));
      frame = Math.abs(to.x - now.x) + Math.abs(to.y - now.y) > 0.004 ? requestAnimationFrame(draw) : 0;
    };
    const look = (e: PointerEvent) => {
      const r = el.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height * 0.55, far = Math.hypot(x, y);
      to.x = x / (far + 45); to.y = y / (far + 45);
      frame ||= requestAnimationFrame(draw);
    };
    const rest = () => { to.x = to.y = 0; frame ||= requestAnimationFrame(draw); };
    addEventListener("pointermove", look, { passive: true }); document.documentElement.addEventListener("pointerleave", rest);
    return () => { cancelAnimationFrame(frame); removeEventListener("pointermove", look); document.documentElement.removeEventListener("pointerleave", rest); };
  }, []);
  return (
    <span ref={ref} className="cat"><span className="cat-head">
      <img src={fur} alt="" loading="lazy" width={192} height={192} />
      <svg viewBox="-30 -44 540 540" aria-hidden="true">{[162, 318].map((x) => <g key={x} className="cat-eye" style={{ transformOrigin: `${x}px 262px` }}><ellipse cx={x} cy="262" rx="50" ry="51" fill="#17131a" /><ellipse cx={x} cy="262" rx="43" ry="44" fill="#f3c22c" /><g className="cat-pupil"><ellipse cx={x} cy="262" rx="24" ry="33" fill="#17131a" /><circle cx={x + 9} cy="248" r="9" fill="#fff" /></g></g>)}</svg>
    </span></span>
  );
}
