import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  fontAccent,
  fontDisplay,
  fontMono,
  fontSans,
  TYPOGRAPHY_GUARD,
} from "../fonts";

const PALETTE = {
  bg: "#0E1116",
  surface: "#161B22",
  surfaceElevated: "#1C232D",
  border: "rgba(240, 246, 252, 0.12)",
  text: "#F0F6FC",
  muted: "#8B949E",
  blue: "#0B84F3",
  coral: "#FF6B4A",
  green: "#3FB950",
  gold: "#F2C94C",
} as const;

const SPECIMENS = [
  {
    tag: "展示衬线 · 900",
    familyLabel: "Noto Serif SC (Unicode 分片)",
    sample: "像素级中文排版",
    fontFamily: fontDisplay,
    fontWeight: 900,
    fontSize: 48,
    accent: PALETTE.gold,
    delay: 28,
  },
  {
    tag: "正文无衬线 · 500 / 700 / 900",
    familyLabel: "Noto Sans SC (Latin + CJK 分包)",
    sample: "清晰稳重、零字体回退",
    fontFamily: fontSans,
    fontWeight: 700,
    fontSize: 42,
    accent: PALETTE.blue,
    delay: 42,
  },
  {
    tag: "字幕强调体 · 400 禁伪粗",
    familyLabel: "Smiley Sans 得意黑 (fontSynthesis: none)",
    sample: "不发虚、不糊边、直出字幕条",
    fontFamily: fontAccent,
    fontWeight: 400,
    fontSize: 44,
    accent: PALETTE.coral,
    delay: 56,
  },
  {
    tag: "代码与等宽数字 · 500 / 700",
    familyLabel: "JetBrains Mono + tabular-nums",
    sample: "frame=0120  fps=30  Δ=0.00px",
    fontFamily: fontMono,
    fontWeight: 700,
    fontSize: 34,
    accent: PALETTE.green,
    delay: 70,
  },
] as const;

export const FontShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const headerProgress = interpolate(frame, [0, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Animated rolling counter from 10000 -> 98765 to prove zero horizontal jitter
  const countVal = Math.round(
    interpolate(frame, [16, 156], [10240, 98765], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    }),
  );

  const percentVal = interpolate(frame, [16, 156], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }).toFixed(1);

  const progressRatio = interpolate(frame, [0, durationInFrames - 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        ...TYPOGRAPHY_GUARD,
        backgroundColor: PALETTE.bg,
        color: PALETTE.text,
        fontFamily: fontSans,
        overflow: "hidden",
      }}
    >
      {/* Subtle architectural grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(240,246,252,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(240,246,252,0.03) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Top status bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 68,
          padding: "0 88px",
          borderBottom: `1px solid ${PALETTE.border}`,
          backgroundColor: "rgba(14, 17, 22, 0.78)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: fontMono,
          fontSize: 21,
          color: PALETTE.muted,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              backgroundColor: PALETTE.green,
              boxShadow: `0 0 12px ${PALETTE.green}`,
            }}
          />
          <span style={{ color: PALETTE.text, fontWeight: 700 }}>
            LOCAL FONTS · SIL OFL 1.1
          </span>
          <span>/</span>
          <span>FontShowcase16x9</span>
        </div>
        <div style={{ display: "flex", gap: 28 }}>
          <span>fontSynthesis: none</span>
          <span style={{ color: PALETTE.blue, fontWeight: 700 }}>
            tabular-nums ON
          </span>
          <span style={{ color: PALETTE.text }}>
            F{String(frame).padStart(3, "0")} / {durationInFrames}
          </span>
        </div>
      </div>

      {/* Main layout */}
      <div
        style={{
          position: "absolute",
          top: 108,
          left: 88,
          right: 88,
          bottom: 72,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Top Hero + Live Tabular-Nums Counter */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            opacity: headerProgress,
            transform: `translateY(${(1 - headerProgress) * 26}px)`,
          }}
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                padding: "7px 18px",
                borderRadius: 999,
                backgroundColor: "rgba(255, 107, 74, 0.14)",
                border: "1px solid rgba(255, 107, 74, 0.42)",
                color: "#FF9A83",
                fontFamily: fontMono,
                fontSize: 21,
                fontWeight: 700,
              }}
            >
              LESSON 03 · CHINESE TYPOGRAPHY SYSTEM
            </div>
            <h1
              style={{
                margin: "18px 0 0 0",
                fontFamily: fontDisplay,
                fontWeight: 900,
                fontSize: 78,
                lineHeight: 1.08,
                letterSpacing: "-0.01em",
              }}
            >
              中文字体不翻车
            </h1>
            <p
              style={{
                margin: "14px 0 0 0",
                fontSize: 28,
                color: PALETTE.muted,
                fontWeight: 500,
              }}
            >
              本地静态注册 · Unicode 分片按需加载 · 关掉伪粗体 · 等宽数字零抖动
            </p>
          </div>

          {/* Live tabular-nums proof card */}
          <div
            style={{
              width: 470,
              padding: "24px 30px",
              borderRadius: 20,
              backgroundColor: PALETTE.surfaceElevated,
              border: `1px solid rgba(11, 132, 243, 0.35)`,
              boxShadow: "0 18px 44px rgba(0,0,0,0.4)",
            }}
          >
            <div
              style={{
                fontFamily: fontMono,
                fontSize: 19,
                color: "#7CC4FF",
                fontWeight: 700,
              }}
            >
              TABULAR-NUMS 滚动计数实测
            </div>
            <div
              style={{
                marginTop: 10,
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: fontMono,
                  fontSize: 64,
                  fontWeight: 700,
                  color: PALETTE.text,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {countVal.toLocaleString("en-US")}
              </span>
              <span
                style={{
                  fontFamily: fontMono,
                  fontSize: 30,
                  fontWeight: 700,
                  color: PALETTE.green,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {percentVal}%
              </span>
            </div>
            <div
              style={{
                marginTop: 8,
                fontSize: 20,
                color: PALETTE.muted,
              }}
            >
              逐帧跳数时小数点与千分位纹丝不动
            </div>
          </div>
        </div>

        {/* 2x2 Font Specimen Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 26,
          }}
        >
          {SPECIMENS.map((item) => {
            const s = spring({
              frame: frame - item.delay,
              fps,
              config: { damping: 17, stiffness: 145 },
            });
            return (
              <div
                key={item.tag}
                style={{
                  padding: "30px 34px",
                  borderRadius: 20,
                  backgroundColor: PALETTE.surface,
                  border: `1px solid ${PALETTE.border}`,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  minHeight: 224,
                  opacity: s,
                  transform: `translateY(${(1 - s) * 28}px)`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      fontSize: 22,
                      fontWeight: 700,
                      color: item.accent,
                    }}
                  >
                    {item.tag}
                  </span>
                  <span
                    style={{
                      fontFamily: fontMono,
                      fontSize: 19,
                      color: PALETTE.muted,
                    }}
                  >
                    {item.familyLabel}
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 18,
                    fontFamily: item.fontFamily,
                    fontWeight: item.fontWeight,
                    fontSize: item.fontSize,
                    lineHeight: 1.22,
                    color: PALETTE.text,
                    fontSynthesis: "none",
                  }}
                >
                  {item.sample}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom timeline progress */}
      <div
        style={{
          position: "absolute",
          left: 88,
          right: 88,
          bottom: 34,
          height: 10,
          borderRadius: 999,
          backgroundColor: "rgba(240, 246, 252, 0.08)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progressRatio * 100}%`,
            height: "100%",
            borderRadius: 999,
            background: `linear-gradient(90deg, ${PALETTE.blue}, ${PALETTE.coral})`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
