---
'@astrojs/react-renderer': patch
'@astrojs/react': patch
---

Fixes a React hydration error (#418) in islands that use `useActionState()` when a form is submitted without JavaScript and `experimentalDisableStreaming` is enabled. In this mode, the island renders its initial state because `renderToString()` cannot restore action state.
