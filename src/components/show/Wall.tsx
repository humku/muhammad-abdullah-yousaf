"use client";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ratioOf } from "../themes/Views";
import type { Work } from "../themes/work";

/** Tiles in columns that all end at the same height. Every picture keeps its own shape. `at` gives the number of columns from each screen width up. */
export default function Wall({ works, at, note = 0, children }: { works: Work[]; at: [number, number][]; note?: number; children: (w: Work) => ReactNode }) {
  const [cols, setCols] = useState(at[0][1]);
  useEffect(() => {
    const look = () => setCols(at.filter(([w]) => innerWidth >= w).at(-1)![1]);
    look(); addEventListener("resize", look); return () => removeEventListener("resize", look);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const split = useMemo(() => {
    const all = Array.from({ length: cols }, () => ({ tall: 0, has: [] as number[] }));
    // Tallest first, each into the shortest column. Then every column goes back to the usual order.
    works.map((w, i) => ({ i, h: 1 / ratioOf(w.shots[w.face ?? 0]) + 0.32 + note })).sort((a, b) => b.h - a.h || a.i - b.i)
      .forEach(({ i, h }) => { const c = all.reduce((x, y) => (y.tall < x.tall - 0.001 ? y : x)); c.tall += h; c.has.push(i); });
    return all.map((c) => c.has.sort((a, b) => a - b)).sort((a, b) => a[0] - b[0]);
  }, [cols, works, note]);
  return <div className="flex gap-3 md:gap-5">{split.map((c) => <div key={c[0]} className="flex min-w-0 flex-1 flex-col justify-between gap-7 md:gap-9">{c.map((i) => <div key={works[i].id}>{children(works[i])}</div>)}</div>)}</div>;
}
