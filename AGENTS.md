# AGENTS.md — Remotion 动效仓库协作规范

本文件约束在本仓库中协助写动效、改组件、跑渲染的所有 AI Agent（Claude Code / Codex / Antigravity 等）。每次动手改代码前必须先读本文件，并优先查阅 `.agents/skills/` 中已安装的 Remotion 官方 Skills。

## 1. 核心渲染铁律（确定性渲染）

- **视频就是帧号的函数**：同一帧 `frame` 在任意时间、任意机器渲染出的像素必须完全一致。
- 所有动画必须由 `useCurrentFrame()` + `useVideoConfig()` + `interpolate()` / `spring()` 驱动。
- **严禁**使用 CSS `transition`、CSS `@keyframes`、`requestAnimationFrame`、`setTimeout`、`setInterval`。
- **严禁**使用 `Math.random()` 或 `Date.now()` / `new Date()`（需要伪随机时必须使用 Remotion 内置的 `random(seed)`）。
- `interpolate()` 必须显式传入 `extrapolateLeft: "clamp"` 与 `extrapolateRight: "clamp"`，避免数值越界飞出画布。

## 2. 中文字体与排版纪律

- **严禁外链 Google Fonts 或任意 CDN 字体**（如 `@remotion/google-fonts`、`<link href="https://fonts.googleapis.com/...">`）。所有商用字体必须放进 `public/fonts/`，通过 `@remotion/fonts` 的 `loadFont()` 配合 `staticFile()` 本地加载。
- 所有入库字体必须确认允许免费商用与再分发（如 SIL OFL 1.1），并在 `public/fonts/` 附上对应 LICENSE 与 `NOTICE.txt`。
- 大体积中文字体（如思源宋体 Black）必须按 `unicodeRange` 分片按需加载，避免每次渲染全量下载几十 MB 整包。
- 舞台根容器统一开启 `fontSynthesis: "none"`，禁止浏览器用单字重字体合成发虚的「伪粗体 / 伪斜体」；例如得意黑（`Smiley Sans`）只允许使用 `fontWeight: 400`。
- 所有随帧号变化的数字、百分比、帧号、时间码、倒计时必须设置 `fontVariantNumeric: "tabular-nums"`，防止数字宽度跳动引起整行左右抖动。

## 3. 工程与依赖规范

- 所有 `remotion` 与 `@remotion/*` 依赖**必须严格锁定同一版本号**（不写 `^` 或 `~`），升级时统一走 `npm run upgrade`。
- TypeScript 保持 `strict: true` 与 `noUnusedLocals: true`，不引入未使用的依赖或空壳抽象。
- 静态资源统一放进 `public/`，并通过 Remotion 的 `staticFile()` 引用，禁止写本机绝对路径或外网直链。
- 渲染产物统一输出到 `out/`（已加入 `.gitignore`，禁止提交 MP4 或 PNG 进 Git）。

## 4. 提交前验收清单（必须逐项执行）

每次修改代码后，Agent 必须亲自跑通以下验收命令，并汇报结果：

1. 类型检查：`npm run typecheck`（零报错）
2. 关键帧抽检：`npx remotion still <CompositionId> out/check-f<N>.png --frame=<N>`（至少抽检开场、中段、收尾 3 帧，确认中文无字体回退、无伪粗体发虚、无遮挡溢出）
3. 完整渲染：`npm run render` / `npm run render:fonts`（确认生成可播放 MP4 且体积正常）
