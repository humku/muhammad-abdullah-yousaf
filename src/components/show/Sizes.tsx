"use client";
import { useEffect, useRef, useState } from "react";
import { calm, useWhileSeen } from "./motion";

/** One sign in both directions. kept: the design stayed the same and only the background grew. Otherwise it was laid out again. */
const signs: { k: string; name: string; kept?: boolean }[] = [
  { k: "honda", name: "Honda service", kept: true }, { k: "beer", name: "Beer is proof" }, { k: "chef", name: "Chef at work" }, { k: "route", name: "Route 66", kept: true },
  { k: "ketchup", name: "Ketchup" }, { k: "pizza", name: "Pizza and pixels" }, { k: "spoonful", name: "Spoonful of love" }, { k: "sip", name: "Sip happens" }, { k: "garage", name: "Motorcycle garage" }, { k: "eggs", name: "Farm fresh eggs" },
];
const rugs = [{ k: "football", name: "Football field" }, { k: "koi", name: "Koi garden" }, { k: "mixtape", name: "Mixtape" }, { k: "tiger", name: "Tiger in the clouds" }, { k: "soccer", name: "Soccer goal" }, { k: "coffee", name: "Turkish coffee" }];
const feet: [string, number, number][] = [["3 x 5.25 ft", 3, 5.25], ["4 x 6 ft", 4, 6], ["5 x 7 ft", 5, 7]];
/** What each tool does here, from its own documentation (December 2026). */
const tools: [string, string, string][] = [
  ["FLUX Outpainting", "Grows any side of the artwork", "Up to 4 megapixels, no prompt needed, then enlarged for print"],
  ["Ideogram 3.0 Reframe", "Fits a finished design to a new shape", "The artwork stays in the middle and the space around it is filled"],
  ["Midjourney Reframe", "Zooms out, moves and changes the shape", "Any custom shape, with written notes on what fills the new space"],
];
const file = (k: string) => `/t/w/size-${k}.webp`;
const load = (list: string[]) => Promise.all(list.map((k) => { const im = new Image(); im.src = file(k); return im.decode().catch(() => {}); }));
const row = "names flex gap-6 overflow-x-auto";
const pickName = (on: boolean) => `min-h-[44px] shrink-0 cursor-pointer whitespace-nowrap border-0 bg-transparent p-0 text-[17px] font-bold text-current decoration-[3px] underline-offset-[7px] hover:underline md:text-[19px] ${on ? "underline" : ""}`;

function Signs() {
  const root = useRef<HTMLElement>(null);
  const [on, setOn] = useState(0), [wide, setWide] = useState(false), [seen, setSeen] = useState(false), [play, setPlay] = useState(true);
  const look = useRef(() => { setSeen(true); return () => setSeen(false); });
  useWhileSeen(root, look.current, "-30%");
  useEffect(() => { if (calm()) setPlay(false); }, []);
  const s = signs[on];
  // Portrait, then landscape, then the next sign.
  useEffect(() => {
    if (!seen || !play) return;
    let gone = false; const next = (on + 1) % signs.length;
    if (wide) load([`${signs[next].k}-v`, `${signs[next].k}-h`]);
    const t = window.setTimeout(async () => {
      if (!wide) { setWide(true); return; }
      await load([`${signs[next].k}-v`, `${signs[next].k}-h`]);
      if (!gone) { setOn(next); setWide(false); }
    }, wide ? 4600 : 3000);
    return () => { gone = true; clearTimeout(t); };
  }, [on, wide, seen, play]);
  const choose = (i: number) => { setPlay(false); setOn(i); setWide(false); window.setTimeout(() => setWide(true), 900); };
  const shape = (label: string, w: boolean) => <button type="button" aria-pressed={wide === w} onClick={() => { setPlay(false); setWide(w); }} className={`flex min-h-[48px] cursor-pointer items-center gap-3 border-2 border-solid border-[#f6ead0] px-4 text-[17px] font-bold ${wide === w ? "bg-[#f6ead0] text-[#123c33]" : "bg-transparent text-[#f6ead0]"}`}><span aria-hidden="true" className={`block border-2 border-solid border-current ${w ? "h-[14px] w-[21px]" : "h-[21px] w-[14px]"}`} />{label}</button>;
  return (
    <section ref={root} id="sizes" data-group="range" data-bar="#123c33 #f6ead0" className="grid gap-[4vh] bg-[#123c33] px-[4vw] pb-[7vh] pt-[calc(60px+6vh)] text-[#f6ead0] md:min-h-[100svh] md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:grid-rows-[minmax(0,1fr)_auto] md:gap-x-[4vw]">
      <div className="grid content-start gap-5 md:content-center md:gap-7">
        <h2 className="big lg">Turned to fit, <br />never stretched</h2>
        <p className="lead md:max-w-[24em]">Signs are made both ways up. When the design can stay, AI fill grows the background to the new shape. When it can’t, the whole canvas is laid out again.</p>
        <div role="group" aria-label="Shape of the sign" className="flex flex-wrap gap-3">{shape("12 x 18 in", false)}{shape("18 x 12 in", true)}</div>
        <p aria-live={play ? "off" : "polite"} className="m-0 text-[19px] font-bold md:text-[22px]">{s.name}: {s.kept ? "same design, background extended" : "redrawn for the new shape"}</p>
      </div>
      <div className="grid min-h-0 place-items-center"><div className="turn" data-wide={wide || undefined}>{["v", "h"].map((d) => <img key={s.k + d} src={file(`${s.k}-${d}`)} alt={(d === "h") === wide ? `${s.name} metal sign, ${wide ? "landscape" : "portrait"}` : ""} loading="lazy" className={d} />)}</div></div>
      <div role="group" aria-label="Choose a sign" className={`${row} -mx-[4vw] pl-[4vw] pr-[max(4vw,108px)] md:col-span-2`}>{signs.map((x, i) => <button key={x.k} type="button" aria-pressed={i === on} onClick={() => choose(i)} className={pickName(i === on)}>{x.name}</button>)}</div>
    </section>
  );
}

