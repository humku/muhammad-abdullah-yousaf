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

/** The same work on a phone, a listing and a banner. The picture stays whole, over a soft copy of itself. */
export function ScreenSizes({ shot }: { shot: Shot }) {
  const tall = shot.fit && ratioOf(shot) < 0.9; // a tall picture gets one big card, a banner would leave it tiny
  const cuts = [[0, 0, 300, 700, 40], ...(tall ? [[330, 0, 430, 700, 0]] : [[330, 0, 430, 430, 0], [330, 460, 430, 240, 0]])];
  return (
    <svg viewBox="0 0 760 700" role="img" aria-label={`${shot.alt}, sized for a phone and a listing`} className="block h-full w-full">
      {cuts.map(([x, y, w, h, round], i) => {
        const e = i ? 0 : 10, id = `cut-${shot.k}-${i}`, pad = e + (shot.fit ? 14 : 0);
        return (
          <g key={i}>
            {!i && <rect x={x} y={y} width={w} height={h} rx={round} fill="#0a0a0a" />}
            <clipPath id={id}><rect x={x + e} y={y + e} width={w - e * 2} height={h - e * 2} rx={round && round - 8} /></clipPath>
            <g clipPath={`url(#${id})`}><rect x={x} y={y} width={w} height={h} fill={shot.bg ?? "#0a0a0a"} />{!shot.fit && <image href={`/t/s/${shot.k}.webp`} x={x - 20} y={y - 20} width={w + 40} height={h + 40} preserveAspectRatio="xMidYMid slice" opacity=".6" style={{ filter: "blur(10px)" }} />}<image href={src(shot.k)} x={x + pad} y={y + pad} width={w - pad * 2} height={h - pad * 2} preserveAspectRatio="xMidYMid meet" /></g>
            {!i && <rect x={x + w / 2 - 38} y={y + 22} width="76" height="20" rx="10" fill="#0a0a0a" />}
          </g>
        );
      })}
    </svg>
  );
}
