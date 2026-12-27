import { src, type Shot } from "./work";

export const ratioOf = (s: Shot) => { const [w, h] = (s.ratio ?? "1").split("/").map(Number); return w / (h || 1); };
const sheet = (s: Shot) => { const r = ratioOf(s), w = Math.sqrt(300000 * r), h = w / r; return { w, h, W: w + 92, H: h + 126 }; };
/** Width over height of a print sheet, so its tile can match. */
export const sheetRatio = (s: Shot) => { const { W, H } = sheet(s); return W / H; };

/** The artwork as it leaves for the printer: paper, crop marks and ink patches. */
export function PrintSheet({ shot }: { shot: Shot }) {
  const { w, h, W, H } = sheet(shot), m = 46;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${shot.alt}, laid out as a print sheet`} className="block h-full w-full">
      <rect width={W} height={H} fill="#fff" />
      <image href={src(shot.k)} x={m} y={m} width={w} height={h} preserveAspectRatio="xMidYMid slice" />
      <path d={[[m, m, -1, -1], [m + w, m, 1, -1], [m, m + h, -1, 1], [m + w, m + h, 1, 1]].map(([x, t, dx, dy]) => `M${x + dx * 8} ${t}h${dx * 24}M${x} ${t + dy * 8}v${dy * 24}`).join("")} stroke="#111" strokeWidth="1.5" fill="none" />
      {["#00aeef", "#ec008c", "#fff200", "#111"].map((c, i) => <rect key={c} x={m + 44 + i * 30} y={H - 42} width="30" height="20" fill={c} />)}
      <g transform={`translate(${W - m - 54} ${H - 32})`} stroke="#111" strokeWidth="1.5" fill="none"><circle r="8" /><path d="M-14 0h28M0-14v28" /></g>
    </svg>
  );
}
