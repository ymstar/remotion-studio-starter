import type React from "react";
import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";
import { NOTO_SERIF_SC_900_SLICES } from "./serifSlices";

const LATIN_RANGE =
  "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD";

const CJK_RANGE =
  "U+2E80-2EFF, U+2F00-2FDF, U+3000-303F, U+31C0-31EF, U+3200-32FF, U+3300-33FF, U+3400-4DBF, U+4E00-9FFF, U+F900-FAFF, U+FE10-FE1F, U+FE30-FE4F, U+FF00-FFEF";

const loadNotoSansWeight = (
  weight: "500" | "700" | "900",
  latinFile: string,
  scFile: string,
) => {
  void loadFont({
    family: "Noto Sans SC",
    url: staticFile(latinFile),
    weight,
    format: "woff2",
    unicodeRange: LATIN_RANGE,
  });
  void loadFont({
    family: "Noto Sans SC",
    url: staticFile(scFile),
    weight,
    format: "woff2",
    unicodeRange: CJK_RANGE,
  });
};

// 1. 正文无衬线：Noto Sans SC（500 / 700 / 900，中英文分离按需加载）
loadNotoSansWeight(
  "500",
  "fonts/NotoSansSC-500-latin.woff2",
  "fonts/NotoSansSC-500-sc.woff2",
);
loadNotoSansWeight(
  "700",
  "fonts/NotoSansSC-700-latin.woff2",
  "fonts/NotoSansSC-700-sc.woff2",
);
loadNotoSansWeight(
  "900",
  "fonts/NotoSansSC-900-latin.woff2",
  "fonts/NotoSansSC-900-sc.woff2",
);

// 2. 代码与数据等宽体：JetBrains Mono（500 / 700）
void loadFont({
  family: "JetBrains Mono",
  url: staticFile("fonts/JetBrainsMono-500.woff2"),
  weight: "500",
  format: "woff2",
});
void loadFont({
  family: "JetBrains Mono",
  url: staticFile("fonts/JetBrainsMono-700.woff2"),
  weight: "700",
  format: "woff2",
});

// 3. 大标题展示衬线：Noto Serif SC Black（按 102 个 Unicode 分片按需加载，只挂 900 字重）
for (const [file, range] of NOTO_SERIF_SC_900_SLICES) {
  void loadFont({
    family: "Starter Serif",
    url: staticFile(`fonts/NotoSerifSC-900/${file}`),
    weight: "900",
    format: "woff2",
    unicodeRange: range,
  });
}

// 4. 字幕与短句强调体：Smiley Sans 得意黑（仅 400 字重，禁止伪粗体）
void loadFont({
  family: "Starter Smiley",
  url: staticFile("fonts/SmileySans-Oblique.ttf"),
  weight: "400",
  format: "truetype",
});

export const fontSans =
  '"Noto Sans SC", "PingFang SC", "Noto Sans CJK SC", sans-serif';
export const fontDisplay =
  '"Starter Serif", "Noto Serif SC", "Songti SC", serif';
export const fontAccent =
  '"Starter Smiley", "Noto Sans SC", "PingFang SC", sans-serif';
export const fontMono = '"JetBrains Mono", ui-monospace, monospace';

/** 统一关闭浏览器伪粗体/伪斜体，并开启等宽数字防止滚动计数抖动 */
export const TYPOGRAPHY_GUARD: React.CSSProperties = {
  fontSynthesis: "none",
  fontVariantNumeric: "tabular-nums",
};
