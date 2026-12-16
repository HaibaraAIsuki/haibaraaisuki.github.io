---
title: 用 GitHub Pages 部署 Astro 博客
description: 从空仓库开始，用一个 GitHub Actions 工作流完成构建、检查和发布。
date: 2026-12-16
category: DevOps
---

建好 `username.github.io` 仓库，博客就有了地址。接下来要决定往这个地址放什么。这个仓库保存 Markdown 和 Astro 模板，最终发布到网站的只有构建产物 `dist/`。

## 先确定访问路径

这个博客是个人站点，英文归档页的地址是 `/archive/`。如果再把仓库名拼进路径，文章和样式表的链接就会失效。

```js
// astro.config.mjs
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://haibaraaisuki.github.io',
  trailingSlash: 'always',
});
```

如果是放在 `username.github.io/my-blog/` 的项目站点，则需要配置 `base: '/my-blog'`，生成内部链接时也要带上这个前缀。

## 检查构建产物

使用 Node 24 和仓库中的锁文件，在本地跑一遍和构建任务相同的检查，再打开预览。

```sh
npm ci --ignore-scripts
npm run check
npm run build
npm test
npm run preview
```

直接打开预览中的 `/zh/archive/`，刷新一次，再点进文章。有些相对路径只有在首页才有效，从深层页面开始检查就能发现这类问题。

## 分开构建和发布

在仓库的 **Settings → Pages** 里选择 **GitHub Actions**。本站的[工作流](https://github.com/HaibaraAIsuki/haibaraaisuki.github.io/blob/main/.github/workflows/pages.yml)在测试通过后上传 `dist/`，只有部署任务拥有写入 Pages 的权限。

如果部署成功，文章却返回 404，先看本地有没有 `dist/posts/<slug>/index.html`。文件不存在时先查文章和路由，存在时再核对线上部署的提交和访问地址。

个人站点和项目站点的配置差异也可以参考 [Astro 部署文档](https://docs.astro.build/en/guides/deploy/github/)。
