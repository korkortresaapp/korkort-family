# [ChatGPT] 2026-12-30 — parking explanation regression

Read-only main psign.js blob 50f11bab32a01724ad89efe9fc6ade0c18379094. VMF 2:8 C36/C37: https://data.riksdagen.se/dokument/sfs-2007-90.html#K2P8 .

Executed extracted WEEK through result in isolated JavaScript with fictitious q={wk:0,h:23,dur:2,act:'park',who:'car',date}, s={head,hh:null,rows:[]}.

[
  {
    "head": "O",
    "date": 16,
    "expected": "later",
    "actual": "later",
    "readingLater": false
  },
  {
    "head": "E",
    "date": 15,
    "expected": "later",
    "actual": "later",
    "readingLater": false
  },
  {
    "head": "O",
    "date": 15,
    "expected": "ban",
    "actual": "ban",
    "readingLater": false
  },
  {
    "head": "E",
    "date": 16,
    "expected": "ban",
    "actual": "ban",
    "readingLater": false
  }
]

New static finding (unclear): reading() requires x.hrs truthy for its later indicator, so an unrestricted date ban beginning at midnight cannot display the 'starts while parked' indicator even when result returns later. The table's readingLater column evaluates that null-hours guard only, not rendered UI. Proposed candidate: remove x.hrs guard and evaluate active(null,...) (already true), checking every half-hour in the stay rather than only the final sample; preserve dateBan condition. Test SV/ES/EN labels and actual rendering before release. Month boundary remains a separate known limitation. No browser or iOS test. No production change.

[ChatGPT]
