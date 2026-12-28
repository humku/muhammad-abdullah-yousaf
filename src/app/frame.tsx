import type { Metadata } from "next";
import { Bagel_Fat_One, Nunito } from "next/font/google";
import type { ReactNode } from "react";
import Paw from "@/components/show/Paw";
import { Footer, JsonLd } from "@/components/site/Chrome";
import { site } from "@/components/site/studio";
import "@/components/show/show.css";
import "@/components/themes/themes.css";
import "@/components/cat/cat.css";

const fat = Bagel_Fat_One({ weight: "400", subsets: ["latin"], display: "swap", variable: "--fat" });
const round = Nunito({ subsets: ["latin"], display: "swap", variable: "--round" });

/** What every page shares around its own content. */
export const Frame = ({ data, home, children }: { data?: object[]; home?: boolean; children: ReactNode }) => (
  <div className={`show kit ${home ? "home" : "inner"} ${fat.variable} ${round.variable}`}><Paw late={!home} />{data && <JsonLd data={data} />}{children}<Footer /></div>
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
