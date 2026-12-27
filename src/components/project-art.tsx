import type { ReactNode } from "react";
import type { Project } from "@/data/content";

const art: Record<Project["id"], ReactNode> = {
  bank: (
    <>
      <g className="a-up">
        <rect x="52" y="46" width="150" height="94" rx="12" fill="#2563f0" />
        <rect x="68" y="66" width="28" height="20" rx="4" fill="#ffd98a" />
        <rect x="68" y="104" width="76" height="8" rx="4" fill="#a9c4ff" />
        <circle cx="172" cy="118" r="10" fill="#58e1ff" opacity=".8" />
        <circle cx="184" cy="118" r="10" fill="#9a7bff" opacity=".8" />
      </g>
      <g>
        <rect x="150" y="98" width="198" height="116" rx="12" fill="#0f193f" stroke="#4a5fae" />
        {[
          [118, 104, "#58e1ff"],
          [142, 72, "#9a7bff"],
          [166, 126, "#58e1ff"],
          [190, 54, "#9a7bff"],
        ].map(([y, w, c], i) => (
          <g key={i}>
            <circle cx="170" cy={Number(y) + 4} r="6" fill={String(c)} />
            <rect className="a-grow" x="186" y={y} width={w} height="8" rx="4" fill="#5f79d6" />
          </g>
        ))}
      </g>
    </>
  ),
  login: (
    <>
      <g className="a-left">
        <rect x="66" y="34" width="150" height="172" rx="14" fill="#1a2763" stroke="#4a5fae" />
        <circle cx="141" cy="72" r="17" fill="#6f8dff" />
        <path d="M108 124c4-22 62-22 66 0z" fill="#6f8dff" />
        <rect x="86" y="140" width="110" height="14" rx="5" fill="#0b1230" />
        <rect x="86" y="162" width="110" height="14" rx="5" fill="#0b1230" />
      </g>
      <g className="a-right">
        <rect x="176" y="54" width="158" height="156" rx="14" fill="#0f193f" stroke="#58a0ff" />
        <path d="M238 92v-9a17 17 0 0 1 34 0v9" fill="none" stroke="#58e1ff" strokeWidth="6" />
        <rect x="228" y="90" width="54" height="36" rx="8" fill="#58e1ff" />
        <circle cx="255" cy="106" r="5" fill="#0b1230" />
        <rect x="196" y="140" width="118" height="16" rx="5" fill="#070c22" stroke="#4a5fae" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle key={i} className="a-show" style={{ transitionDelay: `${i * 70}ms` }} cx={208 + i * 12} cy="148" r="3.4" fill="#e9efff" />
        ))}
        <rect x="196" y="170" width="118" height="22" rx="7" fill="#2563f0" />
      </g>
    </>
  ),
  portfolio: (
    <>
      <ellipse cx="200" cy="206" rx="140" ry="14" fill="#2563f0" opacity=".25" />
      <g className="a-up">
        <rect x="104" y="38" width="192" height="116" rx="10" fill="#0a1230" stroke="#6f8dff" strokeWidth="3" />
        {[
          [58, 60, "#b197ff"],
          [76, 104, "#5fdcff"],
          [94, 82, "#7fe8c8"],
          [112, 128, "#7fb0ff"],
          [130, 48, "#ffc27a"],
        ].map(([y, w, c], i) => (
          <rect key={i} className="a-grow" x="122" y={y} width={w} height="7" rx="3.5" fill={String(c)} />
        ))}
      </g>
      <path d="M190 154h20v26h28v6h-76v-6h28z" fill="#33448c" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect key={i} x={132 + i * 17.4} y="192" width="14" height="10" rx="3" fill={i % 3 ? "#35468f" : "#3b7bff"} />
      ))}
      <g className="a-right">
        <path d="m330 56 20 12v23l-20 12-20-12V68z" fill="none" stroke="#58e1ff" strokeWidth="2.5" />
      </g>
      <g className="a-left">
        <circle cx="66" cy="96" r="17" fill="none" stroke="#9a7bff" strokeWidth="8" />
      </g>
    </>
  ),
  business: (
    <>
      <g>
        <rect x="58" y="36" width="224" height="148" rx="10" fill="#0f193f" stroke="#4a5fae" strokeWidth="2" />
        <path d="M58 58h224" stroke="#4a5fae" strokeWidth="2" />
        <rect x="74" y="72" width="92" height="12" rx="4" fill="#e9efff" />
        <rect x="74" y="92" width="66" height="7" rx="3.5" fill="#5f79d6" />
        <rect x="74" y="110" width="46" height="16" rx="5" fill="#2563f0" />
        <rect x="180" y="72" width="86" height="54" rx="6" fill="#33448c" />
        {[74, 140, 206].map((x) => (
          <rect key={x} x={x} y="140" width="60" height="30" rx="6" fill="#1d2b66" />
        ))}
      </g>
      <g className="a-right">
        <rect x="236" y="84" width="84" height="122" rx="9" fill="#131e4d" stroke="#6f8dff" strokeWidth="2" />
        <rect x="248" y="98" width="60" height="32" rx="5" fill="#33448c" />
        <rect x="248" y="138" width="46" height="8" rx="4" fill="#e9efff" />
        <rect x="248" y="154" width="60" height="16" rx="5" fill="#1d2b66" />
        <rect x="248" y="176" width="60" height="16" rx="5" fill="#1d2b66" />
      </g>
      <g className="a-up">
        <rect x="308" y="124" width="46" height="88" rx="8" fill="#1a2763" stroke="#58e1ff" strokeWidth="2" />
        <rect x="315" y="136" width="32" height="20" rx="4" fill="#33448c" />
        <rect x="315" y="162" width="24" height="6" rx="3" fill="#e9efff" />
        <rect x="315" y="174" width="32" height="12" rx="4" fill="#2563f0" />
      </g>
    </>
  ),
};

export function ProjectArt({ id }: { id: Project["id"] }) {
  return (
    <svg viewBox="0 0 400 240" className="art" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {art[id]}
    </svg>
  );
}
