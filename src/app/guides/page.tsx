import { Guides } from "@/components/show/Guide";
import { guides, guideUrl } from "@/components/show/guides";
import { site } from "@/components/site/studio";
import { about, Frame, trail } from "../frame";

export const metadata = about("/guides", "Guides for Amazon sellers and authors", "Short guides on Amazon listing images, consistent AI characters and resizing designs for print, explained with finished work.");
export default function Page() {
  return <Frame paper="start" data={[{ "@type": "ItemList", name: "Guides", itemListElement: guides.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: g.title, url: site.url + guideUrl(g) })) }, trail(["Guides", "/guides"])]}><Guides /></Frame>;
}
