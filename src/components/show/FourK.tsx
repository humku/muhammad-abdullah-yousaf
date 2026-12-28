"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { calm, useWhileSeen } from "./motion";

/** w and h are the real pixels of the finished file. l and t are where the full-size detail (1200 x 1000) was cut from, and at is the part of it worth centring on a small screen. */
const pics = [
  { k: "dog", name: "Sunflower retriever", alt: "Oil painting of a golden retriever among giant sunflowers", w: 3840, h: 4800, l: 1166, t: 532, at: [300, 450] },
  { k: "heels", name: "Snake heels", alt: "Black heels shaped like a snake with a red tongue", w: 4096, h: 4096, l: 2411, t: 2449, at: [475, 380] },
  { k: "ring", name: "Diamond ring", alt: "Oval diamond ring on a gold band", w: 4096, h: 4096, l: 1448, t: 1630, at: [600, 480] },
  { k: "city", name: "Forbidden City", alt: "Two women walking up the steps to the Forbidden City", w: 3584, h: 5376, l: 1192, t: 3586, at: [600, 420] },
];
const CW = 1200, CH = 1000;
const views = ["Whole", "Real pixels", "In print"];
const stay = [1700, 4400, 4600];
/** Midjourney's own numbers for a square picture (docs.midjourney.com, December 2026). */
const sizes: [string, string, string][] = [["Standard", "1024 x 1024 px", "Ideas and drafts"], ["HD", "2048 x 2048 px", "Listing images, websites and social posts"], ["4K upscale", "4096 x 4096 px", "Large screens, and prints up to 13.7 in at 300 DPI"]];
const file = (k: string) => `/t/w/4k-${k}.webp`;
const load = (k: string) => Promise.all([k, `${k}-px`].map((x) => { const im = new Image(); im.src = file(x); return im.decode().catch(() => {}); }));
/** As close to the chosen point as the cut-out allows without showing its edge. */
const mid = (at: number, size: number, seen: number) => Math.min(size - seen / 2, Math.max(seen / 2, at));
const inch = (px: number, dpi: number) => String(+(px / dpi).toFixed(1));
const name = (on: boolean) => `min-h-[44px] shrink-0 cursor-pointer whitespace-nowrap border-0 bg-transparent p-0 text-[17px] font-bold text-current decoration-[3px] underline-offset-[7px] hover:underline md:text-[19px] ${on ? "underline" : ""}`;

