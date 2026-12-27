import type { CSSProperties, ReactNode } from "react";
import type { SkillId } from "@/data/content";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

const effects: Record<SkillId, ReactNode> = {
  c: (
    <>
      {["'A'", "'n'", "'i'", "'l'", "'\\0'"].map((value, i) => (
        <g key={i} transform={`translate(${12 + i * 60} 62)`}>
          <rect className="box" width="54" height="50" rx="6" />
          <text x="27" y="30" textAnchor="middle">{value}</text>
          <text className="soft" x="27" y="72" textAnchor="middle" fontSize="11">{`0x${(0x40 + i).toString(16)}`}</text>
        </g>
      ))}
      <g className="fx-hop">
        <rect className="lit" x="12" y="62" width="54" height="50" rx="6" />
        <text x="39" y="26" textAnchor="middle">*p</text>
        <path className="wire-acc" d="M39 33v20m-6-7 6 7 6-7" />
      </g>
    </>
  ),
  cpp: (
    <>
      <rect className="lit" x="14" y="38" width="112" height="86" rx="8" />
      <text x="28" y="62">class Key</text>
      <path className="wire" d="M14 74h112" />
      <text className="soft" x="28" y="94">char label</text>
      <text className="soft" x="28" y="112">press()</text>
      {["A", "N", "I"].map((label, i) => (
        <g key={label}>
          <path className="wire-acc fx-draw" pathLength={1} style={v({ "--i": i })} d={`M126 81C165 81 165 ${34 + i * 47} 206 ${34 + i * 47}`} />
          <g className="fx-pop" style={v({ "--i": i + 1 })}>
            <rect className="box" x="210" y={15 + i * 47} width="96" height="38" rx="8" />
            <text x="258" y={39 + i * 47} textAnchor="middle">{`Key('${label}')`}</text>
          </g>
        </g>
      ))}
    </>
  ),
  java: (
    <>
      <rect className="box" x="6" y="58" width="84" height="46" rx="8" />
      <text x="48" y="86" textAnchor="middle">.java</text>
      <path className="wire" d="M90 81h28M202 81h18V32h22M220 81h22M220 81v49h22" />
      <rect className="lit" x="118" y="58" width="84" height="46" rx="8" />
      <text x="160" y="86" textAnchor="middle">.class</text>
      {["Windows", "macOS", "Linux"].map((os, i) => (
        <g key={os}>
          <rect className="box" x="242" y={14 + i * 49} width="74" height="36" rx="8" />
          <text x="279" y={37 + i * 49} textAnchor="middle" fontSize="12">{os}</text>
          <circle className="acc fx-send" style={v({ "--dx": "36px", "--dy": `${(i - 1) * 49}px`, "--i": i })} cx="205" cy="81" r="5" />
        </g>
      ))}
    </>
  ),
  html: (
    <>
      {[
        [12, 12, 296, 138, "<main>"],
        [30, 42, 118, 96, "<nav>"],
        [162, 42, 130, 96, "<article>"],
        [178, 74, 98, 48, "<h1>"],
      ].map(([x, y, w, h, tag], i) => (
        <g key={String(tag)} className="fx-pop" style={v({ "--i": i })}>
          <rect className={i === 3 ? "lit" : "box"} x={x} y={y} width={w} height={h} rx="6" />
          <text x={Number(x) + 10} y={Number(y) + 21} className={i === 3 ? "" : "soft"}>{tag}</text>
        </g>
      ))}
    </>
  ),
  css: (
    <>
      {[
        [40, 20, "60px", "8px", "#4d9dff"],
        [100, 20, "120px", "8px", "#58e1ff"],
        [40, 80, "60px", "14px", "#9a7bff"],
        [100, 80, "120px", "14px", "#3b7bff"],
      ].map(([x, y, dx, dy, c], i) => (
        <rect key={i} className="fx-style" style={v({ "--dx": dx, "--dy": dy, "--c": c, "--i": i })} x={x} y={y} width="54" height="54" rx="2" />
      ))}
    </>
  ),
  js: (
    <>
      {[0, 1, 2].map((i) => (
        <circle key={i} className="wire-acc fx-ripple" style={v({ "--i": i })} cx="80" cy="81" r="62" />
      ))}
      <rect className="lit" x="38" y="60" width="84" height="42" rx="10" />
      <text x="80" y="86" textAnchor="middle">Click</text>
      <circle className="acc fx-send" style={v({ "--dx": "66px", "--dy": "0px" })} cx="128" cy="81" r="5" />
      <g className="fx-pop" style={v({ "--i": 2 })}>
        <rect className="box" x="206" y="52" width="106" height="58" rx="10" />
        <text x="259" y="86" textAnchor="middle">Hi, Anil!</text>
      </g>
    </>
  ),
  git: (
    <>
      <path className="wire" d="M20 112h280" />
      <path className="wire-acc fx-draw" pathLength={1} d="M80 112C110 112 104 48 136 48h56c34 0 28 64 60 64" />
      {[30, 80, 160, 252, 292].map((x) => (
        <circle key={x} cx={x} cy="112" r="8" fill="#5a70c0" />
      ))}
      {[136, 190].map((x, i) => (
        <circle key={x} className="acc fx-pop" style={v({ "--i": i + 1 })} cx={x} cy="48" r="9" />
      ))}
      <text className="soft" x="20" y="142">main</text>
      <text x="140" y="26">feature</text>
    </>
  ),
  github: (
    <>
      <rect className="lit" x="110" y="50" width="100" height="62" rx="10" />
      <text x="160" y="78" textAnchor="middle">anil /</text>
      <text x="160" y="97" textAnchor="middle">repo</text>
      {[
        [38, 30, 78, 34],
        [38, 132, 78, -34],
        [282, 30, -78, 34],
        [282, 132, -78, -34],
      ].map(([x, y, dx, dy], i) => (
        <g key={i}>
          <path className="wire" d={`M${x} ${y}l${dx} ${dy}`} />
          <circle className="box" cx={x} cy={y} r="17" style={{ fill: "#14204e" }} />
          <path className="wire" strokeWidth="2" d={`M${x - 6} ${y + 4}l-4-4 4-4m12 0 4 4-4 4`} />
          <circle className="acc fx-send" style={v({ "--dx": `${dx * 0.86}px`, "--dy": `${dy * 0.86}px`, "--i": i * 1.5 })} cx={x} cy={y} r="5" />
        </g>
      ))}
    </>
  ),
  vscode: (
    <>
      <rect className="box" x="10" y="12" width="300" height="138" rx="10" />
      {[38, 62].map((y, i) => (
        <g key={y}>
          <text className="soft" x="24" y={y}>{i + 1}</text>
          <rect x="46" y={y - 9} width={i ? 118 : 168} height="8" rx="4" fill="#5a70c0" />
        </g>
      ))}
      <text className="soft" x="24" y="88">3</text>
      <rect x="46" y="79" width="46" height="8" rx="4" fill="#5a70c0" />
      <rect className="acc fx-type" x="96" y="74" width="3" height="18" />
      <g className="fx-suggest">
        <rect x="150" y="98" width="146" height="44" rx="6" fill="#1c2a63" stroke="#5a70c0" />
        <rect x="152" y="100" width="142" height="20" rx="4" fill="#2563f0" />
        <text x="162" y="114" fontSize="12">addEventListener</text>
        <text x="162" y="135" fontSize="12" className="soft">appendChild</text>
      </g>
    </>
  ),
};

export function SkillEffect({ id, color }: { id: SkillId; color: string }) {
  return (
    <svg viewBox="0 0 320 162" className="fx" style={v({ "--accent": color })} aria-hidden="true">
      {effects[id]}
    </svg>
  );
}
