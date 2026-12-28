import { Characters } from "@/components/show/pages";
import { about, Frame, trail } from "../frame";

export const metadata = about("/characters", "Consistent characters and mascots", "One character with the same face in every picture, made for you or taught in Midjourney. Mascots, heroes and picture book casts.");
export default function Page() { return <Frame paper="characters" data={[trail(["Characters", "/characters"])]}><Characters /></Frame>; }
