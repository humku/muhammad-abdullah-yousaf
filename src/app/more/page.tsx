import { More } from "@/components/show/pages";
import { about, Frame, trail } from "../frame";

export const metadata = about("/more", "Moving pictures, thumbnails and photo work", "Looping clips, YouTube thumbnails, phone photos turned into product photos, and more client work.");
export default function Page() { return <Frame paper="more" data={[trail(["More work", "/more"])]}><More /></Frame>; }
