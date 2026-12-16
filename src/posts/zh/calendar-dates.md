---
title: JavaScript 为什么把文章日期提前了一天？
description: 用一个小实验理清 UTC、本地时间和 Markdown 中的发布日期。
date: 2026-12-16
category: JavaScript
---

明明写的是 12 月 16 日，归档里却显示 12 月 15 日。复现这个问题不需要改电脑时钟。

```js
const date = new Date('2026-12-16');
const show = timeZone =>
  date.toLocaleDateString('en-US', { timeZone });

console.log(show('UTC'));                 // 12/16/2026
console.log(show('America/Los_Angeles')); // 12/15/2026
```

## 同一时刻，两个日期

这个只有日期的 ISO 字符串会被解析成 UTC 零点。此刻洛杉矶还是前一天下午。如果格式化时使用构建机器的本地时区，页面上的日期就可能改变。

文章头部写的 `2026-12-16` 表示一个日历日。这个博客统一按 UTC 显示日期，再根据阅读语言调整格式。

```js
const options = {
  year: 'numeric', month: 'short', day: 'numeric',
  timeZone: 'UTC',
};
console.log(date.toLocaleDateString('zh-CN', options));
// 2026年12月16日
```

## 用元旦做一次边界测试

把日期换成 `2027-01-01`。如果归档页在 UTC 以西的机器上使用 `getFullYear()` 分组，一月的文章可能会被归到上一年。改用 `getUTCFullYear()`，归档年份就能和显示的日期保持一致。

如果需要展示一场活动的开始时间，就应该保留具体时刻，再选择对读者有用的时区。这里的约定只适用于文章发布日期。
