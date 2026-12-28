"use client";
import { useEffect, useRef, useState } from "react";
import Img from "../themes/Img";
import { review, web } from "../themes/work";
import { calm, useWhileSeen } from "./motion";

const moods = [
  { id: "joy", label: "Joy", k: "la-joy", bg: "#ffc845", alt: "Blue character jumping for joy" },
  { id: "surprise", label: "Surprise", k: "la-surprise", bg: "#cdbcf5", alt: "Blue character throwing both arms up, its accordion wide open" },
  { id: "hello", label: "Calm", k: "la-point", bg: "#c9ecd6", alt: "Blue character pointing with both hands" },
  { id: "stress", label: "Stress", k: "la-stress", bg: "#dfe873", alt: "Blue character holding its head and gritting its teeth" },
  { id: "anger", label: "Anger", k: "la-anger", bg: "#ff8a5c", alt: "Blue character with its head on fire" },
  { id: "buzz", label: "Buzz", k: "la-buzz", bg: "#f6b6d4", alt: "Blue character shaking with a tuning fork" },
  { id: "sad", label: "Sadness", k: "la-sad", bg: "#a9c4dd", alt: "Blue character walking away sad" },
  { id: "numb", label: "Numb", k: "la-numb", bg: "#d9d2c4", alt: "Blue character standing still with its accordion shut" },
];
const ink = "#0b2b45";

/** The client's own words, next to the character they paid for, acting out the feelings in the book. */
export default function Mascot({ open }: { open: (id: string) => void }) {
  const root = useRef<HTMLElement>(null), picked = useRef(false);
  const [on, setOn] = useState(0), [near, setNear] = useState(false);
  const come = useRef(() => setNear(true));
  useWhileSeen(root, come.current, "50%");
  const start = useRef(() => {
    if (calm()) return;
    const t = window.setInterval(() => { if (!picked.current) setOn((i) => (i + 1) % moods.length); }, 2800);
    return () => clearInterval(t);
  });
  useWhileSeen(root, start.current);
  const m = moods[on];
  const show = (i: number) => { picked.current = true; setOn(i); };
  useEffect(() => { dispatchEvent(new Event("bar")); }, [on]);
  return (
    <section ref={root} id="liquid" data-bar={`${m.bg} ${ink}`} className="grid min-h-[100svh] content-center gap-y-6 overflow-hidden px-[4vw] pb-[6vh] pt-[calc(60px+3vh)] transition-colors duration-500 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-x-[4vw]" style={{ background: m.bg, color: ink }}>
      <h2 className="big lg max-lg:-order-2 lg:col-span-2">The Liquid Accordion</h2>
      <figure className="m-0 lg:order-1">
        <blockquote className="m-0 text-[clamp(21px,min(2.2vw,3.7svh),36px)] font-bold leading-[1.32] [text-wrap:pretty]">{review.text}</blockquote>
        <figcaption className="mt-[4vh] grid gap-1 text-lg font-semibold md:text-xl"><span className="flex items-center gap-3"><span aria-hidden="true" className="flex gap-0.5">{[0, 1, 2, 3, 4].map((i) => <svg key={i} viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor"><path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9z" /></svg>)}</span>{review.score}</span>{review.who}</figcaption>
        <div className="mt-[3vh] flex flex-wrap items-center gap-x-7 gap-y-2"><button type="button" onClick={() => open("liquid")} className="act" style={{ ["--b" as string]: ink, ["--c" as string]: m.bg }}><span>See the mascot and trailer</span></button></div>
      </figure>
      <div className="grid justify-items-center max-lg:-order-1 lg:order-2">
        <div key={m.id} className="mood-in"><div className="mood" data-mood={m.id}><Img src={web(m.k)} alt={m.alt} className="h-[38svh] w-auto max-w-none lg:h-[min(58svh,42vw)]" /></div></div>
        <div role="group" aria-label="Feelings" className="grid grid-cols-4 justify-items-center gap-x-5 min-[1400px]:flex">{moods.map((x, i) => <button key={x.id} type="button" aria-pressed={i === on} onClick={() => show(i)} className={`min-h-[44px] cursor-pointer border-0 bg-transparent p-0 text-lg font-bold text-current decoration-[3px] underline-offset-[7px] hover:underline ${i === on ? "underline" : ""}`}>{x.label}</button>)}</div>
      </div>
      {near && moods.map((x) => <link key={x.k} rel="prefetch" as="image" href={web(x.k)} />)}
    </section>
  );
}
