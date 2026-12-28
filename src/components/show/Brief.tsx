"use client";
import { useMemo, useState } from "react";
import { Hello } from "../cat/Kitty";
import BriefForm from "../site/BriefForm";
import { whatsapp } from "../site/work";
import { products } from "../themes/work";

/** The batch being asked for, drawn as a pile that grows with the numbers in the form. */
export default function Brief() {
  const [batch, setBatch] = useState({ product: products[0].name!, designs: 20, images: 7, counted: true });
  const work = products.find((p) => p.name === batch.product);
  const pile = useMemo(() => Array.from({ length: Math.min(batch.counted ? batch.designs : 0, 96) }, (_, i) => i), [batch.counted, batch.designs]);
  const total = batch.designs * batch.images;
  const face = work ? work.shots.map((s) => (s.spin ? `/t/s/pad-${s.spin}.webp` : `/t/s/${s.k}.webp`)) : null;
  return (
    <section id="brief" data-bar="#ff9fd0 #3a0d3f" className="grid gap-[6vh] bg-[#ff9fd0] px-[4vw] pb-[10vh] pt-[calc(60px+6vh)] text-[#3a0d3f] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-[6vw]">
      <div className="grid content-start gap-6">
        <Hello say="Tell me everything." /><h1 className="big lg">Tell us what you need</h1>
        <p className="lead">Batches are priced by product type, number of designs and images per design. Bulk orders get a lower rate per design. You get a plan and a quote back.</p>
        {batch.counted && <div className="mt-[1vh] grid gap-4">
          <p className="big md m-0" aria-live="polite">{batch.designs.toLocaleString("en-US")} {batch.designs === 1 ? "design" : "designs"}, {total.toLocaleString("en-US")} {total === 1 ? "image" : "images"}</p>
          <div aria-hidden="true" className="flex flex-wrap gap-1.5">{pile.map((i) => <span key={`${batch.product}${i}`} className="pop grid h-[46px] w-[46px] place-items-center overflow-hidden bg-white/85 md:h-[54px] md:w-[54px]" style={{ animationDelay: `${Math.min(i, 40) * 14}ms`, animationFillMode: "backwards" }}>{face && <img src={face[i % face.length]} alt="" loading="lazy" className="h-full w-full object-contain" />}</span>)}{batch.designs > 96 && <span className="self-center pl-2 text-[18px] font-bold">and {(batch.designs - 96).toLocaleString("en-US")} more</span>}</div>
        </div>}
        <p className="lead">Prefer to chat? <a href={whatsapp} className="font-bold underline underline-offset-4">Message us on WhatsApp</a>.</p>
      </div>
      <div className="paper self-start"><BriefForm onBatch={setBatch} /></div>
    </section>
  );
}
