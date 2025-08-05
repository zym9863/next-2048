# next-2048

[English](./README_EN.md) | 中文

一个基于 Next.js App Router 开发的 2048 小游戏，实现平滑动画、分数统计与移动端适配。可本地快速运行或部署到 Vercel。

<p align="center">
  <img src="./public/next.svg" alt="Next Logo" width="64" />
</p>

## 特性

- 纯前端实现的 2048 游戏逻辑与状态管理（自定义 Hook）
- 平滑动画与响应式布局，桌面端/移动端均可良好体验
- 最高分记录（可扩展为 LocalStorage 或后端持久化）
- 现代技术栈：Next.js 14、TypeScript、Tailwind/PostCSS
- 简洁组件化拆分：棋盘、方块、分数面板

## 技术栈

- Framework: [Next.js](https://nextjs.org)（App Router）
- Language: TypeScript / React 18
- Styles: TailwindCSS（通过 PostCSS 集成）
- Package Manager: pnpm（也可使用 npm/yarn/bun）

## 安装与运行

确保 Node.js >= 18。推荐使用 pnpm。

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev
# 访问 http://localhost:3000

# 产物构建
pnpm build

# 生产启动（需要先 build）
pnpm start
```

也支持其他包管理器：

```bash
# npm
npm install
npm run dev

# yarn
yarn
yarn dev

# bun
bun install
bun dev
```

## 目录结构

```
.
├─ app/
│  ├─ page.tsx           # 首页：挂载游戏组件
│  ├─ layout.tsx         # 全局布局
│  └─ globals.css        # 全局样式（含 Tailwind 指令）
├─ components/
│  ├─ Game2048.tsx       # 游戏容器，整体控制
│  ├─ GameBoard.tsx      # 棋盘格渲染
│  ├─ GameTile.tsx       # 单个方块与动画
│  └─ GameScore.tsx      # 分数与最高分
├─ hooks/
│  └─ useGame2048.tsx    # 核心游戏逻辑 Hook（滑动/合并/随机生成/状态）
├─ public/               # 静态资源
├─ next.config.ts        # Next.js 配置
├─ postcss.config.mjs    # PostCSS/Tailwind 配置
├─ tsconfig.json         # TypeScript 配置
├─ package.json
└─ README.md
```

## 玩法说明

- 目标：通过合并相同数字的方块，最终获得 2048 方块。
- 操作方式：
  - 桌面端：使用方向键（↑ ↓ ← →）移动方块。
  - 移动端：支持触控滑动操作（上/下/左/右）。
- 规则：
  - 每次移动，所有方块向该方向滑动，数值相同的相邻方块会合并为两者之和。
  - 每次有效移动后会随机生成一个新的 2 或 4。
  - 无法再进行合并且棋盘已满时，游戏结束。
- 计分：
  - 每次合并会将新生成方块的数值累加到当前分数。
  - 最高分会在本地保存（如使用 LocalStorage，可在 Hook 中持久化）。

## 开发脚本

在 [`package.json`](package.json) 中可找到常用脚本：

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  }
}
```

常用命令：

```bash
pnpm dev     # 本地开发
pnpm build   # 生产构建
pnpm start   # 启动生产服务器
pnpm lint    # 代码检查
```

## 常见问题（FAQ）

1) 开发服务器端口被占用？
- 修改启动命令：`next dev -p 3001` 或关闭占用 3000 端口的进程。

2) 样式未生效或闪烁？
- 确认 Tailwind 指令已在 [`app/globals.css`](app/globals.css) 中引入，且未被错误覆盖。

3) 移动端滑动不灵敏？
- 检查触控事件/阈值处理逻辑是否在 [`hooks/useGame2048.tsx`](hooks/useGame2048.tsx) 中设置合理。

4) 构建失败或类型报错？
- 运行 `pnpm lint` 与 `pnpm build` 查看详细报错；根据提示修复类型或依赖版本。

## 部署

- Vercel 一键部署：直接导入仓库即可，框架自动识别 Next.js。
- 其他平台：确保 `build` 与 `start` 脚本可用，Node 运行环境 >= 18。

参考：
- Next.js 官方部署文档：https://nextjs.org/docs/app/building-your-application/deploying

## 许可

本项目默认采用 MIT 许可（如需变更，请在根目录添加 LICENSE 并更新本段说明）。