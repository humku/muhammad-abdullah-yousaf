"use client";
import { useEffect, useRef, useState } from "react";
import type { Cat3d } from "./cat3d";
import { calm } from "./motion";

/** A cat's head in 3D that watches the cursor. A picture stands in until the 3D one is ready, and stays if the browser cannot draw it. */
export default function Cat({ fur, colour }: { fur: string; colour: string | null }) {
  const ref = useRef<HTMLSpanElement>(null), cat = useRef<Cat3d>(), shade = useRef(colour);
  const [ready, setReady] = useState(false);
  shade.current = colour;
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = ref.current!; let gone = false, wait = 0;
    const look = (e: PointerEvent) => {
      const r = el.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height * 0.55, far = Math.hypot(x, y);
      cat.current?.look(x / (far + 50), y / (far + 50));
    };
    const rest = () => cat.current?.look(0, 0);
    // The page's own pictures come first.
    const start = () => { wait = window.setTimeout(() => import("./cat3d").then((m) => { if (gone) return; cat.current = m.createCat(el, calm()); cat.current.dye(shade.current); setReady(true); }).catch(() => {}), 900); };
    if (document.readyState === "complete") start(); else addEventListener("load", start, { once: true });
    addEventListener("pointermove", look, { passive: true }); document.documentElement.addEventListener("pointerleave", rest);
    return () => { gone = true; clearTimeout(wait); removeEventListener("load", start); removeEventListener("pointermove", look); document.documentElement.removeEventListener("pointerleave", rest); cat.current?.dispose(); cat.current = undefined; };
  }, []);
  useEffect(() => { cat.current?.dye(colour); }, [colour]);
  return (
    <span ref={ref} className="cat">
      {!ready && <><img src={fur} alt="" loading="lazy" width={192} height={192} />
        <svg viewBox="-30 -44 540 540" aria-hidden="true">{[162, 318].map((x) => <g key={x}><ellipse cx={x} cy="262" rx="50" ry="51" fill="#17131a" /><ellipse cx={x} cy="262" rx="43" ry="44" fill="#f3c22c" /><ellipse cx={x} cy="262" rx="24" ry="33" fill="#17131a" /><circle cx={x + 9} cy="248" r="9" fill="#fff" /></g>)}</svg></>}
    </span>
  );
}
