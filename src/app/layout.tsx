import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { site } from "@/components/site/studio";
import "./site.css";

const font = Archivo({ subsets: ["latin"], axes: ["wdth"], display: "swap", variable: "--text" });

const title = `${site.name} | Product designs and listing images for Amazon brands`;
const description =
  "Market research, product designs and full listing image sets for Amazon and e-commerce brands, made in batches and delivered ready to print and upload.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website", siteName: site.name, images: [{ url: "/share/cover.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.variable}>
      {/* Discord builds its own card, with ten pictures and buttons, from this file. Other apps use the cover picture. */}
      <head><link rel="discord:component-embed" type="application/json" href={`${site.url}/share/discord.json`} /></head>
      <body>{children}</body>
    </html>
  );
}
