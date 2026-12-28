# 第 02 课提示词：从零初始化 Remotion 仓库、装官方 Skills、写 AGENTS.md 并渲出第一条 MP4

> 说明：直接把下面整段复制到你的 Coding Agent（Claude Code / Codex / Antigravity），让它从空目录一步到位把地基搭好并跑通首条 MP4 渲染。

```text
【上下文】
我现在位于一个刚建好的空目录 `remotion-studio-starter` 里，本机已安装 Node 20+ 和 npm。我要从零搭一个 TypeScript 严格模式的 Remotion 4 动效仓库，后续全部由 AI Agent 协助开发，所以必须先装好 Remotion 官方 Skills 并写好项目级规范 `AGENTS.md`。

【要你做什么】
1. 初始化项目基础配置：
   - 创建 `package.json`：安装最新稳定版 `remotion`、`@remotion/cli`、`@remotion/fonts`（三者版本号必须严格一致，不加 `^`），配套 React 19 与 TypeScript 5.9；配置 `dev`、`build`、`render`、`still`、`typecheck` 脚本。
   - 创建 `tsconfig.json`（开启 `strict: true` 与 `noUnusedLocals: true`）、`remotion.config.ts`（开启 Rspack、`jpeg` 帧输出、允许覆盖输出、默认 2 秒 premount）与 `.gitignore`（忽略 `node_modules/`、`out/`、`.DS_Store`）。
2. 安装 Remotion 官方 Skills：执行 `npx --yes skills add remotion-dev/skills -y`，把官方最佳实践技能装进仓库的 `.agents/skills/`（同时生成 `skills-lock.json`）。
3. 编写根目录 `AGENTS.md`：明确确定性渲染铁律（全部动画由 `useCurrentFrame()` + `interpolate()`/`spring()` 驱动，禁止 CSS transition/keyframes、`Math.random()`、`Date.now()`，`interpolate` 必须 `clamp`）、版本号锁定要求、`staticFile()` 规范以及每次提交前的 3 步自检清单。
4. 编写入口 `src/index.ts`、`src/Root.tsx`（在 `<Folder name="Starter">` 下注册 `HelloStudio16x9`，1920×1080、30fps、150 帧）和 `src/compositions/HelloStudio.tsx`：
   - 深墨工坊底 `#0E1116` + 电光蓝 `#0B84F3` + 点睛珊瑚 `#FF6B4A`，顶部带实时帧号与秒数刻度条，中部大标题「视频，就是帧号的函数」，下方 3 张带错峰弹入的卡片，底部一条随帧号推进的进度条。
5. 运行 `npm install`，并完成全套验收。

【怎么算做完】
1. `npm run typecheck` 零报错通过；
2. 抽检第 0、60、120 三帧静帧到 `out/`，并确认画面排版居中、无字截断、无重叠；
3. 执行 `npm run render` 成功输出 `out/hello-studio.mp4`（5 秒、1920×1080、30fps），并用 `ffprobe` 汇报分辨率、帧率、时长和文件大小；
4. 列出新建的所有文件树。
```
