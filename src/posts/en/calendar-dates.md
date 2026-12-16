---
title: Why did my JavaScript date move back a day?
description: A quick experiment with UTC, local time, and dates in Markdown front matter.
date: 2026-12-16
category: JavaScript
---

A post dated December 16 can show up in an archive under December 15. Here is a way to reproduce the problem without changing your computer’s clock.

```js
const date = new Date('2026-12-16');
const show = timeZone =>
  date.toLocaleDateString('en-US', { timeZone });

console.log(show('UTC'));                 // 12/16/2026
console.log(show('America/Los_Angeles')); // 12/15/2026
```

## One instant, two calendar days

The date-only ISO string becomes midnight UTC. At that instant, Los Angeles is still on the previous afternoon. A formatter that uses the build machine’s local time zone can therefore change the day printed on the page.

For a publishing date like `2026-12-16`, the intended value is a calendar day. This blog formats the date in UTC for both languages.

```js
const options = {
  year: 'numeric', month: 'short', day: 'numeric',
  timeZone: 'UTC',
};
console.log(date.toLocaleDateString('en-US', options));
// Dec 16, 2026
```

## Test New Year’s Day

Try `2027-01-01`. If the archive groups posts with `getFullYear()` on a machine west of UTC, a January post can land in the previous year. Pair the UTC formatter with `getUTCFullYear()` so the heading and the date agree.

For an actual event with a start time, keep the instant and choose the time zone that matters to the reader. The calendar-day convention here is specific to post dates.
