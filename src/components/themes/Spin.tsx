"use client";
import { useEffect, useRef, useState } from "react";
import Img from "./Img";
import type { Viewer } from "./controller3d";

const ease = (t: number) => t - 0.42 * Math.sin(2 * t); // lingers on the front and the back

/** A controller in real 3D that visitors can turn. Falls back to a flat picture without WebGL. */
export default function Spin({ id, alt }: { id: string; alt: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const s = useRef({ angle: 0, goal: null as number | null, auto: true, phase: 0, drag: false, x: 0, speed: 0 });
  const [back, setBack] = useState(false);
  const [state, setState] = useState<"loading" | "3d" | "flat">("loading");

  useEffect(() => {
    const v = s.current, host = stage.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) v.auto = false;
    let frame = 0, last = 0, seen = false, side = false, gone = false, asked = false, shown = Infinity;
    let viewer: Viewer | undefined;
    const draw = (now: number) => {
      const dt = Math.min(120, now - last) / 1000; last = now;
      if (v.auto && viewer) { v.phase += dt * 0.72; v.angle = (ease(v.phase) * 180) / Math.PI; }
      else if (!v.drag && v.goal !== null) v.angle += (v.goal - v.angle) * Math.min(1, dt * 7);
      if (viewer && Math.abs(v.angle - shown) > 0.02) viewer.turn((shown = v.angle));
      const b = Math.cos((v.angle * Math.PI) / 180) < 0;
      if (b !== side) { side = b; setBack(b); }
      frame = requestAnimationFrame(draw);
    };
    const start = () => {
      asked = true;
      import("./controller3d").then((m) => m.createViewer(host, id)).then(
        (made) => { if (gone) return made.dispose(); viewer = made; shown = Infinity; setState("3d"); },
        () => { if (!gone) setState("flat"); },
      );
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !asked) start();
      if (e.isIntersecting === seen) return;
      seen = e.isIntersecting; cancelAnimationFrame(frame);
      if (seen) { last = performance.now(); frame = requestAnimationFrame(draw); }
    }, { rootMargin: "200px" });
    const ro = new ResizeObserver(() => viewer?.resize());
    io.observe(host); ro.observe(host);
    return () => { gone = true; io.disconnect(); ro.disconnect(); cancelAnimationFrame(frame); viewer?.dispose(); };
  }, [id]);

  const stop = () => { s.current.auto = false; };
  const release = () => {
    const v = s.current;
    if (!v.drag) return;
    v.drag = false;
    v.goal = Math.abs(v.speed) > 2 ? Math.round((v.angle + v.speed * 9) / 180) * 180 : null; // a flick lands on a side, a slow drag stays put
  };
  const turn = () => { const v = s.current; stop(); v.goal = Math.round(v.angle / 180) * 180 + 180; };

  return (
    <div ref={stage} role="group" aria-label={alt} data-view={state} className="absolute inset-0 cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing"
      onPointerDown={(e) => { const v = s.current; stop(); v.drag = true; v.x = e.clientX; v.speed = 0; e.currentTarget.setPointerCapture(e.pointerId); }}
      onPointerMove={(e) => { const v = s.current; if (!v.drag) return; const d = (e.clientX - v.x) * 0.45; v.x = e.clientX; v.speed = d; v.angle += d; }}
      onPointerUp={release} onPointerCancel={release}>
      <span aria-hidden="true" className="absolute inset-x-[24%] bottom-[15%] h-[6%] rounded-[50%] bg-black/25 blur-xl" />
      {state !== "3d" && <Img src={`/t/spin/${id}-${back ? "b" : "f"}.webp`} alt={`${alt}, ${back ? "back" : "front"}`} draggable={false} className="pointer-events-none absolute inset-0 h-full w-full max-w-none object-contain p-[9%]" />}
      <button type="button" onPointerDown={(e) => e.stopPropagation()} onClick={turn}
        className="absolute bottom-4 left-1/2 z-10 inline-flex min-h-[44px] -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-full border-0 bg-neutral-950 px-5 text-[15px] font-semibold text-white hover:bg-neutral-800">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 11a8 8 0 0 0-14.5-3.6M4 4v4.5h4.5M4 13a8 8 0 0 0 14.5 3.6M20 20v-4.5h-4.5" /></svg>
        {back ? "See the front" : "See the back"}
      </button>
    </div>
  );
}
