---
title: 双语博客如何关联同一篇文章的译文
description: 用一条简单的路由约定，让中英文文章互相找到对方。
date: 2026-12-16
category: Astro
---

试着把这篇文章切到英文版。标题变了，网址最后一段却没变。只靠这段相同的名字，就能找到另一种语言的版本。

## 两个目录，共用文件名

```text
src/posts/
  en/bilingual-routing.md
  zh/bilingual-routing.md
```

文件名是文章的固定标识，修改标题不影响网址。英文原文的地址是 `/posts/bilingual-routing/`，中文译文的地址是 `/zh/posts/bilingual-routing/`。

## 先确认译文存在

给每条英文链接加上 `/zh` 看似可行，但只要有一篇文章还没翻译，读者就会遇到 404。这里用实际要发布的文章建立索引。

```js
const published = new Map(posts.map(post => [post.id, post]));

function translation(id) {
  const [lang, slug] = id.split('/');
  const other = lang === 'en' ? 'zh' : 'en';
  return published.get(`${other}/${slug}`);
}
```

如果查到的是 `undefined`，语言按钮就跳到另一种语言的首页，页面也不会为不存在的译文生成备用链接。先过滤草稿，再建立索引，写到一半的译文就不会出现在导航里。

## 来回切换一次

打开文章，连续切换两次语言，核对最后的地址是否和起点一致。接着用一篇只有英文的文章再试一次。后一种情况更容易暴露直接拼接路径的问题。
