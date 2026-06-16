# Loop 0: 理解与规划

## 产品目标理解

梗工厂是一个短视频前生产工具，不直接生成最终视频。它把用户输入的一句话生活梗、段子、吐槽或对话，转化为短视频创作前需要的完整生产资料：笑点分析、创意方向、推荐脚本、分镜、发布素材和 AI 视频生成 prompt。

第一版目标是验证“梗到短视频方案”的质量，因此不做登录、支付、数据库、历史记录、素材库和视频生成 API。

## 推荐技术栈

- Next.js App Router
- TypeScript
- Tailwind CSS
- 本地 mock generator
- 后续在 `lib/generateVideoPlan.ts` 替换或包裹真实 AI API 调用

## 页面结构

- 顶部：产品名“梗工厂”和副标题
- 左侧输入区：梗输入、平台、风格、时长、语气、生成、清空、示例
- 右侧输出区：笑点分析、创意方向、推荐脚本、分镜、发布素材、AI 视频 prompt
- 移动端：输入区和输出区上下排列

## 文件结构

```txt
app/
  globals.css
  layout.tsx
  page.tsx
components/
  CopyButton.tsx
  InputPanel.tsx
  OutputPanel.tsx
data/
  examples.ts
lib/
  generateVideoPlan.ts
types/
  videoPlan.ts
```

## 数据结构

核心类型为 `VideoPlan`，包含：

- `jokeAnalysis`
- `creativeDirections`
- `recommendedScript`
- `storyboard`
- `publishingAssets`
- `aiPrompts`

生成器输入类型为 `GenerateVideoPlanInput`，包含 `joke` 以及可选的 `platform`、`style`、`duration`、`tone`。

## 第一版开发步骤

1. 初始化 Next.js + TypeScript + Tailwind 项目结构。
2. 定义完整 TypeScript 类型。
3. 实现本地 mock generator，并确保输出引用用户输入。
4. 实现输入面板和示例填入。
5. 实现输出面板和分模块复制。
6. 整合首页并做移动端检查。
7. 做类型检查、文案检查和生成质量检查。

## AI API 接入位置

后续可以在 `lib/generateVideoPlan.ts` 中保留当前 `generateVideoPlan` 的函数签名，把内部实现替换为真实 AI API 调用。这样前端组件只消费 `GenerateVideoPlanInput` 和 `VideoPlan`，不需要关心生成来源。