/** One 4K file for screen and for print: seen whole, at its real pixels, and at its printed size. */
export default function FourK() {
  const root = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0), [view, setView] = useState(0), [near, setNear] = useState(false), [seen, setSeen] = useState(false), [play, setPlay] = useState(true);
  const [box, setBox] = useState({ w: 0, h: 0, unit: 1 });
  const come = useRef(() => { setNear(true); void load(pics[0].k); });
  const look = useRef(() => { setSeen(true); return () => setSeen(false); });
  useWhileSeen(root, come.current, "60%");
  useWhileSeen(root, look.current, "-30%");
  useEffect(() => {
    if (calm()) setPlay(false);
    const el = stage.current!, o = new ResizeObserver(() => {
      const w = el.clientWidth, h = el.clientHeight;
      // One picture pixel for each screen pixel, unless the cut-out would be too small to fill the frame.
      setBox({ w, h, unit: Math.max(1 / (devicePixelRatio || 1), w / CW, h / CH) });
    });
    o.observe(el); return () => o.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || !play) return;
    let gone = false; const next = (on + 1) % pics.length;
    if (view) void load(pics[next].k);
    const t = window.setTimeout(async () => {
      if (view < 2) { setView(view + 1); return; }
      await load(pics[next].k);
      if (!gone) { setOn(next); setView(0); }
    }, stay[view]);
    return () => { gone = true; clearTimeout(t); };
  }, [on, view, seen, play]);
  const choose = async (i: number) => { setPlay(false); await load(pics[i].k); setOn(i); setView(0); };

  const p = pics[on], ar = p.w / p.h, h = Math.min(box.h, box.w / ar), w = h * ar;
  const z = w ? (p.w * box.unit) / w : 1, fx = (p.l + mid(p.at[0], CW, box.w / box.unit)) / p.w, fy = (p.t + mid(p.at[1], CH, box.h / box.unit)) / p.h;
  const zoom: CSSProperties = { width: w, height: h, transform: view === 1 ? `translate(${(0.5 - fx) * w * z}px, ${(0.5 - fy) * h * z}px) scale(${z})` : "none" };
  const say = view === 0 ? `${p.w} x ${p.h} pixels, more than a 4K TV` : view === 1 ? "Zoomed in to the file’s own pixels" : "One file, two print sizes, shown to scale";
  return (
    <section ref={root} id="4k" data-bar="#f08a24 #1c1005" className="grid gap-[4vh] overflow-hidden bg-[#f08a24] px-[4vw] pb-[8vh] pt-[calc(60px+6vh)] text-[#1c1005]">
      <div className="grid gap-[4vh] md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] md:gap-x-[4vw]">
        <div className="grid content-start gap-5 md:content-center md:gap-7">
          <h2 className="big lg">4K for screen <br />and print</h2>
          <p className="lead md:max-w-[24em]">AI pictures delivered in 4K, so one file is ready for your website, a big screen and the printer.</p>
          <div role="group" aria-label="How to see the picture" className="flex flex-wrap gap-2 md:gap-3">{views.map((v, i) => <button key={v} type="button" aria-pressed={view === i} onClick={() => { setPlay(false); setView(i); }} className={`min-h-[48px] cursor-pointer border-2 border-solid border-[#1c1005] px-3 text-[17px] font-bold md:px-4 ${view === i ? "bg-[#1c1005] text-[#ffc98f]" : "bg-transparent text-[#1c1005]"}`}>{v}</button>)}</div>
          <p aria-live={play ? "off" : "polite"} className="m-0 text-[19px] md:min-h-[2.6em] font-bold md:text-[22px]">{say}</p>
        </div>
        <div ref={stage} className="fourk" data-view={view} style={{ ["--ar" as string]: ar }}>
          {near && <div key={p.k} className="whole" style={zoom}>
            <img src={file(p.k)} alt={view < 2 ? p.alt : ""} />
            <img src={file(`${p.k}-px`)} alt="" className="detail" style={{ left: `${(p.l / p.w) * 100}%`, top: `${(p.t / p.h) * 100}%`, width: `${(CW / p.w) * 100}%`, height: `${(CH / p.h) * 100}%` }} />
          </div>}
          {near && <div key={`${p.k}-print`} className="prints" aria-hidden={view !== 2}>{[300, 150].map((dpi) => (
            <figure key={dpi} style={{ ["--by" as string]: 150 / dpi }}>
              <img src={file(p.k)} alt={view === 2 ? `${p.name} printed at ${inch(p.w, dpi)} x ${inch(p.h, dpi)} inches` : ""} />
              <figcaption><strong>{inch(p.w, dpi)} x {inch(p.h, dpi)} in</strong>{dpi === 300 ? "300 DPI, for close up" : "150 DPI, for the wall"}</figcaption>
            </figure>))}
          </div>}
        </div>
      </div>
      <div role="group" aria-label="Choose a picture" className="names -mx-[4vw] flex gap-6 overflow-x-auto pl-[4vw] pr-[max(4vw,108px)]">{pics.map((x, i) => <button key={x.k} type="button" aria-pressed={i === on} onClick={() => choose(i)} className={name(i === on)}>{x.name}</button>)}</div>
      <div className="mt-[2vh] grid gap-5">
        <h3 className="big m-0 text-[clamp(28px,3.4vw,52px)]">Midjourney sizes for a square picture</h3>
        <dl className="m-0 grid">{sizes.map(([a, b, c]) => <div key={a} className="grid gap-1 border-0 border-t-2 border-solid border-[#1c1005] py-4 md:grid-cols-3 md:items-baseline md:gap-8"><dt className="text-[20px] font-bold md:text-[24px]">{a}</dt><dd className="m-0 text-[17px] font-bold md:text-[19px]">{b}</dd><dd className="m-0 text-[17px] leading-snug md:text-[19px]">{c}</dd></div>)}</dl>
      </div>
    </section>
  );
}
