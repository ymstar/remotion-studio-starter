# remotion-studio-starter

《从零搭建你的 Remotion 动效仓库》课程公开跟练仓库。

本仓库从空白目录起步，完整演示如何用 AI Agent（Claude Code / Codex / Antigravity）按课逐层搭建一个生产级 Remotion 4 动效仓库。每一课的提示词都保存在 [`prompts/`](./prompts/) 目录中，并与对应课程正文逐字一致。

## 课程进度与 Git Tag

| Tag | 对应课程 | 本阶段完成内容 |
| --- | --- | --- |
| `lesson-02` | 第 02 课：开工：让 Agent 搭好地基，渲出第一条 MP4 | 初始化 Remotion 4 + Rspack + TypeScript 严格模式、安装 Remotion 官方 Skills、编写 `AGENTS.md`、实现 `HelloStudio16x9` 并渲出第一条 MP4 |

切换到任意课程节点查看当时仓库状态：

```bash
git checkout lesson-02
```

## 快速开始

```bash
npm install
npm run dev       # 打开 Remotion Studio 实时预览
npm run typecheck # TypeScript 类型检查
npm run still     # 渲染第 60 帧静帧验收
npm run render    # 渲染 out/hello-studio.mp4
```

## 目录结构

```text
remotion-studio-starter/
├── .agents/skills/       # Remotion 官方 Skills（由 skills CLI 安装）
├── prompts/              # 每课给 Agent 的可复制提示词（与课程正文逐字一致）
├── src/
│   ├── index.ts          # registerRoot 入口
│   ├── Root.tsx          # Composition 注册表
│   └── compositions/
│       └── HelloStudio.tsx
├── AGENTS.md             # 给 AI Agent 看的仓库开发铁律
├── remotion.config.ts    # Rspack / JPEG / premount 配置
└── tsconfig.json         # TypeScript 严格模式配置
```
