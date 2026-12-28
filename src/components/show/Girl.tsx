"use client";
import { useCallback, useRef, useState } from "react";
import Img from "../themes/Img";
import { src, works } from "../themes/work";
import { calm, clamp, useProgress } from "./motion";

const [base, ...scenes] = works.find((w) => w.id === "girl")!.shots;
/** Where her face is in each picture. The next scene opens from there, so the eye never leaves her. */
const face = ["50% 22%", "51% 33%", "46% 33%", "57% 40%"];
const where = ["Running to school", "Stuck on homework", "By lamplight", "Up too late"];

/** She stays. The world changes around her. */
export default function Girl({ open }: { open: (id: string) => void }) {
  const root = useRef<HTMLElement>(null), layers = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);
  const draw = useCallback((p: number) => {
    const t = calm() ? 0 : p * (scenes.length - 0.45);
    Array.from(layers.current!.children).forEach((l, i) => {
      if (!i) return;
      const k = clamp((t - i + 0.62) / 0.62), e = k * k * (3 - 2 * k);
      (l as HTMLElement).style.clipPath = `circle(${e * 125}% at ${face[i]})`;
    });
    if (!calm()) setOn(Math.min(scenes.length - 1, Math.floor(t + 0.3)));
  }, []);
  useProgress(root, "pin", draw);
  const go = (i: number) => {
    setOn(i);
    if (calm()) Array.from(layers.current!.children).forEach((l, n) => { if (n) (l as HTMLElement).style.clipPath = `circle(${n <= i ? 125 : 0}% at 50% 50%)`; });
    else { const r = root.current!; scrollTo({ top: r.offsetTop + (r.offsetHeight - innerHeight) * Math.min(1, (i + 0.08) / (scenes.length - 0.45)), behavior: "smooth" }); }
  };
  return (
    <section ref={root} id="girl" data-bar="#0f2a20 #dff3e4" className="h-[420vh] bg-[#0f2a20] text-[#dff3e4] motion-reduce:h-auto">
      <div className="sticky top-0 grid h-[100svh] min-h-[600px] grid-rows-[auto_minmax(0,1fr)] gap-[2.5vh] pt-[calc(60px+2vh)]">
        <div className="flex flex-col gap-3 px-[4vw] md:flex-row md:items-end md:justify-between md:gap-10">
          <h2 className="big lg">Same girl,<br className="md:hidden" /> every scene</h2>
          <p className="lead md:max-w-[24em]">We set her look first, front and back, then keep the same face, hair and clothes in every picture.</p>
        </div>
        <div className="relative min-h-0 overflow-hidden">
          <div ref={layers} className="absolute inset-0">{scenes.map((s, i) => <Img key={s.k} src={src(s.k)} alt={s.alt} className="absolute inset-0 h-full w-full max-w-none object-cover" style={{ objectPosition: face[i], clipPath: i ? "circle(0% at 50% 50%)" : undefined }} />)}</div>
          <div className="absolute bottom-0 left-0 flex items-end max-md:right-0 max-md:justify-between">
            <figure className="m-0 bg-[#0f2a20] pr-3 pt-3 md:pr-4 md:pt-4"><Img src={src(base.k)} alt={base.alt} className="block w-[38vw] md:w-[23vw]" style={{ maxWidth: 380 }} /></figure>
            <div role="group" aria-label="Scenes" className="grid justify-items-start bg-[#0f2a20] py-2 pl-4 pr-5 md:py-4 md:pl-3 md:pr-7">
              {where.map((x, i) => <button key={x} type="button" aria-pressed={on === i} onClick={() => go(i)} className={`min-h-[34px] cursor-pointer border-0 bg-transparent p-0 text-left text-[16px] font-bold text-current decoration-2 underline-offset-4 hover:underline md:min-h-[40px] md:text-[20px] ${on === i ? "underline" : ""}`}>{x}</button>)}
              <button type="button" onClick={() => open("girl")} className="act mt-2 !min-h-[44px] !px-4 !text-[16px] [--b:#dff3e4] [--c:#0f2a20]"><span>See them whole</span></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
