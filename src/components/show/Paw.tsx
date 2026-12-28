"use client";
import Cat from "./Cat";
import { useCallback, useEffect, useRef, useState } from "react";

type Dropper = { open: () => Promise<{ sRGBHex: string }> };
const kinds = ["beans", "open", "press"] as const;
const saved = "paw-colour";

/** Turns the plain white paw into one with fur of the given colour. The toe beans stay pink. Nothing leaves the visitor's browser. */
async function dye(hex: string) {
  const want = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const light = want[0] * 0.3 + want[1] * 0.59 + want[2] * 0.11, lift = Math.max(0, 44 - light);
  const fur = want.map((v) => Math.min(255, v + lift));
  const looks = await Promise.all([...kinds, "cat" as const].map(async (kind) => {
    const im = new Image(); im.src = `/cursor/plain-${kind}.png`; await im.decode();
    const big = document.createElement("canvas"); big.width = im.width; big.height = im.height;
    const g = big.getContext("2d")!; g.drawImage(im, 0, 0);
    const px = g.getImageData(0, 0, big.width, big.height), d = px.data;
    for (let i = 0; i < d.length; i += 4) {
      const hi = Math.max(d[i], d[i + 1], d[i + 2]), lo = Math.min(d[i], d[i + 1], d[i + 2]);
      if (!d[i + 3]) continue;
      const bean = hi > 130 ? Math.min(1, Math.max(0, ((hi - lo) / hi - 0.14) / 0.12)) : 0;
      const y = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / 236;
      // Dark fur gets a pale rim, so the paw never disappears into a dark page.
      const rim = light < 80 && hi < 120 && d[i + 3] < 250;
      for (let c = 0; c < 3; c++) {
        const hair = rim ? 238 : Math.min(255, fur[c] * y ** 1.35 + (light < 110 ? Math.max(0, y - 0.86) * 150 : 0));
        d[i + c] = hair * (1 - bean) + d[i + c] * bean;
      }
    }
    g.putImageData(px, 0, 0);
    const small = document.createElement("canvas"); small.width = im.width / 2; small.height = im.height / 2;
    const s = small.getContext("2d")!; s.imageSmoothingQuality = "high"; s.drawImage(big, 0, 0, small.width, small.height);
    return [kind, small.toDataURL(), big.toDataURL()] as const;
  }));
  return looks;
}

/** The visitor's cursor is a cat paw, and it can take the colour of their own desktop. A page cannot see a desktop by itself, so they click it once. */
export default function Paw({ late }: { late?: boolean }) {
  const [past, setPast] = useState(!late);
  useEffect(() => {
    if (!late) return;
    const look = () => setPast(scrollY > innerHeight * 0.9 && scrollY + innerHeight < document.documentElement.scrollHeight - innerHeight);
    look(); addEventListener("scroll", look, { passive: true }); return () => removeEventListener("scroll", look);
  }, [late]);
  const [colour, setColour] = useState<string | null>(null), [face, setFace] = useState("/cursor/cat.png"), [show, setShow] = useState(false), [can, setCan] = useState(false);
  const box = useRef<HTMLDivElement>(null), turn = useRef(0);
  const wear = useCallback(async (hex: string | null) => {
    const mine = ++turn.current, root = document.documentElement.style;
    setColour(hex);
    try { if (hex) localStorage.setItem(saved, hex); else localStorage.removeItem(saved); } catch {}
    if (!hex) { kinds.forEach((k) => root.removeProperty(`--paw-${k}`)); setFace("/cursor/cat.png"); return; }
    const looks = await dye(hex).catch(() => null);
    if (!looks || mine !== turn.current) return;
    looks.slice(0, 3).forEach(([k, one, two]) => root.setProperty(`--paw-${k}`, `image-set(url(${one}) 1x, url(${two}) 2x)`));
    setFace(looks[3][2]);
  }, []);
  useEffect(() => {
    setCan("EyeDropper" in window);
    try { const hex = localStorage.getItem(saved); if (hex && /^#[0-9a-f]{6}$/i.test(hex)) wear(hex); } catch {}
  }, [wear]);
  useEffect(() => {
    if (!show) return;
    const out = (e: Event) => { if (!box.current!.contains(e.target as Node)) setShow(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setShow(false); };
    addEventListener("pointerdown", out); addEventListener("keydown", key);
    return () => { removeEventListener("pointerdown", out); removeEventListener("keydown", key); };
  }, [show]);
  const drop = async () => {
    try { const { sRGBHex } = await new (window as unknown as { EyeDropper: new () => Dropper }).EyeDropper().open(); await wear(sRGBHex); } catch { /* they pressed Escape */ }
  };
  return (
    <div ref={box} data-away={!past || undefined} className="paw-box fixed bottom-2 right-1.5 z-40 text-[#101114]">
      {show && <div id="paw-panel" className="absolute bottom-[100px] right-1 grid w-[290px] gap-3 bg-white p-5 shadow-[0_12px_40px_rgba(0,0,0,.28)]">
        <p className="m-0 text-[20px] font-extrabold leading-tight">Match your paw and the cat to your desktop</p>
        {can ? <><p className="m-0 text-[16px] leading-snug">Make this window smaller so your wallpaper shows. Then press the button and click the wallpaper.</p>
          <button type="button" onClick={drop} className="act [--b:#101114] [--c:#ffffff]"><span>Pick from my desktop</span></button></>
          : <p className="m-0 text-[16px] leading-snug">Choose the colour closest to your wallpaper.</p>}
        <label className="flex min-h-[44px] items-center justify-between gap-3 text-[16px] font-semibold">Choose a colour<input type="color" value={colour ?? "#8a929c"} onChange={(e) => wear(e.target.value)} className="h-9 w-14 border-0 bg-transparent p-0" /></label>
        {colour && <button type="button" onClick={() => wear(null)} className="text justify-self-start">Use the first colours again</button>}
      </div>}
      <button type="button" aria-label="Match the paw to your desktop" title="Match the paw to your desktop" aria-expanded={show} aria-controls="paw-panel" onClick={() => setShow(!show)} className="block border-0 bg-transparent p-0"><Cat fur={face} colour={colour} /></button>
    </div>
  );
}
