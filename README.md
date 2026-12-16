# HaibaraAIsuki · Technical Notes

[English](https://haibaraaisuki.github.io/) · [中文](https://haibaraaisuki.github.io/zh/) · [Actions](https://github.com/HaibaraAIsuki/haibaraaisuki.github.io/actions/workflows/pages.yml)

An English-first technical notebook built with Astro. The default branch is `main`. GitHub Actions checks the source, builds the static pages, tests the output and publishes `dist/` to GitHub Pages.

## Publish a post

1. Create a Markdown file in [src/posts/en](src/posts/en), for example `my-first-note.md`. Use lowercase letters, numbers and hyphens in the filename.
2. Fill in the metadata and write the article below the second `---`.
3. For a translation, use the same filename in [src/posts/zh](src/posts/zh). Either language can stand alone. If the translation is missing, the language switch goes to the other homepage.
4. Commit to `main`. The navigation, categories, archive, language-specific RSS and sitemap update automatically.

```markdown
---
title: "My first note"
description: "A short summary that appears in the index and search."
date: 2026-12-16
category: JavaScript
draft: false
---

Write the post here.
```

Use a calendar date in `YYYY-MM-DD` format. The date controls ordering, not scheduled publication. Set `draft: true` to omit a post from the built site. **All files pushed to this repository are public**, including drafts. Keep private notes outside the repository.

## 写文章

在 `src/posts/en/` 下新建英文 Markdown 文件，复制上面的模板并修改标题、摘要、日期、分类和正文。中文译文放在 `src/posts/zh/`，保持文件名相同。只写一种语言也可以。提交到 `main` 后查看 Actions 的部署结果。`draft: true` 只会让文章不出现在网站上，公开仓库里的文件仍然可见。

## Run locally

Use Node.js 24 with its bundled npm. No keys or environment files are required.

```sh
npm ci --ignore-scripts
npm run dev
```

To reproduce the deployment checks and preview the result, stop the development server and run the following commands.

```sh
npm run check
npm run build
npm test
npm run preview
```

Edit the site text in [src/lib/blog.ts](src/lib/blog.ts), the [About page](src/pages/%5B...lang%5D/about.astro) and the [stylesheet](src/styles/site.css). The publishing source under **Settings → Pages** is **GitHub Actions**.
