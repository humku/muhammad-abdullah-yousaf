"use client";
import { useEffect, useRef, useState } from "react";
import { web } from "../themes/work";
import { calm, useWhileSeen } from "./motion";

/** The author agreed to these sketches being shown (December 2026). The rest of the brief stays private. */
const pairs = [
  { k: "expand", name: "Expanding cell", ask: "A blue cell with a simple face, puffed out like a puffer fish.", sketch: "Sketch of a blue circle with a face and arrows pointing outward", alt: "Blue character stretched wide with both arms up" },
  { k: "chair", name: "In a chair", ask: "The character sitting in an upright chair.", sketch: "Sketch of a figure sitting, made from blue and green bars", alt: "Blue character sitting on a wooden chair" },
  { k: "fork", name: "Tuning fork", ask: "The character as a tuning fork, resonating to music.", sketch: "Sketch of a blue tuning fork with a face", alt: "Blue character shaking with a tuning fork in its hand" },
];
const chakras: [string, string][] = [["all", "All seven"], ["crown", "Crown"], ["third-eye", "Third eye"], ["throat", "Throat"], ["heart", "Heart"], ["solar", "Solar plexus"], ["sacral", "Sacral"], ["root", "Root"]];
const folds = Array.from({ length: 8 }, (_, i) => i);
const file = (k: string) => web(`ls-sketch-${k}`);

/** The author's rough sketch folds away in pleats, like an accordion, and leaves the finished picture. */
export default function Sketch() {
  const stage = useRef<HTMLDivElement>(null), picked = useRef(false);
  const [on, setOn] = useState(0), [done, setDone] = useState(false), [seen, setSeen] = useState(false);
  const start = useRef(() => { setSeen(true); return () => setSeen(false); });
  useWhileSeen(stage, start.current, "-20%");
  useEffect(() => {
    if (!seen || picked.current || calm()) return;
    const t = window.setTimeout(() => { if (done) { setDone(false); setOn((i) => (i + 1) % pairs.length); } else setDone(true); }, done ? 4600 : 2200);
    return () => clearTimeout(t);
  }, [seen, done, on]);
  const p = pairs[on];
  const show = (i: number) => {
    picked.current = true;
    if (i === on) return;
    setOn(i); setDone(false);
    window.setTimeout(() => setDone(true), calm() ? 0 : 1400);
  };
  return (
    <section id="sketch" data-bar="#000000 #dff3ff" className="grid gap-[9vh] bg-black px-[4vw] pb-[10vh] pt-[calc(60px+5vh)] text-[#dff3ff]">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-[5vw]">
        <div ref={stage} className="fold lg:order-2" data-done={done || undefined}>
          <img key={p.k} src={web(`ls-${p.k}`)} alt={done ? p.alt : p.sketch} />
          {folds.map((i) => <span key={`${p.k}${i}`} aria-hidden="true" style={{ ["--i" as string]: i, backgroundImage: `url(${file(p.k)})` }} />)}
        </div>
        <div className="grid gap-[4vh]">
          <h2 className="big lg">From sketch <br />to finished</h2>
          <div className="grid gap-2" aria-live="polite">
            <p className="m-0 text-lg font-bold md:text-xl">The author asked for</p>
            <p className="lead min-h-[3em] max-w-[24em]">{p.ask}</p>
          </div>
          <div role="group" aria-label="Choose a sketch" className="flex flex-wrap gap-x-7 gap-y-1">{pairs.map((x, i) => <button key={x.k} type="button" aria-pressed={i === on} onClick={() => show(i)} className={`min-h-[44px] cursor-pointer border-0 bg-transparent p-0 text-lg font-bold text-current decoration-[3px] underline-offset-[7px] hover:underline ${i === on ? "underline" : ""}`}>{x.name}</button>)}</div>
          <div><button type="button" onClick={() => { picked.current = true; setDone(!done); }} className="act [--b:#dff3ff] [--c:#000]"><span>{done ? "Show the sketch" : "Show the finished one"}</span></button></div>
        </div>
      </div>
      <div className="grid gap-6">
        <h3 className="big m-0 text-[clamp(28px,3.4vw,52px)]">The rest of the brief</h3>
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-start lg:gap-8">
          <img src={web("ls-lungs-only")} alt="Blue glass lungs filled with small characters" loading="lazy" className="block w-full max-w-none lg:sticky lg:top-[80px]" />
          <ul className="m-0 grid list-none grid-cols-4 gap-x-3 gap-y-5 p-0 md:gap-x-4">{chakras.map(([k, name]) => <li key={k} className="grid gap-2"><img src={web(`ls-chakra-${k}`)} alt={k === "all" ? "Woman standing with all seven chakras lit" : `Woman standing with the ${name.toLowerCase()} chakra lit`} loading="lazy" className="block w-full max-w-none" /><span className="text-[15px] font-bold leading-tight md:text-[17px]">{name}</span></li>)}</ul>
        </div>
      </div>
      {seen && pairs.map((x) => <link key={x.k} rel="prefetch" as="image" href={file(x.k)} />)}
    </section>
  );
}
