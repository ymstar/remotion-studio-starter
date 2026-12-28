import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const PALETTE = {
  bg: "#0E1116",
  surface: "#161B22",
  border: "rgba(240, 246, 252, 0.12)",
  text: "#F0F6FC",
  muted: "#8B949E",
  blue: "#0B84F3",
  coral: "#FF6B4A",
  green: "#3FB950",
} as const;

const PILLARS = [
  {
    code: "01",
    title: "Frame Driven",
    desc: "每一帧都是纯函数输出",
    accent: PALETTE.blue,
    delay: 36,
  },
  {
    code: "02",
    title: "Agent Ready",
    desc: "Skills + AGENTS.md 守住底线",
    accent: PALETTE.coral,
    delay: 48,
  },
  {
    code: "03",
    title: "Zero Drift",
    desc: "本地渲染与预览像素一致",
    accent: PALETTE.green,
    delay: 60,
  },
] as const;

export const HelloStudio: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Top frame ruler progress (0 -> 1 across full timeline)
  const timelineProgress = interpolate(
    frame,
    [0, durationInFrames - 1],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Badge entrance
  const badgeSpring = spring({
    frame: frame - 6,
    fps,
    config: { damping: 18, stiffness: 160 },
  });

  // Main headline entrance
  const titleProgress = interpolate(frame, [12, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Subtitle entrance
  const subProgress = interpolate(frame, [24, 44], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Gentle outro fade-down in final 12 frames
  const outroOpacity = interpolate(
    frame,
    [durationInFrames - 14, durationInFrames - 1],
    [1, 0.92],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const timeSec = (frame / fps).toFixed(2);
  const paddedFrame = String(frame).padStart(3, "0");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.bg,
        color: PALETTE.text,
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "PingFang SC", "Helvetica Neue", sans-serif',
        overflow: "hidden",
        opacity: outroOpacity,
      }}
    >
      {/* Subtle architectural grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(240,246,252,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(240,246,252,0.035) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Ambient radial glow */}
      <div
        style={{
          position: "absolute",
          top: -220,
          right: -140,
          width: 960,
          height: 960,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(11,132,243,0.22) 0%, rgba(11,132,243,0) 68%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -260,
          left: -120,
          width: 760,
          height: 760,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,107,74,0.14) 0%, rgba(255,107,74,0) 68%)",
        }}
      />

      {/* Top frame-tick bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 72,
          padding: "0 96px",
          borderBottom: `1px solid ${PALETTE.border}`,
          backgroundColor: "rgba(14, 17, 22, 0.72)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          fontSize: 22,
          color: PALETTE.muted,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: PALETTE.blue,
              boxShadow: `0 0 14px ${PALETTE.blue}`,
            }}
          />
          <span style={{ color: PALETTE.text, fontWeight: 700 }}>
            STUDIO KIT
          </span>
          <span>/</span>
          <span>HelloStudio16x9</span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          <span>1920 × 1080 · {fps} FPS</span>
          <span style={{ color: PALETTE.coral, fontWeight: 700 }}>
            FRAME {paddedFrame} / {durationInFrames}
          </span>
          <span style={{ color: PALETTE.text }}>{timeSec}s</span>
        </div>
      </div>

      {/* Main content container */}
      <div
        style={{
          position: "absolute",
          top: 140,
          left: 96,
          right: 96,
          bottom: 128,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Hero block */}
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 22px",
              borderRadius: 999,
              border: `1px solid rgba(11, 132, 243, 0.45)`,
              backgroundColor: "rgba(11, 132, 243, 0.14)",
              color: "#7CC4FF",
              fontSize: 24,
              fontWeight: 600,
              transform: `translateY(${(1 - badgeSpring) * 20}px)`,
              opacity: badgeSpring,
            }}
          >
            <span>LESSON 02 · FIRST RENDER</span>
          </div>

          <h1
            style={{
              margin: "30px 0 0 0",
              fontSize: 96,
              lineHeight: 1.08,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              transform: `translateY(${(1 - titleProgress) * 34}px)`,
              opacity: titleProgress,
            }}
          >
            视频，就是
            <span style={{ color: PALETTE.blue }}>帧号</span>
            的函数
          </h1>

          <p
            style={{
              margin: "26px 0 0 0",
              fontSize: 34,
              lineHeight: 1.45,
              color: PALETTE.muted,
              maxWidth: 1480,
              transform: `translateY(${(1 - subProgress) * 24}px)`,
              opacity: subProgress,
            }}
          >
            给 Remotion 传入任意帧号 f(frame)，React 组件都会确定性地算出一张像素级画面。
          </p>
        </div>

        {/* Three capability cards */}
        <div
          style={{
            display: "flex",
            gap: 32,
          }}
        >
          {PILLARS.map((item) => {
            const cardSpring = spring({
              frame: frame - item.delay,
              fps,
              config: { damping: 16, stiffness: 140 },
            });
            return (
              <div
                key={item.code}
                style={{
                  flex: 1,
                  padding: "36px 38px",
                  borderRadius: 22,
                  backgroundColor: PALETTE.surface,
                  border: `1px solid ${PALETTE.border}`,
                  boxShadow: "0 20px 50px rgba(0, 0, 0, 0.35)",
                  transform: `translateY(${(1 - cardSpring) * 36}px) scale(${0.96 + cardSpring * 0.04})`,
                  opacity: cardSpring,
                }}
              >
                <div
                  style={{
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                    fontSize: 28,
                    fontWeight: 700,
                    color: item.accent,
                  }}
                >
                  {item.code}
                </div>
                <div
                  style={{
                    marginTop: 14,
                    fontSize: 40,
                    fontWeight: 700,
                    color: PALETTE.text,
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    marginTop: 12,
                    fontSize: 26,
                    color: PALETTE.muted,
                    lineHeight: 1.4,
                  }}
                >
                  {item.desc}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom timeline progress bar */}
      <div
        style={{
          position: "absolute",
          left: 96,
          right: 96,
          bottom: 54,
          height: 12,
          borderRadius: 999,
          backgroundColor: "rgba(240, 246, 252, 0.08)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${timelineProgress * 100}%`,
            height: "100%",
            borderRadius: 999,
            background: `linear-gradient(90deg, ${PALETTE.blue}, ${PALETTE.coral})`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
