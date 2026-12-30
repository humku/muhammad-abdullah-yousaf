import type { ReactNode } from "react";
import { Hello } from "./Kitty";

export type Line = [label: string, href: string, count: number | string];

/** The first thing on every catalogue page: what it is, and a menu of what is on it. The awning is the one from the café on the landing page. */
export default function Cover({ say, title, line, menu, long, children }: { say: string; title: ReactNode; line: string; menu: Line[]; long?: boolean; children?: ReactNode }) {
  return (
    <section className="cover">
      <div className="awning" aria-hidden="true" />
      <div className="cover-in">
        <div className="grid justify-items-start gap-5"><Hello say={say} /><h1 className={`big ${long ? "lg" : "xl"}`}>{title}</h1><p className="lead">{line}</p>{children}</div>
        <nav aria-label="On this page" className="board-menu"><b className="fat">On the menu</b>{menu.map(([label, href, count]) => <a key={href} href={href}><span>{label}</span><i aria-hidden="true" /><small>{count}</small></a>)}</nav>
      </div>
    </section>
  );
}
