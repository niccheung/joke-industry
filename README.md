# 梗工厂

短视频前生产工具 MVP。用户输入一句生活梗，系统输出笑点分析、创意方向、脚本、分镜、发布素材和 AI 视频生成 prompt。

当前已执行 Loop 0-9：

- Loop 0：理解与规划，见 `docs/loop0-plan.md`
- Loop 1：初始化 Next.js + TypeScript + Tailwind 项目结构
- Loop 2：定义 `VideoPlan` 等核心类型
- Loop 3：实现本地 mock generator
- Loop 4：实现输入面板
- Loop 5：实现输出面板
- Loop 6：实现复制功能
- Loop 7：整合首页
- Loop 8：质量检查与修复
- Loop 9：输出最终说明

## 已实现功能

- 输入一句生活梗，选择平台、风格、时长和语气
- 生成笑点分析、三个创意方向、推荐脚本、分镜表、发布素材和 AI 视频 prompt
- 每个输出模块支持单独复制
- 使用 `localStorage` 自动保存最近 20 条生成历史
- 历史记录支持恢复、删除和一键清空
- 历史记录 key：`joke_factory_generation_history`

## 核心文件

- `types/videoPlan.ts`：短视频方案数据结构
- `types/history.ts`：历史记录数据结构
- `lib/generateVideoPlan.ts`：本地 mock generator，后续可替换为真实 AI API
- `lib/historyStorage.ts`：localStorage 读写、删除和清空
- `components/InputPanel.tsx`：输入区
- `components/OutputPanel.tsx`：输出区
- `components/CopyButton.tsx`：复制按钮
- `components/HistoryPanel.tsx`：历史记录面板

## 启动

```bash
npm install
npm run dev
```

## 检查

```bash
npm run typecheck
npm run build
npm run lint
```

## 暂未实现

- 不直接生成视频
- 不接数据库
- 不做账号登录、支付、多人协作或素材库
- 不调用真实 AI API

## 后续接入真实 AI API

保持 `GenerateVideoPlanInput -> VideoPlan` 的函数契约不变，在 `lib/generateVideoPlan.ts` 内部替换为 API 调用即可。UI 和历史记录都只依赖结构化 `VideoPlan`，因此后续迁移成本较低。
