# 第 03 课提示词：落地本地四重中文字体系统、Unicode 分片加载与字体标本验收片

> 说明：直接把下面整段复制到你的 Coding Agent，让它把本地 SIL OFL 开源字体接入仓库，彻底告别中文回退、伪粗体和数字抖动。

```text
【上下文】
我现在在 `remotion-studio-starter` 仓库里（已完成第 02 课的初始化与 `HelloStudio16x9`）。`public/fonts/` 下已经放好 4 套可商用再分发（SIL OFL 1.1）的本地字体文件和许可证：
- `NotoSansSC-{500,700,900}-{latin,sc}.woff2`（正文无衬线，中英文分离）
- `NotoSerifSC-900/`（思源宋体 900 按 Unicode 分片的 102 个 `.woff2` 文件，分片表在 `src/serifSlices.ts`）
- `JetBrainsMono-{500,700}.woff2`（代码与等宽数字）
- `SmileySans-Oblique.ttf`（得意黑，仅 400 字重）
以及 `OFL.txt`、`SmileySans-LICENSE.txt`、`NOTICE.txt`。

【要你做什么】
1. 编写 `src/fonts.ts`：
   - 严禁使用 Google Fonts 外链或 `@remotion/google-fonts`，全部通过 `@remotion/fonts` 的 `loadFont()` + `staticFile()` 本地注册；
   - `Noto Sans SC` 按 `LATIN_RANGE` 和 `CJK_RANGE` 分别注册 `500 / 700 / 900` 三个真实字重；
   - 遍历 `NOTO_SERIF_SC_900_SLICES` 按 `unicodeRange` 按需注册展示衬线 `Starter Serif`（固定 `900`）；
   - 注册 `JetBrains Mono`（`500 / 700`）与 `Starter Smiley`（固定 `400`）；
   - 导出 `fontSans`、`fontDisplay`、`fontAccent`、`fontMono` 和公共样式 `TYPOGRAPHY_GUARD`（包含 `fontSynthesis: "none"` 与 `fontVariantNumeric: "tabular-nums"`）。
2. 新建 6 秒（180 帧、1920×1080、30fps）的字体标本验收合成 `src/compositions/FontShowcase.tsx`，并在 `src/Root.tsx` 顶部导入 `./fonts` 后注册为 `FontShowcase16x9`：
   - 顶部状态栏标注 `LOCAL FONTS · SIL OFL 1.1`、`fontSynthesis: none`、`tabular-nums ON`；
   - 右上角放一个从 `10,240` 滚到 `98,765` 的实时等宽计数器，验证千分位与小数点逐帧不抖动；
   - 下方用 2×2 卡片同屏展示 4 套本地字体的真实渲染效果。
3. 更新 `AGENTS.md`，新增「中文字体与排版纪律」一节，写明禁止外链字体、必须附 LICENSE、关闭 `fontSynthesis` 与强制 `tabular-nums`。
4. 在 `package.json` 增加 `render:fonts` 与 `still:fonts` 脚本，并完成全套验收。

【怎么算做完】
1. `npm run typecheck` 零报错；
2. 渲染第 120 帧静帧 `out/font-showcase-f120.png`，打开核对 4 套字体的字形（宋体大标题、黑体正文、得意黑斜体、JetBrains Mono 数字）均已真实加载，没有回退到系统默认字体，也没有伪粗体糊边；
3. 执行 `npm run render:fonts` 输出 `out/font-showcase.mp4`（6 秒、1920×1080、30fps），确认逐帧滚动计数时数字位置纹丝不动。
```
