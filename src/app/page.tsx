import Landing from "@/components/cat/CatPage";
import { founder, site, studio } from "@/components/site/studio";
import { Frame } from "./frame";

const data = [
  studio, founder,
  { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: site.url, publisher: { "@id": `${site.url}/#studio` } },
];

export default function Home() {
  return (
    <Frame data={data}>
      {/* Discord builds its own card, with ten pictures and buttons, from this file. Other apps use the cover picture. */}
      <link rel="discord:component-embed" type="application/json" href={`${site.url}/share/discord.json`} />
      <Landing />
    </Frame>
  );
}
