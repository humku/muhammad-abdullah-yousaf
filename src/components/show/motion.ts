import { useEffect, type RefObject } from "react";

export const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
/** Where t is between a and b, from 0 to 1, slowing into place. */
export const step = (t: number, a: number, b: number) => 1 - Math.pow(1 - clamp((t - a) / (b - a)), 3);

/** Tells a section how far it has been scrolled. "pin": 0 when it fills the screen, 1 when it is about to leave. "enter": 0 as it appears, 1 when it is centred. "end": for the last thing on the page.
 *  Works only while the section is near the screen. Visitors who ask for less motion get the finished state. */
export function useProgress(ref: RefObject<HTMLElement>, mode: "pin" | "enter" | "end", draw: (p: number) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (calm()) { draw(1); return; }
    let frame = 0, near = false;
    const run = () => {
      frame = 0;
      if (!el.isConnected) return; // the visitor has just gone to another page
      const r = el.getBoundingClientRect(), h = innerHeight;
      draw(clamp(mode === "pin" ? -r.top / Math.max(1, r.height - h) : mode === "end" ? (h - r.top) / (r.height * 1.5) : (h - r.top) / (h / 2 + Math.min(r.height, h) / 2)));
    };
    const ask = () => { if (near) frame ||= requestAnimationFrame(run); };
    const io = new IntersectionObserver(([e]) => { near = e.isIntersecting; run(); }, { rootMargin: "30%" });
    io.observe(el);
    addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask);
    return () => { io.disconnect(); cancelAnimationFrame(frame); removeEventListener("scroll", ask); removeEventListener("resize", ask); };
  }, [ref, mode, draw]);
}

/** Runs something while the element is on screen, and its clean-up when it leaves. */
export function useWhileSeen(ref: RefObject<HTMLElement>, start: () => (() => void) | void, margin = "-25%") {
  useEffect(() => {
    let stop: (() => void) | void;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) stop ||= start(); else { stop?.(); stop = undefined; } }, { rootMargin: `${margin} 0px` });
    io.observe(ref.current!);
    return () => { io.disconnect(); stop?.(); };
  }, [ref, start, margin]);
}
