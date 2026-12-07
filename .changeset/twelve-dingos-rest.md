---
'astro': patch
---

Fixes the dev toolbar `a11y-missing-attribute` audit flagging `<object>` and `<area>` elements that already have one of their accepted accessible name attributes (`title`/`alt`, `aria-label`, or `aria-labelledby`)
