# remotion-studio-starter

《从零搭建你的 Remotion 动效仓库》课程公开跟练仓库。

本仓库从空白目录起步，完整演示如何用 AI Agent（Claude Code / Codex / Antigravity）按课逐层搭建一个生产级 Remotion 4 动效仓库。每一课的提示词都保存在 [`prompts/`](./prompts/) 目录中，并与对应课程正文逐字一致。

## 课程进度与 Git Tag

| Tag | 对应课程 | 本阶段完成内容 |
| --- | --- | --- |
| `lesson-02` | 第 02 课：开工：让 Agent 搭好地基，渲出第一条 MP4 | 初始化 Remotion 4 + Rspack + TypeScript 严格模式、安装 Remotion 官方 Skills、编写 `AGENTS.md`、实现 `HelloStudio16x9` 并渲出第一条 MP4 |
| `lesson-03` | 第 03 课：中文字体不翻车 | 接入 4 套 SIL OFL 1.1 本地字体（含思源宋体 900 Unicode 分片按需加载）、关闭 `fontSynthesis`、开启 `tabular-nums`、实现 `FontShowcase16x9` 字体标本验收片 |

切换到任意课程节点查看当时仓库状态：

```bash
git checkout lesson-02
# 或切到第 03 课完成状态
git checkout lesson-03
```

## 快速开始

```bash
npm install
npm run dev          # 打开 Remotion Studio 实时预览
npm run typecheck    # TypeScript 类型检查
npm run still        # 渲染 HelloStudio16x9 第 60 帧静帧
npm run render       # 渲染 out/hello-studio.mp4
npm run still:fonts  # 渲染 FontShowcase16x9 第 120 帧字体标本静帧
npm run render:fonts # 渲染 out/font-showcase.mp4
```

## 目录结构

```text
remotion-studio-starter/
├── .agents/skills/          # Remotion 官方 Skills（由 skills CLI 安装）
├── prompts/                 # 每课给 Agent 的可复制提示词（与课程正文逐字一致）
├── public/fonts/            # 4 套 SIL OFL 1.1 商用开源字体及 LICENSE / NOTICE
├── src/
│   ├── index.ts             # registerRoot 入口
│   ├── Root.tsx             # Composition 注册表
│   ├── fonts.ts             # 本地四重字体注册（@remotion/fonts + staticFile）
│   ├── serifSlices.ts       # 思源宋体 900 Unicode 分片表
│   └── compositions/
│       ├── HelloStudio.tsx  # 第 02 课：帧驱动首片
│       └── FontShowcase.tsx # 第 03 课：中文字体与等宽数字标本片
├── AGENTS.md                # 给 AI Agent 看的仓库开发铁律
├── remotion.config.ts       # Rspack / JPEG / premount 配置
└── tsconfig.json            # TypeScript 严格模式配置
```

## 字体授权说明

`public/fonts/` 内置字体均采用 **SIL Open Font License 1.1（OFL-1.1）** 开源许可，允许随工程免费商用与再分发，完整许可证与版权声明见 [`public/fonts/NOTICE.txt`](./public/fonts/NOTICE.txt)。
