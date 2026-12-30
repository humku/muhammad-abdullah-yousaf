"use client";
import { useEffect, useState, type FormEvent } from "react";
import { products as kinds } from "../themes/work";
import { slug } from "../show/nav";
import { whatsapp } from "./work";

const jobs = ["Listing images", "Consistent characters and consulting", "Book art", "Book formatting", "Something else"];
const products = [...kinds.map((k) => k.name!), "Other product", ...jobs];
const label = "grid content-start gap-2 text-[17px] font-bold";
const box = "min-h-[54px] w-full rounded-none border-0 bg-white px-4 py-2 text-[18px] font-normal text-[#101114] [color-scheme:light]";
const clamp = (v: string, max: number) => Math.min(max, Math.max(1, Math.floor(Number(v)) || 1));

export type Batch = { product: string; designs: number; images: number; counted: boolean };

export default function BriefForm({ onBatch }: { onBatch?: (b: Batch) => void }) {
  const [product, setProduct] = useState(products[0]);
  const [designs, setDesigns] = useState("20");
  const [images, setImages] = useState("7");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  // A button elsewhere on the site can choose the kind of work, as in /start?for=rugs.
  useEffect(() => { const want = new URLSearchParams(location.search).get("for"), hit = products.find((p) => slug(p) === want); if (hit) setProduct(hit); }, []);

  const d = clamp(designs, 5000);
  const n = clamp(images, 9);
  const counted = !jobs.includes(product);
  useEffect(() => { onBatch?.({ product, designs: d, images: n, counted }); }, [onBatch, product, d, n, counted]);
  const batch = !counted ? product : `${product}: ${d} ${d === 1 ? "design" : "designs"} × ${n} ${n === 1 ? "image" : "images"} = ${d * n} files`;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          message: form.get("message"),
          service: batch,
        }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="self-start text-xl">
        <h3 className="text-3xl font-extrabold tracking-tight">Your brief is in</h3>
        <p className="mt-3">{batch}. We will reply by email. If it is urgent, <a href={whatsapp} className="font-bold underline">message us on WhatsApp</a>.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <label htmlFor="product" className={`${label} sm:col-span-2`}>What do you need?
        <select id="product" value={product} onChange={(e) => setProduct(e.target.value)} className={box}>
          {products.map((p) => <option key={p}>{p}</option>)}
        </select>
      </label>
      {counted && <>
        <label htmlFor="designs" className={label}>Designs
          <input id="designs" type="number" inputMode="numeric" min={1} max={5000} value={designs} className={box}
            onChange={(e) => setDesigns(e.target.value)} onBlur={() => setDesigns(String(d))} />
        </label>
        <label htmlFor="images" className={label}>Images per design
          <input id="images" type="number" inputMode="numeric" min={1} max={9} value={images} className={box}
            onChange={(e) => setImages(e.target.value)} onBlur={() => setImages(String(n))} />
        </label>
        {!onBatch && <output htmlFor="designs images" className="text-lg sm:col-span-2"><b>{(d * n).toLocaleString("en-US")}</b> finished {d * n === 1 ? "image" : "images"}</output>}
      </>}
      <label htmlFor="name" className={label}>Name<input id="name" name="name" autoComplete="name" required maxLength={120} className={box} /></label>
      <label htmlFor="email" className={label}>Email<input id="email" name="email" type="email" autoComplete="email" required maxLength={200} className={box} /></label>
      <label htmlFor="message" className={`${label} sm:col-span-2`}>About the project
        <textarea id="message" name="message" rows={5} required maxLength={4000} className={box} />
      </label>
      <div className="grid justify-items-start gap-3 sm:col-span-2">
        <button disabled={status === "sending"} className="act disabled:opacity-60"><span>{status === "sending" ? "Sending…" : "Send brief"}</span></button>
        {status === "error" && <p role="alert" className="font-bold">That didn&apos;t send. Try again, or <a href={whatsapp} className="underline">send it on WhatsApp</a>.</p>}
      </div>
    </form>
  );
}
