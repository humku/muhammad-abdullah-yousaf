import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { all, pageOf, slug } from "@/components/show/nav";
import Product from "@/components/show/Product";
import { about, Frame, trail } from "../../frame";

type Props = { params: { slug: string } };
const find = (s: string) => all.find((w) => slug(w.name!) === s);

export const dynamicParams = false;
export const generateStaticParams = () => all.map((w) => ({ slug: slug(w.name!) }));
export function generateMetadata({ params }: Props): Metadata {
  const w = find(params.slug);
  return w ? about(pageOf(w), `${w.name}: designs and listing images`, `${w.line} ${w.shots.length} designs and a full Amazon listing set.`, { url: `/share/p/${w.id}.jpg`, width: 1200, height: 630 }) : {};
}
export default function Page({ params }: Props) {
  const w = find(params.slug);
  if (!w) notFound();
  return <Frame paper="products" data={[trail(["Products", "/products"], [w.name!, pageOf(w)])]}><Product id={w.id} /></Frame>;
}
