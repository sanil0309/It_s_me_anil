import type { programs } from "@/data/programs";

export const SCREEN_W = 860;
export const SCREEN_H = 560;

const colors = { text: "#dbe5ff", keyword: "#b197ff", string: "#7fe8c8", number: "#ffc27a", type: "#5fdcff", call: "#7fb0ff", dim: "#6478b8" };
const keywords = /^(int|return|const|char|for|auto|public|class|static|void|using)$/;
const types = /^(std|string|vector|String|System|Anil|include|main)$/;
const token = /("(?:\\.|[^"])*"?|<[a-z.]+>|#\w+|\w+|\s+|.)/g;

function colorOf(part: string, next: string | undefined) {
  if (part.startsWith('"') || /^<[a-z.]+>$/.test(part)) return colors.string;
  if (part.startsWith("#") || keywords.test(part)) return colors.keyword;
  if (/^\d+$/.test(part)) return colors.number;
  if (types.test(part)) return colors.type;
  if (next === "(") return colors.call;
  return /^\w/.test(part) ? colors.text : "#9fb2ea";
}

/** Paints the editor and terminal shown on the 3D monitor. */
export function drawScreen(
  ctx: CanvasRenderingContext2D,
  program: (typeof programs)[keyof typeof programs],
  typed: number,
  outputLines: number,
  caret: boolean,
  font: string,
) {
  const W = SCREEN_W;
  const H = SCREEN_H;
  ctx.fillStyle = "#0a1230";
  ctx.fillRect(0, 0, W, H);

  // Tab bar
  ctx.fillStyle = "#121c48";
  ctx.fillRect(0, 0, W, 46);
  ctx.fillStyle = "#0a1230";
  ctx.fillRect(20, 6, 210, 40);
  ctx.fillStyle = "#3b7bff";
  ctx.fillRect(20, 6, 210, 4);
  ctx.textBaseline = "middle";
  ctx.font = `600 23px ${font}`;
  ctx.fillStyle = "#e9efff";
  ctx.fillText(program.file, 42, 29);

  // Code
  const lineHeight = 30;
  const top = 72;
  ctx.font = `500 24px ${font}`;
  const charWidth = ctx.measureText("0").width;
  const lines = program.code.slice(0, typed).split("\n");
  const total = program.code.split("\n").length;
  for (let i = 0; i < total; i++) {
    ctx.fillStyle = i === lines.length - 1 ? "#a9b6df" : "#5a6db4";
    ctx.textAlign = "right";
    ctx.fillText(String(i + 1), 48, top + i * lineHeight);
  }
  ctx.textAlign = "left";
  lines.forEach((line, i) => {
    let column = 0;
    const parts = line.match(token) ?? [];
    parts.forEach((part, j) => {
      ctx.fillStyle = colorOf(part, parts[j + 1]);
      ctx.fillText(part, 70 + column * charWidth, top + i * lineHeight);
      column += part.length;
    });
    if (i === lines.length - 1 && caret && outputLines < 0) {
      ctx.fillStyle = "#58e1ff";
      ctx.fillRect(70 + column * charWidth + 2, top + i * lineHeight - 15, 4, 30);
    }
  });

  // Terminal
  if (outputLines >= 0) {
    const y = 424;
    ctx.fillStyle = "#060b22";
    ctx.fillRect(0, y, W, H - y);
    ctx.fillStyle = "#2a3870";
    ctx.fillRect(0, y, W, 2);
    ctx.font = `500 22px ${font}`;
    ctx.fillStyle = "#58e1ff";
    ctx.fillText("$", 34, y + 26);
    ctx.fillStyle = "#a9b6df";
    ctx.fillText(program.run, 60, y + 26);
    ctx.fillStyle = "#7fe8c8";
    program.output.slice(0, outputLines).forEach((line, i) => ctx.fillText(line, 34, y + 56 + i * 28));
  }
}
