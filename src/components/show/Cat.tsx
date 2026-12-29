"use client";
import { useEffect, useRef, useState } from "react";
import type { Cat3d } from "./cat3d";
import { calm } from "./motion";

/** A cat's head that watches the cursor. A picture with moving eyes stands in until the 3D head is ready, and whenever the browser cannot draw it. The big one has a picture with its own eyes. */
export default function Cat({ fur, colour, big }: { fur: string; colour: string | null; big?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null), cat = useRef<Cat3d>(), shade = useRef(colour);
  const [ready, setReady] = useState(false);
  shade.current = colour;
  useEffect(() => {
    const el = ref.current!, mouse = matchMedia("(hover: hover) and (pointer: fine)");
    let gone = false, asked = false, wait = 0;
    const aim = (x: number, y: number) => { el.style.setProperty("--x", x.toFixed(3)); el.style.setProperty("--y", y.toFixed(3)); cat.current?.look(x, y); };
    const look = (e: PointerEvent) => {
      const r = el.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height * 0.55, far = Math.hypot(x, y);
      if (r.width) aim(x / (far + 50), y / (far + 50));
    };
    const rest = () => aim(0, 0);
    const build = (tries = 2) => {
      import("./cat3d").then((m) => {
        if (gone) return;
        const made: Cat3d = m.createCat(el, calm(), (on) => { if (cat.current === made) setReady(on); });
        cat.current = made; made.dye(shade.current); setReady(true);
        made.look(+el.style.getPropertyValue("--x"), +el.style.getPropertyValue("--y"));
      }).catch(() => { if (!gone && tries) wait = window.setTimeout(() => build(tries - 1), 4000); });
    };
    // The page's own pictures come first, but a slow one must not hold the cat up.
    const soon = () => { if (asked || gone) return; asked = true; clearTimeout(wait); wait = window.setTimeout(build, 600); };
    // Asked again when a mouse appears later, such as on a tablet with a keyboard cover.
    const start = () => {
      if (!mouse.matches || asked) return;
      if (document.readyState === "complete") soon(); else { addEventListener("load", soon, { once: true }); wait = window.setTimeout(soon, 3000); }
    };
    start(); mouse.addEventListener("change", start);
    addEventListener("pointermove", look, { passive: true }); document.documentElement.addEventListener("pointerleave", rest);
    return () => { gone = true; clearTimeout(wait); mouse.removeEventListener("change", start); removeEventListener("load", soon); removeEventListener("pointermove", look); document.documentElement.removeEventListener("pointerleave", rest); cat.current?.dispose(); cat.current = undefined; };
  }, []);
  useEffect(() => { cat.current?.dye(colour); }, [colour]);
  return (
    <span ref={ref} className="cat" data-3d={ready || undefined}>
      {!ready && <span className="cat-flat"><img src={fur} alt="" loading={big ? "eager" : "lazy"} width={192} height={192} />
        {!big && <svg viewBox="-30 -44 540 540" aria-hidden="true">{[162, 318].map((x) => <g key={x}><ellipse cx={x} cy="262" rx="50" ry="51" fill="#17131a" /><ellipse cx={x} cy="262" rx="43" ry="44" fill="#f3c22c" /><g className="cat-pupil"><ellipse cx={x} cy="262" rx="24" ry="33" fill="#17131a" /><circle cx={x + 9} cy="248" r="9" fill="#fff" /></g></g>)}</svg>}</span>}
    </span>
  );
}
