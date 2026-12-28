"use client";
import { useEffect, useRef, useState } from "react";
import { ratioOf } from "../themes/Views";
import { web, works } from "../themes/work";
import { Hello } from "../cat/Kitty";
import { calm, useWhileSeen } from "./motion";

const work = works.find((w) => w.id === "girl")!, cast = work.cast!;

/** One offer: we make a character and keep it the same, or show you how. Each scene opens from the face, because the face is what never changes. */
export default function Girl({ open }: { open: (id: string) => void }) {
  const root = useRef<HTMLElement>(null), busy = useRef(0), waiting = useRef(false), held = useRef(false);
  const [now, setNow] = useState({ who: 0, i: 0, was: -1 }), [near, setNear] = useState(false);
  const at = useRef(now);
  // The next picture is ready before it opens, so a slow connection never shows an empty frame.
  const go = useRef(async (who: number, i: number) => {
    const turn = ++busy.current, im = new Image();
    waiting.current = true; im.src = web(cast[who].shots[i].k);
    await im.decode().catch(() => {});
    if (turn !== busy.current) return;
    waiting.current = false;
    const old = at.current;
    if (old.who === who && old.i === i) return;
    setNow((at.current = { who, i, was: old.who === who ? old.i : -1 }));
  });
  const come = useRef(() => {
    setNear(true);
    // Fetched one after the other, so the picture being looked at comes first.
    void (async () => { for (const s of cast.flatMap((c) => c.shots)) { const im = new Image(); im.src = web(s.k); await im.decode().catch(() => {}); } })();
  });
  useWhileSeen(root, come.current, "50%");
  const play = useRef(() => {
    if (calm()) return;
    const t = window.setInterval(() => {
      if (held.current || waiting.current) return; // a slow picture is waited for, never cancelled
      const { who, i } = at.current, last = i === cast[who].shots.length - 1;
      go.current(last ? (who + 1) % cast.length : who, last ? 0 : i + 1);
    }, 1900);
    return () => clearInterval(t);
  });
  useWhileSeen(root, play.current);
  useEffect(() => { dispatchEvent(new Event("bar")); }, [now.who]);
  const pick = (who: number, i: number) => { held.current = true; go.current(who, i); };

  const c = cast[now.who], s = c.shots[now.i], was = c.shots[now.was], cut = !!s.fit;
  const frame = "absolute inset-0 m-auto max-h-full max-w-full";
  const tab = (on: boolean) => `min-h-[44px] cursor-pointer border-0 bg-transparent p-0 text-[19px] font-bold text-current decoration-[3px] underline-offset-[7px] hover:underline md:text-[22px] ${on ? "underline" : ""}`;
  return (
    <section ref={root} id="girl" data-bar={`${c.wall} ${c.ink}`} className="grid min-h-[100svh] content-center gap-x-[4vw] gap-y-6 overflow-hidden px-[4vw] pb-[6vh] pt-[calc(60px+4vh)] transition-colors duration-500 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] lg:items-center" style={{ background: c.wall, color: c.ink, ["--b" as string]: c.ink, ["--c" as string]: c.wall }}>
      <div className="grid gap-[3vh]">
        <Hello say="Yes, I pose too." /><h1 className="big text-[clamp(36px,min(4vw,7.4svh),76px)]">Consistent characters and consulting</h1>
        <div className="grid gap-4 max-lg:hidden"><Offer /></div>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-2 max-lg:hidden"><Actions open={open} /></div>
      </div>
      <div className="grid gap-4">
        <div role="group" aria-label="Characters" className="flex gap-7">{cast.map((x, n) => <button key={x.name} type="button" aria-pressed={n === now.who} onClick={() => pick(n, 0)} className={tab(n === now.who)}>{x.name}</button>)}</div>
        <div className="relative h-[92vw] max-h-[60svh] lg:h-[64svh] lg:max-h-none">
          {near && was && !cut && <img key={`${was.k}-under`} src={web(was.k)} alt="" className={`${frame} under`} style={{ aspectRatio: String(ratioOf(was)) }} />}
          {near && <img key={s.k} src={web(s.k)} alt={s.alt} className={`${frame} ${cut ? "mood-in" : "from-face"}`} style={{ aspectRatio: String(ratioOf(s)), ["--at" as string]: s.pos ?? "50% 30%" }} />}
        </div>
        <div role="group" aria-label={`${c.name}, pictures`} className="flex gap-2">{c.shots.map((x, n) => <button key={x.k} type="button" aria-label={x.alt} aria-pressed={n === now.i} onClick={() => pick(now.who, n)} className="h-[52px] w-[52px] cursor-pointer overflow-hidden border-[3px] border-solid bg-transparent p-0 md:h-[60px] md:w-[60px]" style={{ borderColor: n === now.i ? "currentColor" : "transparent" }}><img src={`/t/s/${x.k}.webp`} alt="" loading="lazy" className={`h-full w-full max-w-none ${x.fit ? "object-contain" : "object-cover"}`} style={{ objectPosition: x.pos }} /></button>)}</div>
      </div>
      <div className="grid gap-5 lg:hidden"><Offer /><div className="flex flex-wrap items-center gap-x-7 gap-y-2"><Actions open={open} /></div></div>
    </section>
  );
}

const Offer = () => (
  <>
    <p className="lead max-w-[27em]"><strong>We make it.</strong> We design your character and keep its look the same in every picture.</p>
    <p className="lead max-w-[27em]"><strong>Or we teach you.</strong> Bring your own, and we show you how to do it in Midjourney, with a step-by-step guide to keep.</p>
  </>
);
const Actions = ({ open }: { open: (id: string) => void }) => (
  <><a href="/start?for=consistent-characters-and-consulting" className="act"><span>Start with your character</span></a><button type="button" onClick={() => open("girl")} className="text">See all pictures</button></>
);
