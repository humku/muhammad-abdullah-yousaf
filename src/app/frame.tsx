import type { Metadata } from "next";
import { Bagel_Fat_One, Nunito } from "next/font/google";
import type { CSSProperties, ReactNode } from "react";
import Paw from "@/components/show/Paw";
import { Footer, JsonLd } from "@/components/site/Chrome";
import { site } from "@/components/site/studio";
import "@/components/show/show.css";
import "@/components/themes/themes.css";
import "@/components/cat/cat.css";

const fat = Bagel_Fat_One({ weight: "400", subsets: ["latin"], display: "swap", variable: "--fat" });
const round = Nunito({ subsets: ["latin"], display: "swap", variable: "--round" });

/** The catalogue: one colour for each page, taken from the part of the landing page it belongs to. */
const papers = { products: ["#bdf0d6", "#0c4434", "#ff7e9d"], listings: ["#cbb7ff", "#24124f", "#7b3fe4"], characters: ["#ffc2dc", "#3a0d3f", "#ff5fa2"], books: ["#ffd9a8", "#4a1f00", "#ff8a4c"], more: ["#a9d8ff", "#0a2748", "#2f7de0"], start: ["#fff3bf", "#3d2a00", "#ff7e9d"], about: ["#d9f099", "#26350a", "#7b3fe4"] };

/** What every page shares around its own content. */
export const Frame = ({ data, paper, children }: { data?: object[]; paper?: keyof typeof papers; children: ReactNode }) => (
  <div className={`show kit ${paper ? "inner" : "home"} ${fat.variable} ${round.variable}`} data-page={paper && papers[paper].slice(0, 2).join(" ")} style={paper && ({ "--page": papers[paper][0], "--ink": papers[paper][1], "--stripe": papers[paper][2] } as CSSProperties)}><Paw late={!!paper} />{data && <JsonLd data={data} />}{children}{paper && <Footer />}</div>
);

/** Where a page sits, for search engines. */
export const trail = (...steps: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [[site.name, ""] as [string, string], ...steps].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: site.url + path })),
});

export const about = (url: string, title: string, description: string, image: { url: string; width: number; height: number } = { url: "/share/cover.jpg", width: 1200, height: 630 }): Metadata => ({
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", siteName: site.name, images: [image] },
});