function Rugs() {
  const [on, setOn] = useState(0), r = rugs[on];
  const pick = async (i: number) => { await load(feet.map((_, n) => `${rugs[i].k}-${n}`)); setOn(i); };
  return (
    <section id="rug-sizes" data-group="range" data-bar="#e7dccb #33210f" className="grid gap-[5vh] bg-[#e7dccb] px-[4vw] pb-[8vh] pt-[calc(60px+6vh)] text-[#33210f]">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
        <h2 className="big lg">Three rug sizes, <br />three layouts</h2>
        <p className="lead md:max-w-[23em]">A long rug is not a squeezed big rug. The artwork is made again for each size, so nothing gets squashed. Shown to scale.</p>
      </div>
      <div className="mx-auto flex w-full max-w-[min(1180px,calc(46svh*1.82))] items-end gap-[3%]">{feet.map(([label, w], n) => (
        <figure key={label} className="m-0 grid min-w-0 gap-3" style={{ flex: `${w} 1 0` }}>
          <img key={r.k} src={file(`${r.k}-${n}`)} alt={`${r.name} rug, ${label}`} loading="lazy" className="rug-in block w-full max-w-none" style={{ aspectRatio: `${w}/${feet[n][2]}`, animationDelay: `${n * 110}ms` }} />
          <figcaption className="text-[15px] font-bold md:text-[20px]">{label}</figcaption>
        </figure>))}
      </div>
      <div role="group" aria-label="Choose a rug" className={`${row} -mx-[4vw] pl-[4vw] pr-[max(4vw,108px)]`}>{rugs.map((x, i) => <button key={x.k} type="button" aria-pressed={i === on} onClick={() => pick(i)} className={pickName(i === on)}>{x.name}</button>)}</div>
      <div className="mt-[2vh] grid gap-5">
        <h3 className="big m-0 text-[clamp(28px,3.4vw,52px)]">What fills the new space</h3>
        <dl className="m-0 grid">{tools.map(([name, does, spec]) => <div key={name} className="grid gap-1 border-0 border-t-2 border-solid border-[#33210f] py-4 md:grid-cols-3 md:items-baseline md:gap-8"><dt className="text-[20px] font-bold md:text-[24px]">{name}</dt><dd className="m-0 text-[17px] font-bold md:text-[19px]">{does}</dd><dd className="m-0 text-[17px] leading-snug md:text-[19px]">{spec}</dd></div>)}</dl>
      </div>
    </section>
  );
}

/** How one design is made to fit another shape: signs that turn, and rugs in three sizes. */
export default function Sizes() { return <><Signs /><Rugs /></>; }
