import { Start } from "@/components/show/pages";
import { faqData } from "@/components/site/Chrome";
import { faqs } from "@/components/site/studio";
import { about, Frame, trail } from "../frame";

export const metadata = about("/start", "Start a project", "Tell us what you sell and how many designs you need. You get a plan and a quote back.");
export default function Page() { return <Frame paper="start" data={[trail(["Start a project", "/start"]), faqData(faqs)]}><Start /></Frame>; }
