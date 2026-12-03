# Contributing

Install Node.js 24 and run `npm ci` and `npm run dev`. Before opening a pull request run `npm test`, `npm run build`, `npx playwright install chromium`, and `npm run test:e2e`. Keep changes focused and include steps to verify behavior.

Good first contributions include adding a JSON example or reusable template, translating creative copy with corresponding tests, and testing prompt text against documented model capabilities. Use the issue templates to suggest a task. Include links to primary sources in adapter updates and use original or appropriately licensed media in examples.

A schema change should add a migration and fixture, preserve published backup files, and describe any user-visible changes in the changelog. Avoid new dependencies for work that the browser already handles.
