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
const chakras: [file: string, name: string, sanskrit: string][] = [["all", "All seven", "Crown to root"], ["crown", "Crown chakra", "Sahasrara"], ["third-eye", "Third eye chakra", "Ajna"], ["throat", "Throat chakra", "Vishuddha"], ["heart", "Heart chakra", "Anahata"], ["solar", "Solar plexus chakra", "Manipura"], ["sacral", "Sacral chakra", "Svadhisthana"], ["root", "Root chakra", "Muladhara"]];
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
      <div id="chakras" className="grid scroll-mt-[90px] gap-6">
        <div className="grid gap-3"><h2 className="big lg">The seven chakras</h2><p className="lead max-w-[30em]">One person, eight pictures for the same book, each showing where a chakra sits.</p></div>
        <ul className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-7 p-0 sm:grid-cols-4 xl:grid-cols-8">{chakras.map(([k, name, sanskrit]) => <li key={k} className="grid content-start gap-3"><img src={web(`ls-chakra-${k}`)} alt={k === "all" ? "Woman standing with all seven chakras lit" : `Woman standing with the ${name.toLowerCase()} lit`} loading="lazy" className="block w-full max-w-none rounded-[18px] max-sm:aspect-[2/3] max-sm:object-cover max-sm:object-top" /><span className="grid gap-0.5 text-[17px] leading-tight"><b>{name}</b><span>{sanskrit}</span></span></li>)}</ul>
      </div>
      {seen && pairs.map((x) => <link key={x.k} rel="prefetch" as="image" href={file(x.k)} />)}
    </section>
  );
}
