# [ChatGPT] 2026-12-30 — parking reading candidate

Main psign.js blob 50f11bab32a01724ad89efe9fc6ade0c18379094. Follow-up to parking-reading-midnight.md; candidate only, not production. Replace the exact expression:
```js
!x.on && q.act === 'park' && x.hrs && active(x.hrs, q.wk, q.h + q.dur - .5) && (!x.dated || dateBan(s, q, q.h + q.dur - .5))
```
with:
```js
!x.on && q.act === 'park' && (x.hrs || x.dated) && Array.from({length: Math.max(0, Math.ceil(q.dur * 2) - 1)}, (_, i) => q.h + (i + 1) / 2).some(h => active(x.hrs, q.wk, h) && (!x.dated || dateBan(s, q, h)))
```
Executed extracted WEEK through result and actual reading() with replacement, stubbed labels/escaping, in isolated JS. Tested 5 cases in each language; checked generated HTML marker, not browser rendering or translated text accuracy.
```json
[
  {
    "lang": "sv",
    "head": "O",
    "date": 16,
    "h": 23,
    "dur": 2,
    "want": true,
    "actual": true
  },
  {
    "lang": "sv",
    "head": "E",
    "date": 15,
    "h": 23,
    "dur": 2,
    "want": true,
    "actual": true
  },
  {
    "lang": "sv",
    "head": "O",
    "date": 15,
    "h": 23,
    "dur": 2,
    "want": false,
    "actual": false
  },
  {
    "lang": "sv",
    "head": "NP",
    "date": 1,
    "h": 5,
    "dur": 4,
    "want": true,
    "actual": true
  },
  {
    "lang": "sv",
    "head": "NP",
    "date": 1,
    "h": 5,
    "dur": 1,
    "want": false,
    "actual": false
  },
  {
    "lang": "es",
    "head": "O",
    "date": 16,
    "h": 23,
    "dur": 2,
    "want": true,
    "actual": true
  },
  {
    "lang": "es",
    "head": "E",
    "date": 15,
    "h": 23,
    "dur": 2,
    "want": true,
    "actual": true
  },
  {
    "lang": "es",
    "head": "O",
    "date": 15,
    "h": 23,
    "dur": 2,
    "want": false,
    "actual": false
  },
  {
    "lang": "es",
    "head": "NP",
    "date": 1,
    "h": 5,
    "dur": 4,
    "want": true,
    "actual": true
  },
  {
    "lang": "es",
    "head": "NP",
    "date": 1,
    "h": 5,
    "dur": 1,
    "want": false,
    "actual": false
  },
  {
    "lang": "en",
    "head": "O",
    "date": 16,
    "h": 23,
    "dur": 2,
    "want": true,
    "actual": true
  },
  {
    "lang": "en",
    "head": "E",
    "date": 15,
    "h": 23,
    "dur": 2,
    "want": true,
    "actual": true
  },
  {
    "lang": "en",
    "head": "O",
    "date": 15,
    "h": 23,
    "dur": 2,
    "want": false,
    "actual": false
  },
  {
    "lang": "en",
    "head": "NP",
    "date": 1,
    "h": 5,
    "dur": 4,
    "want": true,
    "actual": true
  },
  {
    "lang": "en",
    "head": "NP",
    "date": 1,
    "h": 5,
    "dur": 1,
    "want": false,
    "actual": false
  }
]
```
15/15 passed. Includes transient timed ban ending before departure and exact departure boundary. Does not fix calendar month rollover or loading-place row suppression semantics. VMF 2:8 and 2:30: https://data.riksdagen.se/dokument/sfs-2007-90.html#K2P8 and https://data.riksdagen.se/dokument/sfs-2007-90.html#K2P30 . No deployment or browser test.

[ChatGPT]
