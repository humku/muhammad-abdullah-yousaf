"use client";
import { useEffect, useRef, useState } from "react";
import type { Viewer } from "../themes/controller3d";
import { pitch, products } from "../themes/work";
import { calm } from "./motion";

// Only the controllers that were made as 3D models can turn here. The rest are flat pictures.
const skins = products.find((p) => p.id === "controllers")!.shots.filter((s) => s.spin);
const name = (i: number) => skins[i].alt.replace(/ controller.*/, "");

/** One controller that never stops changing. Its design and the colour of the room are swapped while it is edge-on, so the change is never seen. */
export default function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const s = useRef({ angle: -24, speed: 78, want: -1, hold: false, drag: false, x: 0, at: 0 });
  const [at, setAt] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = stage.current!, v = s.current, still = calm();
    let frame = 0, last = 0, seen = false, gone = false, viewer: Viewer | undefined, shown = 1e9, half = 0;
    const wear = (i: number) => { if (!viewer?.wear(skins[i].spin!)) return; v.at = i; v.want = -1; setAt(i); };
    const draw = (now: number) => {
      const dt = Math.min(60, now - last) / 1000; last = now;
      if (viewer) {
        // Slow while it faces the visitor, quick through the edge.
        const face = Math.abs(Math.cos((v.angle * Math.PI) / 180));
        const rush = v.want >= 0 ? 420 : 0;
        if (!v.drag && (rush || (!still && !v.hold))) v.angle += dt * (rush || v.speed * (0.42 + 2.1 * (1 - face) ** 2));
        const tilt = scrollY * 0.12, a = v.angle + (still ? 0 : tilt);
        if (Math.abs(a - shown) > 0.02) viewer.turn((shown = a));
        const h = Math.floor((a + 90) / 180);
        if (h !== half) {
          const up = h > half; half = h;
          // A new design each time the front comes round, or straight away when one was picked.
          const front = ((h % 2) + 2) % 2 === 0;
          if (v.want >= 0) wear(v.want);
          else if (front && up && !v.drag) wear((v.at + 1) % skins.length);
          if (front) viewer.fetch(skins[(v.at + 1) % skins.length].spin!);
        }
        if (v.want >= 0 && still) wear(v.want);
      }
      frame = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !seen) { last = performance.now(); frame = requestAnimationFrame(draw); } else if (!e.isIntersecting) cancelAnimationFrame(frame);
      seen = e.isIntersecting;
    });
    io.observe(host);
    import("../themes/controller3d").then((m) => m.createViewer(host, skins[0].spin!)).then((made) => {
      if (gone) return made.dispose();
      viewer = made; setReady(true); made.fetch(skins[1].spin!);
    }, () => {});
    const ro = new ResizeObserver(() => viewer?.resize());
    ro.observe(host);
    return () => { gone = true; cancelAnimationFrame(frame); io.disconnect(); ro.disconnect(); viewer?.dispose(); };
  }, []);

  useEffect(() => { dispatchEvent(new Event("bar")); }, [at]);
  const pick = (i: number) => { if (i === at) return; if (ready) s.current.want = i; else setAt(i); };
  const { bg, ink } = skins[at];
  return (
    <section id="top" data-bar={`${bg} ${ink}`} className="relative flex h-[100svh] min-h-[600px] flex-col overflow-hidden transition-colors duration-500" style={{ background: bg, color: ink }}>
      <div ref={stage} role="img" aria-label={`${skins[at].alt}, turning in 3D`}
        className="relative z-10 mt-[60px] min-h-0 flex-1 cursor-grab touch-pan-y select-none active:cursor-grabbing lg:absolute lg:bottom-[calc(7vh+56px+7.4vw)] lg:left-[47%] lg:right-0 lg:top-[46px] lg:mt-0"
        onPointerDown={(e) => { const v = s.current; v.drag = true; v.x = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { const v = s.current; if (!v.drag) return; v.angle += (e.clientX - v.x) * 0.5; v.x = e.clientX; }}
        onPointerUp={() => { s.current.drag = false; }} onPointerCancel={() => { s.current.drag = false; }}>
        {!ready && <img src={`/t/w/spin-${skins[at].spin}.webp`} alt="" {...{ fetchPriority: "high" }} draggable={false} className="absolute inset-0 h-full w-full max-w-none object-contain p-[6%]" />}
      </div>
      <div className="px-[4vw] pb-[4vh] lg:mt-auto">
        <h1 className="big xl pointer-events-none">{pitch.title}</h1>
        <div className="mt-[3vh] flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3"><a href="#brief" className="act" style={{ ["--b" as string]: ink, ["--c" as string]: bg }}><span>Start a project</span></a><p className="lead max-w-[21em] max-xl:hidden">{pitch.line}</p></div>
          <div role="group" aria-label="Choose a design" className="flex max-sm:w-full max-sm:justify-between lg:relative lg:z-20 lg:mr-[max(0px,calc(104px-4vw))]">
            {skins.map((k, i) => <button key={k.k} type="button" onClick={() => pick(i)} aria-label={name(i)} aria-pressed={i === at} title={name(i)} className="grid h-11 w-[28px] min-w-0 cursor-pointer place-items-center border-0 bg-transparent p-0 text-current md:w-[44px]"><img src={`/t/s/pad-${k.spin}.webp`} alt="" loading="lazy" className="w-[38px] max-w-none transition-transform duration-300 ease-out max-sm:w-[27px] md:w-[42px]" style={{ transform: i === at ? "translateY(-9px) scale(1.25)" : undefined }} /></button>)}
          </div>
        </div>
      </div>
    </section>
  );
}
